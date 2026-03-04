const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User"); // adjust path

require("dotenv").config();

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const users = await User.find({});
  for (let user of users) {
    // if password is not already hashed
    if (!user.password.startsWith("$2b$")) {
      const hashed = await bcrypt.hash(user.password, 10);
      user.password = hashed;
      await user.save();
      console.log(`Updated password for ${user.email}`);
    }
  }

  console.log("All plain text passwords hashed.");
  process.exit();
})();
