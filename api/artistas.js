const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export default async function handler(req, res) {
  const nome = String(req.query.nome || '').slice(0, 80);
  if (!nome) return res.status(400).json({ error: 'Informe o nome' });
  const r = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(nome)}&entity=album&attribute=artistTerm&country=BR&limit=100`);
  if (!r.ok) return res.status(502).json({ error: 'iTunes indisponível' });
  const lancamentos = (await r.json()).results
    .filter(a => norm(a.artistName).includes(norm(nome)))
    .map(a => ({ id: String(a.collectionId), titulo: a.collectionName, artista: a.artistName, data: a.releaseDate, capa: a.artworkUrl100, url: a.collectionViewUrl }))
    .sort((a, b) => new Date(b.data) - new Date(a.data)).slice(0, 15);
  res.setHeader('Cache-Control', 's-maxage=43200, stale-while-revalidate=86400');
  res.status(200).json({ lancamentos });
}
