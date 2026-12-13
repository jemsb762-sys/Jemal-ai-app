export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const { messages = [], provider = "groq", model, baseUrl, apiKey } = req.body || {};
    const key = provider === "openai" ? (process.env.OPENAI_API_KEY || apiKey) : (process.env.GROQ_API_KEY || apiKey);
    if (!key) return res.status(400).json({ error: "API key missing. Add one in Settings or Vercel Environment Variables." });
    const endpoint = baseUrl || (provider === "openai" ? "https://api.openai.com/v1/chat/completions" : "https://api.groq.com/openai/v1/chat/completions");
    const chosenModel = model || (provider === "openai" ? "gpt-4o-mini" : "llama-3.3-70b-versatile");
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: chosenModel, messages: [{ role: "system", content: "You are JEMAL AI, a helpful all-in-one assistant. Respond in the user's language and be clear and accurate." }, ...messages], temperature: 0.7 })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: data?.error?.message || "AI provider request failed." });
    return res.status(200).json({ reply: data.choices?.[0]?.message?.content || "No response returned." });
  } catch (e) {
    return res.status(500).json({ error: e.message || "Server error" });
  }
}
