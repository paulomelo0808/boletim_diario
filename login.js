// Tela de login com Google. Carregar por último.
(async () => {
  const tela = document.createElement('div');
  tela.className = 'fixed inset-0 z-[100] bg-bgDeep flex flex-col items-center justify-center gap-4 p-6 text-center';
  tela.innerHTML = '<h1 class="font-serif text-3xl font-bold">Workspace</h1><p class="ws-sub">LEO</p><p class="text-sm text-textMuted">Carregando…</p><div></div>';
  document.body.appendChild(tela);
  const [, , aviso, area] = tela.children;
  try {
    const r = await fetch('/api/sessao');
    const s = await r.json();
    if (!r.ok) throw new Error(s.error);
    if (s.logado) {
      tela.remove();
      gravar('bd_client', s.clientId);
      render();
      carregarMinhaConta();
      const sair = document.createElement('button');
      sair.textContent = 'Sair do site';
      sair.className = 'block mx-auto my-6 text-xs text-textMuted underline cursor-pointer';
      sair.onclick = async () => { await fetch('/api/sessao', { method: 'DELETE' }); location.reload(); };
      document.body.appendChild(sair);
      return;
    }
    aviso.textContent = 'Entre com sua conta Google para continuar.';
    area.innerHTML = '<a href="/api/sessao?acao=entrar" class="inline-block px-5 py-2.5 rounded-full bg-iceBlue text-bgDeep text-sm font-semibold">Entrar com Google</a>';
  } catch (e) { aviso.textContent = 'Erro no login: ' + e.message; }
})();

// Carrega no painel a mesma conta usada no login.
async function carregarMinhaConta() {
  try {
    const r = await fetch('/api/sessao?acao=token');
    if (!r.ok) throw new Error('Clique em "Sair do site" e entre de novo.');
    const conta = await lerConta((await r.json()).token);
    const i = contas.findIndex(c => c.email === conta.email);
    i < 0 ? contas.unshift(conta) : contas.splice(i, 1, conta);
    render();
  } catch (e) { showToast('Painel: ' + e.message); }
}
