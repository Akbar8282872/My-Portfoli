/**
 * High-FPS Motion Engine — Preloader, Tuned Lenis, Hero Choreography,
 * About Blueprint Switcher & Bidirectional GPU-Only Scroll Reveals (Zero Lag, Zero 3D Tilt)
 */

const BLUEPRINT_SPECS = {
  frontend: `<span class="c-kw">export const</span> <span class="c-id">frontendSpec</span> = {
  framework: <span class="c-str">"Next.js 15 + React 19 + TypeScript"</span>,
  motion:    <span class="c-str">"GSAP 3 + Lenis (GPU-only 60/120fps)"</span>,
  vitals:    { lcp: <span class="c-num">"&lt; 0.9s"</span>, cls: <span class="c-num">0.000</span>, score: <span class="c-num">99</span> },
  templates: <span class="c-bool">false</span> <span class="c-cmt">// 100% custom engineered</span>
};`,
  backend: `<span class="c-kw">export const</span> <span class="c-id">backendSpec</span> = {
  runtime:   <span class="c-str">"Node.js + Go + FastAPI Microservices"</span>,
  dataLayer: <span class="c-str">"PostgreSQL + Redis Pub/Sub + Prisma"</span>,
  latency:   { p95: <span class="c-num">"&lt; 45ms"</span>, wsTick: <span class="c-num">"&lt; 10ms"</span> },
  integrity: <span class="c-str">"ACID Transactions + Zod Validation"</span>
};`,
  infra: `<span class="c-kw">export const</span> <span class="c-id">edgeInfraSpec</span> = {
  deploy:    <span class="c-str">"Docker + CI/CD + Global Edge CDN"</span>,
  security:  <span class="c-str">"Strict CSP + TLS 1.3 + RBAC Auth"</span>,
  uptime:    { sla: <span class="c-num">"99.95%"</span>, telemetry: <span class="c-str">"OpenTelemetry"</span> },
  zeroDowntime: <span class="c-bool">true</span>
};`,
};

