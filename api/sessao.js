import { criarSessao, logado, permitido } from './_auth.js';
const cookie = (v, idade) => `bd_sessao=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${idade}`;
export default async function handler(req, res) {
  const { GOOGLE_CLIENT_ID, SESSION_SECRET, EMAIL_PERMITIDO } = process.env;
  res.setHeader('Cache-Control', 'no-store');
  if (!GOOGLE_CLIENT_ID || !SESSION_SECRET || !EMAIL_PERMITIDO) return res.status(500).json({ error: 'Faltam variáveis de login na Vercel' });
  if (req.method === 'GET') return res.status(200).json({ logado: logado(req), clientId: GOOGLE_CLIENT_ID });
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', cookie('', 0)); return res.status(200).json({ ok: true }); }
  if (req.method !== 'POST') return res.status(405).end();
  const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(req.body?.credential || ''));
  const u = r.ok ? await r.json() : {};
  const valido = u.aud === GOOGLE_CLIENT_ID && ['accounts.google.com', 'https://accounts.google.com'].includes(u.iss) && String(u.email_verified) === 'true';
  if (!valido || !permitido(u.email)) return res.status(403).json({ error: 'Conta não autorizada' });
  res.setHeader('Set-Cookie', cookie(criarSessao(u.email), 30 * 86400));
  res.status(200).json({ ok: true });
}