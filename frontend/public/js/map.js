/* ============================================================
   HYT-SAFOP KIOSK — WORLD MAP (ECharts)
   ============================================================ */

window.KioskMap = (() => {
  let chart = null;
  let currentZoom = 1.6;
  let currentCenter = [20, 25];
  let activeRegion = 'all';
  let worldGeo = null;

  const GEO_URL = '/data/world.json';
  const GEO_FALLBACK = 'https://unpkg.com/echarts@4.9.0/map/json/world.json';

  const fmtScatter = (p) => ({
    name: p.name,
    value: [...p.coord, p.year],
    id: p.id,
    region: p.region,
    __raw: p,
  });

  async function loadGeo() {
    try {
      const res = await fetch(GEO_URL);
      if (!res.ok) throw new Error('local geo failed');
      worldGeo = await res.json();
    } catch (e) {
      console.warn('Falling back to remote geo', e);
      const res = await fetch(GEO_FALLBACK);
      worldGeo = await res.json();
    }
    echarts.registerMap('world', worldGeo);
  }

  function buildOption(projects) {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        confine: true,
        className: 'map-tooltip',
        backgroundColor: 'transparent',
        borderWidth: 0,
        padding: 0,
        extraCssText: 'box-shadow:none;',
        formatter: (params) => {
          if (!params || !params.data || !params.data.__raw) return '';
          const p = params.data.__raw;
          return `
            <div class="mt-country">${p.flag} ${p.country}</div>
            <div class="mt-title">${p.name}</div>
            <div class="mt-meta">${p.city} · ${p.year} · ${p.voltage}</div>
            <div class="mt-hint"><i class="ph ph-hand-pointing"></i> Tap pin for details</div>
          `;
        },
      },
      geo: {
        map: 'world',
        roam: true,
        zoom: currentZoom,
        center: currentCenter,
        scaleLimit: { min: 1, max: 8 },
        tooltip: { show: false },
        itemStyle: {
          areaColor: '#0F0F18',
          borderColor: '#22222E',
          borderWidth: 0.6,
        },
        emphasis: {
          disabled: false,
          itemStyle: { areaColor: '#181820', borderColor: '#FF5E00' },
          label: { show: false },
        },
        select: { disabled: true },
        silent: false,
      },
      series: [
        {
          name: 'projects-glow',
          type: 'effectScatter',
          coordinateSystem: 'geo',
          data: projects.map(fmtScatter),
          symbolSize: 12,
          showEffectOn: 'render',
          rippleEffect: {
            period: 3.5,
            scale: 4,
            brushType: 'stroke',
          },
          hoverAnimation: true,
          itemStyle: {
            color: '#FF5E00',
            shadowBlur: 16,
            shadowColor: 'rgba(255, 94, 0, 0.9)',
          },
          emphasis: {
            scale: 1.6,
            itemStyle: { color: '#FFB166' },
          },
          zlevel: 2,
        },
        {
          name: 'projects-core',
          type: 'scatter',
          coordinateSystem: 'geo',
          data: projects.map(fmtScatter),
          symbolSize: 6,
          itemStyle: {
            color: '#FFFFFF',
            borderColor: '#FF5E00',
            borderWidth: 1.5,
            shadowBlur: 10,
            shadowColor: 'rgba(255, 94, 0, 0.9)',
          },
          zlevel: 3,
          silent: true,
        },
      ],
    };
  }

  async function init() {
    const el = document.getElementById('world-map');
    if (!el) return;
    await loadGeo();
    chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(buildOption(window.PROJECTS));
    chart.on('click', (params) => {
      if (params.data && params.data.__raw) {
        window.KioskApp.openProject(params.data.__raw);
      }
    });
    window.addEventListener('resize', () => chart.resize());
    startAmbientDrift();
  }

  function filter(region) {
    activeRegion = region;
    const filtered = region === 'all' ? window.PROJECTS : window.PROJECTS.filter(p => p.region === region);
    chart.setOption({
      series: [
        { name: 'projects-glow', data: filtered.map(fmtScatter) },
        { name: 'projects-core', data: filtered.map(fmtScatter) },
      ],
    });
    // Focus on region centre
    const centers = {
      europe: [15, 52], asia: [100, 30], 'middle-east': [45, 28],
      africa: [20, 5], americas: [-70, 5], oceania: [140, -25],
      all: [20, 25],
    };
    const targetZoom = region === 'all' ? 1.6 : 2.6;
    animateGeo(centers[region] || [20, 25], targetZoom);
  }

  function animateGeo(center, zoom) {
    const opt = chart.getOption();
    const startCenter = opt.geo[0].center;
    const startZoom = opt.geo[0].zoom;
    const dur = 900;
    const t0 = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    function step() {
      const t = Math.min(1, (performance.now() - t0) / dur);
      const k = ease(t);
      const c0 = startCenter[0] + (center[0] - startCenter[0]) * k;
      const c1 = startCenter[1] + (center[1] - startCenter[1]) * k;
      const z = startZoom + (zoom - startZoom) * k;
      chart.setOption({ geo: { center: [c0, c1], zoom: z } });
      if (t < 1) requestAnimationFrame(step);
      else { currentCenter = center; currentZoom = zoom; }
    }
    requestAnimationFrame(step);
  }

  function zoomIn()  { const opt = chart.getOption(); animateGeo(opt.geo[0].center, Math.min(opt.geo[0].zoom * 1.35, 8)); }
  function zoomOut() { const opt = chart.getOption(); animateGeo(opt.geo[0].center, Math.max(opt.geo[0].zoom / 1.35, 1)); }
  function reset()   { animateGeo([20, 25], 1.6); }

  // Ambient drift: subtle continuous panning to feel alive
  let driftId = null;
  function startAmbientDrift() {
    if (driftId) return;
    let angle = 0;
    driftId = setInterval(() => {
      if (!chart) return;
      // Very gentle drift only when nothing is happening
      angle += 0.15;
      const opt = chart.getOption();
      if (!opt || !opt.geo || !opt.geo[0]) return;
      const c = opt.geo[0].center;
      // add tiny sinusoidal drift
      chart.setOption({
        geo: { center: [c[0] + Math.sin(angle * Math.PI / 180) * 0.02, c[1]] },
      }, false, true);
    }, 60);
  }

  function focusOn(project) {
    animateGeo(project.coord, 4);
  }

  return { init, filter, zoomIn, zoomOut, reset, focusOn };
})();
