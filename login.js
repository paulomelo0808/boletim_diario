// Tela de login com Google. Carregar por último.
(async () => {
  const tela = document.createElement('div');
  tela.className = 'fixed inset-0 z-[100] bg-bgDeep flex flex-col items-center justify-center gap-4 p-6 text-center';
  tela.innerHTML = '<h1 class="font-serif text-3xl font-bold">Boletim Diário</h1><p class="text-sm text-textMuted">Carregando…</p><div></div>';
  document.body.appendChild(tela);
  const [, aviso, area] = tela.children;
  try {
    const r = await fetch('/api/sessao');
    const s = await r.json();
    if (!r.ok) throw new Error(s.error);
    if (s.logado) {
      tela.remove();
      const sair = document.createElement('button');
      sair.textContent = 'Sair do site';
      sair.className = 'block mx-auto my-6 text-xs text-textMuted underline cursor-pointer';
      sair.onclick = async () => { await fetch('/api/sessao', { method: 'DELETE' }); location.reload(); };
      document.body.appendChild(sair);
      return;
    }
    while (!window.google?.accounts?.id) await new Promise(ok => setTimeout(ok, 100));
    aviso.textContent = 'Entre com sua conta Google para continuar.';
    google.accounts.id.initialize({
      client_id: s.clientId,
      callback: async ({ credential }) => {
        const p = await fetch('/api/sessao', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential }) });
        if (p.ok) location.reload();
        else aviso.textContent = 'Essa conta não tem acesso.';
      }
    });
    google.accounts.id.renderButton(area, { theme: 'filled_black', size: 'large', shape: 'pill' });
  } catch (e) { aviso.textContent = 'Erro no login: ' + e.message; }
})();