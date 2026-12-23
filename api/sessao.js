import crypto from 'node:crypto';
import { criarSessao, logado, permitido, cifrar, decifrar, lerCookie } from './_auth.js';
const cookie = (nome, v, idade) => `${nome}=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${idade}`;
const ESCOPOS = 'openid email ' + ['calendar.readonly', 'gmail.readonly', 'drive.metadata.readonly'].map(s => 'https://www.googleapis.com/auth/' + s).join(' ');
const trocar = dados => fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET, ...dados }) });
const ir = (res, url, cookies) => { res.setHeader('Set-Cookie', cookies); res.setHeader('Location', url); return res.status(302).end(); };

export default async function handler(req, res) {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, SESSION_SECRET, EMAIL_PERMITIDO } = process.env;
  res.setHeader('Cache-Control', 'no-store');
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !SESSION_SECRET || !EMAIL_PERMITIDO) return res.status(500).json({ error: 'Faltam variáveis de login na Vercel' });
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', [cookie('bd_sessao', '', 0), cookie('bd_google', '', 0)]); return res.status(200).json({ ok: true }); }
  if (req.method !== 'GET') return res.status(405).end();
  const redirect_uri = `https://${req.headers.host}/api/sessao`;
  const { acao, code, state, error } = req.query;

  if (acao === 'entrar') {
    const estado = crypto.randomBytes(16).toString('hex');
    return ir(res, 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: GOOGLE_CLIENT_ID, redirect_uri, response_type: 'code', scope: ESCOPOS, access_type: 'offline', prompt: 'consent', state: estado }), cookie('bd_estado', estado, 600));
  }
  if (error) return ir(res, '/', cookie('bd_estado', '', 0));
  if (code) {
    if (!state || state !== lerCookie(req, 'bd_estado')) return res.status(400).json({ error: 'Login expirado. Volte ao site e tente de novo.' });
    const r = await trocar({ code, redirect_uri, grant_type: 'authorization_code' });
    if (!r.ok) return res.status(502).json({ error: 'O Google recusou o login. Confira o Client Secret.' });
    const t = await r.json();
    // O id_token veio direto do Google por HTTPS, então basta ler o conteúdo.
    const u = JSON.parse(Buffer.from(t.id_token.split('.')[1], 'base64url'));
    if (u.aud !== GOOGLE_CLIENT_ID || !u.email_verified || !permitido(u.email)) return res.status(403).json({ error: 'Conta não autorizada' });
    return ir(res, '/', [cookie('bd_sessao', criarSessao(u.email), 30 * 86400), cookie('bd_google', cifrar(t.refresh_token), 30 * 86400), cookie('bd_estado', '', 0)]);
  }
  if (acao === 'token') {
    if (!logado(req)) return res.status(401).json({ error: 'Faça login' });
    try {
      const r = await trocar({ grant_type: 'refresh_token', refresh_token: decifrar(lerCookie(req, 'bd_google')) });
      if (!r.ok) throw new Error();
      return res.status(200).json({ token: (await r.json()).access_token });
    } catch { return res.status(401).json({ error: 'Autorização do Google expirou' }); }
  }
  res.status(200).json({ logado: logado(req), clientId: GOOGLE_CLIENT_ID });
}