/**
 * Benchmarks Telemetry Lab — Animated SVG Lighthouse Gauges, Interactive Chart.js Suite & Roll-Up KPIs
 * Zero continuous render loops; animates cleanly on viewport entry and tab interaction.
 */

const CHART_DATASETS = {
  cwv: {
    labels: ['Lighthouse Perf', 'LCP Speed Score', 'Zero Layout Shift', 'First Input Speed', 'Technical SEO'],
    shortLabels: ['Performance', 'LCP Speed', 'Zero CLS', 'Input Speed', 'Tech SEO'],
    akbar: [99, 98, 100, 99, 100],
    industry: [62, 54, 71, 68, 76],
    note: '// Verified across production Next.js & semantic HTML builds vs. median template agency sites (higher is better, 0–100 scale).',
  },
  backend: {
    labels: ['API Speed Index', 'Cache Hit Ratio', 'Uptime Reliability', 'Query Efficiency', 'Security Headers'],
    shortLabels: ['API Speed', 'Cache Hit', 'Uptime', 'SQL Queries', 'Security'],
    akbar: [97, 96, 99.9, 95, 100],
    industry: [64, 52, 95.0, 58, 61],
    note: '// Sub-45ms p95 API latency with Redis caching, indexed PostgreSQL queries, and strict CSP/TLS policies.',
  },
  code: {
    labels: ['Type Safety', 'Bundle Trim', 'WCAG A11y', 'Modular Reuse', 'Maintainability'],
    shortLabels: ['Type Safe', 'Bundle Size', 'WCAG A11y', 'Modularity', 'Clean Code'],
    akbar: [100, 96, 100, 98, 97],
    industry: [48, 55, 69, 60, 58],
    note: '// 100% custom hand-written TypeScript & CSS token architecture — zero page-builder bloat or dead dependencies.',
  },
};

