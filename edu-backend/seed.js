const mongoose = require("mongoose");
const Course = require("./models/CourseModel");
require("dotenv").config();

const courses=[
    {
  id: "full-stack",
  title: "Full Stack Development",
  image: "/images/fullstack.jpg", 
  rating: 4.8,
  reviews: "112,543",
  students: "450,000",
  description: "Master both frontend and backend development. Build real-world applications using modern technologies like React, Node.js, and MongoDB.",
  keyFeatures: [
    "100% practical projects",
    "Hands-on with modern frameworks",
    "Lifetime access with updates",
    "Expert guidance and support"
  ],
  whatYouLearn: [
    "Build responsive websites using HTML, CSS, and JavaScript",
    "Master React for frontend development",
    "Work with Node.js and Express for backend",
    "Integrate databases using MongoDB and PostgreSQL",
    "Deploy apps on cloud platforms like AWS & Vercel"
  ],
  includes: [
    "90 hours on-demand video",
    "150 coding exercises",
    "120 downloadable resources",
    "Access on mobile and TV",
    "Certificate of completion"
  ],
  price: "₹599",
  oldPrice: "₹3,499",
  discount: "83% Off",
  requirements: [
    "Basic understanding of programming concepts",
    "A laptop or desktop with internet connection",
    "No prior experience in web development required"
  ],
  detailedDescription: `
This Full Stack Development Bootcamp is designed for beginners and experienced developers looking to upskill. 
You'll learn both frontend and backend development by working on real-world projects such as e-commerce platforms, social media apps, and RESTful APIs.
The course is structured to take you from absolute basics to advanced topics with step-by-step guidance.
By the end, you'll be job-ready and confident to build scalable web applications.
  `
},
  {
    id: "data-analytics",
    title: "Data Analytics",
    image: "/images/data-analytics.jpg",
    rating: 4.7,
    reviews: "98,432",
    students: "380,000",
    description: "Learn to analyze, visualize, and interpret data for informed decision-making.",
    keyFeatures: [
      "Hands-on projects with real-world data",
      "Industry-recognized tools",
      "Lifetime access"
    ],
    whatYouLearn: [
      "Data cleaning and preparation",
      "Exploratory Data Analysis (EDA)",
      "Data visualization with Power BI & Tableau",
      "SQL for data analysis",
      "Basic statistics and predictive analytics"
    ],
    includes: [
      "60 hours on-demand video",
      "100 exercises",
      "Downloadable resources",
      "Certificate of completion"
    ],
    price: "₹499",
    oldPrice: "₹2,999",
    discount: "80% Off",
    requirements: [
      "Basic computer knowledge",
      "Interest in data analysis"
    ],
    detailedDescription: `
This Data Analytics course provides in-depth knowledge of tools like Excel, SQL, and Power BI.
You'll learn how to transform raw data into actionable insights with step-by-step guidance and practical projects.
    `
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    image: "/images/cloud.jpg",
    rating: 4.8,
    reviews: "87,543",
    students: "300,000",
    description: "Master cloud platforms like AWS, Azure, and Google Cloud.",
    keyFeatures: [
      "Hands-on cloud labs",
      "Deploy scalable apps",
      "Understand SaaS, PaaS, IaaS"
    ],
    whatYouLearn: [
      "Cloud fundamentals",
      "AWS core services",
      "Azure & GCP basics",
      "Storage & networking in cloud",
      "Deploy web apps on cloud"
    ],
    includes: [
      "70 hours video content",
      "Hands-on projects",
      "Access on mobile and TV",
      "Certificate of completion"
    ],
    price: "₹699",
    oldPrice: "₹3,499",
    discount: "80% Off",
    requirements: [
      "Basic IT knowledge",
      "Laptop with internet"
    ],
    detailedDescription: `
Learn everything about cloud computing from scratch. Understand deployment models, security, and cloud services.
    `
  },
  {
    id: "aws",
    title: "AWS (Amazon Web Services)",
    image: "/images/aws.jpg",
    rating: 4.8,
    reviews: "105,432",
    students: "420,000",
    description: "Become an AWS expert and master cloud solutions.",
    keyFeatures: [
      "AWS Certified Solutions Architect",
      "Real-world projects",
      "High-demand certification"
    ],
    whatYouLearn: [
      "AWS EC2, S3, Lambda",
      "Security and IAM",
      "VPC and networking",
      "Deploy scalable apps",
      "Monitoring with CloudWatch"
    ],
    includes: [
      "80 hours video",
      "Practice tests",
      "Downloadable resources"
    ],
    price: "₹799",
    oldPrice: "₹4,999",
    discount: "84% Off",
    requirements: [
      "Basic cloud knowledge"
    ],
    detailedDescription: `
AWS is the most popular cloud provider. This course prepares you for real-world cloud deployments and certifications.
    `
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    image: "/images/machine-learning.jpg",
    rating: 4.9,
    reviews: "120,000",
    students: "500,000",
    description: "Master ML algorithms and build predictive models.",
    keyFeatures: [
      "Supervised & Unsupervised learning",
      "Python-based projects",
      "Industry case studies"
    ],
    whatYouLearn: [
      "Linear & Logistic Regression",
      "Decision Trees & Random Forest",
      "Clustering algorithms",
      "Model evaluation",
      "Deep Learning basics"
    ],
    includes: [
      "100 hours video",
      "200 coding exercises",
      "Assignments and projects"
    ],
    price: "₹999",
    oldPrice: "₹5,999",
    discount: "85% Off",
    requirements: [
      "Basic Python knowledge",
      "Math basics"
    ],
    detailedDescription: `
This course covers everything from fundamentals to advanced ML topics with hands-on projects and Python.
    `
  },

  {
    id: "ai",
    title: "Artificial Intelligence",
    image: "/images/ai.jpg",
    rating: 4.8,
    reviews: "88,900",
    students: "310,000",
    description: "Learn AI concepts and build intelligent systems.",
    keyFeatures: [
      "Neural networks",
      "Natural Language Processing",
      "Hands-on projects"
    ],
    whatYouLearn: [
      "AI basics",
      "Deep learning with TensorFlow",
      "Computer Vision",
      "Chatbot development"
    ],
    includes: [
      "90 hours video",
      "Projects and assignments"
    ],
    price: "₹1,099",
    oldPrice: "₹6,999",
    discount: "80% Off",
    requirements: [
      "Python and ML basics"
    ],
    detailedDescription: `
AI is shaping the future. Learn everything from basics to advanced AI technologies.
    `
  },
  
  {
    id: "devops",
    title: "DevOps",
    image: "/images/devops.jpg",
    rating: 4.8,
    reviews: "78,345",
    students: "210,000",
    description: "Learn CI/CD, Docker, Kubernetes, and automation tools to streamline development.",
    keyFeatures: [
      "Master CI/CD pipelines",
      "Docker & Kubernetes hands-on",
      "Automate deployments"
    ],
    whatYouLearn: [
      "DevOps fundamentals",
      "Docker containers",
      "Kubernetes orchestration",
      "Jenkins CI/CD pipelines"
    ],
    includes: ["70 hours video", "Projects", "Certificate of completion"],
    price: "₹899",
    oldPrice: "₹4,999",
    discount: "82% Off",
    requirements: ["Basic Linux knowledge"],
    detailedDescription: `
Master DevOps tools and practices to enable faster software delivery. Learn to automate workflows with real projects.
    `
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    image: "/images/uiux.jpg",
    rating: 4.7,
    reviews: "64,220",
    students: "180,000",
    description: "Design intuitive user experiences and interfaces with Figma and Adobe XD.",
    keyFeatures: [
      "UI principles",
      "UX research",
      "Prototyping & wireframing"
    ],
    whatYouLearn: [
      "UI fundamentals",
      "Creating wireframes",
      "Design in Figma",
      "User research methods"
    ],
    includes: ["50 hours video", "Practical assignments"],
    price: "₹599",
    oldPrice: "₹3,299",
    discount: "81% Off",
    requirements: ["Basic computer skills"],
    detailedDescription: `
Become a UI/UX designer with hands-on projects and industry tools. Learn to design responsive and user-friendly interfaces.
    `
  },
  {
    id: "mobile-app-dev",
    title: "Mobile App Development",
    image: "/images/mobile-app.jpg",
    rating: 4.8,
    reviews: "90,432",
    students: "300,000",
    description: "Build mobile apps using Flutter and React Native.",
    keyFeatures: [
      "Cross-platform apps",
      "Hands-on projects",
      "Publish apps to stores"
    ],
    whatYouLearn: [
      "Flutter basics",
      "React Native for UI",
      "App store deployment",
      "API integrations"
    ],
    includes: ["85 hours video", "Projects", "Resources"],
    price: "₹999",
    oldPrice: "₹5,499",
    discount: "82% Off",
    requirements: ["Basic programming knowledge"],
    detailedDescription: `
Learn to develop mobile applications for Android & iOS using Flutter and React Native with real-world projects.
    `
  },
  {
    id: "python-programming",
    title: "Python Programming",
    image: "/images/python.jpg",
    rating: 4.9,
    reviews: "150,000",
    students: "600,000",
    description: "Learn Python from basics to advanced with hands-on exercises.",
    keyFeatures: [
      "Beginner-friendly",
      "Projects & challenges",
      "Covers data structures"
    ],
    whatYouLearn: [
      "Python syntax",
      "Functions and OOP",
      "File handling",
      "Data manipulation"
    ],
    includes: ["100 hours video", "Coding exercises"],
    price: "₹499",
    oldPrice: "₹2,999",
    discount: "83% Off",
    requirements: ["No prior coding experience"],
    detailedDescription: `
Master Python programming through real-life examples and projects. Ideal for beginners and professionals.
    `
  },
  {
    id: "java-development",
    title: "Java Development",
    image: "/images/java.jpg",
    rating: 4.7,
    reviews: "98,300",
    students: "370,000",
    description: "Learn Java for building robust backend systems and applications.",
    keyFeatures: [
      "Core Java",
      "Spring Boot framework",
      "Hands-on projects"
    ],
    whatYouLearn: [
      "Java basics",
      "OOP principles",
      "Spring Boot",
      "Database connectivity"
    ],
    includes: ["80 hours video", "Assignments"],
    price: "₹699",
    oldPrice: "₹3,999",
    discount: "82% Off",
    requirements: ["Basic programming knowledge"],
    detailedDescription: `
Get job-ready with Java by learning the latest frameworks and backend technologies.
    `
  },
  {
    id: "react-js",
    title: "React.js",
    image: "/images/react.jpg",
    rating: 4.8,
    reviews: "130,000",
    students: "520,000",
    description: "Master React for building dynamic web apps.",
    keyFeatures: [
      "Hooks & Context API",
      "State management",
      "React Router"
    ],
    whatYouLearn: [
      "React fundamentals",
      "Component-based architecture",
      "API integration",
      "Advanced patterns"
    ],
    includes: ["60 hours video", "Projects"],
    price: "₹599",
    oldPrice: "₹3,499",
    discount: "83% Off",
    requirements: ["Basic JavaScript knowledge"],
    detailedDescription: `
Learn React.js from scratch with projects. Perfect for frontend developers and web enthusiasts.
    `
  },
  {
    id: "node-js",
    title: "Node.js",
    image: "/images/node.jpg",
    rating: 4.8,
    reviews: "89,120",
    students: "290,000",
    description: "Backend development with Node.js and Express.",
    keyFeatures: [
      "REST APIs",
      "Authentication",
      "Database integration"
    ],
    whatYouLearn: [
      "Node.js basics",
      "Express.js",
      "JWT authentication",
      "MongoDB integration"
    ],
    includes: ["70 hours video", "Projects"],
    price: "₹699",
    oldPrice: "₹3,999",
    discount: "82% Off",
    requirements: ["Basic JS knowledge"],
    detailedDescription: `
Master backend with Node.js and Express for building scalable applications.
    `
  },
  {
    id: "docker",
    title: "Docker",
    image: "/images/docker.jpg",
    rating: 4.7,
    reviews: "75,000",
    students: "220,000",
    description: "Learn containerization with Docker for DevOps.",
    keyFeatures: [
      "Docker images & containers",
      "Docker Compose",
      "Deployment automation"
    ],
    whatYouLearn: [
      "Install & configure Docker",
      "Build custom images",
      "Manage containers",
      "Orchestrate with Compose"
    ],
    includes: ["50 hours video", "Labs"],
    price: "₹599",
    oldPrice: "₹3,199",
    discount: "81% Off",
    requirements: ["Basic Linux knowledge"],
    detailedDescription: `
Hands-on Docker course for DevOps engineers and developers.
    `
  },
  {
    id: "kubernetes",
    title: "Kubernetes",
    image: "/images/kubernetes.jpg",
    rating: 4.8,
    reviews: "65,430",
    students: "210,000",
    description: "Master Kubernetes for container orchestration.",
    keyFeatures: [
      "K8s architecture",
      "Deploy scalable apps",
      "Hands-on labs"
    ],
    whatYouLearn: [
      "Kubernetes setup",
      "Pods & services",
      "Networking in K8s",
      "Helm charts"
    ],
    includes: ["60 hours video", "Practice clusters"],
    price: "₹799",
    oldPrice: "₹4,499",
    discount: "82% Off",
    requirements: ["Docker knowledge"],
    detailedDescription: `
Deploy and manage containers using Kubernetes in real-world scenarios.
    `
  },
  {
    id: "blockchain",
    title: "Blockchain",
    image: "/images/blockchain.jpg",
    rating: 4.9,
    reviews: "58,900",
    students: "190,000",
    description: "Learn blockchain fundamentals and smart contract development.",
    keyFeatures: [
      "Ethereum & Solidity",
      "Smart contracts",
      "DApp development"
    ],
    whatYouLearn: [
      "Blockchain basics",
      "Develop smart contracts",
      "Build DApps",
      "Web3 integration"
    ],
    includes: ["70 hours video", "Projects"],
    price: "₹1,099",
    oldPrice: "₹6,499",
    discount: "83% Off",
    requirements: ["Basic programming knowledge"],
    detailedDescription: `
Learn blockchain technology and create decentralized applications.
    `
  },
  {
    id: "data-science",
    title: "Data Science",
    image: "/images/data-science.jpg",
    rating: 4.9,
    reviews: "150,000",
    students: "650,000",
    description: "Become a data scientist with hands-on projects.",
    keyFeatures: [
      "Python for Data Science",
      "ML algorithms",
      "Big Data tools"
    ],
    whatYouLearn: [
      "Data cleaning & visualization",
      "Predictive modeling",
      "NLP basics",
      "Big data handling"
    ],
    includes: ["120 hours video", "Real-world projects"],
    price: "₹1,199",
    oldPrice: "₹7,999",
    discount: "85% Off",
    requirements: ["Basic Python knowledge"],
    detailedDescription: `
Comprehensive Data Science course including ML, AI, and analytics for real-world applications.
    `
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    image: "/images/cybersecurity.jpg",
    rating: 4.7,
    reviews: "92,400",
    students: "250,000",
    description: "Learn ethical hacking and secure systems from threats.",
    keyFeatures: [
      "Network security",
      "Penetration testing",
      "Hands-on labs"
    ],
    whatYouLearn: [
      "Ethical hacking basics",
      "Network vulnerabilities",
      "Firewall setup",
      "Incident response"
    ],
    includes: ["70 hours video", "Practice labs"],
    price: "₹899",
    oldPrice: "₹4,999",
    discount: "82% Off",
    requirements: ["Basic networking knowledge"],
    detailedDescription: `
Learn cybersecurity concepts with hands-on penetration testing and network security tools.
    `
  },
]

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Course.deleteMany();
    await Course.insertMany(courses);

    // ✅ Add slug for all courses after inserting
    await Course.updateMany({}, [
      { $set: { id: { $replaceAll: { input: "$title", find: " ", replacement: "-" } } } }
    ]);

    console.log("✅ Courses seeded and slugs generated!");
    process.exit();
  })
  .catch(err => console.log(err));
