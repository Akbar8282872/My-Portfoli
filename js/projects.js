/**
 * Interactive Project Studio — Index + Live Cinema Stage + Asymmetric Bento + Slide-Over Case Study Drawer
 * Zero heavy backdrop blurs, zero 3D tilt, pure GPU-composited transitions.
 */

export const PROJECTS_DATA = [
  {
    id: 'elysian-living',
    num: '01',
    title: 'Elysian Living Estates & Penthouse Portal',
    shortDomain: 'Luxury Real Estate',
    category: 'web',
    categoryLabel: 'WEB DEV // LUXURY REAL ESTATE',
    image: 'assets/images/web-real-estate.jpg',
    route: 'elysian-estates.com // interactive-portal',
    metricBadge: '99 LIGHTHOUSE • +64% VIP SHOWINGS',
    summary:
      'Conversion-engineered architectural realty portal with interactive 3D floor-plan inspection, GIS neighborhood mapping, VIP showing scheduler, and instant mortgage qualification.',
    challenge:
      'High-net-worth property buyers were dropping off on slow PDF brochures and clunky MLS widgets that failed to match the architectural prestige of $4M+ penthouses.',
    solution:
      'Engineered an edge-cached Next.js 15 platform with progressive WebGL floor plans, sub-second Mapbox neighborhood filtering, and a frictionless 2-step private showing funnel.',
    deliverables: [
      'Interactive 3D penthouse floor-plan explorer',
      'Mapbox GL neighborhood & school amenity layers',
      'Private VIP viewing scheduler with CRM webhook',
      'Real-time multi-currency mortgage calculator',
    ],
    metrics: [
      { label: 'LIGHTHOUSE SCORE', value: '99 / 100' },
      { label: 'LCP LOAD TIME', value: '0.84s' },
      { label: 'QUALIFIED LEADS', value: '+64%' },
    ],
    stack: ['Next.js 15', 'Three.js', 'Mapbox GL', 'TypeScript', 'Prisma', 'Tailwind CSS'],
    scopeOption: 'Luxury Real Estate Showcase Portal',
    featured: true,
  },
  {
    id: 'pulsecloud-saas',
    num: '02',
    title: 'PulseCloud Enterprise SaaS Platform',
    shortDomain: 'SaaS Product',
    category: 'web',
    categoryLabel: 'WEB DEV // SAAS PRODUCT',
    image: 'assets/images/web-saas-platform.jpg',
    route: 'pulsecloud.io // workspace',
    metricBadge: 'SUB-100MS NAV • 3.2X TRIAL SIGNUPS',
    summary:
      'High-converting B2B SaaS flagship and collaborative team workspace featuring an interactive live sandbox demo, tiered pricing calculator, and seamless Stripe onboarding.',
    challenge:
      'Prospective enterprise teams struggled to grasp multi-seat workflow capabilities without booking a 30-minute sales call first.',
    solution:
      'Built a live in-browser interactive product sandbox paired with real-time seat pricing logic, role-based workspace architecture, and instant Stripe subscription provisioning.',
    deliverables: [
      'Zero-signup interactive product sandbox tour',
      'Dynamic seat & usage tier pricing calculator',
      'Role-based workspace auth & team invites',
      'Automated Stripe billing & invoice webhooks',
    ],
    metrics: [
      { label: 'TRIAL CONVERSION', value: '3.2X' },
      { label: 'ROUTE TRANSITION', value: '< 80ms' },
      { label: 'CORE WEB VITALS', value: 'ALL GREEN' },
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'Stripe'],
    scopeOption: 'Full Stack Software / SaaS Development',
    featured: true,
  },
  {
    id: 'quantum-trader',
    num: '03',
    title: 'Quantum Trader Financial Terminal',
    shortDomain: 'FinTech Systems',
    category: 'software',
    categoryLabel: 'SOFTWARE // FINTECH SYSTEMS',
    image: 'assets/images/project-3-fintech.jpg',
    route: 'terminal.quantumdesk.io // ws-stream',
    metricBadge: 'SUB-10MS WS • 60FPS ORDERBOOK',
    summary:
      'High-frequency multi-asset trading terminal featuring real-time Level 2 order book depth, sub-10ms WebSocket feeds, custom Canvas 2D candlesticks, and automated risk guards.',
    challenge:
      'Standard DOM tables froze under 500+ order-book updates per second, causing execution slippage during high-volatility market opens.',
    solution:
      'Architected a binary WebSocket pipeline backed by Redis pub/sub and a batched requestAnimationFrame Canvas 2D renderer keeping frame times locked under 6ms.',
    deliverables: [
      'Level 2 real-time order-book depth renderer',
      'Sub-10ms WebSocket ingestion & Redis fan-out',
      'Custom hardware-smooth candlestick charting',
      'Automated margin & drawdown risk circuit-breakers',
    ],
    metrics: [
      { label: 'TICK LATENCY', value: '< 9ms' },
      { label: 'RENDER BUDGET', value: '60 FPS' },
      { label: 'MSG THROUGHPUT', value: '12K / sec' },
    ],
    stack: ['TypeScript', 'Node.js', 'WebSockets', 'Canvas 2D', 'Redis'],
    scopeOption: 'Full Stack Software / SaaS Development',
    featured: false,
  },
  {
    id: 'verve-agency',
    num: '04',
    title: 'Verve & Co. Brand Experience Studio',
    shortDomain: 'Creative Agency',
    category: 'web',
    categoryLabel: 'WEB DEV // CREATIVE AGENCY',
    image: 'assets/images/web-creative-agency.jpg',
    route: 'verve-studio.co // showcase',
    metricBadge: '60FPS MOTION • AWWWARDS TIER',
    summary:
      'Editorial interactive agency showcase combining kinetic typography choreography, smooth Lenis scroll physics, curated case study narratives, and tactile cursor feedback.',
    challenge:
      'The agency needed a flagship website that proved their creative direction instantly without suffering the notorious 15-second load times of heavy agency portfolios.',
    solution:
      'Engineered an ultra-lightweight GSAP + Lenis motion system with GPU-only transforms and aggressive image preloading, achieving fluid 60fps transitions with a 97 Lighthouse score.',
    deliverables: [
      'Custom GSAP ScrollTrigger editorial choreography',
      'Lenis inertia scrolling with reduced-motion support',
      'Instant case-study transition architecture',
      'Modular design token & responsive grid system',
    ],
    metrics: [
      { label: 'LIGHTHOUSE PERF', value: '97 / 100' },
      { label: 'LAYOUT SHIFT', value: '0.000 CLS' },
      { label: 'AVG SESSION', value: '4m 18s' },
    ],
    stack: ['GSAP 3', 'WebGL', 'Lenis', 'Vite', 'TypeScript'],
    scopeOption: 'Bespoke Brand / Corporate Web Platform',
    featured: false,
  },
  {
    id: 'synapse-ai',
    num: '05',
    title: 'Synapse AI Neural Workspace Platform',
    shortDomain: 'AI Runtime',
    category: 'software',
    categoryLabel: 'SOFTWARE // AI PLATFORM',
    image: 'assets/images/project-2-ai.jpg',
    route: 'console.synapse-ai.dev // inference',
    metricBadge: 'LIVE TELEMETRY • FASTAPI + REACT',
    summary:
      'Developer AI workspace runtime with interactive inference telemetry, prompt evaluation pipelines, live token-latency histograms, and multi-node GPU cluster diagnostics.',
    challenge:
      'ML engineers had to jump across four separate dashboards to inspect inference latency, token cost anomalies, and node GPU saturation.',
    solution:
      'Unified real-time streaming metrics into a single low-latency React 19 + FastAPI control plane with WebSocket event batching and interactive trace inspection.',
    deliverables: [
      'Real-time GPU cluster & inference latency console',
      'Streaming prompt eval & regression comparator',
      'In-browser schema editor & API key vault',
      'Automated anomaly alerts via webhooks',
    ],
    metrics: [
      { label: 'STREAM OVERHEAD', value: '< 14ms' },
      { label: 'EVAL SPEEDUP', value: '4.1X' },
      { label: 'API UPTIME', value: '99.96%' },
    ],
    stack: ['Python', 'FastAPI', 'WebSockets', 'React 19', 'TypeScript'],
    scopeOption: 'Full Stack Software / SaaS Development',
    featured: true,
  },
  {
    id: 'kronos-atelier',
    num: '06',
    title: 'Kronos Atelier Haute Horlogerie',
    shortDomain: 'Luxury Commerce',
    category: 'web',
    categoryLabel: 'WEB DEV // HAUTE HORLOGERIE',
    image: 'assets/images/web-luxury-watch.jpg',
    route: 'kronos-atelier.ch // bespoke',
    metricBadge: '3D CONFIGURATOR • STRIPE GLOBAL',
    summary:
      'High-touch luxury timepiece storefront featuring real-time bezel & strap customization, numbered drop waitlists, Stripe checkout, and cryptographic serial verification.',
    challenge:
      'Collectors wanted tactile confidence before reserving limited-edition $18K timepieces online.',
    solution:
      'Built an instant-loading product configurator with crisp macro photography layers, authenticated collector vault certificates, and multi-currency Stripe checkout.',
    deliverables: [
      'Interactive bezel, dial & strap configurator',
      'Collector serial-number authenticity ledger',
      'Limited-edition drop queue & waitlist engine',
      'Global multi-currency Stripe checkout flow',
    ],
    metrics: [
      { label: 'CHECKOUT DROP', value: '-41%' },
      { label: 'PAGE LOAD', value: '0.92s' },
      { label: 'DROP SELLOUT', value: '18 mins' },
    ],
    stack: ['Next.js 15', 'Three.js', 'Stripe', 'Zustand', 'Tailwind CSS'],
    scopeOption: 'Bespoke Luxury / Brand Web Platform',
    featured: false,
  },
  {
    id: 'devpulse-cloud',
    num: '07',
    title: 'DevPulse Cloud Infrastructure Engine',
    shortDomain: 'Cloud & DevOps',
    category: 'software',
    categoryLabel: 'SOFTWARE // CLOUD & DEVOPS',
    image: 'assets/images/project-1-logistics.jpg',
    route: 'ops.devpulse.cloud // k8s-mesh',
    metricBadge: 'GO BACKEND • PROMETHEUS + K8S',
    summary:
      'Kubernetes telemetry and deployment automation engine delivering real-time pod health metrics, memory allocation charts, automated canary rollouts, and log aggregation.',
    challenge:
      'DevOps teams faced alert fatigue and blind spots during multi-region microservice rollouts.',
    solution:
      'Engineered a high-concurrency Go collector ingesting Prometheus metrics with automated canary rollback policies and clean timeline incident diffs.',
    deliverables: [
      'High-concurrency Go metrics & pod collector',
      'Automated canary health checks & rollbacks',
      'Structured log search & latency heatmaps',
      'Containerized Docker & Helm chart deployment',
    ],
    metrics: [
      { label: 'MTTR REDUCTION', value: '-58%' },
      { label: 'INGEST RATE', value: '80K pts/s' },
      { label: 'MEMORY FOOTPRINT', value: '< 140MB' },
    ],
    stack: ['Go', 'Kubernetes', 'Prometheus', 'Docker', 'Grafana'],
    scopeOption: 'Full Stack Software / SaaS Development',
    featured: false,
  },
  {
    id: 'apex-capital',
    num: '08',
    title: 'Apex Capital Private Family Office',
    shortDomain: 'Wealth Advisory',
    category: 'web',
    categoryLabel: 'WEB DEV // WEALTH ADVISORY',
    image: 'assets/images/web-wealth-management.jpg',
    route: 'apexcapital.partners // advisory',
    metricBadge: 'CLIENT VAULT • INTERACTIVE YIELDS',
    summary:
      'Institutional wealth advisory platform featuring interactive asset-allocation charts, historical yield comparisons, MFA-protected client document vault, and research briefings.',
    challenge:
      'Legacy private-banking portals looked outdated and failed WCAG contrast and mobile usability standards for executive partners.',
    solution:
      'Crafted an authoritative, ultra-legible Next.js + FastAPI portal with live interactive portfolio allocation breakdowns and encrypted investor reporting.',
    deliverables: [
      'Interactive portfolio & yield chart explorer',
      'MFA-protected LP document & statement vault',
      'Structured institutional research archive',
      'WCAG AA accessibility & CSP hardening',
    ],
    metrics: [
      { label: 'ACCESSIBILITY', value: '100 / 100' },
      { label: 'CLIENT ADOPTION', value: '94%' },
      { label: 'API P95', value: '38ms' },
    ],
    stack: ['TypeScript', 'Next.js', 'Chart.js', 'FastAPI', 'Tailwind CSS'],
    scopeOption: 'Bespoke Brand / Corporate Web Platform',
    featured: false,
  },
  {
    id: 'nocturne-dining',
    num: '09',
    title: 'Nocturne Atelier Fine Dining',
    shortDomain: 'Hospitality',
    category: 'web',
    categoryLabel: 'WEB DEV // HOSPITALITY & DINING',
    image: 'assets/images/web-restaurant.jpg',
    route: 'nocturne-atelier.com // tasting',
    metricBadge: '+48% RESERVATIONS • EDITORIAL UX',
    summary:
      'Sensory editorial platform for a Michelin-caliber dining atelier with allergy-filterable seasonal tasting menus, live table reservation sync, and sommelier pairing notes.',
    challenge:
      'Static PDF menus forced mobile guests to pinch-zoom and caused high bounce rates before reaching the reservation widget.',
    solution:
      'Designed a tactile mobile-first menu experience with dietary tag filters and direct OpenTable/Stripe private dining deposit checkout.',
    deliverables: [
      'Filterable seasonal tasting & wine pairing menu',
      'Direct reservation sync & waitlist notifications',
      'Private chef-table deposit checkout via Stripe',
      'Rich LocalBusiness & Menu JSON-LD SEO',
    ],
    metrics: [
      { label: 'DIRECT BOOKINGS', value: '+48%' },
      { label: 'MOBILE SPEED', value: '98 / 100' },
      { label: 'MENU INTERACTION', value: '3.1X' },
    ],
    stack: ['React 19', 'GSAP', 'Tailwind CSS', 'OpenTable API', 'Stripe'],
    scopeOption: 'Bespoke Luxury / Brand Web Platform',
    featured: false,
  },
  {
    id: 'lexington-law',
    num: '10',
    title: 'Lexington & Vance Legal Counsel',
    shortDomain: 'Corporate Law',
    category: 'web',
    categoryLabel: 'WEB DEV // LEGAL COUNSEL',
    image: 'assets/images/web-law-firm.jpg',
    route: 'lexingtonvance.law // counsel',
    metricBadge: 'ENCRYPTED INTAKE • 100 SEO',
    summary:
      'Authoritative corporate litigation web platform featuring partner dossiers, searchable arbitration precedent archive, encrypted client intake, and automated consultation routing.',
    challenge:
      'Corporate counsel prospects could not quickly verify partner litigation specialties or submit confidential case summaries securely.',
    solution:
      'Built a structured Next.js + Supabase editorial platform with instant practice-area filtering, encrypted intake workflows, and Cal.com partner scheduling.',
    deliverables: [
      'Searchable case precedent & partner directory',
      'Encrypted confidential client intake pipeline',
      'Automated practice-matched partner booking',
      'Structured LegalService SEO architecture',
    ],
    metrics: [
      { label: 'SEO SCORE', value: '100 / 100' },
      { label: 'INTAKE COMPLETION', value: '+52%' },
      { label: 'LCP SPEED', value: '0.79s' },
    ],
    stack: ['Next.js 15', 'TypeScript', 'Supabase', 'Cal.com API', 'Tailwind CSS'],
    scopeOption: 'Bespoke Brand / Corporate Web Platform',
    featured: false,
  },
  {
    id: 'monoform-arch',
    num: '11',
    title: 'Monoform Living Architecture',
    shortDomain: 'Architecture',
    category: 'web',
    categoryLabel: 'WEB DEV // ARCHITECTURE',
    image: 'assets/images/web-architecture.jpg',
    route: 'monoform.studio // spaces',
    metricBadge: 'BLUEPRINT SLIDER • AVIF EDGE',
    summary:
      'Minimalist editorial architecture portfolio featuring responsive photography grids, interactive blueprint-to-reality inspection sliders, project timelines, and private inquiry routing.',
    challenge:
      'High-resolution architectural photography bloated their previous site past 18MB per page.',
    solution:
      'Engineered responsive AVIF/WebP image pipelines with smooth aspect-ratio locking (0.000 CLS) and an interactive before/after architectural blueprint comparator.',
    deliverables: [
      'Zero-shift editorial masonry photography grid',
      'Interactive blueprint vs. completed space slider',
      'Project material & timeline storytelling',
      'Edge-optimized image pipeline (< 1.2MB page)',
    ],
    metrics: [
      { label: 'PAYLOAD CUT', value: '-89%' },
      { label: 'LAYOUT SHIFT', value: '0.000' },
      { label: 'LIGHTHOUSE', value: '99 / 100' },
    ],
    stack: ['Next.js 15', 'TypeScript', 'CSS Grid', 'Vercel Edge'],
    scopeOption: 'Bespoke Luxury / Brand Web Platform',
    featured: false,
  },
  {
    id: 'aerofit-club',
    num: '12',
    title: 'AeroFit Biohacking & Athletic Club',
    shortDomain: 'Wellness Club',
    category: 'web',
    categoryLabel: 'WEB DEV // WELLNESS CLUB',
    image: 'assets/images/web-fitness.jpg',
    route: 'aerofit.club // membership',
    metricBadge: 'LIVE BOOKING • STRIPE BILLING',
    summary:
      'High-energy digital platform for an elite performance club with real-time trainer availability, tiered membership onboarding, class booking engine, and member recovery portal.',
    challenge:
      'Members were abandoning class signups because third-party iframe booking widgets broke on mobile Safari.',
    solution:
      'Replaced legacy iframes with a native React + Node.js real-time slot booking interface backed by WebSockets and automated Stripe recurring billing.',
    deliverables: [
      'Real-time coach & recovery lab slot booking',
      'Tiered membership onboarding & Stripe billing',
      'Member biometric & session history portal',
      'Instant mobile web performance & push alerts',
    ],
    metrics: [
      { label: 'MOBILE BOOKINGS', value: '+71%' },
      { label: 'CHECKOUT TIME', value: '24 sec' },
      { label: 'UPTIME', value: '99.98%' },
    ],
    stack: ['React', 'Node.js', 'WebSockets', 'Stripe Billing', 'Tailwind CSS'],
    scopeOption: 'Full Stack Software / SaaS Development',
    featured: false,
  },
];

