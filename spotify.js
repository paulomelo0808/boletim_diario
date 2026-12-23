// Aba Músicas: somente artistas seguidos no Spotify. Carregar depois de live.js.
const SP_REDIRECT = location.origin + '/';
const DOZE_H = 12 * 3600e3;
let sp = ler('bd_sp', null), spDados = ler('bd_sp_dados', { quando: 0, artistas: [], lancamentos: [], noticias: [] });
let spStatus = '', spAba = 'lancamentos', spOcupado = false, spTentou = false;

async function spEntrar() {
  const id = document.getElementById('spClient')?.value.trim() || ler('bd_sp_client', '');
  if (!id) return showToast('Informe o Client ID do Spotify.');
  gravar('bd_sp_client', id);
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const verifier = Array.from(crypto.getRandomValues(new Uint8Array(64)), b => abc[b % abc.length]).join('');
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  const challenge = btoa(String.fromCharCode(...new Uint8Array(hash))).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const estado = crypto.randomUUID();
  sessionStorage.setItem('sp_pkce', JSON.stringify({ verifier, estado }));
  location.href = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({ client_id: id, response_type: 'code', redirect_uri: SP_REDIRECT, scope: 'user-follow-read', state: estado, code_challenge_method: 'S256', code_challenge: challenge });
}
async function spToken(dados) {
  const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', body: new URLSearchParams({ client_id: ler('bd_sp_client', ''), ...dados }) });
  if (!r.ok) { sp = null; gravar('bd_sp', null); throw new Error('Conecte o Spotify novamente.'); }
  const t = await r.json();
  sp = { acesso: t.access_token, renova: t.refresh_token || sp?.renova, expira: Date.now() + (t.expires_in - 60) * 1000 };
  gravar('bd_sp', sp);
}
async function spApi(caminho, tentativa = 0) {
  if (Date.now() > sp.expira) await spToken({ grant_type: 'refresh_token', refresh_token: sp.renova });
  const r = await fetch('https://api.spotify.com/v1' + caminho, { headers: { Authorization: 'Bearer ' + sp.acesso } });
  if (r.status === 429) {
    const espera = Number(r.headers.get('Retry-After')) || 5;
    if (tentativa < 3 && espera <= 60) { await new Promise(ok => setTimeout(ok, espera * 1000)); return spApi(caminho, tentativa + 1); }
    throw new Error('Limite do Spotify atingido. Tente mais tarde.');
  }
  if (!r.ok) throw new Error('Spotify ' + r.status);
  return r.json();
}
async function spSincronizar() {
  if (spOcupado || !sp) return;
  spOcupado = true; spTentou = true;
  const avisa = t => { spStatus = t; if (state.activeSpace === 'musicas') render(); };
  try {
    avisa('Buscando artistas seguidos…');
    const artistas = [];
    let depois = '';
    do {
      const p = (await spApi(`/me/following?type=artist&limit=50${depois ? '&after=' + depois : ''}`)).artists;
      artistas.push(...p.items.map(a => ({ id: a.id, nome: a.name })));
      depois = p.cursors?.after;
    } while (depois);
    const lanc = new Map(), noticias = [];
    for (const [i, a] of artistas.entries()) {
      avisa(`Sincronizando ${i + 1} de ${artistas.length}: ${a.nome}`);
      for (const grupo of ['album', 'single']) {
        const d = await spApi(`/artists/${a.id}/albums?include_groups=${grupo}&limit=10`);
        d.items.forEach(x => lanc.set(x.id, { titulo: x.name, artista: a.nome, tipo: grupo === 'album' ? 'Álbum' : 'Single/EP', data: x.release_date, capa: x.images[1]?.url || x.images[0]?.url, url: x.external_urls.spotify }));
      }
      try {
        const r = await fetch('/api/noticias?artista=' + encodeURIComponent(a.nome));
        if (r.ok) noticias.push(...(await r.json()).itens);
      } catch {}
    }
    spDados = {
      quando: Date.now(), artistas,
      lancamentos: [...lanc.values()].sort((a, b) => b.data.localeCompare(a.data)).slice(0, 80),
      noticias: noticias.sort((a, b) => new Date(b.data) - new Date(a.data)).slice(0, 60)
    };
    gravar('bd_sp_dados', spDados);
    avisa('');
  } catch (e) { avisa(e.message); }
  spOcupado = false;
}
function spSair() {
  sp = null; spDados = { quando: 0, artistas: [], lancamentos: [], noticias: [] };
  gravar('bd_sp', null); gravar('bd_sp_dados', spDados); render();
}
function renderMusicas() {
  if (!sp) return `<section class="space-y-4">${titulo('Músicas', botao('Conectar Spotify', 'spEntrar()'))}
    <input id="spClient" value="${escapeAttr(ler('bd_sp_client', ''))}" placeholder="Client ID do Spotify" class="w-full px-3 py-2 rounded-xl bg-bgDeep border border-borderSubtle text-xs">${meta(spStatus)}</section>`;
  if (!spTentou && Date.now() - spDados.quando > DOZE_H) setTimeout(spSincronizar);
  const data = d => d.split('-').reverse().join('/');
  const lista = spAba === 'noticias'
    ? spDados.noticias.map(n => card(meta(`${n.area} · ${n.fonte} · ${dia(n.data)}`) + link(n.url, n.titulo)))
    : spDados.lancamentos.map(r => card(`<div class="flex gap-3"><img src="${href(r.capa)}" alt="" class="w-16 h-16 rounded-lg"><div>${link(r.url, r.titulo)}${meta(`${r.artista} · ${r.tipo} · ${data(r.data)}`)}</div></div>`));
  return `<section class="space-y-4">
    ${titulo('Músicas', botao('Sincronizar', 'spSincronizar()') + botao('Sair', 'spSair()'))}
    ${meta(spStatus || `${spDados.artistas.length} artistas seguidos · fonte dos lançamentos: Spotify`)}
    <div class="flex gap-2">${botao('Lançamentos', "spAba='lancamentos';render()")}${botao('Notícias', "spAba='noticias';render()")}</div>
    ${lista.join('') || meta('Nada por aqui ainda.')}
  </section>`;
}
(async () => {
  const q = new URLSearchParams(location.search), pk = JSON.parse(sessionStorage.getItem('sp_pkce') || 'null');
  if (pk && q.get('state') === pk.estado) {
    sessionStorage.removeItem('sp_pkce');
    history.replaceState(null, '', location.pathname);
    state.activeSpace = 'musicas'; updateSpacePills();
    if (q.get('code')) try { await spToken({ grant_type: 'authorization_code', code: q.get('code'), redirect_uri: SP_REDIRECT, code_verifier: pk.verifier }); } catch (e) { spStatus = e.message; }
  }
  render();
})();