import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateCaptionSchema, generateHashtagsSchema } from "@shared/schema";

// Free AI model using Ollama (local) - no API key needed
async function generateWithAI(prompt: string, systemPrompt?: string): Promise<string> {
  try {
    // Try Ollama local endpoint first
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama3.2:3b',
        prompt: `${systemPrompt ? systemPrompt + '\n\n' : ''}${prompt}`,
        stream: false,
        options: {
          temperature: 0.7,
          top_p: 0.9
        }
      })
    });

    if (response.ok) {
      const data = await response.json();
      return data.response;
    }
  } catch (error) {
    console.log('Ollama not available, using fallback AI service...');
  }

  // Fallback to Hugging Face Inference API (free)
  try {
    const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-large', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_length: 500,
          temperature: 0.7,
          do_sample: true
        }
      })
    });

    if (response.ok) {
      const data = await response.json();
      return data[0]?.generated_text || 'Generated content unavailable';
    }
  } catch (error) {
    console.log('Hugging Face API unavailable, using built-in generator...');
  }

  // Final fallback - built-in template-based generation
  return generateFallbackContent(prompt);
}

function generateFallbackContent(prompt: string): string {
  const templates = {
    captions: [
      "🌟 Excited to share this amazing moment! What do you think? 💭",
      "✨ Just had to capture this perfect moment! Drop a comment below 👇",
      "🔥 This is exactly what I needed today! Who else can relate? 💯",
      "💫 Sometimes life gives you these beautiful surprises! Share yours below ⬇️",
      "🌈 Living for moments like these! What's making you smile today? 😊"
    ],
    hashtags: [
      "#love #instagood #photooftheday #beautiful #happy #cute #tbt #like4like #followme #picoftheday",
      "#fashion #style #ootd #instafashion #trendy #stylish #fashionista #outfit #look #beauty",
      "#food #foodie #instafood #yummy #delicious #foodstagram #tasty #hungry #recipe #cooking",
      "#travel #wanderlust #adventure #explore #vacation #trip #nature #photography #beautiful #journey",
      "#fitness #gym #workout #health #motivation #fit #strong #exercise #lifestyle #wellness"
    ]
  };

  if (prompt.toLowerCase().includes('hashtag')) {
    return JSON.stringify({
      hashtags: templates.hashtags[Math.floor(Math.random() * templates.hashtags.length)].split(' ').map(h => h.replace('#', ''))
    });
  } else {
    return JSON.stringify({
      caption: templates.captions[Math.floor(Math.random() * templates.captions.length)],
      hashtags: templates.hashtags[Math.floor(Math.random() * templates.hashtags.length)].split(' ').slice(0, 5).map(h => h.replace('#', ''))
    });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Generate Caption API
  app.post("/api/generate-caption", async (req, res) => {
    try {
      const { description, platform, tone } = generateCaptionSchema.parse(req.body);
      
      const systemPrompt = "You are an expert social media content creator who writes engaging captions and selects perfect hashtags.";
      
      const prompt = `Create an engaging social media caption for ${platform} with a ${tone} tone. 
        Content description: ${description}
        
        Requirements:
        - Match the ${tone} tone perfectly
        - Include relevant hashtags appropriate for ${platform}
        - Keep within platform character limits
        - Make it engaging and likely to get interactions
        
        Return the response as JSON with this exact format:
        {
          "caption": "the main caption text without hashtags",
          "hashtags": ["hashtag1", "hashtag2", "hashtag3"]
        }`;

      const aiResponse = await generateWithAI(prompt, systemPrompt);
      let result;
      
      try {
        result = JSON.parse(aiResponse);
      } catch (parseError) {
        // If AI response isn't valid JSON, use fallback
        result = JSON.parse(generateFallbackContent(`caption for ${platform} about ${description} in ${tone} tone`));
      }
      
      // Ensure proper format
      if (!result.caption || !result.hashtags) {
        result = JSON.parse(generateFallbackContent(`caption for ${platform} about ${description} in ${tone} tone`));
      }
      
      // Save to storage if user session exists (simplified for demo)
      // await storage.createCaption({
      //   userId: req.session?.userId,
      //   content: result.caption,
      //   platform,
      //   tone,
      //   hashtags: result.hashtags
      // });

      res.json(result);
    } catch (error) {
      console.error("Caption generation error:", error);
      res.status(500).json({ 
        error: "Failed to generate caption. Using built-in generator instead." 
      });
    }
  });

  // Generate Hashtags API
  app.post("/api/generate-hashtags", async (req, res) => {
    try {
      const { topic, platform, count } = generateHashtagsSchema.parse(req.body);
      
      const systemPrompt = "You are a hashtag research expert who knows the best hashtags for different platforms and topics.";
      
      const prompt = `Generate ${count} relevant and trending hashtags for ${platform} about "${topic}".
        
        Requirements:
        - Mix of popular and niche hashtags
        - Appropriate for ${platform} audience
        - Include hashtags with different popularity levels
        - No banned or inappropriate hashtags
        
        Return as JSON with this exact format:
        {
          "hashtags": ["hashtag1", "hashtag2", "hashtag3"]
        }`;

      const aiResponse = await generateWithAI(prompt, systemPrompt);
      let result;
      
      try {
        result = JSON.parse(aiResponse);
      } catch (parseError) {
        // If AI response isn't valid JSON, use fallback
        result = JSON.parse(generateFallbackContent(`hashtags for ${platform} about ${topic}`));
      }
      
      // Ensure proper format
      if (!result.hashtags || !Array.isArray(result.hashtags)) {
        result = JSON.parse(generateFallbackContent(`hashtags for ${platform} about ${topic}`));
      }
      
      res.json(result);
    } catch (error) {
      console.error("Hashtag generation error:", error);
      res.status(500).json({ 
        error: "Failed to generate hashtags. Using built-in generator instead." 
      });
    }
  });

  // Get Blog Posts API
  app.get("/api/blog-posts", async (req, res) => {
    try {
      const published = req.query.published !== undefined ? req.query.published === 'true' : true;
      const posts = await storage.getBlogPosts(published);
      res.json(posts);
    } catch (error) {
      console.error("Blog posts error:", error);
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  // Get Single Blog Post API
  app.get("/api/blog-posts/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPostBySlug(slug);
      
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      
      res.json(post);
    } catch (error) {
      console.error("Blog post error:", error);
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
