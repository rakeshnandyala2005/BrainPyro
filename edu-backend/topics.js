// --------- SLUG FUNCTION ---------
function slug(text) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\//g, "-")
    .replace(/[\(\)\?]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "");
}

// ---------- RAW TOPICS FORMATTED ----------
const RAW_TOPICS = [
  {
    name: "Preface",
    slug: slug("Preface"),
    subtopics: [
      { name: "About this manual", slug: slug("About this manual") },
      { name: "What is Python?", slug: slug("What is Python?") },
      { name: "History and Evolution of Python", slug: slug("History and Evolution of Python") },
      { name: "How to use this documentation", slug: slug("How to use this documentation") },
    ]
  },
  {
    name: "Getting Started",
    slug: slug("Getting Started"),
    subtopics: [
      { name: "Installing Python Windows macOS Linux", slug: slug("Installing Python Windows macOS Linux") },
      { name: "Understanding the Python Interpreter", slug: slug("Understanding the Python Interpreter") },
      { name: "Running Python scripts", slug: slug("Running Python scripts") },
      { name: "IDLE and Basic Editors", slug: slug("IDLE and Basic Editors") },
      { name: "First Python Program print Hello World", slug: slug("First Python Program print Hello World") },
      { name: "Using Python Interactive Shell REPL", slug: slug("Using Python Interactive Shell REPL") },
    ]
  }
  // ,
  // {
  //   name: "Installation and Configuration",
  //   slug: slug("Installation and Configuration"),
  //   subtopics: [
  //     { name: "Python distributions CPython PyPy Anaconda MicroPython", slug: slug("Python distributions CPython PyPy Anaconda MicroPython") },
  //     { name: "Using Virtual Environments venv virtualenv", slug: slug("Using Virtual Environments venv virtualenv") },
  //     { name: "Managing Packages with pip", slug: slug("Managing Packages with pip") },
  //     { name: "Installing Python on Windows", slug: slug("Installing Python on Windows") },
  //     { name: "Installing Python on macOS", slug: slug("Installing Python on macOS") },
  //     { name: "Installing Python on Linux", slug: slug("Installing Python on Linux") },
  //     { name: "PATH environment setup", slug: slug("PATH environment setup") },
  //     { name: "Installing external modules", slug: slug("Installing external modules") },
  //   ]
  // },
  // {
  //   name: "Language Reference",
  //   slug: slug("Language Reference"),
  //   subtopics: [
  //     "Syntax and Indentation",
  //     "Data Types", "Numbers", "Strings", "Lists", "Tuples", "Dictionaries", "Sets", "Booleans",
  //     "Variables and Naming Rules", "Type Casting and Conversion",
  //     "Operators", "Arithmetic", "Assignment", "Comparison", "Logical", "Bitwise", "Identity and Membership",
  //     "Control Flow", "if elif else", "while for", "break continue pass",
  //     "Functions", "Defining functions",
  //     "Arguments default keyword args kwargs", "Anonymous functions lambda",
  //     "OOP Object-Oriented Programming", "Classes and Objects", "Attributes and Methods",
  //     "Inheritance", "Polymorphism", "Encapsulation", "Abstract Classes", "Dataclasses",
  //     "Modules and Packages", "Scopes and Namespaces",
  //     "Decorators", "Generators yield", "Iterators", "Enumerations Enum",
  //     "Type Hinting", "Pattern Matching match case",
  //     "Error Handling", "try except finally", "Custom Exceptions", "Context Managers with",
  //     "Memory Model Reference Counting", "Built-In Functions"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Standard Library Reference",
  //   slug: slug("Standard Library Reference"),
  //   subtopics: [
  //     "File and Directory Access os pathlib shutil",
  //     "System and OS Interaction sys platform",
  //     "Date and Time datetime calendar",
  //     "Math and Statistics",
  //     "JSON CSV XML YAML handling",
  //     "Networking socket urllib",
  //     "Concurrency", "threading", "multiprocessing", "asyncio",
  //     "Logging",
  //     "Testing unittest pytest",
  //     "Regular Expressions re",
  //     "Random Module",
  //     "Email and SMTP",
  //     "Compression zipfile gzip",
  //     "Database Interfaces sqlite3"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Security",
  //   slug: slug("Security"),
  //   subtopics: [
  //     "Managing Dependencies Securely",
  //     "Virtual Environments",
  //     "Hashing and Encryption hashlib cryptography",
  //     "Handling User Input Safely",
  //     "Secure API Requests",
  //     "Avoiding Injection Vulnerabilities"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Python Advanced Concepts and Features",
  //   slug: slug("Python Advanced Concepts and Features"),
  //   subtopics: [
  //     "Metaprogramming",
  //     "Reflection and Introspection",
  //     "Functional Programming map filter reduce",
  //     "Async Programming async await",
  //     "Python Garbage Collection",
  //     "Memory Optimization"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Web Development Frameworks",
  //   slug: slug("Web Development Frameworks"),
  //   subtopics: [
  //     "Flask", "Django", "FastAPI", "Bottle"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Data Science and AI Tools",
  //   slug: slug("Data Science and AI Tools"),
  //   subtopics: [
  //     "NumPy", "Pandas", "Matplotlib", "SciPy", "Scikit-learn", "TensorFlow and PyTorch"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Packaging and Distribution",
  //   slug: slug("Packaging and Distribution"),
  //   subtopics: [
  //     "Creating Modules",
  //     "Creating and Publishing Packages on PyPI",
  //     "setup.py and pyproject.toml"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Working With Command Line",
  //   slug: slug("Working With Command Line"),
  //   subtopics: [
  //     "Running .py programs", "argparse", "click"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Frequently Asked Questions FAQ",
  //   slug: slug("Frequently Asked Questions FAQ"),
  //   subtopics: [
  //     "Python vs Other Languages",
  //     "Common Beginner Errors",
  //     "Python Versions and Compatibility",
  //     "Performance Optimization Tips"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // },
  // {
  //   name: "Appendices",
  //   slug: slug("Appendices"),
  //   subtopics: [
  //     "Python Glossary",
  //     "Style Guide PEP 8",
  //     "Zen of Python",
  //     "Reserved Keywords List",
  //     "Built-in Exceptions List",
  //     "Release Notes Version Migration Guides",
  //     "License and Credits"
  //   ].map(item => ({ name: item, slug: slug(item) }))
  // }
];

// Export final topics object
const TOPICS_WITH_SUBTOPICS = {};
for (const topic of RAW_TOPICS) {
  TOPICS_WITH_SUBTOPICS[topic.slug] = topic;
}

export default TOPICS_WITH_SUBTOPICS;