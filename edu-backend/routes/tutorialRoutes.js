import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import Tutorial from "../models/Tutorial.js";
import TOPICS_WITH_SUBTOPICS from "../topics.js";

dotenv.config();
const router = express.Router();

// Initialize OpenAI
let client;
try {
  client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  console.log("✅ OpenAI client initialized");
} catch (error) {
  console.error("❌ Failed to initialize OpenAI client:", error);
}

// Add request logging middleware
router.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.url}`);
  next();
});

// Add error handling middleware
router.use((error, req, res, next) => {
  console.error('❌ Route error:', error);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    details: error.message
  });
});

function makeSubtopicPrompt(language, mainTopic, subtopic) {
  return `
You are a professional programming tutorial author.
Write a comprehensive HTML tutorial on "${subtopic}" in ${language} as part of the "${mainTopic}" section.

Create detailed content including:

INTRODUCTION:
- 2-3 rich paragraphs explaining the subtopic
- Clear context about how it relates to "${mainTopic}"

MAIN CONTENT:
- 5-6 essential bullet points with detailed explanations
- Key concepts and their importance
- 3-4 practical code examples with:
  * Complete code implementation
  * Expected output
  * Step-by-step explanation of how it works

PRACTICAL APPLICATIONS:
- Real-world use cases
- Common scenarios where this knowledge is applied

BEST PRACTICES & NOTES:
- Important considerations and tips
- Common pitfalls to avoid
- Performance optimization suggestions
- Security considerations if applicable

IMPORTANT: Format the response in clean, semantic HTML with these specific styles:

