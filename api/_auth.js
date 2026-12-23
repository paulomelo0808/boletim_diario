import crypto from 'node:crypto';
const assina = t => crypto.createHmac('sha256', process.env.SESSION_SECRET).update(t).digest('base64url');
export const permitido = email => (process.env.EMAIL_PERMITIDO || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean).includes(String(email).toLowerCase());
export function criarSessao(email) {
  const dados = Buffer.from(JSON.stringify({ email, expira: Date.now() + 30 * 864e5 })).toString('base64url');
  return `${dados}.${assina(dados)}`;
}
export function logado(req) {
  try {
    const valor = (req.headers.cookie || '').match(/(?:^|;\s*)bd_sessao=([^;]+)/)?.[1];
    const [dados, firma] = valor.split('.');
    const certa = assina(dados);
    if (firma.length !== certa.length || !crypto.timingSafeEqual(Buffer.from(firma), Buffer.from(certa))) return false;
    const s = JSON.parse(Buffer.from(dados, 'base64url'));
    return s.expira > Date.now() && permitido(s.email);
  } catch { return false; }
}