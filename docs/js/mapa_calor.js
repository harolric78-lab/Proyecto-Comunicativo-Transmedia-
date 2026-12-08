/* ============================================================
   MAPA DE CALOR — Uso del celular por país
   Requiere: d3.min.js, topojson-client.min.js,
             countries-110m.js (window.WORLD_TOPO),
             calor_data.js (window.CALOR)
   ============================================================ */
(function () {
  var D = window.CALOR;
  if (!D || !window.d3 || !window.topojson || !window.WORLD_TOPO) return;

  var FLAGS = {
    'South Africa': '🇿🇦', 'Brazil': '🇧🇷', 'Philippines': '🇵🇭', 'Colombia': '🇨🇴',
    'Argentina': '🇦🇷', 'Chile': '🇨🇱', 'Russia': '🇷🇺', 'Malaysia': '🇲🇾',
    'United Arab Emirates': '🇦🇪', 'Thailand': '🇹🇭', 'Egypt': '🇪🇬', 'Indonesia': '🇮🇩',
    'Mexico': '🇲🇽', 'Portugal': '🇵🇹', 'Bulgaria': '🇧🇬', 'Israel': '🇮🇱',
    'Taiwan': '🇹🇼', 'Saudi Arabia': '🇸🇦', 'United States of America': '🇺🇸',
    'Turkey': '🇹🇷', 'Croatia': '🇭🇷', 'India': '🇮🇳', 'Romania': '🇷🇴',
    'New Zealand': '🇳🇿', 'Canada': '🇨🇦', 'Vietnam': '🇻🇳', 'Poland': '🇵🇱',
    'Hungary': '🇭🇺', 'Australia': '🇦🇺', 'Czechia': '🇨🇿', 'Ireland': '🇮🇪',
    'Sweden': '🇸🇪', 'United Kingdom': '🇬🇧', 'Italy': '🇮🇹', 'Greece': '🇬🇷',
    'Norway': '🇳🇴', 'Spain': '🇪🇸', 'China': '🇨🇳', 'Switzerland': '🇨🇭',
    'Austria': '🇦🇹', 'Netherlands': '🇳🇱', 'Belgium': '🇧🇪', 'France': '🇫🇷',
    'Germany': '🇩🇪', 'South Korea': '🇰🇷', 'Denmark': '🇩🇰', 'Japan': '🇯🇵',
    'Kenya': '🇰🇪', 'Ghana': '🇬🇭', 'Nigeria': '🇳🇬'
  };

  var NAMES = {
    'South Africa': 'Sudáfrica', 'Brazil': 'Brasil', 'Philippines': 'Filipinas',
    'Colombia': 'Colombia', 'Argentina': 'Argentina', 'Chile': 'Chile',
    'Russia': 'Rusia', 'Malaysia': 'Malasia', 'United Arab Emirates': 'Emiratos Árabes',
    'Thailand': 'Tailandia', 'Egypt': 'Egipto', 'Indonesia': 'Indonesia',
    'Mexico': 'México', 'Portugal': 'Portugal', 'Bulgaria': 'Bulgaria',
    'Israel': 'Israel', 'Taiwan': 'Taiwán', 'Saudi Arabia': 'Arabia Saudita',
    'United States of America': 'Estados Unidos', 'Turkey': 'Turquía',
    'Croatia': 'Croacia', 'India': 'India', 'Romania': 'Rumanía',
    'New Zealand': 'Nueva Zelanda', 'Canada': 'Canadá', 'Vietnam': 'Vietnam',
    'Poland': 'Polonia', 'Hungary': 'Hungría', 'Australia': 'Australia',
    'Czechia': 'Chequia', 'Ireland': 'Irlanda', 'Sweden': 'Suecia',
    'United Kingdom': 'Reino Unido', 'Italy': 'Italia', 'Greece': 'Grecia',
    'Norway': 'Noruega', 'Spain': 'España', 'China': 'China',
    'Switzerland': 'Suiza', 'Austria': 'Austria', 'Netherlands': 'Países Bajos',
    'Belgium': 'Bélgica', 'France': 'Francia', 'Germany': 'Alemania',
    'South Korea': 'Corea del Sur', 'Denmark': 'Dinamarca', 'Japan': 'Japón',
    'Kenya': 'Kenia', 'Ghana': 'Ghana', 'Nigeria': 'Nigeria'
  };

  var W = 960, H = 500;

  var features = topojson
    .feature(window.WORLD_TOPO, window.WORLD_TOPO.objects.countries)
    .features.filter(function (f) { return f.properties.name !== 'Antarctica'; });

  var projection = d3.geoNaturalEarth1();
  var path = d3.geoPath(projection);
  projection.fitExtent([[8, 8], [W - 8, H - 8]], {
    type: 'FeatureCollection', features: features
  });

  var ramp = d3.interpolateRgbBasis([
    '#eef4ff', '#c9dcff', '#93b8ff', '#5b8cff', '#2f6bff', '#7c3aed'
  ]);
  var color = d3.scaleSequential(ramp).domain([230, 570]);

  var data = function (f) { return D.paises[f.properties.name]; };

  var svg = d3.select('#heatmap').attr('viewBox', '0 0 ' + W + ' ' + H);
  var tip = d3.select('#heat-tip');
  var mapBox = document.getElementById('heat-map');

  svg.append('g')
    .selectAll('path')
    .data(features)
    .join('path')
    .attr('d', path)
    .attr('class', function (f) {
      var d = data(f);
      if (d && d.pantalla != null) return 'country';
      if (d) return 'country partial';
      return 'country nodata';
    })
    .attr('fill', function (f) {
      var d = data(f);
      return d && d.pantalla != null ? color(d.pantalla) : '#e8ecf4';
    })
    .on('mousemove', function (event, f) {
      var d = data(f);
      var txt;
      if (!d) txt = '<b>' + (NAMES[f.properties.name] || f.properties.name) + '</b> · sin datos';
      else if (d.pantalla != null) {
        txt = '<b>' + (FLAGS[f.properties.name] || '') + ' ' +
          (NAMES[f.properties.name] || f.properties.name) + '</b> · ' + fmt(d.pantalla) + ' en pantalla/día';
      } else {
        txt = '<b>' + (FLAGS[f.properties.name] || '') + ' ' +
          (NAMES[f.properties.name] || f.properties.name) + '</b> · toca para ver sus datos';
      }
      var p = d3.pointer(event, mapBox);
      tip.html(txt)
        .style('left', p[0] + 'px')
        .style('top', p[1] + 'px')
        .style('opacity', 1);
    })
    .on('mouseleave', function () { tip.style('opacity', 0); })
    .on('click', function (event, f) {
      var d = data(f);
      if (!d) return;
      svg.selectAll('.country').classed('selected', false);
      d3.select(this).classed('selected', true);
      renderPanel(f.properties.name, d);
    });

  function fmt(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return h + ' h ' + (m < 10 ? '0' : '') + m + ' min';
  }

  function barGroup(label, countryVal, worldVal, unit) {
    if (countryVal == null) return '';
    var max = Math.max(countryVal, worldVal) * 1.05;
    var wC = (countryVal / max * 100).toFixed(1);
    var wW = (worldVal / max * 100).toFixed(1);
    function v(x) { return unit === '%' ? x.toFixed(1).replace('.', ',') + ' %' : fmt(x); }
    return '' +
      '<div class="bar-group">' +
        '<div class="bar-label">' + label + '</div>' +
        '<div class="bar-row"><span class="bar-name">Este país</span>' +
          '<div class="bar-track"><div class="bar-fill c" style="width:' + wC + '%"></div></div>' +
          '<span class="bar-val">' + v(countryVal) + '</span></div>' +
        '<div class="bar-row"><span class="bar-name">Mundo</span>' +
          '<div class="bar-track"><div class="bar-fill w" style="width:' + wW + '%"></div></div>' +
          '<span class="bar-val">' + v(worldVal) + '</span></div>' +
      '</div>';
  }

  function pieBlock(d) {
    var segs = null, pct = '';
    if (d.redes != null && d.pantalla != null && d.pantalla > 0) {
      segs = [
        { v: d.redes, c: '#2f6bff', l: 'Redes sociales' },
        { v: d.pantalla - d.redes, c: '#dbe4ff', l: 'Resto de la pantalla' }
      ];
      pct = Math.round(d.redes / d.pantalla * 100) + '%';
    } else if (d.movil != null && d.pantalla != null && d.pantalla > 0) {
      segs = [
        { v: d.movil, c: '#8b5cf6', l: 'Móvil' },
        { v: d.pantalla - d.movil, c: '#e9e0ff', l: 'Computador y otros' }
      ];
      pct = Math.round(d.movil / d.pantalla * 100) + '%';
    }
    if (!segs) return '';

    var pie = d3.pie().sort(null).value(function (s) { return s.v; })(segs);
    var arc = d3.arc().innerRadius(44).outerRadius(74);
    var paths = pie.map(function (s) {
      return '<path d="' + arc(s) + '" fill="' + s.data.c + '"></path>';
    }).join('');
    var legend = segs.map(function (s) {
      return '<span class="pie-leg"><i style="background:' + s.c + '"></i>' +
        s.l + ' <b>' + fmt(s.v) + '</b></span>';
    }).join('');

    var title = segs[0].l === 'Redes sociales'
      ? '¿Cuánto de la pantalla son redes sociales?'
      : '¿Cuánto de la pantalla es el móvil?';

    return '' +
      '<div class="pie-block">' +
        '<div class="bar-label">' + title + '</div>' +
        '<div class="pie-wrap">' +
          '<svg viewBox="0 0 160 160" class="pie-svg">' + paths +
            '<text x="80" y="76" text-anchor="middle" class="pie-pct">' + pct + '</text>' +
            '<text x="80" y="96" text-anchor="middle" class="pie-sub">del total</text>' +
          '</svg>' +
          '<div class="pie-legend">' + legend + '</div>' +
        '</div>' +
      '</div>';
  }

  function renderPanel(name, d) {
    var flag = FLAGS[name] || '';
    var es = NAMES[name] || name;
    var bars =
      barGroup('Tiempo en pantalla al día', d.pantalla, D.promedio.pantalla) +
      barGroup('Tiempo solo en móvil al día', d.movil, D.promedio.movil) +
      barGroup('Tiempo en redes sociales al día', d.redes, D.promedio.redes);

    var smartChip = '';
    if (d.smart != null) {
      var diff = (d.smart - D.promedio.smart).toFixed(1).replace('.', ',');
      smartChip = '<div class="smart-chip"><b>' +
        d.smart.toFixed(1).replace('.', ',') + ' %</b> accede a internet ' +
        'por smartphone <span>(mundo: ' +
        D.promedio.smart.toFixed(1).replace('.', ',') + ' % · ' +
        (diff >= 0 ? '+' : '') + diff + ' pts)</span></div>';
    }

    var pie = pieBlock(d);

    document.getElementById('heat-panel').innerHTML =
      '<button class="heat-close" id="heat-close" aria-label="Cerrar">✕</button>' +
      '<div class="heat-head"><span class="heat-flag">' + flag + '</span>' +
        '<div><h4>' + es + '</h4>' +
        '<p>Tus datos frente al promedio mundial</p></div></div>' +
      (d.pantalla != null
        ? '<div class="heat-big"><b>' + fmt(d.pantalla) + '</b>' +
          '<span>de pantalla al día' +
          (d.pantalla > D.promedio.pantalla
            ? ' · +' + fmt(d.pantalla - D.promedio.pantalla) + ' vs mundo'
            : ' · −' + fmt(D.promedio.pantalla - d.pantalla) + ' vs mundo') +
          '</span></div>'
        : '<div class="heat-big"><b>—</b><span>sin dato de pantalla total</span></div>') +
      '<div class="bars">' + bars + '</div>' +
      smartChip + pie +
      '<p class="heat-src">Fuentes: ' + D.fuentes.pantalla + '; ' +
        D.fuentes.redes + '; ' + D.fuentes.movil + '.</p>';

    document.getElementById('heat-close').addEventListener('click', resetPanel);
    document.getElementById('heat-panel').classList.add('has-data');
  }

  function resetPanel() {
    svg.selectAll('.country').classed('selected', false);
    var p = document.getElementById('heat-panel');
    p.classList.remove('has-data');
    p.innerHTML =
      '<div class="heat-empty">' +
        '<span class="heat-empty-ico">👆</span>' +
        '<h4>Toca un país del mapa</h4>' +
        '<p>Verás sus datos reales de tiempo de pantalla, uso del móvil y ' +
        'redes sociales, comparados con el promedio mundial.</p>' +
        '<div class="heat-stats">' +
          '<div><b>' + fmt(D.promedio.pantalla) + '</b><span>pantalla/día (mundo)</span></div>' +
          '<div><b>' + fmt(D.promedio.movil) + '</b><span>solo móvil/día (mundo)</span></div>' +
          '<div><b>' + fmt(D.promedio.redes) + '</b><span>redes/día (mundo)</span></div>' +
        '</div>' +
      '</div>';
  }

  resetPanel();
})();
