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

const chave = () => crypto.createHash('sha256').update(process.env.SESSION_SECRET).digest();
export function cifrar(texto) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', chave(), iv);
  const d = Buffer.concat([c.update(texto, 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), d]).toString('base64url');
}
export function decifrar(valor) {
  const b = Buffer.from(valor, 'base64url');
  const d = crypto.createDecipheriv('aes-256-gcm', chave(), b.subarray(0, 12), { authTagLength: 16 });
  d.setAuthTag(b.subarray(12, 28));
  return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
}
export const lerCookie = (req, nome) => (req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${nome}=([^;]+)`))?.[1];