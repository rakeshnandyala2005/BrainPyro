// import express from "express";
// // import mongoose from "mongoose";
// import cors from "cors";
// import path from "path";
// import fs from "fs";
// import dotenv from "dotenv";

// // Import routes
// import authRoutes from "./routes/authRoutes.js";
// import courseRoutes from "./routes/coursesRoute.js";
// import paymentRoutes from "./routes/paymentRoute.js";
// import tutorialRoutes from "./routes/tutorialRoutes.js";
// import enrollmentRoutes from "./routes/enrollmentRoutes.js";
// import compilerRoute from "./routes/compiler.js";

// dotenv.config();
// const app = express();

// // ✅ Middleware
// app.use(
//   cors({
//     origin: ["http://localhost:3000", "http://localhost:3001"],
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,
//   })
// );
// app.use(express.json());

// // ✅ Static folder for other uploads (like images)
// app.use("/uploads", express.static(path.join(process.cwd(), "uploads"), {
//   setHeaders: (res, filePath) => {
//     if (filePath.endsWith(".mp4")) {
//       res.setHeader("Content-Type", "video/mp4");
//       res.setHeader("Content-Disposition", "inline"); // stream instead of download
//     }
//   },
// }));

// // ✅ Custom route for video streaming (handles range requests)
// app.get("/video/:filename", (req, res) => {
//   const videoPath = path.join(process.cwd(), "uploads", req.params.filename);

//   if (!fs.existsSync(videoPath)) {
//     return res.status(404).send("Video not found");
//   }

//   const stat = fs.statSync(videoPath);
//   const fileSize = stat.size;
//   const range = req.headers.range;

//   if (range) {
//     const parts = range.replace(/bytes=/, "").split("-");
//     const start = parseInt(parts[0], 10);
//     const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

//     const chunksize = end - start + 1;
//     const file = fs.createReadStream(videoPath, { start, end });
//     const head = {
//       "Content-Range": `bytes ${start}-${end}/${fileSize}`,
//       "Accept-Ranges": "bytes",
//       "Content-Length": chunksize,
//       "Content-Type": "video/mp4",
//     };

//     res.writeHead(206, head);
//     file.pipe(res);
//   } else {
//     const head = {
//       "Content-Length": fileSize,
//       "Content-Type": "video/mp4",
//     };
//     res.writeHead(200, head);
//     fs.createReadStream(videoPath).pipe(res);
//   }
// });

// // ✅ API Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/courses", courseRoutes);
// app.use("/api/payment", paymentRoutes);
// app.use("/api/tutorials", tutorialRoutes);
// app.use("/api/enrollments", enrollmentRoutes);
// app.use("/api/compiler", compilerRoute);

// // ✅ Default Route for Testing
// app.get("/", (req, res) => {
//   res.json({ message: "API is running successfully 🚀" });
// });

// // ✅ Connect to MongoDB and start server
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB Connected");
//     app.listen(5000, () =>
//       console.log("✅ Server running on http://localhost:5000")
//     );
//   })
//   .catch((err) => console.error("❌ DB Connection Error:", err));


import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/coursesRoute.js";
import paymentRoutes from "./routes/paymentRoute.js";
import tutorialRoutes from "./routes/tutorialRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import compilerRoute from "./routes/compiler.js";

dotenv.config();
const app = express();

// Middleware
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

// Static folder for uploads
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

// Video streaming
app.get("/video/:filename", (req, res) => {
  const videoPath = path.join(process.cwd(), "uploads", req.params.filename);

  if (!fs.existsSync(videoPath)) {
    return res.status(404).send("Video not found");
  }

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    const chunksize = end - start + 1;
    const file = fs.createReadStream(videoPath, { start, end });
    const head = {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunksize,
      "Content-Type": "video/mp4",
    };

    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      "Content-Length": fileSize,
      "Content-Type": "video/mp4",
    };
    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/tutorials", tutorialRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/compiler", compilerRoute);

// Health check for MongoDB
app.get("/health", (req, res) => {
  const state = mongoose.connection.readyState;
  const status = state === 1 ? "healthy" : "unhealthy";

  res
    .status(status === "healthy" ? 200 : 500)
    .json({
      status,
      database: "MongoDB",
      mongooseState: state,
      timestamp: new Date().toISOString(),
    });
});

// Default route
app.get("/", (req, res) => {
  res.json({
    message: "Edu Platform API",
    version: "1.0",
    database: "MongoDB",
  });
});

// Start server with MongoDB
const PORT = process.env.PORT || 3001;

async function startServer() {
  try {
    console.log("🚀 Starting server with MongoDB...");

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📊 Database: MongoDB`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();