export function initMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const preloader = document.getElementById('studio-preloader');
  let lenisInstance = null;

  const clearPreloaderImmediate = () => {
    document.body.classList.remove('is-preloading');
    document.documentElement.classList.remove('lenis-stopped');
    if (preloader) {
      preloader.style.display = 'none';
      preloader.setAttribute('aria-hidden', 'true');
    }
  };

  // 0. Desktop-Only Crisp Lenis Smooth Scroll (Native scroll on mobile/touch/DevTools mobile emulation!)
  const desktopSmoothQuery = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 961px)');
  let rafId = null;
  const lenisTickerCb = (time) => {
    if (lenisInstance) lenisInstance.raf(time * 1000);
  };

  const unmountLenis = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (window.gsap) {
      window.gsap.ticker.remove(lenisTickerCb);
    }
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
    window.__lenis = null;
    document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
    document.body.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
  };

  const mountLenis = () => {
    if (lenisInstance || !window.Lenis || prefersReducedMotion || !desktopSmoothQuery.matches) return;

    lenisInstance = new window.Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      syncTouch: false,
      prevent: (node) =>
        Boolean(
          node &&
            node.closest &&
            node.closest('#project-drawer, .mobile-drawer, [data-lenis-prevent]')
        ),
    });
    window.__lenis = lenisInstance;

    if (document.body.classList.contains('is-preloading') || document.body.classList.contains('drawer-open')) {
      lenisInstance.stop();
    }

    if (window.gsap) {
      if (window.ScrollTrigger) {
        lenisInstance.on('scroll', window.ScrollTrigger.update);
      }
      window.gsap.ticker.add(lenisTickerCb);
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        if (!lenisInstance) return;
        lenisInstance.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }
  };

  mountLenis();
  const handleViewportModeChange = (e) => {
    if (e.matches) {
      mountLenis();
    } else {
      unmountLenis();
    }
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  };
  if (desktopSmoothQuery.addEventListener) {
    desktopSmoothQuery.addEventListener('change', handleViewportModeChange);
  } else if (desktopSmoothQuery.addListener) {
    desktopSmoothQuery.addListener(handleViewportModeChange);
  }

  // 1. GPU-Only Cursor Glow (Zero CPU Canvas Loop — Sleeps When Idle)
  const cursorGlow = document.getElementById('cursor-glow');
  if (
    cursorGlow &&
    window.gsap &&
    !prefersReducedMotion &&
    window.matchMedia('(hover: hover) and (min-width: 961px)').matches
  ) {
    const glowX = gsap.quickTo(cursorGlow, 'x', { duration: 0.5, ease: 'power3.out' });
    const glowY = gsap.quickTo(cursorGlow, 'y', { duration: 0.5, ease: 'power3.out' });
    let glowVisible = false;

    window.addEventListener(
      'pointermove',
      (e) => {
        if (!glowVisible) {
          cursorGlow.style.opacity = '1';
          glowVisible = true;
        }
        glowX(e.clientX);
        glowY(e.clientY);
      },
      { passive: true }
    );
  }

  // 2. Smooth Anchor Navigation (Lenis-aware)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#' && this.id !== 'drawer-inquire-btn') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (lenisInstance) {
            lenisInstance.scrollTo(targetEl, { offset: -72, duration: 1.05 });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    });
  });

  // 3. Dynamic Pakistan Local Clock (Topbar & Footer)
  const clockEl = document.getElementById('live-pak-time');
  const footerClockEl = document.getElementById('footer-live-pak-time');
  const updateTime = () => {
    const options = {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    };
    const timeStr = new Intl.DateTimeFormat('en-US', options).format(new Date());
    if (clockEl) clockEl.textContent = `// ${timeStr} PKT`;
    if (footerClockEl) footerClockEl.textContent = `${timeStr} PKT`;
  };
  updateTime();
  setInterval(updateTime, 1000);

  // 4. About Interactive System Architecture Blueprint Switcher
  const bpTabs = document.querySelectorAll('.bp-tab-btn');
  const bpNodes = document.querySelectorAll('.bp-node');
  const bpCodeEl = document.querySelector('#bp-code-output code');

  bpTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const layer = btn.getAttribute('data-bp-layer');
      if (!layer || !BLUEPRINT_SPECS[layer]) return;

      bpTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      bpNodes.forEach((node) => {
        node.classList.toggle('is-active', node.getAttribute('data-bp-node') === layer);
      });

      if (bpCodeEl) {
        bpCodeEl.innerHTML = BLUEPRINT_SPECS[layer];
        if (window.gsap && !prefersReducedMotion) {
          gsap.fromTo(bpCodeEl, { opacity: 0.25, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', force3D: true });
        }
      }
    });
  });

  // 5. Interactive Architecture Console Tab Switcher
  const consoleTabBtns = document.querySelectorAll('.console-tab-btn');
  const consolePanels = document.querySelectorAll('.console-panel-view');

  consoleTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetPanelId = btn.getAttribute('data-target-panel');
      consoleTabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      consolePanels.forEach((panel) => {
        if (panel.id === targetPanelId) {
          panel.classList.add('active');
          if (window.gsap && !prefersReducedMotion) {
            gsap.fromTo(panel, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out', force3D: true });
            const specCells = panel.querySelectorAll('.panel-spec-cell');
            if (specCells.length) {
              gsap.fromTo(specCells, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out', force3D: true });
            }
          }
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });

  // 6. GSAP Preloader, Hero Choreography & High-FPS Bidirectional Scroll System
  if (prefersReducedMotion || !window.gsap) {
    clearPreloaderImmediate();
  } else {
    if (window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.config({ ignoreMobileResize: true });
    }

    const safetyTimer = setTimeout(() => {
      if (preloader && preloader.style.display !== 'none') {
        clearPreloaderImmediate();
        if (lenisInstance) lenisInstance.start();
      }
    }, 4500);

    // Split Hero display title & lead lines only
    let titleChars = null;
    let leadLines = null;

    if (window.SplitType) {
      try {
        const titleSplit = new window.SplitType('.hero-giant-title .title-word', { types: 'chars' });
        titleChars = titleSplit.chars;

        const leadSplit = new window.SplitType('.hero-lead-text', { types: 'lines' });
        if (leadSplit.lines && leadSplit.lines.length) {
          leadSplit.lines.forEach((line) => {
            const mask = document.createElement('span');
            mask.className = 'split-line-mask';
            line.parentNode.insertBefore(mask, line);
            mask.appendChild(line);
          });
          leadLines = leadSplit.lines;
        }
      } catch (err) {
        titleChars = null;
        leadLines = null;
      }
    }

    const titleTargets = titleChars && titleChars.length ? titleChars : document.querySelectorAll('.hero-giant-title .title-word');
    const leadTargets = leadLines && leadLines.length ? leadLines : document.querySelectorAll('.hero-lead-text');

    gsap.set('.minimal-topbar', { y: -24, opacity: 0 });
    gsap.set('.topbar-nav a', { y: -12, opacity: 0 });
    gsap.set('.hero-meta-top > span:not(.hero-meta-rule)', { y: 16, opacity: 0 });
    gsap.set('.hero-meta-rule', { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(titleTargets, { yPercent: 115, opacity: 0 });
    gsap.set(leadTargets, { yPercent: 110, opacity: 0 });
    gsap.set('.hero-social-links a', { y: 18, opacity: 0 });
    gsap.set('.portrait-frame-clip', { clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set('.hero-center-portrait img', { y: 40, scale: 1.06 });
    gsap.set('.portrait-aura-glow, .portrait-rim-light', { scale: 0.75, opacity: 0 });
    gsap.set('.hero-right-meta, .capabilities-title', { y: 16, opacity: 0 });
    gsap.set('.capability-item', { x: 24, opacity: 0 });
    gsap.set('.studio-hero .btn-start-project', { y: 20, scale: 0.94, opacity: 0 });
    gsap.set('.hero-scroll-cue', { y: 14, opacity: 0 });
    gsap.set('.marquee-strip', { y: 24, opacity: 0 });

    const portraitImg = document.querySelector('.hero-center-portrait img');
    const portraitReady = portraitImg
      ? portraitImg.complete
        ? portraitImg.decode
          ? portraitImg.decode().catch(() => {})
          : Promise.resolve()
        : new Promise((res) => {
            portraitImg.addEventListener('load', res, { once: true });
            portraitImg.addEventListener('error', res, { once: true });
          })
      : Promise.resolve();
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    const maxWait = new Promise((res) => setTimeout(res, 1600));
    const assetsReadyPromise = Promise.race([Promise.all([portraitReady, fontsReady]), maxWait]);

    let counterDone = false;
    let assetsDone = false;
    let revealStarted = false;

    const triggerMasterReveal = () => {
      if (revealStarted || !counterDone || !assetsDone) return;
      revealStarted = true;
      clearTimeout(safetyTimer);

      const master = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => {
          if (window.ScrollTrigger) {
            window.ScrollTrigger.refresh();
          }
        },
      });

      if (preloader) {
        master
          .to('.preloader-hud', { y: -24, opacity: 0, duration: 0.38, ease: 'power3.in' })
          .to(
            '.curtain-left',
            {
              xPercent: -101,
              duration: 0.8,
              ease: 'expo.inOut',
              onStart: () => {
                document.body.classList.remove('is-preloading');
                document.documentElement.classList.remove('lenis-stopped');
                if (lenisInstance) lenisInstance.start();
              },
            },
            '-=0.06'
          )
          .to(
            '.curtain-right',
            {
              xPercent: 101,
              duration: 0.8,
              ease: 'expo.inOut',
              onComplete: () => {
                preloader.style.display = 'none';
                preloader.setAttribute('aria-hidden', 'true');
              },
            },
            '<'
          );
      } else {
        document.body.classList.remove('is-preloading');
        document.documentElement.classList.remove('lenis-stopped');
        if (lenisInstance) lenisInstance.start();
      }

      master
        .to('.portrait-frame-clip', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'expo.out' }, preloader ? '-=0.55' : 0)
        .to('.hero-center-portrait img', { y: 0, scale: 1, duration: 1.15, ease: 'expo.out' }, '<')
        .to('.portrait-aura-glow, .portrait-rim-light', { scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out' }, '<')
        .to(titleTargets, { yPercent: 0, opacity: 1, duration: 0.95, stagger: titleChars ? 0.025 : 0.14, ease: 'expo.out' }, '-=0.88')
        .to('.minimal-topbar', { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.78')
        .to('.topbar-nav a', { y: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out' }, '-=0.52')
        .to('.hero-meta-top > span:not(.hero-meta-rule)', { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, '-=0.62')
        .to('.hero-meta-rule', { scaleX: 1, duration: 0.7, ease: 'expo.out' }, '-=0.55')
        .to(leadTargets, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power3.out' }, '-=0.58')
        .to('.hero-social-links a', { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' }, '-=0.52')
        .to('.hero-right-meta, .capabilities-title', { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: 'power3.out' }, '-=0.64')
        .to('.capability-item', { x: 0, opacity: 1, duration: 0.6, stagger: 0.055, ease: 'power3.out' }, '-=0.52')
        .to('.studio-hero .btn-start-project', { y: 0, scale: 1, opacity: 1, duration: 0.65, ease: 'back.out(1.35)' }, '-=0.42')
        .to('.hero-scroll-cue', { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, '-=0.42')
        .to('.marquee-strip', { y: 0, opacity: 1, duration: 0.68, ease: 'power3.out' }, '-=0.48');
    };

    assetsReadyPromise.then(() => {
      assetsDone = true;
      triggerMasterReveal();
    });

    if (preloader) {
      const percentEl = document.getElementById('preloader-percent');
      const barFillEl = document.getElementById('preloader-bar-fill');
      const progressState = { value: 0 };

      gsap.to(progressState, {
        value: 100,
        duration: 1.25,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = Math.round(progressState.value);
          if (percentEl) percentEl.textContent = String(v).padStart(2, '0');
          if (barFillEl) barFillEl.style.transform = `scaleX(${progressState.value / 100})`;
        },
        onComplete: () => {
          counterDone = true;
          triggerMasterReveal();
        },
      });
    } else {
      counterDone = true;
      assetsDone = true;
      triggerMasterReveal();
    }

    // 6b. Desktop Hero 3-Plane Parallax & Magnetic CTA (Pure GPU quickTo)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 961px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const heroSection = document.querySelector('.studio-hero');
      const portraitEl = document.querySelector('.hero-center-portrait img');
      const auraEl = document.querySelector('.portrait-aura-glow');
      const titleEl = document.querySelector('.hero-giant-title');

      if (heroSection && portraitEl && titleEl) {
        const pX = gsap.quickTo(portraitEl, 'x', { duration: 0.6, ease: 'power3.out' });
        const pY = gsap.quickTo(portraitEl, 'y', { duration: 0.6, ease: 'power3.out' });
        const aX = auraEl ? gsap.quickTo(auraEl, 'x', { duration: 0.8, ease: 'power3.out' }) : null;
        const aY = auraEl ? gsap.quickTo(auraEl, 'y', { duration: 0.8, ease: 'power3.out' }) : null;
        const tX = gsap.quickTo(titleEl, 'x', { duration: 0.65, ease: 'power3.out' });
        const tY = gsap.quickTo(titleEl, 'y', { duration: 0.65, ease: 'power3.out' });

        heroSection.addEventListener(
          'mousemove',
          (e) => {
            const rect = heroSection.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            pX(nx * 14);
            pY(ny * 7);
            if (aX && aY) {
              aX(nx * -20);
              aY(ny * -10);
            }
            tX(nx * -7);
            tY(ny * -4);
          },
          { passive: true }
        );

        heroSection.addEventListener('mouseleave', () => {
          pX(0); pY(0);
          if (aX && aY) { aX(0); aY(0); }
          tX(0); tY(0);
        });
      }

      const magBtn = document.querySelector('.btn-magnetic');
      const magInner = magBtn?.querySelector('.btn-magnetic-inner');
      if (magBtn && magInner) {
        const bX = gsap.quickTo(magBtn, 'x', { duration: 0.4, ease: 'power3.out' });
        const bY = gsap.quickTo(magBtn, 'y', { duration: 0.4, ease: 'power3.out' });
        const iX = gsap.quickTo(magInner, 'x', { duration: 0.4, ease: 'power3.out' });
        const iY = gsap.quickTo(magInner, 'y', { duration: 0.4, ease: 'power3.out' });

        magBtn.addEventListener(
          'mousemove',
          (e) => {
            const rect = magBtn.getBoundingClientRect();
            const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            bX(rx * 10);
            bY(ry * 7);
            iX(rx * 4);
            iY(ry * 3);
          },
          { passive: true }
        );

        magBtn.addEventListener('mouseleave', () => {
          bX(0); bY(0);
          iX(0); iY(0);
        });
      }

      // Hero Scroll Parallax — Runs on Laptop, Tablet & Mobile Alike!
      if (window.ScrollTrigger && document.querySelector('.studio-hero')) {
        gsap.to('.hero-center-portrait', {
          yPercent: 7,
          ease: 'none',
          force3D: true,
          scrollTrigger: { trigger: '.studio-hero', start: 'top top', end: 'bottom top', scrub: 0.5 },
        });
        gsap.to('.hero-giant-title', {
          yPercent: -9,
          ease: 'none',
          force3D: true,
          scrollTrigger: { trigger: '.studio-hero', start: 'top top', end: 'bottom top', scrub: 0.5 },
        });
      }
    });

    // 6c. Universal High-FPS Bidirectional Scroll Choreography (Same Fluid Animations on Laptop & Mobile!)
    if (window.ScrollTrigger) {
      // Hero Scroll Parallax on touch / mobile viewports too
      const mmMobileHero = gsap.matchMedia();
      mmMobileHero.add('(max-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
        if (document.querySelector('.studio-hero')) {
          gsap.to('.hero-center-portrait img', {
            yPercent: 6,
            ease: 'none',
            force3D: true,
            scrollTrigger: { trigger: '.studio-hero', start: 'top top', end: 'bottom top', scrub: 0.5 },
          });
          gsap.to('.hero-giant-title', {
            yPercent: -6,
            ease: 'none',
            force3D: true,
            scrollTrigger: { trigger: '.studio-hero', start: 'top top', end: 'bottom top', scrub: 0.5 },
          });
        }
      });

      const revealUp = (selector, triggerSelector, opts = {}) => {
        const targets = document.querySelectorAll(selector);
        if (!targets.length) return;
        gsap.from(targets, {
          y: opts.y ?? 32,
          opacity: 0,
          duration: opts.duration ?? 0.68,
          stagger: opts.stagger ?? 0,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: triggerSelector || targets[0],
            start: opts.start || 'top 88%',
            toggleActions: 'play none none reverse',
          },
        });
      };

      // ABOUT SECTION (No repeated photo, pure GPU bidirectional reveals)
      revealUp('.about-manifesto-col', '.about-editorial-split', { y: 34 });
      revealUp('.about-blueprint-card', '.about-editorial-split', { y: 38, duration: 0.78 });
      revealUp('.about-focus-chips .about-focus-chip', '.about-focus-chips', { y: 16, stagger: 0.05, duration: 0.5 });
      revealUp('.about-console', '.about-console', { y: 34 });
      revealUp('.studio-meta-ledger .ledger-item', '.studio-meta-ledger', { y: 20, stagger: 0.06, duration: 0.55 });

      // PROJECTS STUDIO SECTION (Animated on BOTH Desktop & Mobile!)
      revealUp('.projects-header-wrap', '#projects', { y: 30 });
      revealUp('.project-stage-sticky', '#projects-index-view', { y: 34 });
      document.querySelectorAll('.project-index-row').forEach((row) => {
        gsap.from(row, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: row,
            start: 'top 92%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // EXPERIENCE SECTION — Illuminated Vertical Rail + Direct Milestone Reveals (Laptop & Mobile)
      const expRailFill = document.getElementById('experience-rail-fill');
      if (expRailFill) {
        gsap.to(expRailFill, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.experience-timeline',
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.45,
          },
        });
      }

      document.querySelectorAll('.exp-milestone-card').forEach((card) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // BENCHMARKS TELEMETRY LAB
      revealUp('.benchmarks-header-row', '#benchmarks', { y: 28 });
      revealUp('.benchmark-chart-card, .benchmark-audit-card', '.benchmarks-lab-grid', { y: 32, stagger: 0.12 });
      revealUp('.audit-row', '.audit-list', { y: 16, stagger: 0.06, duration: 0.5 });

      // SERVICES SECTION — Smooth GPU Sticky Depth-Stack & Visual Parallax on Laptop AND Mobile!
      revealUp('.services-top-bar', '#services', { y: 28 });

      const servicesProgressFill = document.getElementById('services-progress-fill');
      const activeServiceNum = document.getElementById('active-service-num');
      const deckCards = gsap.utils.toArray('.service-deck-card');

      if (servicesProgressFill && deckCards.length) {
        gsap.to(servicesProgressFill, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.services-deck',
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.45,
          },
        });
      }

      deckCards.forEach((card, i) => {
        const idx = card.getAttribute('data-service-index');
        gsap.from(card, {
          y: 38,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        });

        const img = card.querySelector('.visual-media-wrap img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -4 },
            {
              scale: 1.0,
              yPercent: 4,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }

        if (activeServiceNum && idx) {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 58%',
            end: 'bottom 42%',
            onEnter: () => { activeServiceNum.textContent = idx; },
            onEnterBack: () => { activeServiceNum.textContent = idx; },
          });
        }
      });

      // Desktop-only Sticky Depth-Stack Scaling (prevents overlapping tall stacked cards on mobile phones)
      const mmDeck = gsap.matchMedia();
      mmDeck.add('(min-width: 961px) and (prefers-reduced-motion: no-preference)', () => {
        deckCards.forEach((card, i) => {
          const nextCard = deckCards[i + 1];
          if (nextCard) {
            gsap.to(card, {
              scale: 0.955,
              opacity: 0.82,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 85%',
                end: 'top 22%',
                scrub: 0.5,
              },
            });
          }
        });
      });

      const processBeamFill = document.getElementById('process-beam-fill');
      if (processBeamFill) {
        gsap.to(processBeamFill, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.service-process-wrap',
            start: 'top 82%',
            end: 'center 55%',
            scrub: 0.45,
          },
        });
      }

      revealUp('.process-step-card', '.service-process-grid', { y: 26, stagger: 0.08, duration: 0.58 });

      // CONTACT SECTION
      revealUp('.contact-info-col, .contact-form-col', '.contact-studio-section', { y: 32, stagger: 0.12 });
    }
  }

  // 7. Smart Service CTA Scope Pre-Selection
  document.querySelectorAll('.btn-service-inquire[data-select-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const scope = btn.getAttribute('data-select-scope');
      const selectEl = document.getElementById('form-project-type');
      if (selectEl && scope) {
        selectEl.value = scope;
        selectEl.style.borderColor = 'var(--color-amber-vibrant)';
        setTimeout(() => {
          selectEl.style.borderColor = '';
        }, 1800);
      }
    });
  });

  // 8. Top Scroll Progress Bar (Lightweight passive listener, GPU scaleX)
  const progressBar = document.getElementById('scroll-progress-bar');
  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const ratio = Math.min(1, Math.max(0, window.scrollY / scrollHeight));
        progressBar.style.transform = `scaleX(${ratio})`;
      }
      ticking = false;
    };
    progressBar.style.width = '100%';
    progressBar.style.transformOrigin = 'left center';
    progressBar.style.transform = 'scaleX(0)';

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }
}