export function initBenchmarks() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Animated SVG Radial Lighthouse Gauges
  const gaugeCards = document.querySelectorAll('.lh-gauge-card');
  const RADIUS = 44;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  gaugeCards.forEach((card) => {
    const score = Number(card.getAttribute('data-score') || '100');
    const ring = card.querySelector('.lh-ring-progress');
    const valEl = card.querySelector('.lh-score-val');
    if (!ring || !valEl) return;

    ring.style.strokeDasharray = `${CIRCUMFERENCE}`;
    const targetOffset = CIRCUMFERENCE * (1 - score / 100);

    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) {
      ring.style.strokeDashoffset = `${targetOffset}`;
      valEl.textContent = `${score}`;
      return;
    }

    ring.style.strokeDashoffset = `${CIRCUMFERENCE}`;
    valEl.textContent = '0';

    const state = { n: 0 };
    const tl = window.gsap.timeline({
      scrollTrigger: {
        trigger: '.lighthouse-gauges-grid',
        start: 'top 84%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.to(ring, {
      strokeDashoffset: targetOffset,
      duration: 1.15,
      ease: 'power3.out',
    }, 0).to(
      state,
      {
        n: score,
        duration: 1.15,
        ease: 'power3.out',
        onUpdate: () => {
          valEl.textContent = `${Math.round(state.n)}`;
        },
      },
      0
    );
  });

  // 2. Interactive Chart.js Benchmark Comparison Suite
  const chartCanvas = document.getElementById('benchmark-chart');
  const chartNote = document.getElementById('benchmark-chart-note');
  const chartTabBtns = document.querySelectorAll('.chart-tab-btn');

  if (chartCanvas && window.Chart) {
    let chartInstance = null;
    let activeKey = 'cwv';
    let lastIsMobile = window.innerWidth < 640;

    const getPalette = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return {
        legendColor: isLight ? '#334155' : '#CBD5E1',
        tickColor: isLight ? '#475569' : '#94A3B8',
        axisTickColor: isLight ? '#64748B' : '#64748B',
        gridColor: isLight ? 'rgba(11, 14, 20, 0.07)' : 'rgba(255, 255, 255, 0.06)',
        borderColor: isLight ? 'rgba(11, 14, 20, 0.12)' : 'rgba(255, 255, 255, 0.08)',
        industryBg: isLight ? 'rgba(100, 116, 139, 0.24)' : 'rgba(148, 163, 184, 0.24)',
        industryBorder: isLight ? 'rgba(100, 116, 139, 0.4)' : 'rgba(148, 163, 184, 0.35)',
        tooltipBg: isLight ? '#FFFFFF' : '#090B10',
        tooltipTitle: isLight ? '#0B0E14' : '#FFFFFF',
        tooltipBody: isLight ? '#334155' : '#CBD5E1',
      };
    };

    const createChart = (key) => {
      if (chartInstance) {
        chartInstance.destroy();
        chartInstance = null;
      }

      const isMobile = window.innerWidth < 640;
      const pal = getPalette();
      lastIsMobile = isMobile;
      const ds = CHART_DATASETS[key] || CHART_DATASETS.cwv;
      if (chartNote) chartNote.textContent = ds.note;

      const labels = isMobile ? ds.shortLabels : ds.labels;
      const ctx = chartCanvas.getContext('2d');
      chartInstance = new window.Chart(ctx, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: isMobile ? 'Akbar Ali Build' : 'Akbar Ali Custom Build',
              data: ds.akbar,
              backgroundColor: 'rgba(255, 85, 0, 0.92)',
              hoverBackgroundColor: '#FF6A1A',
              borderColor: '#FF5500',
              borderWidth: 1,
              borderRadius: 6,
              barPercentage: isMobile ? 0.78 : 0.72,
              categoryPercentage: isMobile ? 0.72 : 0.68,
            },
            {
              label: isMobile ? 'Typical Template' : 'Typical Template / Agency Site',
              data: ds.industry,
              backgroundColor: pal.industryBg,
              hoverBackgroundColor: 'rgba(148, 163, 184, 0.38)',
              borderColor: pal.industryBorder,
              borderWidth: 1,
              borderRadius: 6,
              barPercentage: isMobile ? 0.78 : 0.72,
              categoryPercentage: isMobile ? 0.72 : 0.68,
            },
          ],
        },
        options: {
          indexAxis: isMobile ? 'y' : 'x',
          responsive: true,
          maintainAspectRatio: false,
          animation: {
            duration: prefersReducedMotion ? 0 : 580,
            easing: 'easeOutQuart',
          },
          plugins: {
            legend: {
              position: 'top',
              align: 'start',
              labels: {
                color: pal.legendColor,
                boxWidth: 9,
                boxHeight: 9,
                usePointStyle: true,
                pointStyle: 'circle',
                padding: isMobile ? 10 : 16,
                font: {
                  family: "'JetBrains Mono', monospace",
                  size: isMobile ? 10 : 11,
                  weight: '600',
                },
              },
            },
            tooltip: {
              backgroundColor: pal.tooltipBg,
              titleColor: pal.tooltipTitle,
              bodyColor: pal.tooltipBody,
              borderColor: 'rgba(255, 85, 0, 0.4)',
              borderWidth: 1,
              padding: 10,
              cornerRadius: 8,
              titleFont: { family: "'JetBrains Mono', monospace", size: 11 },
              bodyFont: { family: "'Inter', sans-serif", size: 12 },
              callbacks: {
                label: (ctxItem) => {
                  const v = isMobile ? ctxItem.parsed.x : ctxItem.parsed.y;
                  return ` ${ctxItem.dataset.label}: ${v} / 100`;
                },
              },
            },
          },
          scales: isMobile
            ? {
                x: {
                  min: 0,
                  max: 100,
                  grid: { color: pal.gridColor },
                  border: { display: false },
                  ticks: {
                    stepSize: 25,
                    color: pal.axisTickColor,
                    font: { family: "'JetBrains Mono', monospace", size: 9.5 },
                  },
                },
                y: {
                  grid: { display: false },
                  border: { color: pal.borderColor },
                  ticks: {
                    color: pal.legendColor,
                    font: { family: "'JetBrains Mono', monospace", size: 10, weight: '600' },
                  },
                },
              }
            : {
                x: {
                  grid: { display: false },
                  border: { color: pal.borderColor },
                  ticks: {
                    color: pal.tickColor,
                    font: { family: "'JetBrains Mono', monospace", size: 10 },
                  },
                },
                y: {
                  min: 0,
                  max: 100,
                  grid: { color: pal.gridColor },
                  border: { display: false },
                  ticks: {
                    stepSize: 25,
                    color: pal.axisTickColor,
                    font: { family: "'JetBrains Mono', monospace", size: 10 },
                  },
                },
              },
        },
      });
    };

    // Re-tint Chart.js seamlessly when Light/Dark theme toggles
    window.addEventListener('themechange', () => {
      if (chartInstance) {
        createChart(activeKey);
      }
    });

    // Rebuild orientation cleanly if crossing the 640px breakpoint
    let resizeTimer = null;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          const nowMobile = window.innerWidth < 640;
          if (chartInstance && nowMobile !== lastIsMobile) {
            createChart(activeKey);
          }
        }, 160);
      },
      { passive: true }
    );

    // Lazily mount Chart.js when Benchmarks enters viewport for clean entrance animation
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !chartInstance) {
              createChart(activeKey);
              obs.disconnect();
            }
          });
        },
        { threshold: 0.15 }
      );
      obs.observe(chartCanvas);
    } else {
      createChart(activeKey);
    }

    chartTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-chart-tab');
        if (!key || !CHART_DATASETS[key]) return;
        activeKey = key;
        chartTabBtns.forEach((b) => b.classList.toggle('active', b === btn));

        const ds = CHART_DATASETS[key];
        if (chartNote) chartNote.textContent = ds.note;

        if (!chartInstance) {
          createChart(key);
        } else {
          chartInstance.data.labels = window.innerWidth < 640 ? ds.shortLabels : ds.labels;
          chartInstance.data.datasets[0].data = ds.akbar;
          chartInstance.data.datasets[1].data = ds.industry;
          chartInstance.update();
        }
      });
    });
  }

  // 3. Animated Roll-Up Metric Counters
  const counters = document.querySelectorAll('.metric-number[data-count-to]');
  counters.forEach((el) => {
    const target = parseFloat(el.getAttribute('data-count-to') || '0');
    const suffix = el.getAttribute('data-suffix') || '';
    const decimals = Number(el.getAttribute('data-decimals') || '0');

    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const state = { val: 0 };
    window.gsap.to(state, {
      val: target,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.metrics-grid',
        start: 'top 86%',
        toggleActions: 'play none none reverse',
      },
      onUpdate: () => {
        el.textContent = `${state.val.toFixed(decimals)}${suffix}`;
      },
    });
  });
}
