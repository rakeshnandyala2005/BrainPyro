import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Maximize2, Minimize2 } from "lucide-react";

const LANGUAGES = [
  { name: "Python", value: "python3", defaultCode: 'print("Hello, World!")' },
  { name: "JavaScript", value: "nodejs", defaultCode: 'console.log("Hello, World!");' },
  { name: "Java", value: "java", defaultCode: "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, World!\");\n  }\n}" },
  { name: "C", value: "c", defaultCode: "#include <stdio.h>\nint main() {\n  printf(\"Hello, World!\\n\");\n  return 0;\n}" },
  { name: "C++", value: "cpp14", defaultCode: "#include <iostream>\nusing namespace std;\nint main() {\n  cout << \"Hello, World!\" << endl;\n  return 0;\n}" },
  { name: "C#", value: "csharp", defaultCode: "using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine(\"Hello, World!\");\n  }\n}" },
  { name: "PHP", value: "php", defaultCode: "<?php echo 'Hello, World!'; ?>" },
  { name: "Ruby", value: "ruby", defaultCode: 'puts "Hello, World!"' },
  { name: "Go", value: "go", defaultCode: "package main\nimport \"fmt\"\nfunc main() {\n  fmt.Println(\"Hello, World!\")\n}" },
];

const OnlineCompiler: React.FC = () => {
  const [language, setLanguage] = useState("python3");
  const [code, setCode] = useState(LANGUAGES[0].defaultCode);
  const [stdin, setStdin] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // ✅ Update default code when language changes
  useEffect(() => {
    const lang = LANGUAGES.find((l) => l.value === language);
    if (lang) setCode(lang.defaultCode);
  }, [language]);

  const runCode = async () => {
    setLoading(true);
    setOutput("⏳ Running...");

    try {
      const response = await fetch("http://localhost:5000/api/compiler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          language,
          versionIndex: "0",
          stdin,
        }),
      });

      const data = await response.json();
      setOutput(data.output || data.error || "No output");
    } catch (err) {
      console.error(err);
      setOutput("❌ Error connecting to compiler API");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* MAIN COMPILER CARD */}
      <div className="bg-white rounded-lg shadow-lg p-4 relative">
        {/* Header controls */}
        <div className="flex justify-between items-center mb-2">
          <div className="flex gap-2">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="border p-2 rounded"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.name}
                </option>
              ))}
            </select>
            <button
              onClick={runCode}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              ▶ Run
            </button>
          </div>

          {/* Fullscreen Toggle Button */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="p-2 rounded hover:bg-gray-100"
            title="Fullscreen"
          >
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>

        <Editor
          height="300px"
          language={language === "nodejs" ? "javascript" : language}
          value={code}
          onChange={(val) => setCode(val || "")}
          theme="vs-dark"
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />

        <textarea
          value={stdin}
          onChange={(e) => setStdin(e.target.value)}
          placeholder="Standard Input (optional)"
          className="border p-2 w-full mt-2 rounded"
        />

        <pre className="bg-black text-green-400 p-2 mt-2 rounded h-40 overflow-auto">
          {output}
        </pre>
      </div>

      {/* FULLSCREEN OVERLAY */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white w-full h-full max-w-6xl rounded-lg shadow-lg flex flex-col">
            {/* Fullscreen Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <div className="flex gap-2">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="border p-2 rounded"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.name}
                    </option>
                  ))}
                </select>
                <button
                  onClick={runCode}
                  disabled={loading}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  ▶ Run
                </button>
              </div>
              <button
                onClick={() => setIsFullscreen(false)}
                className="p-2 rounded hover:bg-gray-100"
                title="Exit Fullscreen"
              >
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>

            {/* Fullscreen Editor */}
            <div className="flex-1 p-4">
              <Editor
                height="100%"
                language={language === "nodejs" ? "javascript" : language}
                value={code}
                onChange={(val) => setCode(val || "")}
                theme="vs-dark"
                options={{
                  fontSize: 16,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </div>

            {/* Input + Output in fullscreen */}
            <div className="p-4">
              <textarea
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                placeholder="Standard Input (optional)"
                className="border p-2 w-full mb-2 rounded"
              />

              <pre className="bg-black text-green-400 p-2 rounded h-40 overflow-auto">
                {output}
              </pre>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OnlineCompiler;
