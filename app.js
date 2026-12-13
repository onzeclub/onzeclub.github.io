/* ONZE CLUB · catálogo */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const CFG = window.ONZE_CONFIG;
  const PRODUTOS = window.ONZE_PRODUTOS;
  const IG_DM = 'https://ig.me/m/' + CFG.instagram;
  const precoFmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(CFG.preco);
  const ORDEM_LIGAS = ['Brasileirão', 'Seleções', 'Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Outras ligas'];

  const $ = (s, el = document) => el.querySelector(s);
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const seta = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3 1.4-1.4Z"/></svg>';
  const subtitulo = (p) => `${p.modelo} · Temporada ${p.temporada}`;
  // versões menores geradas para cada foto: nome-160.webp e nome-640.webp
  const tam = (src, w) => src.replace(/\.webp$/, `-${w}.webp`);
  const srcset = (src) => `${tam(src, 640)} 640w, ${src} 1100w`;

  // entrada escalonada da portada
  document.querySelectorAll('[data-enter]').forEach((el, i) => el.style.setProperty('--d', i));

  /* ---------- estado ---------- */
  const estado = { liga: 'Todas', linha: 'todas', busca: '' };

  /* ---------- destaques da portada ---------- */
  const destaques = PRODUTOS.filter((p) => p.destaque).slice(0, 3);
  $('#destaques').innerHTML = destaques.map((p) => `
    <li>
      <button type="button" class="mini" data-abrir="${p.id}">
        <span class="mini__foto"><img src="${tam(p.fotos[0].src, 160)}" alt="" width="${p.fotos[0].w}" height="${p.fotos[0].h}"></span>
        <span class="mini__txt">
          <span class="mini__clube">${esc(p.clube)}</span>
          <span class="mini__meta">${esc(p.modelo)} ${esc(p.temporada)} · ${precoFmt}</span>
        </span>
        <svg class="ico mini__seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3 1.4-1.4Z"/></svg>
      </button>
    </li>`).join('');

  /* ---------- filtros ---------- */
  const ligasComCamisa = ORDEM_LIGAS.filter((l) => PRODUTOS.some((p) => p.liga === l))
    .concat([...new Set(PRODUTOS.map((p) => p.liga))].filter((l) => !ORDEM_LIGAS.includes(l)));

  function contar(liga) {
    return PRODUTOS.filter((p) => (liga === 'Todas' || p.liga === liga) && (estado.linha === 'todas' || p.linha === estado.linha)).length;
  }

  function renderLigas() {
    $('#filtro-liga').innerHTML = ['Todas'].concat(ligasComCamisa).map((l) => `
      <li><button type="button" data-liga="${esc(l)}" aria-pressed="${estado.liga === l}">
        <span>${l === 'Todas' ? 'Todas as ligas' : esc(l)}</span><span class="ligas__n">${contar(l)}</span>
      </button></li>`).join('');
  }

  function renderLinha() {
    const opcoes = [['todas', 'Todas'], ['atual', 'Atual'], ['retro', 'Retrô']];
    $('#filtro-linha').innerHTML = opcoes.map(([v, t]) => {
      const n = v === 'todas' ? PRODUTOS.length : PRODUTOS.filter((p) => p.linha === v).length;
      const off = n === 0;
      return `<button type="button" role="radio" data-linha="${v}" aria-checked="${estado.linha === v}" ${off ? 'disabled title="Em breve"' : ''}>${t}${off ? '' : ''}</button>`;
    }).join('');
  }

  $('#filtro-liga').addEventListener('click', (e) => {
    const b = e.target.closest('[data-liga]'); if (!b) return;
    estado.liga = b.dataset.liga; renderLigas(); renderCards(true);
  });
  $('#filtro-linha').addEventListener('click', (e) => {
    const b = e.target.closest('[data-linha]'); if (!b || b.disabled) return;
    estado.linha = b.dataset.linha; renderLinha(); renderLigas(); renderCards(true);
  });
  // setas do teclado no grupo de rádio
  $('#filtro-linha').addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const bs = [...e.currentTarget.querySelectorAll('button:not(:disabled)')];
    const i = bs.indexOf(document.activeElement); if (i < 0) return;
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length];
    n.focus(); n.click(); e.currentTarget.querySelector(`[data-linha="${n.dataset.linha}"]`).focus();
  });

  let tBusca;
  $('#busca').addEventListener('input', (e) => {
    clearTimeout(tBusca);
    tBusca = setTimeout(() => { estado.busca = e.target.value; renderCards(true); }, 120);
  });
  $('#limpar').addEventListener('click', () => { $('#busca').value = ''; estado.busca = ''; renderCards(true); $('#busca').focus(); });

  /* ---------- cards ---------- */
  function filtrar() {
    const q = norm(estado.busca);
    return PRODUTOS.filter((p) => {
      if (estado.liga !== 'Todas' && p.liga !== estado.liga) return false;
      if (estado.linha !== 'todas' && p.linha !== estado.linha) return false;
      if (!q) return true;
      const alvo = norm([p.clube, p.liga, p.modelo, p.temporada].concat(p.busca || []).join(' '));
      return q.split(/\s+/).every((t) => alvo.includes(t));
    });
  }

  function imgTag(f, cls, extra = '') {
    return `<img class="${cls}" src="${tam(f.src, 640)}" srcset="${srcset(f.src)}" sizes="(max-width: 560px) 50vw, 300px" alt="${esc(f.alt)}" width="${f.w}" height="${f.h}" data-ajuste="${f.ajuste}" loading="lazy" decoding="async" ${extra}>`;
  }

  function renderCards(animar) {
    const lista = filtrar();
    const ul = $('#cards');
    ul.innerHTML = lista.map((p, i) => {
      const alt = p.fotos[1];
      return `
      <li class="card">
        <button type="button" class="card__btn" data-abrir="${p.id}" style="--i:${i}" aria-label="${esc(p.clube)}, ${esc(subtitulo(p))}, ${precoFmt}. Ver detalhes">
          <span class="card__foto">
            ${p.linha === 'retro' ? '<span class="card__selo">Retrô</span>' : ''}
            ${imgTag(p.fotos[0], 'card__principal' + (alt ? ' tem-alt' : ''))}
            ${alt ? imgTag(alt, 'card__alt', 'aria-hidden="true" alt=""') : ''}
          </span>
          <span class="card__corpo">
            <span class="card__liga">${esc(p.liga)}</span>
            <span class="card__clube">${esc(p.clube)}</span>
            <span class="card__modelo">${esc(subtitulo(p))}</span>
            <span class="card__rodape">
              <span class="card__preco">${precoFmt}</span>
              <span class="card__ver"><span>Ver</span>${seta}</span>
            </span>
          </span>
        </button>
      </li>`;
    }).join('');
    ul.classList.remove('trocando');
    if (animar) { void ul.offsetWidth; ul.classList.add('trocando'); }

    const vazio = lista.length === 0;
    $('#vazio').hidden = !vazio;
    $('#vazio-termo').textContent = `“${estado.busca || estado.liga}”`;
    $('#contagem').textContent = `${lista.length} ${lista.length === 1 ? 'camisa' : 'camisas'}`;
  }

  /* ---------- ficha da camisa ---------- */
  const ficha = $('#ficha');
  let atual = null;
  let origemFoco = null;

  function mostrarFoto(i) {
    const f = atual.fotos[i];
    $('#ficha-foto').innerHTML = `<img src="${f.src}" alt="${esc(f.alt)}" width="${f.w}" height="${f.h}" data-ajuste="${f.ajuste}">`;
    $('#ficha-miniaturas').querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
  }

  function abrir(id, { trocarHash = true } = {}) {
    const p = PRODUTOS.find((x) => x.id === id); if (!p) return;
    atual = p;
    origemFoco = document.activeElement;
    $('#ficha-liga').textContent = p.liga;
    $('#ficha-nome').textContent = p.clube;
    $('#ficha-desc').textContent = subtitulo(p);
    $('#ficha-preco').textContent = precoFmt;
    $('#ficha-miniaturas').innerHTML = p.fotos.length > 1 ? p.fotos.map((f, i) => `
      <button type="button" data-foto="${i}" aria-label="Foto ${i + 1} de ${p.fotos.length}" aria-pressed="false">
        <img src="${tam(f.src, 160)}" alt="" data-ajuste="${f.ajuste}" loading="lazy">
      </button>`).join('') : '';
    mostrarFoto(0);
    $('#ficha-tamanhos').innerHTML = CFG.tamanhos.map((t) => `
      <label><input type="radio" name="tamanho" value="${t.br}"><span>${t.br}<small>${t.intl}</small></span></label>`).join('');
    $('#ficha-erro').textContent = '';
    $('.tam').classList.remove('erro');

    ficha.classList.remove('fechando');
    document.documentElement.classList.add('travado');
    if (!ficha.open) ficha.showModal();
    ficha.querySelector('.ficha__in').scrollTop = 0;
    $('#ficha-fechar').focus({ preventScroll: true });
    if (trocarHash) history.replaceState(null, '', '#camisa-' + p.id);
  }

  function fechar() {
    if (!ficha.open || ficha.classList.contains('fechando')) return;
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fim = () => {
      ficha.classList.remove('fechando');
      ficha.close();
      document.documentElement.classList.remove('travado');
      if (location.hash.startsWith('#camisa-')) history.replaceState(null, '', location.pathname + location.search);
      if (origemFoco && document.contains(origemFoco)) origemFoco.focus({ preventScroll: true });
    };
    if (reduz) return fim();
    ficha.classList.add('fechando');
    ficha.addEventListener('animationend', fim, { once: true });
    setTimeout(() => ficha.open && ficha.classList.contains('fechando') && fim(), 400);
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-abrir]');
    if (b) abrir(b.dataset.abrir);
  });
  $('#ficha-fechar').addEventListener('click', fechar);
  ficha.addEventListener('cancel', (e) => { e.preventDefault(); fechar(); });
  ficha.addEventListener('click', (e) => { if (e.target === ficha) fechar(); });
  $('#ficha-miniaturas').addEventListener('click', (e) => {
    const b = e.target.closest('[data-foto]'); if (b) mostrarFoto(+b.dataset.foto);
  });
  $('#ficha-ver-medidas').addEventListener('click', (e) => {
    e.preventDefault();
    fechar();
    setTimeout(() => $('#tamanhos').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 220);
  });
  $('#ficha-tamanhos').addEventListener('change', () => { $('#ficha-erro').textContent = ''; $('.tam').classList.remove('erro'); });

  /* ---------- comprar: copia a mensagem e abre o direct ---------- */
  function saudacao() {
    const h = new Date().getHours();
    return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  }

  function copiar(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).then(() => true, () => copiarAntigo(texto));
    }
    return Promise.resolve(copiarAntigo(texto));
  }
  function copiarAntigo(texto) {
    const t = document.createElement('textarea');
    t.value = texto; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    (ficha.open ? ficha : document.body).appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) { /* sem suporte */ }
    t.remove(); return ok;
  }

  let tAviso;
  function aviso(html, ms = 5200) {
    const el = $('#aviso');
    el.innerHTML = html; el.classList.add('visivel');
    clearTimeout(tAviso); tAviso = setTimeout(() => el.classList.remove('visivel'), ms);
  }

  $('#ficha-comprar').addEventListener('click', () => {
    const tam = ficha.querySelector('input[name="tamanho"]:checked');
    if (!tam) {
      const t = $('.tam');
      t.classList.remove('erro'); void t.offsetWidth; t.classList.add('erro');
      $('#ficha-erro').textContent = 'Escolha um tamanho para continuar.';
      ficha.querySelector('input[name="tamanho"]').focus();
      return;
    }
    const msg = `${saudacao()}! Tenho interesse na ${atual.modelo} ${atual.artigo || 'do'} ${atual.clube} (temporada ${atual.temporada}), tamanho ${tam.value}. Ainda tem disponível?`;
    // abre o direct na mesma ação do toque (evita bloqueio de pop-up) e copia em paralelo
    const janela = window.open(IG_DM, '_blank');
    if (janela) janela.opener = null;
    copiar(msg).then((ok) => {
      aviso(ok
        ? 'Mensagem copiada! <small>Cole no direct do @' + CFG.instagram + ' e envie.</small>'
        : 'Abrimos o direct. <small>Escreva: ' + esc(msg) + '</small>', ok ? 5200 : 9000);
    });
    if (!janela) location.href = IG_DM;
  });

  /* ---------- link direto para uma camisa (#camisa-id) ---------- */
  function abrirPeloHash() {
    const m = location.hash.match(/^#camisa-(.+)$/);
    if (m) abrir(decodeURIComponent(m[1]), { trocarHash: false });
  }
  window.addEventListener('hashchange', abrirPeloHash);

  /* ---------- início ---------- */
  renderLinha();
  renderLigas();
  renderCards(false);
  abrirPeloHash();
})();
