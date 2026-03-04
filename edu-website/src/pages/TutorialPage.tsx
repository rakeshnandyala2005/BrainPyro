import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const TutorialPage: React.FC = () => {
  const { language } = useParams<{ language: string }>();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTutorial = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/tutorials/${language}`);
        const data = await res.json();

        if (data.error) setError(data.error);
        else setContent(data.content);
      } catch (err) {
        setError("Error loading tutorial.");
      } finally {
        setLoading(false);
      }
    };
    fetchTutorial();
  }, [language]);

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="animate-pulse text-xl text-gray-700">
          ⏳ Generating {language} tutorial...
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-red-500 font-semibold">
          ❌ Failed to load tutorial: {error}
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-white text-black px-6 py-10">
      <h1 className="text-4xl font-bold mb-6 text-center">
        {language?.toUpperCase()} Tutorial
      </h1>

      <article
        className="prose prose-lg max-w-4xl mx-auto prose-pre:bg-gray-900 prose-pre:text-white prose-pre:p-4 prose-pre:rounded-lg"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

export default TutorialPage;
