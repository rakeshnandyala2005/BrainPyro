import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

interface Subtopic {
  name: string;
  slug: string;
}

interface Topic {
  name: string;
  slug: string;
  subtopics?: Subtopic[];
}

export default function TopicPage() {
  const { language, topic, mainTopic, subtopic } = useParams<{ 
    language: string; 
    topic?: string; 
    mainTopic?: string;
    subtopic?: string;
  }>();
  
  const [content, setContent] = useState("");
  const [courseTopics, setCourseTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTopicName, setCurrentTopicName] = useState<string>("");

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
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const isSubtopicPage = mainTopic && subtopic;
  const isMainTopicPage = topic && !mainTopic && !subtopic;
  const currentTopic = isSubtopicPage ? subtopic : topic;

  useEffect(() => {
    async function fetchSidebar() {
      if (!language) return;
      try {
        const res = await fetch(`http://localhost:5000/api/tutorials/${language}/topics`);
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setCourseTopics(data.topics);
            
            if (isSubtopicPage && mainTopic) {
              const mainTopicData = data.topics.find((t: Topic) => t.slug === mainTopic);
              const subtopicData = mainTopicData?.subtopics?.find((s: Subtopic) => s.slug === subtopic);
              if (subtopicData) {
                setCurrentTopicName(`${mainTopicData.name} → ${subtopicData.name}`);
              }
            } else if (isMainTopicPage && topic) {
              const topicData = data.topics.find((t: Topic) => t.slug === topic);
              if (topicData) {
                setCurrentTopicName(topicData.name);
              }
            }
          }
        }
      } catch (error) {
        console.error("Error fetching sidebar:", error);
      }
    }

    async function fetchTopicContent() {
      if (!language || !currentTopic) {
        setContent("<p>Language or topic not specified.</p>");
        setLoading(false);
        return;
      }
      
      try {
        let url;
        if (isSubtopicPage && mainTopic && subtopic) {
          url = `http://localhost:5000/api/tutorials/${language}/subtopic/${mainTopic}/${subtopic}`;
        } else if (isMainTopicPage && topic) {
          url = `http://localhost:5000/api/tutorials/${language}/topic/${topic}`;
        } else {
          throw new Error("Invalid URL parameters");
        }

        console.log(`🔍 Fetching content from: ${url}`);
        const res = await fetch(url);
        
        if (!res.ok) {
          const errorData = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
          throw new Error(errorData.error || `Content not found: ${res.status}`);
        }
        
        const data = await res.json();
        
        if (!data.success) {
          throw new Error(data.error || "Failed to load content");
        }

        setContent(data.content);
        setError(null);
      } catch (error) {
        console.error("Error fetching topic content:", error);
        if (error instanceof Error) {
          setError(`Failed to load content: ${error.message}`);
        } else {
          setError("Failed to load content: An unknown error occurred");
        }
        
        setContent(`
          <div class="min-h-screen bg-yellow-50 flex items-center justify-center">
            <div class="bg-white rounded-xl shadow-2xl p-10 max-w-md text-center border-4 border-amber-400">
              <div class="text-7xl mb-6">📚</div>
              <h2 class="text-3xl font-bold text-amber-900 mb-5">Content Not Available Yet</h2>
              <p class="text-gray-800 text-lg mb-6">The content for "${currentTopicName || currentTopic}" is still being generated.</p>
              <p class="text-gray-700 mb-6">This usually takes 2-3 minutes. Please try again in a moment.</p>
              <div class="space-y-4">
                <a href="/tutorial/${language}" class="inline-block bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg">
                  Return to Documentation
                </a>
                <button onclick="window.location.reload()" class="block w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg">
                  Try Again
                </button>
              </div>
            </div>
          </div>
        `);
      } finally {
        setLoading(false);
      }
    }

    fetchSidebar();
    fetchTopicContent();
  }, [language, topic, mainTopic, subtopic, isSubtopicPage, isMainTopicPage, currentTopic, currentTopicName]);

  if (loading) {
    return (
      <div className="min-h-screen bg-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-amber-600 mx-auto mb-6"></div>
          <h2 className="text-3xl font-bold text-amber-900">Loading Content</h2>
          <p className="text-amber-800 text-lg mt-3">
            {currentTopicName || 
              (isSubtopicPage 
                ? `Loading: ${mainTopic} → ${subtopic}`
                : `Loading: ${currentTopic}`
              )
            }
          </p>
          <p className="text-amber-700 mt-4">Generating AI-powered content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Sidebar */}
      <aside className="w-80 bg-white shadow-2xl h-[calc(100vh-5rem)] overflow-y-auto fixed left-0 top-20 border-r-4 border-amber-500 z-40">
        <div className="p-6">
          <h2 className="text-3xl font-bold text-amber-900 mb-8 border-b-4 border-amber-500 pb-4">
            {language?.toUpperCase()} Docs
          </h2>
          <ul className="space-y-2">
            {courseTopics.map((mainTopicItem) => (
              <li key={mainTopicItem.slug} className="mb-4">
                <Link
                  to={`/tutorial/${language}/topic/${mainTopicItem.slug}`}
                  className={`block py-4 px-4 font-bold transition-colors rounded-lg text-lg text-center capitalize ${
                    (isMainTopicPage && mainTopicItem.slug === topic) 
                      ? 'bg-amber-800 text-white' 
                      : 'bg-amber-600 text-white hover:bg-amber-700'
                  }`}
                >
                  {mainTopicItem.name}
                </Link>
                {mainTopicItem.subtopics && (
                  <ul className="mt-2 ml-2 space-y-1">
                    {mainTopicItem.subtopics.map((sub) => (
                      <li key={sub.slug}>
                        <Link 
                          to={`/tutorial/${language}/subtopic/${mainTopicItem.slug}/${sub.slug}`}
                          className={`block py-3 px-4 transition-colors border-l-4 rounded-r-lg capitalize ${
                            (isSubtopicPage && mainTopicItem.slug === mainTopic && sub.slug === subtopic)
                              ? 'bg-amber-100 text-amber-900 border-amber-500' 
                              : 'text-gray-700 hover:bg-amber-100 hover:text-amber-900 border-transparent hover:border-amber-500'
                          }`}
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

      {/* Main Content */}
      <main className="ml-80 min-h-[calc(100vh-5rem)]">
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 rounded-lg m-6 p-6">
            <p className="text-red-800 text-lg font-medium">{error}</p>
          </div>
        )}
        <div 
          className="tutorial-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </main>
    </div>
  );   
}