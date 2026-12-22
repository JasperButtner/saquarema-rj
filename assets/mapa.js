/* ============================================================
   Saquarema (RJ) — mapa interativo com filtros
   Depende de Leaflet 1.9 e de window.SQ (assets/data.js)
   Formato de cada ponto: [nome, categoria, lat, lon, nota]
   ============================================================ */
(function () {
  'use strict';
  var SQ = window.SQ;
  var catById = {};
  SQ.cats.forEach(function (c) { catById[c.id] = c; });

  var mapEl = document.getElementById('map');
  if (!mapEl || !window.L) return;

  var map = L.map('map', {
    center: [-22.915, -42.52],
    zoom: 11,
    minZoom: 9,
    maxZoom: 18,
    scrollWheelZoom: true
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · pontos e limite do município'
  }).addTo(map);

  /* --------- limite do município --------- */
  var ring = SQ.boundary.map(function (p) { return [p[1], p[0]]; });
  var boundary = L.polygon(ring, {
    color: '#08475c',
    weight: 2,
    opacity: .9,
    fillColor: '#0d6d8a',
    fillOpacity: .06,
    interactive: false
  }).addTo(map);
  map.fitBounds(boundary.getBounds(), { padding: [24, 24], maxZoom: 12 });
  window.addEventListener('resize', function () { map.invalidateSize(); });

  /* --------- marcadores --------- */
  var layers = {};
  var state = {};
  SQ.cats.forEach(function (c) {
    layers[c.id] = L.layerGroup();
    state[c.id] = true;
  });

  function popupHtml(p) {
    var c = catById[p[1]];
    return '<div class="cat" style="color:' + c.color + '">' + c.icon + ' ' + c.label + '</div>' +
      '<h4>' + p[0] + '</h4>' +
      (p[4] ? '<p>' + p[4] + '</p>' : '') +
      '<p style="margin-top:4px;font-size:.72rem;color:#8b8272">' +
      p[2].toFixed(4) + ', ' + p[3].toFixed(4) + '</p>';
  }

  var markers = [];
  SQ.places.forEach(function (p) {
    var cat = catById[p[1]];
    if (!cat) return;
    var isBairro = p[1] === 'bairros';
    var m = L.circleMarker([p[2], p[3]], {
      radius: isBairro ? 5 : 7,
      color: '#ffffff',
      weight: 2,
      fillColor: cat.color,
      fillOpacity: isBairro ? .6 : .95
    });
    m.bindPopup(popupHtml(p), { autoPanPadding: [24, 24] });
    m.bindTooltip(p[0], { direction: 'top', offset: [0, -6], opacity: .95 });
    m.__place = p;
    m.addTo(layers[p[1]]);
    markers.push(m);
  });

  function refreshLayers() {
    SQ.cats.forEach(function (c) {
      if (state[c.id]) {
        if (!map.hasLayer(layers[c.id])) layers[c.id].addTo(map);
      } else if (map.hasLayer(layers[c.id])) {
        map.removeLayer(layers[c.id]);
      }
    });
  }
  refreshLayers();

  /* --------- chips de filtro --------- */
  var chipsEl = document.getElementById('chips');
  chipsEl.innerHTML = SQ.cats.map(function (c) {
    var count = SQ.places.filter(function (p) { return p[1] === c.id; }).length;
    return '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="true">' +
      '<span class="sw" style="background:' + c.color + '"></span>' + c.label +
      '<span class="n">' + count + '</span></button>';
  }).join('');

  function setAll(on) {
    SQ.cats.forEach(function (c) { state[c.id] = on; });
    chipsEl.querySelectorAll('.chip').forEach(function (b) {
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    refreshLayers();
    renderList();
  }

  chipsEl.addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    var id = btn.getAttribute('data-cat');
    state[id] = !state[id];
    btn.setAttribute('aria-pressed', state[id] ? 'true' : 'false');
    refreshLayers();
    renderList();
  });

  document.getElementById('btn-all').addEventListener('click', function () { setAll(true); });
  document.getElementById('btn-none').addEventListener('click', function () { setAll(false); });
  document.getElementById('btn-fit').addEventListener('click', function () {
    map.fitBounds(boundary.getBounds(), { padding: [16, 16] });
  });

  /* --------- lista lateral --------- */
  var listEl = document.getElementById('place-list');
  var countEl = document.getElementById('result-count');
  var searchEl = document.getElementById('search');

  function norm(s) {
    return s.toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function visible() {
    var q = norm(searchEl.value.trim());
    return SQ.places.filter(function (p) {
      if (!state[p[1]]) return false;
      if (!q) return true;
      return norm(p[0] + ' ' + (p[4] || '') + ' ' + catById[p[1]].label).indexOf(q) !== -1;
    }).sort(function (a, b) { return a[0].localeCompare(b[0], 'pt-BR'); });
  }

  function renderList() {
    var items = visible();
    countEl.textContent = items.length + (items.length === 1 ? ' local' : ' locais');
    if (!items.length) {
      listEl.innerHTML = '<li><p class="empty-state">Nenhum local encontrado com estes filtros. Ligue mais camadas ou limpe a busca.</p></li>';
      return;
    }
    listEl.innerHTML = items.map(function (p) {
      var c = catById[p[1]];
      return '<li><button class="place-btn" type="button" data-lat="' + p[2] + '" data-lon="' + p[3] + '">' +
        '<span class="sw" style="background:' + c.color + '"></span>' +
        '<span><span class="nm">' + p[0] + '</span><br><span class="ct">' + c.label + '</span></span>' +
        '</button></li>';
    }).join('');
  }

  listEl.addEventListener('click', function (e) {
    var btn = e.target.closest('.place-btn');
    if (!btn) return;
    var lat = parseFloat(btn.getAttribute('data-lat'));
    var lon = parseFloat(btn.getAttribute('data-lon'));
    map.flyTo([lat, lon], 15, { duration: .8 });
    markers.forEach(function (m) {
      var ll = m.getLatLng();
      if (Math.abs(ll.lat - lat) < 1e-6 && Math.abs(ll.lng - lon) < 1e-6) m.openPopup();
    });
    if (window.innerWidth < 960) mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  var timer;
  searchEl.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(renderList, 120);
  });

  renderList();
  window.__mapa = { map: map, markers: markers, boundary: boundary };
})();
