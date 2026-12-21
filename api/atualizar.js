export default async function handler(req, res) {
  if (req.method !== "POST" && req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY não configurada na Vercel" });
  }

  const espaco = (req.body?.espaco || req.query?.espaco || "engenharia").toString();

  try {
    const prompt = [
      `Gere uma atualização JSON concisa para o espaço "${espaco}" da Central Pessoal de Inteligência.`,
      "Retorne apenas JSON válido com as chaves: atualizado_em, manchete, sintese, itens.",
      "Cada item deve ter: titulo, natureza, fonte, data, resumo, area."
    ].join(" ");

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      }
    );

    if (!response.ok) {
      const details = await response.text();
      return res.status(502).json({ error: "Falha na Gemini API", details });
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(rawText);

    return res.status(200).json({ ok: true, espaco, data: parsed });
  } catch (err) {
    return res.status(500).json({ error: "Erro interno ao atualizar", details: String(err) });
  }
}