export function initProjects() {
  const indexListEl = document.getElementById('project-index-list');
  const bentoGridEl = document.getElementById('projects-bento-grid');
  const indexViewEl = document.getElementById('projects-index-view');
  const bentoViewEl = document.getElementById('projects-bento-view');
  const filterBtns = document.querySelectorAll('.projects-filter-bar .filter-btn');
  const viewBtns = document.querySelectorAll('.view-switch-btn');

  // Sticky Cinema Preview Stage elements
  const stageImg = document.getElementById('stage-preview-img');
  const stageRoute = document.getElementById('stage-preview-route');
  const stageBadge = document.getElementById('stage-preview-badge');
  const stageCat = document.getElementById('stage-preview-cat');
  const stageTitle = document.getElementById('stage-preview-title');
  const stageSummary = document.getElementById('stage-preview-summary');
  const stagePills = document.getElementById('stage-preview-pills');
  const stageCta = document.getElementById('stage-open-drawer');

  // Slide-Over Case Study Drawer elements
  const drawer = document.getElementById('project-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerPrevBtn = document.getElementById('drawer-prev-btn');
  const drawerNextBtn = document.getElementById('drawer-next-btn');
  const drawerInquireBtn = document.getElementById('drawer-inquire-btn');

  if (!indexListEl || !bentoGridEl) return;

  let activeFilter = 'all';
  let activeView = 'index';
  let filteredList = [...PROJECTS_DATA];
  let currentStageId = PROJECTS_DATA[0].id;
  let activeDrawerIndex = 0;

  const getFiltered = () =>
    activeFilter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeFilter);

  // Update right-side Sticky Cinema Stage smoothly (pure GPU opacity/transform)
  const updateStage = (project) => {
    if (!project || !stageImg) return;
    currentStageId = project.id;

    // Highlight active row
    indexListEl.querySelectorAll('.project-index-row').forEach((row) => {
      row.classList.toggle('is-active', row.getAttribute('data-project-id') === project.id);
    });

    if (stageImg.getAttribute('src') !== project.image) {
      stageImg.style.opacity = '0.35';
      stageImg.src = project.image;
      stageImg.alt = project.title;
      requestAnimationFrame(() => {
        stageImg.style.opacity = '1';
      });
    }
    if (stageRoute) stageRoute.textContent = project.route;
    if (stageBadge) stageBadge.textContent = project.metricBadge;
    if (stageCat) stageCat.textContent = `// ${project.num} ${project.shortDomain.toUpperCase()}`;
    if (stageTitle) stageTitle.textContent = project.title;
    if (stageSummary) stageSummary.textContent = project.summary;
    if (stagePills) {
      stagePills.innerHTML = project.stack
        .slice(0, 5)
        .map((s) => `<span class="project-pill">${s}</span>`)
        .join('');
    }
    if (stageCta) {
      stageCta.setAttribute('data-project-id', project.id);
    }
  };

  // Render Index View rows
  const renderIndex = (list) => {
    indexListEl.innerHTML = list
      .map(
        (p, idx) => `
      <article class="project-index-row${idx === 0 ? ' is-active' : ''}" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Inspect ${p.title} case study">
        <div class="row-mobile-thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async">
        </div>
        <div class="row-main">
          <span class="row-num">${p.num}</span>
          <div class="row-title-block">
            <h3 class="row-title">${p.title}</h3>
            <div class="row-sub-meta">
              <span class="row-domain">${p.shortDomain}</span>
              <span class="row-dot">•</span>
              <span class="row-stack-inline">${p.stack.slice(0, 3).join(' / ')}</span>
            </div>
          </div>
          <span class="row-metric-chip">${p.metrics[0].value}</span>
          <span class="row-arrow" aria-hidden="true">↗</span>
        </div>
      </article>`
      )
      .join('');

    const rows = indexListEl.querySelectorAll('.project-index-row');
    rows.forEach((row) => {
      const id = row.getAttribute('data-project-id');
      const project = list.find((item) => item.id === id);
      if (!project) return;

      row.addEventListener('mouseenter', () => updateStage(project));
      row.addEventListener('focus', () => updateStage(project));
      row.addEventListener('click', () => openDrawer(id));
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDrawer(id);
        }
      });
    });

    if (list.length) {
      updateStage(list[0]);
    }
  };

  // Render Asymmetric Bento View
  const renderBento = (list) => {
    bentoGridEl.innerHTML = list
      .map(
        (p) => `
      <article class="bento-project-card${p.featured && activeFilter === 'all' ? ' is-featured' : ''}" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Open ${p.title} case study">
        <div class="bento-thumb-wrap">
          <span class="project-badge-type">${p.categoryLabel}</span>
          <img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async">
        </div>
        <div class="bento-card-body">
          <div class="bento-meta-line">
            <span class="tag-dim">// ${p.num} ${p.shortDomain.toUpperCase()}</span>
            <span class="bento-kpi">${p.metrics[0].value}</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.summary}</p>
          <div class="project-pills">
            ${p.stack.slice(0, 4).map((s) => `<span class="project-pill">${s}</span>`).join('')}
          </div>
          <div class="project-card-footer">
            <span class="project-btn-link">INSPECT CASE STUDY →</span>
            <span class="tag-dim">${p.metrics[1].label}: ${p.metrics[1].value}</span>
          </div>
        </div>
      </article>`
      )
      .join('');

    bentoGridEl.querySelectorAll('.bento-project-card').forEach((card) => {
      const id = card.getAttribute('data-project-id');
      card.addEventListener('click', () => openDrawer(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDrawer(id);
        }
      });
    });
  };

  // Populate & Open Slide-Over Case Study Drawer
  const populateDrawer = (project) => {
    if (!drawer || !project) return;
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('drawer-cat-tag', `// CASE STUDY ${project.num} — ${project.shortDomain.toUpperCase()}`);
    setText('drawer-title', project.title);
    setText('drawer-route', project.route);
    setText('drawer-summary', project.summary);
    setText('drawer-challenge', project.challenge);
    setText('drawer-solution', project.solution);

    const imgEl = document.getElementById('drawer-hero-img');
    if (imgEl) {
      imgEl.src = project.image;
      imgEl.alt = project.title;
    }

    const metricsEl = document.getElementById('drawer-metrics');
    if (metricsEl) {
      metricsEl.innerHTML = project.metrics
        .map(
          (m) => `
        <div class="drawer-metric-box">
          <span class="dm-label">${m.label}</span>
          <span class="dm-value">${m.value}</span>
        </div>`
        )
        .join('');
    }

    const delivEl = document.getElementById('drawer-deliverables');
    if (delivEl) {
      delivEl.innerHTML = project.deliverables.map((d) => `<li>${d}</li>`).join('');
    }

    const stackEl = document.getElementById('drawer-stack');
    if (stackEl) {
      stackEl.innerHTML = project.stack.map((s) => `<span class="project-pill">${s}</span>`).join('');
    }

    if (drawerInquireBtn) {
      drawerInquireBtn.setAttribute('data-scope', project.scopeOption);
      drawerInquireBtn.setAttribute('data-project-title', project.title);
    }
  };

  const drawerScrollBody = drawer?.querySelector('.drawer-scroll-body');

  const openDrawer = (projectId) => {
    if (!drawer) return;
    const idx = filteredList.findIndex((p) => p.id === projectId);
    activeDrawerIndex = idx >= 0 ? idx : 0;
    populateDrawer(filteredList[activeDrawerIndex]);

    if (drawerScrollBody) {
      drawerScrollBody.scrollTop = 0;
    }

    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    if (window.__lenis) window.__lenis.stop();
  };

  const closeDrawer = () => {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    document.documentElement.classList.remove('lenis-stopped');
    if (window.__lenis) window.__lenis.start();
  };

  // Wire Drawer controls
  if (stageCta) {
    stageCta.addEventListener('click', () => {
      openDrawer(stageCta.getAttribute('data-project-id') || currentStageId);
    });
  }
  drawerCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  drawerPrevBtn?.addEventListener('click', () => {
    if (!filteredList.length) return;
    activeDrawerIndex = (activeDrawerIndex - 1 + filteredList.length) % filteredList.length;
    populateDrawer(filteredList[activeDrawerIndex]);
    if (drawerScrollBody) drawerScrollBody.scrollTop = 0;
  });

  drawerNextBtn?.addEventListener('click', () => {
    if (!filteredList.length) return;
    activeDrawerIndex = (activeDrawerIndex + 1) % filteredList.length;
    populateDrawer(filteredList[activeDrawerIndex]);
    if (drawerScrollBody) drawerScrollBody.scrollTop = 0;
  });

  drawerInquireBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    const scope = drawerInquireBtn.getAttribute('data-scope');
    const title = drawerInquireBtn.getAttribute('data-project-title');
    closeDrawer();

    const selectEl = document.getElementById('form-project-type');
    if (selectEl && scope) {
      selectEl.value = scope;
      selectEl.style.borderColor = 'var(--color-amber-vibrant)';
      setTimeout(() => {
        selectEl.style.borderColor = '';
      }, 1800);
    }

    const msgEl = document.getElementById('form-message');
    if (msgEl && !msgEl.value.trim() && title) {
      msgEl.value = `Interested in a bespoke build similar to "${title}". Here are my project goals and timeline: `;
    }

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      setTimeout(() => {
        if (window.__lenis) {
          window.__lenis.scrollTo(contactEl, { offset: -72, duration: 1.0 });
        } else {
          contactEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 180);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'ArrowRight') drawerNextBtn?.click();
    if (e.key === 'ArrowLeft') drawerPrevBtn?.click();
  });

  // Render helper with subtle GPU fade-in
  const refreshProjectsView = () => {
    filteredList = getFiltered();
    renderIndex(filteredList);
    renderBento(filteredList);

    if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const targets =
        activeView === 'index'
          ? indexListEl.querySelectorAll('.project-index-row')
          : bentoGridEl.querySelectorAll('.bento-project-card');
      gsap.fromTo(
        targets,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.38, stagger: 0.03, ease: 'power2.out', force3D: true, clearProps: 'transform' }
      );
    }
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  };

  // Category filter clicks
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      refreshProjectsView();
    });
  });

  // View Switcher (Index vs Bento)
  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      if (!view || view === activeView) return;
      activeView = view;
      viewBtns.forEach((b) => b.classList.toggle('active', b === btn));

      if (activeView === 'index') {
        indexViewEl?.classList.remove('is-hidden');
        bentoViewEl?.classList.add('is-hidden');
      } else {
        bentoViewEl?.classList.remove('is-hidden');
        indexViewEl?.classList.add('is-hidden');
      }
      refreshProjectsView();
    });
  });

  // Initial render
  renderIndex(filteredList);
  renderBento(filteredList);
}
