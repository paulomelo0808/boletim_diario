// Dados reais. Substitui as telas de exemplo do app.js.
const esc = s => escapeHTML(String(s ?? ''));
const href = u => /^https:\/\//.test(u || '') ? escapeAttr(u) : '#';
const dia = d => new Date(d).toLocaleDateString('pt-BR');
const card = c => `<div class="rounded-2xl bg-bgCard border border-borderSubtle p-4 space-y-2">${c}</div>`;
const botao = (txt, acao) => `<button onclick="${acao}" class="px-3.5 py-2 rounded-full bg-bgDeep border border-borderSubtle text-xs font-semibold cursor-pointer">${txt}</button>`;
const link = (u, t) => `<a href="${href(u)}" target="_blank" rel="noopener noreferrer" class="block text-sm text-textPrimary hover:text-iceBlue">${esc(t)}</a>`;
const meta = t => `<p class="text-[11px] text-textMuted">${esc(t)}</p>`;
const titulo = (t, extra = '') => `<div class="flex flex-wrap justify-between items-center gap-2"><h1 class="font-serif text-3xl font-bold">${t}</h1><div class="flex gap-2">${extra}</div></div>`;
const ler = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

// ---------- Notícias ----------
const news = {}, salvos = ler('bd_salvos', {});
let verSalvos = false;
const filtro = {};
async function carregarNoticias(e, forcar) {
  news[e] = { carregando: true };
  try {
    const r = await fetch(`/api/noticias?espaco=${e}`, forcar ? { cache: 'reload' } : {});
    if (!r.ok) throw new Error(r.status);
    news[e] = await r.json();
  } catch (err) { news[e] = { erro: err.message }; }
  render();
}
function alternarSalvo(e, url) {
  if (salvos[url]) delete salvos[url];
  else salvos[url] = { ...news[e].itens.find(i => i.url === url), espaco: e };
  gravar('bd_salvos', salvos); render();
}
function telaNoticias(e, nome) {
  if (!news[e]) carregarNoticias(e);
  const n = news[e];
  const todos = verSalvos ? Object.values(salvos).filter(i => i.espaco === e) : n.itens || [];
  const temas = [...new Set(todos.map(i => i.area))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const atual = temas.includes(filtro[e]) ? filtro[e] : '';
  const itens = atual ? todos.filter(i => i.area === atual) : todos;
  const chip = (t, v) => `<button onclick="filtro['${e}']='${v}';render()" class="shrink-0 px-3.5 py-1.5 rounded-full text-xs cursor-pointer ${v === atual ? 'bg-iceBlue' : 'bg-bgCard border border-borderSubtle'}">${esc(t)}</button>`;
  return `<section class="space-y-4">
    ${titulo(nome, botao(verSalvos ? 'Edição' : 'Salvos', 'verSalvos=!verSalvos;render()') + botao('Recarregar', `carregarNoticias('${e}',true)`))}
    ${n.carregando ? meta('Carregando notícias…') : ''}${n.erro ? meta('Falha ao carregar: ' + n.erro) : ''}
    ${!verSalvos && n.sintese ? card(meta('Síntese gerada por IA a partir das manchetes') + `<p class="text-sm">${esc(n.sintese)}</p>`) : ''}
    ${temas.length ? `<div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">${chip('Todos', '')}${temas.map(t => chip(t, t)).join('')}</div>` : ''}
    ${itens.map(i => card(meta(`${i.area} · ${i.fonte} · ${dia(i.data)}`) + link(i.url, i.titulo) +
      botao(salvos[i.url] ? '✓ Salvo' : 'Salvar', `alternarSalvo('${e}',${escapeAttr(JSON.stringify(i.url))})`))).join('')}
  </section>`;
}
function renderEngenharia() { return telaNoticias('engenharia', 'Engenharia da Computação'); }
function renderGeo() { return telaNoticias('geo', 'Geotecnologias'); }

// ---------- Painel Google ----------
const contas = [];
const ESCOPOS = ['calendar.readonly', 'gmail.readonly', 'drive.metadata.readonly'].map(s => 'https://www.googleapis.com/auth/' + s).join(' ');
async function g(token, url) {
  const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) throw new Error(`Google ${r.status}`);
  return r.json();
}
async function lerConta(token) {
  const ini = new Date(); ini.setHours(0, 0, 0, 0);
  const fim = new Date(ini); fim.setDate(fim.getDate() + 2);
  const gm = 'https://gmail.googleapis.com/gmail/v1/users/me/';
  const [perfil, agenda, lista, drive] = await Promise.all([
    g(token, gm + 'profile'),
    g(token, `https://www.googleapis.com/calendar/v3/calendars/primary/events?singleEvents=true&orderBy=startTime&timeMin=${ini.toISOString()}&timeMax=${fim.toISOString()}`),
    g(token, gm + 'messages?maxResults=10&q=' + encodeURIComponent('is:unread in:inbox -category:promotions -category:social')),
    g(token, 'https://www.googleapis.com/drive/v3/files?pageSize=10&orderBy=modifiedTime%20desc&q=trashed%3Dfalse&fields=files(name,webViewLink,modifiedTime)')
  ]);
  const emails = await Promise.all((lista.messages || []).map(m => g(token, `${gm}messages/${m.id}?format=metadata&metadataHeaders=From&metadataHeaders=Subject`)));
  return { email: perfil.emailAddress, eventos: agenda.items || [], emails, arquivos: drive.files || [] };
}
function conectar() {
  const id = document.getElementById('clientId')?.value.trim() || ler('bd_client', '');
  if (!id) return showToast('Informe o Client ID do Google.');
  if (!window.google) return showToast('Login do Google ainda carregando.');
  gravar('bd_client', id);
  google.accounts.oauth2.initTokenClient({
    client_id: id, scope: ESCOPOS, prompt: 'select_account',
    callback: async t => {
      if (!t.access_token) return showToast('Acesso não autorizado.');
      try {
        const c = await lerConta(t.access_token);
        const i = contas.findIndex(x => x.email === c.email);
        i < 0 ? contas.push(c) : contas.splice(i, 1, c);
        render();
      } catch (e) { showToast(e.message); }
    }
  }).requestAccessToken();
}
function renderPainel() {
  const junta = k => contas.flatMap(c => c[k].map(x => ({ ...x, conta: c.email })));
  const quando = e => e.start.dateTime || e.start.date + 'T00:00';
  const eventos = junta('eventos').sort((a, b) => new Date(quando(a)) - new Date(quando(b)));
  const emails = junta('emails').sort((a, b) => b.internalDate - a.internalDate).slice(0, 10);
  const arquivos = junta('arquivos').sort((a, b) => b.modifiedTime.localeCompare(a.modifiedTime)).slice(0, 10);
  const h = (m, n) => m.payload.headers.find(x => x.name.toLowerCase() === n)?.value || '';
  const bloco = (t, l) => card(`<h2 class="text-xs uppercase font-semibold text-iceBlue">${t}</h2>` + (l.join('') || meta('Nada por aqui.')));
  return `<section class="space-y-4">
    ${titulo('Painel do Dia', contas.length < 3 ? botao(`Conectar conta (${contas.length}/3)`, 'conectar()') : '')}
    ${ler('bd_client', '') ? '' : '<input id="clientId" placeholder="Client ID OAuth do Google" class="w-full px-3 py-2 rounded-xl bg-bgDeep border border-borderSubtle text-xs">'}
    ${!contas.length ? meta('Conecte suas contas. Os dados ficam só neste navegador e somem ao recarregar.') :
      bloco('Agenda: hoje e amanhã', eventos.map(e => `<div>${link(e.htmlLink, e.summary || '(sem título)')}${meta(new Date(quando(e)).toLocaleString('pt-BR') + ' · ' + e.conta)}</div>`)) +
      bloco('E-mails não lidos', emails.map(m => `<div>${link(`https://mail.google.com/mail/?authuser=${encodeURIComponent(m.conta)}#inbox/${m.threadId}`, h(m, 'subject') || '(sem assunto)')}${meta(h(m, 'from') + ' · ' + m.conta)}</div>`)) +
      bloco('Arquivos recentes', arquivos.map(f => `<div>${link(f.webViewLink, f.name)}${meta(dia(f.modifiedTime) + ' · ' + f.conta)}</div>`))}
  </section>`;
}

