import { logado } from './_auth.js';
const AREAS = {
  engenharia: { 'IA':'inteligência artificial', 'Hardware':'semicondutores OR processadores', 'Software':'engenharia de software', 'Segurança':'cibersegurança', 'Redes':'redes 5G OR redes de computadores', 'Nuvem':'computação em nuvem', 'Embarcados':'sistemas embarcados OR ESP32 OR IoT', 'Robótica':'robótica automação', 'Dados':'banco de dados', 'Quântica':'computação quântica' },
  geo: { 'SIG':'geoprocessamento OR QGIS OR ArcGIS', 'Sensoriamento remoto':'sensoriamento remoto', 'Satélites':'satélite observação da Terra', 'Drones e 3D':'drone fotogrametria', 'IA geoespacial':'inteligência artificial geoespacial', 'Plataformas':'Google Earth Engine OR MapBiomas', 'Ambiental':'monitoramento ambiental satélite', 'Brasil':'INPE OR IBGE geotecnologia', 'Pesquisa':'pesquisa geotecnologias universidade' }
};
const limpa = (s = '') => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const tag = (x, t) => limpa(x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`))?.[1]);

async function buscar([area, termo], periodo = '3d') {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(`${termo} when:${periodo}`)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;
  const r = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!r.ok) return [];
  return (await r.text()).split('<item>').slice(1, 4).map(x => ({
    area, titulo: tag(x, 'title'), url: tag(x, 'link'), fonte: tag(x, 'source'), data: tag(x, 'pubDate')
  }));
}

async function sintetizar(itens) {
  if (!process.env.GEMINI_API_KEY) return '';
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
      method: 'POST', signal: AbortSignal.timeout(8000),
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'Resuma em português, em até 4 frases, os temas destas manchetes. Use somente o que está nelas:\n' + itens.map(i => i.titulo).join('\n') }] }] })
    });
    const d = await r.json();
    return d.candidates?.[0]?.content?.parts?.[0]?.text || '';
  } catch { return ''; }
}

export default async function handler(req, res) {
  if (!logado(req)) return res.status(401).json({ error: 'Faça login' });
  const artista = String(req.query.artista || '').replace(/"/g, '').slice(0, 80);
  if (artista) {
    const itens = await buscar([artista, `"${artista}" (música OR álbum OR show OR turnê)`], '30d').catch(() => null);
    if (!itens) return res.status(502).json({ error: 'Fonte indisponível' });
    res.setHeader('Cache-Control', 'private, max-age=10800');
    return res.status(200).json({ itens });
  }
  const areas = AREAS[req.query.espaco === 'geo' ? 'geo' : 'engenharia'];
  const lotes = await Promise.allSettled(Object.entries(areas).map(buscar));
  const vistos = new Set();
  const itens = lotes.flatMap(l => l.value || [])
    .filter(i => i.titulo && !vistos.has(i.titulo) && vistos.add(i.titulo))
    .sort((a, b) => new Date(b.data) - new Date(a.data));
  if (!itens.length) return res.status(502).json({ error: 'Nenhuma fonte respondeu' });
  res.setHeader('Cache-Control', 'private, max-age=10800');
  res.status(200).json({ sintese: await sintetizar(itens), itens, atualizado: new Date().toISOString() });
}
