/* ============================================================
   Saquarema (RJ) — navegação e páginas
   ============================================================ */
(function () {
  'use strict';
  var SQ = window.SQ;
  var REPO = 'https://github.com/JasperButtner/saquarema-rj';
  var page = document.body.getAttribute('data-page') || 'home';
  var slugs = SQ.folders.map(function (f) { return f.slug; });

  /* ---------------- header ---------------- */
  function logo() {
    return '<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">' +
      '<circle cx="16" cy="16" r="15" fill="#0d6d8a"/>' +
      '<path d="M4 20c4-3 7 3 11 0s7 3 13 0" stroke="#fdfbf7" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M4 25c4-3 7 3 11 0s7 3 13 0" stroke="#9ed4e0" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="22" cy="10" r="3" fill="#f2c14e"/>' +
      '</svg>';
  }

  function header() {
    var links = [
      { href: 'index.html', label: 'Início' },
      { href: 'mapa.html', label: 'Mapa' },
      { href: 'historia.html', label: 'História' },
      { href: 'dados.html', label: 'Dados' },
      { href: 'fontes.html', label: 'Fontes' }
    ];
    var nav = links.map(function (l) {
      var active = (l.href === 'index.html' && page === 'home') ||
        (l.href.replace('.html', '') === page);
      return '<a href="' + l.href + '"' + (active ? ' class="is-active"' : '') + '>' + l.label + '</a>';
    }).join('');
    nav += '<a class="nav-cta" href="mapa.html">Abrir o mapa</a>';
    return '<div class="wrap header-inner">' +
      '<a class="brand" href="index.html">' + logo() +
      '<span>Saquarema<small>Dossiê · RJ</small></span></a>' +
      '<nav class="nav" aria-label="Navegação principal">' + nav + '</nav>' +
      '</div>';
  }

  /* ---------------- footer ---------------- */
  function footer() {
    var half = Math.ceil(SQ.folders.length / 2);
    function list(arr) {
      return '<ul>' + arr.map(function (f) {
        return '<li><a href="' + f.slug + '.html">' + f.title + '</a></li>';
      }).join('') + '</ul>';
    }
    return '<div class="wrap">' +
      '<div class="footer-grid">' +
      '<div><h4>Saquarema (RJ)</h4>' +
      '<p class="small">Dossiê público sobre o município: história, população, educação, saúde, religião, cultura, economia, esportes e infraestrutura.</p>' +
      '<p class="small"><a href="' + REPO + '">Repositório no GitHub ↗</a></p></div>' +
      '<div><h4>Temas</h4>' + list(SQ.folders.slice(0, half)) + '</div>' +
      '<div><h4>Mais</h4>' + list(SQ.folders.slice(half)) +
      '<ul><li><a href="mapa.html">Mapa interativo</a></li><li><a href="fontes.html">Fontes e método</a></li></ul></div>' +
      '</div>' +
      '<div class="legal"><span>Dados verificados em ' + SQ.city.updated + ' · Fontes: IBGE, INEP, Prefeitura de Saquarema, OpenStreetMap.</span>' +
      '<span>Conteúdo educacional. Não substitui documentos oficiais.</span></div>' +
      '</div>';
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    var kpis = document.getElementById('kpi-grid');
    if (kpis) {
      kpis.innerHTML = SQ.kpis.map(function (k) {
        return '<div class="kpi"><div class="v">' + k.v + '</div><div class="l">' + k.l + '</div><div class="s">' + k.s + '</div></div>';
      }).join('');
    }
    var grid = document.getElementById('folder-grid');
    if (grid) {
      grid.innerHTML = SQ.folders.map(function (f) {
        return '<a class="card" href="' + f.slug + '.html">' +
          '<span class="tagline">' + f.tag + '</span>' +
          '<span class="ico" aria-hidden="true">' + f.icon + '</span>' +
          '<h3>' + f.title + '</h3><p>' + f.desc + '</p>' +
          '<span class="more">Abrir página →</span></a>';
      }).join('');
    }
  }

  /* ---------------- páginas temáticas ---------------- */
  function renderPage() {
    var data = SQ.pages[page];
    var root = document.getElementById('page');
    if (!data || !root) return;
    document.title = data.title + ' — Saquarema (RJ)';
    var idx = slugs.indexOf(page);
    var prev = idx > 0 ? SQ.folders[idx - 1] : null;
    var next = idx >= 0 && idx < SQ.folders.length - 1 ? SQ.folders[idx + 1] : null;

    var stats = data.stats.map(function (s) {
      return '<div class="stat"><div class="v">' + s.v + '</div><div class="l">' + s.l + '</div></div>';
    }).join('');

    var panels = data.sections.map(function (sec) {
      return '<section class="panel"><h3><span class="dot"></span>' + sec.h + '</h3><ul>' +
        sec.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></section>';
    }).join('');

    root.innerHTML =
      '<div class="page-hero"><div class="wrap">' +
      '<div class="crumbs"><a href="index.html">Início</a> / ' + data.title + '</div>' +
      '<p class="eyebrow">Tema ' + (idx >= 0 ? String(idx + 1).padStart(2, '0') : '') + '</p>' +
      '<h1>' + data.title + '</h1><p class="lead">' + data.lead + '</p>' +
      '</div></div>' +
      '<div class="wrap page-body">' +
      '<div class="stat-row">' + stats + '</div>' +
      '<div class="panels">' + panels + '</div>' +
      '<p class="source-note"><strong>Fonte:</strong> ' + data.source + '</p>' +
      '<div class="page-actions">' +
      '<a class="btn btn-primary" href="' + REPO + '/' + page + '">Ler a pasta completa no GitHub ↗</a>' +
      '<a class="btn btn-ghost" href="mapa.html">Ver no mapa</a>' +
      '</div>' +
      '<div class="next-prev">' +
      (prev ? '<a href="' + prev.slug + '.html">← ' + prev.title + '</a>' : '<span></span>') +
      (next ? '<a href="' + next.slug + '.html">' + next.title + ' →</a>' : '<span></span>') +
      '</div></div>';
  }

  /* ---------------- boot ---------------- */
  function boot() {
    var h = document.getElementById('site-header');
    if (h) { h.className = 'site-header'; h.innerHTML = header(); }
    var f = document.getElementById('site-footer');
    if (f) { f.className = 'site-footer'; f.innerHTML = footer(); }
    if (page === 'home') renderHome();
    else renderPage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
