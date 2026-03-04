import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

interface Subtopic {
  name: string;
  slug: string;
}

interface Topic {
  name: string;
  slug: string;
  subtopics?: Subtopic[];
}

interface SidebarDropdownProps {
  topics: Topic[];
}

function SidebarDropdown({ topics }: SidebarDropdownProps) {
  const { language } = useParams<{ language: string }>();

  return (
    <aside className="w-80 bg-white shadow-2xl h-[calc(100vh-5rem)] overflow-y-auto fixed left-0 top-20 border-r-4 border-amber-500 z-40">
      <div className="p-6">
        <h2 className="text-3xl font-bold text-amber-900 mb-8 border-b-4 border-amber-500 pb-4">
          {language?.toUpperCase()} Documentation
        </h2>
        <ul className="space-y-2">
          {topics.map((topic) => (
            <li key={topic.slug} className="mb-4">
              <Link
                to={`/tutorial/${language}/topic/${topic.slug}`}
                className="block py-4 px-4 bg-amber-600 text-white font-bold hover:bg-amber-700 transition-colors rounded-lg text-lg text-center capitalize"
              >
                {topic.name}
              </Link>
              
              {topic.subtopics && topic.subtopics.length > 0 && (
                <ul className="mt-2 ml-2 space-y-1">
                  {topic.subtopics.map((sub) => (
                    <li key={sub.slug}>
                      <Link 
                        to={`/tutorial/${language}/subtopic/${topic.slug}/${sub.slug}`}
                        className="block py-3 px-4 text-gray-700 hover:bg-amber-100 hover:text-amber-900 transition-colors border-l-4 border-transparent hover:border-amber-500 rounded-r-lg capitalize"
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default function CourseIndexPage() {
  const { language } = useParams<{ language: string }>();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<string>("");
  const [content, setContent] = useState<string>("");

  // Add global styles for tutorial content
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .tutorial-content {
        background-color: #fefce8;
        min-height: calc(100vh - 5rem);
      }
      
      .tutorial-content h1 {
        font-size: 2.5rem;
        font-weight: bold;
        color: #78350f;
        margin-bottom: 1.5rem;
        margin-top: 0;
      }
      
      .tutorial-content h2 {
        font-size: 2rem;
        font-weight: bold;
        color: #92400e;
        margin-bottom: 1.25rem;
        margin-top: 2rem;
        border-bottom: 2px solid #f59e0b;
        padding-bottom: 0.5rem;
      }
      
      .tutorial-content h3 {
        font-size: 1.5rem;
        font-weight: bold;
        color: #b45309;
        margin-bottom: 1rem;
        margin-top: 1.5rem;
      }
      
      .tutorial-content h4 {
        font-size: 1.25rem;
        font-weight: bold;
        color: #d97706;
        margin-bottom: 0.75rem;
        margin-top: 1.25rem;
      }
      
      .tutorial-content p {
        font-size: 1.125rem;
        line-height: 1.7;
        color: #1f2937;
        margin-bottom: 1.25rem;
      }
      
      .tutorial-content pre {
        background-color: #f8f9fa;
        border: 1px solid #e5e7eb;
        border-radius: 0.5rem;
        padding: 1.5rem;
        margin: 1.5rem 0;
        overflow-x: auto;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
        font-size: 0.95rem;
        line-height: 1.5;
      }
      
      .tutorial-content code {
        background-color: #f8f9fa;
        border: 1px solid #e5e7eb;
        border-radius: 0.25rem;
        padding: 0.125rem 0.375rem;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
        font-size: 0.95rem;
        color: #1f2937;
      }
      
      .tutorial-content pre code {
        background: none;
        border: none;
        padding: 0;
      }
      
      .tutorial-content ul, .tutorial-content ol {
        margin: 1.25rem 0;
        padding-left: 2rem;
      }
      
      .tutorial-content li {
        font-size: 1.125rem;
        line-height: 1.7;
        color: #374151;
        margin-bottom: 0.5rem;
      }
      
      .tutorial-content strong {
        font-weight: bold;
        color: #78350f;
      }
      
      .tutorial-content blockquote {
        border-left: 4px solid #f59e0b;
        background-color: #fef3c7;
        padding: 1.5rem;
        margin: 1.5rem 0;
        border-radius: 0 0.5rem 0.5rem 0;
      }
      
      .tutorial-content table {
        width: 100%;
        border-collapse: collapse;
        margin: 1.5rem 0;
      }
      
      .tutorial-content th {
        background-color: #fef3c7;
        color: #78350f;
        font-weight: bold;
        padding: 0.75rem;
        text-align: left;
        border: 1px solid #f59e0b;
      }
      
      .tutorial-content td {
        padding: 0.75rem;
        border: 1px solid #e5e7eb;
        background-color: white;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Test backend connection
  useEffect(() => {
    const testBackend = async () => {
      try {
        const testRes = await fetch('http://localhost:5000/api/tutorials/test');
        const testData = await testRes.json();
        console.log("Backend test:", testData);
        setDebugInfo(`Backend: ${testData.success ? '✅ Connected' : '❌ Failed'}`);
      } catch (testError) {
        console.error("Backend test failed:", testError);
        setDebugInfo("❌ Backend connection failed");
      }
    };

    testBackend();
  }, []);

  // Fetch topics structure for sidebar
  useEffect(() => {
    if (!language) return;

    async function fetchTopics() {
      try {
        console.log("🔄 Fetching topics structure for:", language);
        const res = await fetch(`http://localhost:5000/api/tutorials/${language}/topics`);
        
        if (!res.ok) {
          throw new Error(`Failed to fetch topics: ${res.status}`);
        }
        
        const data = await res.json();
        console.log("📊 Topics data:", data);

        if (data.success && data.topics) {
          const typedTopics = data.topics as Topic[];
          setTopics(typedTopics);
        } else {
          throw new Error(data.error || "Failed to load topics");
        }
      } catch (error) {
        console.error("❌ Error fetching topics:", error);
        const fallbackTopics: Topic[] = [
          {
            name: "Preface",
            slug: "preface",
            subtopics: [
              { name: "About this manual", slug: "about-this-manual" },
              { name: "What is Python?", slug: "what-is-python" },
              { name: "History and Evolution of Python", slug: "history-and-evolution-of-python" },
              { name: "How to use this documentation", slug: "how-to-use-this-documentation" },
            ]
          },
          {
            name: "Getting Started",
            slug: "getting-started",
            subtopics: [
              { name: "Installing Python", slug: "installing-python" },
              { name: "Understanding the Python Interpreter", slug: "understanding-the-python-interpreter" },
              { name: "Running Python scripts", slug: "running-python-scripts" },
            ]
          }
        ];
        setTopics(fallbackTopics);
      }
    }

    fetchTopics();
  }, [language]);

  useEffect(() => {
    if (!language) return;

    async function fetchTutorial() {
      try {
        setDebugInfo("Starting tutorial generation...");
        console.log("🔄 Fetching tutorial for:", language);
        
        const res = await fetch(`http://localhost:5000/api/tutorials/${language}`);
        
        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Server error: ${res.status} - ${errorText}`);
        }
        
        const data = await res.json();
        console.log("📨 Server response:", data);

        if (!data.success) {
          throw new Error(data.error || "Server returned error");
        }

        if (!data.content) {
          throw new Error("No content received from server");
        }

        setDebugInfo(data.message || "Tutorial loaded successfully");
        setContent(data.content);
        setError(null);
        
      } catch (error) {
        console.error("❌ Error fetching tutorial:", error);
        if (error instanceof Error) {
          setError(`Failed to load documentation: ${error.message}`);
          setDebugInfo(`Error: ${error.message}`);
        } else {
          setError("Failed to load documentation: An unknown error occurred");
          setDebugInfo("Unknown error occurred");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchTutorial();
  }, [language]);

  if (loading) {
    return (
      <div className="min-h-screen bg-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-amber-600 mx-auto mb-6"></div>
          <h2 className="text-3xl font-bold text-amber-900 mb-3">Generating Documentation</h2>
          <p className="text-amber-800 text-lg mb-6">Creating comprehensive {language} tutorials...</p>
          {debugInfo && (
            <div className="bg-amber-100 border-2 border-amber-400 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-amber-800 font-medium">{debugInfo}</p>
            </div>
          )}
          <p className="text-amber-700 mt-6">
            This may take 2-3 minutes for the first time as we generate AI-powered content.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-yellow-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-2xl p-10 max-w-md text-center border-4 border-amber-400">
          <div className="text-7xl mb-6">⚠️</div>
          <h2 className="text-3xl font-bold text-amber-900 mb-5">Unable to Load Documentation</h2>
          <p className="text-gray-800 text-lg mb-6">{error}</p>
          {debugInfo && (
            <div className="bg-red-100 border-2 border-red-400 rounded-lg p-4 mb-6">
              <p className="text-red-800 font-medium">{debugInfo}</p>
            </div>
          )}
          <div className="space-y-3">
            <button 
              onClick={() => window.location.reload()}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-6 rounded-lg transition-colors text-lg"
            >
              Try Again
            </button>
            <Link 
              to="/"
              className="block w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-4 px-6 rounded-lg transition-colors text-lg"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yellow-50">
      <SidebarDropdown topics={topics} />
      <div 
        className="tutorial-content"
        dangerouslySetInnerHTML={{ __html: content }} 
      />
    </div>
  );
}