// ---------- Artistas ----------
const lanc = {};
async function carregarArtista(nome) {
  lanc[nome] = [];
  try {
    const r = await fetch(`/api/artistas?nome=${encodeURIComponent(nome)}`);
    if (!r.ok) throw new Error();
    lanc[nome] = (await r.json()).lancamentos;
  } catch { delete lanc[nome]; return showToast(`Falha ao buscar ${nome}. Recarregue a página.`); }
  render();
}
let fila = null;
async function carregarArtistas() {
  if (fila) return;
  fila = true;
  for (const a of state.artists) if (!lanc[a.name]) await carregarArtista(a.name);
  fila = null;
}
function renderMusicas() {
  if (state.artists.some(a => !lanc[a.name])) setTimeout(carregarArtistas);
  const todos = state.artists.flatMap(a => lanc[a.name] || []).filter(r => new Date(r.data) <= new Date()).sort((a, b) => new Date(b.data) - new Date(a.data));
  const limite = Date.now() - 90 * 864e5;
  const item = r => card(`<div class="flex gap-3"><img src="${href(r.capa)}" alt="" class="w-16 h-16 rounded-lg"><div>${link(r.url, r.titulo)}${meta(r.artista + ' · ' + dia(r.data))}</div></div>`);
  const sec = (t, l) => `<h2 class="text-xs uppercase font-semibold text-iceBlue">${t}</h2>${l.map(item).join('') || meta('Nada ainda.')}`;
  return `<section class="space-y-4">
    ${titulo('Músicas', botao('Importar do Spotify', 'openSpotifyImportModal()'))}
    <div class="flex gap-2"><input id="newArtistInput" placeholder="Adicionar artista" class="flex-1 px-3 py-2 rounded-xl bg-bgDeep border border-borderSubtle text-xs">${botao('Adicionar', 'addArtist()')}</div>
    ${sec('Mais recente', todos.slice(0, 1))}
    ${sec('Últimos 90 dias', todos.slice(1).filter(r => new Date(r.data) >= limite))}
    ${sec('Anteriores', todos.slice(1).filter(r => new Date(r.data) < limite).slice(0, 10))}
    ${card(state.artists.map(a => `<div class="flex justify-between items-center text-sm">${esc(a.name)}${botao('Remover', `removeArtist('${escapeAttr(a.id)}')`)}</div>`).join(''))}
  </section>`;
}
render();