- Use proper heading hierarchy: h1 for main title, h2 for major sections, h3 for subsections
- Make all headings bold with appropriate colors and sizes
- For code examples: use <pre><code> with light gray background (#f8f9fa), black text, and subtle border
- Use proper spacing with margin and padding
- Make section titles stand out with different colors and font weights
- Ensure good contrast between text and background
- Use bullet points and numbered lists where appropriate
- Add notes and warnings in highlighted containers

Return only the HTML content without any additional explanations.
`;
}

function makeMainTopicPrompt(language, topic, subtopics) {
  return `
You are a professional programming tutorial author.
Write a comprehensive HTML tutorial on "${topic}" in ${language}.

Create detailed content including:

INTRODUCTION:
- 2-3 rich paragraphs explaining the main topic
- Overview of its importance in ${language}

CORE CONCEPTS:
- 5-6 essential bullet points with detailed explanations
- Key principles and fundamentals

PRACTICAL EXAMPLES:
- 3-4 complete code examples with:
  * Full implementation
  * Expected output
  * Detailed explanation of each step

SUBTOPICS OVERVIEW:
${subtopics.map(s => `- ${s.name}: Brief introduction and key points`).join("\n")}

BEST PRACTICES:
- Important guidelines and recommendations
- Common mistakes to avoid
- Performance and efficiency tips

IMPORTANT: Format the response in clean, semantic HTML with these specific styles:

- Use proper heading hierarchy: h1 for main title, h2 for major sections, h3 for subsections
- Make all headings bold with appropriate colors and sizes
- For code examples: use <pre><code> with light gray background (#f8f9fa), black text, and subtle border
- Use proper spacing with margin and padding
- Make section titles stand out with different colors and font weights
- Ensure good contrast between text and background
- Use bullet points and numbered lists where appropriate
- Add notes and warnings in highlighted containers

Return only the HTML content without any additional explanations.
`;
}

// Quick endpoint to test if server is working
router.get("/test", (req, res) => {
  res.json({ 
    success: true, 
    message: "Tutorials API is working",
    timestamp: new Date().toISOString()
  });
});

// Get topics structure for sidebar
router.get("/:language/topics", async (req, res) => {
  const { language } = req.params;
  
  try {
    const topics = Object.values(TOPICS_WITH_SUBTOPICS).map(topicData => ({
      name: topicData.name,
      slug: topicData.slug,
      subtopics: topicData.subtopics || []
    }));

    res.json({
      success: true,
      topics
    });
  } catch (error) {
    console.error("❌ Error getting topics:", error);
    res.status(500).json({
      success: false,
      error: "Failed to get topics structure"
    });
  }
});

// Generate content for individual subtopic
router.get("/:language/subtopic/:mainTopic/:subtopic", async (req, res) => {
  const { language, mainTopic, subtopic } = req.params;
  console.log(`🔍 Generating subtopic: ${subtopic} under ${mainTopic} for ${language}`);
  
  try {
    if (!client) {
      return res.status(500).json({ 
        success: false,
        error: "OpenAI client not initialized" 
      });
    }

    const subtopicId = `subtopic-${mainTopic}-${subtopic}`;
    let subtopicDoc = await Tutorial.findOne({ 
      language, 
      topic: subtopicId 
    });

    if (!subtopicDoc) {
      console.log(`🔄 Generating new subtopic content for: ${subtopic}`);
      
      const prompt = makeSubtopicPrompt(language, mainTopic, subtopic);
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 3500,
        temperature: 0.7,
      });
      
      const subtopicContent = response.choices[0].message.content;
      
      const content = `
        <div class="tutorial-content bg-yellow-50 text-gray-900 min-h-screen">
          <div class="max-w-6xl mx-auto px-6 py-6">
            <nav class="mb-6">
              <a href="/tutorial/${language}" class="text-amber-800 hover:text-amber-900 font-semibold text-lg">
                ← Back to ${language.toUpperCase()} Documentation
              </a>
            </nav>
            <div class="bg-white rounded-lg p-8 shadow-lg border border-amber-200">
              <h1 class="text-4xl font-bold text-amber-900 mb-4 capitalize">${subtopic}</h1>
              <p class="text-gray-700 text-xl mb-8">Part of: <span class="font-semibold text-amber-800">${mainTopic}</span></p>
              ${subtopicContent}
            </div>
          </div>
        </div>
      `;
      
      subtopicDoc = new Tutorial({ 
        language, 
        topic: subtopicId,
        content 
      });
      await subtopicDoc.save();
      console.log(`✅ Subtopic content generated and saved: ${subtopic}`);
    }

    res.json({ 
      success: true,
      content: subtopicDoc.content
    });
  } catch (error) {
    console.error("❌ Error generating subtopic:", error);
    res.status(500).json({ 
      success: false,
      error: "Failed to generate subtopic content",
      details: error.message 
    });
  }
});

// Get specific main topic content
router.get("/:language/topic/:topic", async (req, res) => {
  const { language, topic } = req.params;
  console.log(`🔍 Fetching main topic: ${topic} for ${language}`);
  
  try {
    if (!client) {
      return res.status(500).json({ 
        success: false,
        error: "OpenAI client not initialized" 
      });
    }

    let topicDoc = await Tutorial.findOne({ language, topic: `topic-${topic}` });

    if (!topicDoc) {
      console.log(`🔄 Generating new main topic content for: ${topic}`);
      
      const topicData = TOPICS_WITH_SUBTOPICS[topic];
      if (!topicData) {
        return res.status(404).json({ 
          success: false,
          error: "Topic not found" 
        });
      }

      const prompt = makeMainTopicPrompt(language, topicData.name, topicData.subtopics);
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 3500,
        temperature: 0.7,
      });
      
      const topicContent = response.choices[0].message.content;
      
      const sidebarNav = Object.entries(TOPICS_WITH_SUBTOPICS)
        .map(([topicSlug, { name, subtopics }]) => {
          const subLinks = subtopics
            .map(sub => `
              <li>
                <a href="/tutorial/${language}/subtopic/${topicSlug}/${sub.slug}" 
                   class="block py-3 px-4 text-gray-700 hover:bg-amber-100 hover:text-amber-900 transition-colors border-l-4 border-transparent hover:border-amber-500">
                  ${sub.name}
                </a>
              </li>
            `).join("");
          return `
            <li class="mb-4">
              <a href="/tutorial/${language}/topic/${topicSlug}" 
                 class="block py-4 px-4 ${topicSlug === topic ? 'bg-amber-800 text-white' : 'bg-amber-600 text-white hover:bg-amber-700'} font-bold transition-colors rounded-lg text-lg">
                ${name}
              </a>
              <ul class="mt-2 ml-2">
                ${subLinks}
              </ul>
            </li>
          `;
        })
        .join("");

      const content = `
        <div class="min-h-screen bg-yellow-50">
          <nav class="w-80 bg-white shadow-2xl h-[calc(100vh-5rem)] overflow-y-auto fixed left-0 top-20 border-r-4 border-amber-500 z-40">
            <div class="p-6">
              <h2 class="text-3xl font-bold text-amber-900 mb-8 border-b-4 border-amber-500 pb-4">
                ${language.toUpperCase()} Docs
              </h2>
              <ul class="space-y-2">
                ${sidebarNav}
              </ul>
            </div>
          </nav>
          <main class="ml-80 p-6">
            <div class="max-w-5xl mx-auto">
              <section class="bg-white rounded-lg p-8 shadow-lg border border-amber-200">
                <h1 class="text-4xl font-bold text-amber-900 mb-6 capitalize">${topicData.name}</h1>
                ${topicContent}
                <div class="mt-10 p-6 bg-amber-100 rounded-lg border border-amber-300">
                  <h3 class="text-2xl font-semibold text-amber-900 mb-4">Explore Subtopics:</h3>
                  <div class="grid grid-cols-2 gap-4">
                    ${topicData.subtopics.map(sub => `
                      <a href="/tutorial/${language}/subtopic/${topic}/${sub.slug}" 
                         class="block py-4 px-6 bg-white text-amber-800 hover:bg-amber-200 border-2 border-amber-400 rounded-lg transition-colors text-lg font-medium text-center">
                        ${sub.name}
                      </a>
                    `).join('')}
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      `;
      
      topicDoc = new Tutorial({ 
        language, 
        topic: `topic-${topic}`,
        content 
      });
      await topicDoc.save();
      console.log(`✅ Main topic content generated and saved: ${topic}`);
    }

    res.json({ 
      success: true,
      content: topicDoc.content
    });
  } catch (error) {
    console.error("❌ Error generating main topic:", error);
    res.status(500).json({ 
      success: false,
      error: "Failed to generate main topic content",
      details: error.message 
    });
  }
});

// Get full tutorial with all content
router.get("/:language", async (req, res) => {
  const { language } = req.params;
  console.log(`🔍 Fetching full tutorial for: ${language}`);
  
  try {
    if (!client) {
      console.error("❌ OpenAI client not initialized");
      return res.status(500).json({ 
        success: false,
        error: "OpenAI API not configured. Please check your API key." 
      });
    }

    let fullTutorial = await Tutorial.findOne({ language, topic: "full" });

    if (fullTutorial) {
      console.log(`✅ Found existing tutorial for ${language}`);
      return res.json({ 
        success: true,
        content: fullTutorial.content,
        fromCache: true
      });
    }

    console.log(`🔄 No tutorial found, generating new one for ${language}...`);
    
    const sidebarNav = Object.entries(TOPICS_WITH_SUBTOPICS)
      .map(([topicSlug, { name, subtopics }]) => {
        const subLinks = subtopics
          .map(sub => `
            <li>
              <a href="/tutorial/${language}/subtopic/${topicSlug}/${sub.slug}" 
                 class="block py-3 px-4 text-gray-700 hover:bg-amber-100 hover:text-amber-900 transition-colors border-l-4 border-transparent hover:border-amber-500">
                ${sub.name}
              </a>
            </li>
          `).join("");
        return `
          <li class="mb-4">
            <a href="/tutorial/${language}/topic/${topicSlug}" 
               class="block py-4 px-4 bg-amber-600 text-white font-bold hover:bg-amber-700 transition-colors rounded-lg text-lg">
              ${name}
            </a>
            <ul class="mt-2 ml-2">
              ${subLinks}
            </ul>
          </li>
        `;
      })
      .join("");

    let contentHTML = `
      <div class="min-h-screen bg-yellow-50">
        <nav class="w-80 bg-white shadow-2xl h-[calc(100vh-5rem)] overflow-y-auto fixed left-0 top-20 border-r-4 border-amber-500 z-40">
          <div class="p-6">
            <h2 class="text-3xl font-bold text-amber-900 mb-8 border-b-4 border-amber-500 pb-4">
              ${language.toUpperCase()} Docs
            </h2>
            <ul class="space-y-2">
              ${sidebarNav}
            </ul>
          </div>
        </nav>
        <main class="ml-80 p-6">
          <div class="max-w-5xl mx-auto">
    `;

    for (const [topicSlug, { name, subtopics }] of Object.entries(TOPICS_WITH_SUBTOPICS)) {
      console.log(`📝 Generating content for: ${name}`);
      
      try {
        const prompt = makeMainTopicPrompt(language, name, subtopics);
        console.log(`🤖 Sending request to OpenAI for: ${name}`);
        
        const response = await client.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 3000,
          temperature: 0.7,
        });
        
        const topicContent = response.choices[0].message.content;
        console.log(`✅ Generated content for: ${name} (${topicContent.length} chars)`);
        
        contentHTML += `
          <section id="${topicSlug}" class="mb-16 bg-white rounded-lg p-8 shadow-lg border border-amber-200">
            <h1 class="text-4xl font-bold text-amber-900 mb-6 capitalize">${name}</h1>
            ${topicContent}
            <div class="mt-10 p-6 bg-amber-100 rounded-lg border border-amber-300">
              <h3 class="text-2xl font-semibold text-amber-900 mb-4">Explore Subtopics:</h3>
              <div class="grid grid-cols-2 gap-4">
                ${subtopics.map(sub => `
                  <a href="/tutorial/${language}/subtopic/${topicSlug}/${sub.slug}" 
                     class="block py-4 px-6 bg-white text-amber-800 hover:bg-amber-200 border-2 border-amber-400 rounded-lg transition-colors text-lg font-medium text-center capitalize">
                    ${sub.name}
                  </a>
                `).join('')}
              </div>
            </div>
          </section>
        `;
        
        await new Promise(r => setTimeout(r, 2500));
        
      } catch (topicError) {
        console.error(`❌ Error generating topic ${name}:`, topicError);
        contentHTML += `
          <section id="${topicSlug}" class="mb-16 bg-white rounded-lg p-8 shadow-lg border border-amber-200">
            <h1 class="text-4xl font-bold text-amber-900 mb-6 capitalize">${name}</h1>
            <div class="bg-red-50 border-l-4 border-red-500 p-6 rounded">
              <p class="text-red-700 text-lg">Content generation failed. Please try refreshing the page.</p>
              <p class="text-red-600 text-sm mt-2">Error: ${topicError.message}</p>
            </div>
          </section>
        `;
      }
    }

    contentHTML += `</div></main></div>`;
    
    try {
      fullTutorial = new Tutorial({ 
        language, 
        topic: "full", 
        content: contentHTML 
      });
      await fullTutorial.save();
      console.log(`✅ Tutorial saved to database for ${language}`);
    } catch (saveError) {
      console.error("❌ Error saving tutorial:", saveError);
      return res.status(500).json({ 
        success: false,
        error: "Failed to save tutorial to database" 
      });
    }

    res.json({ 
      success: true,
      content: fullTutorial.content,
      fromCache: false,
      message: "Tutorial generated successfully"
    });
    
  } catch (error) {
    console.error("❌ Error in main endpoint:", error);
    res.status(500).json({ 
      success: false,
      error: "Failed to generate tutorial",
      details: error.message 
    });
  }
});

// Force clear cache and regenerate
router.get("/:language/clear", async (req, res) => {
  const { language } = req.params;
  
  try {
    // Delete all tutorials for this language
    const result = await Tutorial.deleteMany({ language });
    
    console.log(`🗑️ Cleared ${result.deletedCount} tutorials for ${language}`);
    
    res.json({
      success: true,
      message: `Cleared ${result.deletedCount} tutorials for ${language}`,
      cleared: result.deletedCount
    });
  } catch (error) {
    console.error("❌ Error clearing tutorials:", error);
    res.status(500).json({
      success: false,
      error: "Failed to clear tutorials"
    });
  }
});

// Test OpenAI endpoint
router.get("/test/openai", async (req, res) => {
  try {
    if (!client) {
      return res.status(500).json({ 
        success: false, 
        error: "OpenAI client not initialized" 
      });
    }
    
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "Say 'Hello World' in Python with a brief explanation" }],
      max_tokens: 150,
    });
    
    res.json({ 
      success: true, 
      message: response.choices[0].message.content
    });
  } catch (error) {
    console.error("OpenAI test error:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

export default router;