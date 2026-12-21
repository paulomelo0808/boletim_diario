export default async function handler(req, res) {
  const authHeader = req.headers.authorization;
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const baseUrl = `https://${req.headers.host}`;
  const espaços = ["engenharia", "geotecnologias", "musicas", "painel"];

  const resultados = await Promise.all(
    espaços.map(async (espaco) => {
      const r = await fetch(`${baseUrl}/api/atualizar?espaco=${encodeURIComponent(espaco)}`);
      return { espaco, status: r.status };
    })
  );

  return res.status(200).json({ ok: true, executado_em: new Date().toISOString(), resultados });
}
