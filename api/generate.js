const { OpenAI } = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports = async (req, res) => {
  // Разрешаем запросы только методом POST
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { 
          role: "system", 
          content: "You are a professional SEO agent. Identify search intent (informational/commercial/transactional), generate a high-CTR SEO title, meta description, and social hooks for LinkedIn and X. Return ONLY a JSON object." 
        },
        { role: "user", content: `Analyze this: ${url}` }
      ],
      response_format: { type: "json_object" }
    });

    res.status(200).json(JSON.parse(completion.choices[0].message.content));
  } catch (error) {
    res.status(500).json({ error: "AI Error: " + error.message });
  }
};
