// Temporary bridge while the original widgets migrate to React.
export function mountInteractions() {
  const controller = new AbortController();
  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, { signal: controller.signal, ...options });
  }

  // Resolve exact offsets before anchor navigation and GSAP measure the page.
  const main = document.querySelector('main');
  if (!location.hash && matchMedia('(max-width: 900px), (pointer: coarse)').matches) {
    main.dataset.deferLayout = '';
    const resume = () => main.removeAttribute('data-defer-layout');
    for (const event of ['scroll', 'pointerdown', 'keydown', 'click', 'hashchange']) {
      listen(window, event, resume, { once: true, capture: true, passive: true });
    }
    controller.signal.addEventListener('abort', resume, { once: true });
  }

  function initCustomCursor() {
    const dot = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    if (!dot || !follower) return;
    const cursor = matchMedia('(pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)');

    listen(window, 'mousemove', (e) => {
      if (!cursor.matches) return;
      dot.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
      follower.style.transform = dot.style.transform;
    });

    // Hover states on interactive items
    const interactives = document.querySelectorAll('a, button, input, textarea, .project-card, .tech-item-btn, .channel-card, .timeline-card');
    interactives.forEach((el) => {
      listen(el, 'mouseenter', () => follower.classList.add('hovering'));
      listen(el, 'mouseleave', () => follower.classList.remove('hovering'));
    });
  }

  /* ==========================================================================
     3. NAVIGATION, SCROLLSPY & MOBILE DRAWER
     ========================================================================== */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const sections = Array.from(document.querySelectorAll('section[id]')).reverse();

    let active = '';
    let pending = 0;
    function highlight() {
      pending = 0;
      const current = sections.find(section => section.getBoundingClientRect().top <= 120)?.id;
      header.classList.toggle('scrolled', scrollY > 40);
      if (active === current) return;
      active = current;
      navLinks.forEach(link => {
        const selected = link.hash === '#' + current;
        link.classList.toggle('active', selected);
        if (selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    // Let the browser finish the first layout before checking restored positions.
    const schedule = () => { pending ||= requestAnimationFrame(highlight); };
    listen(window, 'scroll', schedule, { passive: true });
    listen(window, 'pageshow', schedule);
    listen(window, 'resize', schedule);
    controller.signal.addEventListener('abort', () => cancelAnimationFrame(pending), { once: true });

    // A native dialog keeps keyboard focus inside the mobile menu.
    const desktop = matchMedia('(min-width: 769px)');
    const close = () => {
      if (!drawer.open) return;
      drawer.close();
      drawer.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };
    listen(menuToggle, 'click', () => {
      drawer.showModal();
      drawer.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
    });
    listen(drawer, 'cancel', event => { event.preventDefault(); close(); });
    listen(drawer.querySelector('.close-menu'), 'click', close);
    drawer.querySelectorAll('a').forEach(link => listen(link, 'click', close));
    listen(desktop, 'change', () => { if (desktop.matches) close(); });


    const scrollTopBtn = document.querySelector('.btn-scroll-top');
    if (scrollTopBtn) {
      listen(scrollTopBtn, 'click', () => {
        document.querySelector('.brand-wordmark').focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      });
    }
  }

  /* ==========================================================================
     4. TECH STACK INTERACTIVE DRAWER
     ========================================================================== */
  const TECH_DETAILS = {
    python: {
      title: 'Python Development',
      status: 'Actively Exploring & Building',
      desc: 'My primary language for rapid prototyping, computational logic, game development experiments with Pygame, and hackathon prototypes like AVANI with Streamlit and Gemini API.',
      quote: '"Building logic and scripts that turn complex ideas into accessible prototypes."'
    },
    cpp: {
      title: 'C++ & Problem Solving',
      status: 'Core Academic & DSA Track',
      desc: 'Focusing on standard template library (STL), algorithmic thinking, memory concepts, and time/space complexity optimization as part of my 1st-year computer science coursework.',
      quote: '"Learning how computing actually works at the memory and performance level."'
    },
    htmlcss: {
      title: 'Modern HTML5 & CSS3',
      status: 'Semantic Layout & Design Craft',
      desc: 'Building responsive interfaces from the ground up without heavy bloated frameworks. Mastering flexbox, CSS grid, custom animations, accessible markup, and clean design systems.',
      quote: '"Design is not just how it looks, but how cleanly it translates into structural code."'
    },
    javascript: {
      title: 'Vanilla JavaScript (ES6+)',
      status: 'DOM Mastery & Browser APIs',
      desc: 'Writing clean, asynchronous JavaScript. Exploring the Canvas API, Web Audio API, event loops, local state management, and real client-side interactions.',
      quote: '"Mastering the native platform before reaching for external dependencies."'
    },
    git: {
      title: 'Git & GitHub',
      status: 'Workflow & Version Control',
      desc: 'Using Git for branch management, commit hygiene, open-source exploration, and tracking iterative progress across college experiments and collaborative projects.',
      quote: '"Every commit is a snapshot of curiosity and learning in progress."'
    },
    streamlit: {
      title: 'Streamlit Platform',
      status: 'Rapid Data & AI Prototyping',
      desc: 'Utilized in the AVANI Smart India Hackathon weather project to deploy data-driven interfaces and conversational models quickly in pure Python.',
      quote: '"Connecting backend Python logic to usable web dashboards in record time."'
    },
    aiml: {
      title: 'Artificial Intelligence & LLMs',
      status: 'Prompt Engineering & API Exploration',
      desc: 'Experimenting with modern LLM APIs (like Google Gemini) and open weather models. Exploring how conversational interfaces can simplify complex multi-source data.',
      quote: '"Excited to explore how intelligent systems can augment human decision-making."'
    },
    gamedev: {
      title: 'Game Development (Pygame)',
      status: 'Core Loops & Collision Physics',
      desc: 'Developing classic games like Snake and Pong from scratch. Exploring game state loops, frame rate capping, 2D vector collisions, and basic heuristic computer opponents.',
      quote: '"Games are the most unforgiving test of clean event loops and input handling."'
    },
    creative: {
      title: 'Creative Technology & Audio',
      status: 'Interactive Web Experiments',
      desc: 'Combining visual design, typography, canvas animations, and Web Audio API synthesis. Bridging visual storytelling and programmatic digital experiences.',
      quote: '"Where code ceases to be just technical and becomes an expressive canvas."'
    }
  };

  function initTechStackDrawer() {
    const techButtons = document.querySelectorAll('.tech-item-btn');
    const drawer = document.getElementById('tech-detail-drawer');
    if (!drawer) return;

    const titleEl = drawer.querySelector('.tech-drawer-title');
    let selected;
    const bodyEl = drawer.querySelector('.tech-drawer-body');
    const closeBtn = drawer.querySelector('.tech-drawer-close');

    techButtons.forEach((btn) => {
      btn.setAttribute('aria-controls', drawer.id);
      btn.setAttribute('aria-expanded', 'false');
      listen(btn, 'click', () => {
        const key = btn.getAttribute('data-tech');
        const data = TECH_DETAILS[key];
        if (!data) return;

        techButtons.forEach((b) => b.classList.remove('active'));
        selected?.setAttribute('aria-expanded', 'false');
        selected = btn;
        btn.setAttribute('aria-expanded', 'true');
        btn.classList.add('active');

        titleEl.innerHTML = `${data.title} <span style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-mono); font-weight: normal;">[${data.status}]</span>`;
        bodyEl.innerHTML = `<p style="margin-bottom: 0.75rem;">${data.desc}</p><p style="color: var(--accent-cyan); font-style: italic; font-size: 0.875rem;">${data.quote}</p>`;

        drawer.classList.add('visible');
        drawer.focus();
      });
    });

    listen(drawer, 'keydown', event => { if (event.key === 'Escape') closeBtn.click(); });
    if (closeBtn) {
      listen(closeBtn, 'click', () => {
        drawer.classList.remove('visible');
        selected?.setAttribute('aria-expanded', 'false');
        selected?.focus();
        techButtons.forEach((b) => b.classList.remove('active'));
      });
    }
  }

  function initContactActions() {
    const copyBtn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('copy-toast');
    const emailVal = 'partharora.techie@gmail.com';

    if (copyBtn && toast) {
      let timeout;
      listen(copyBtn, 'click', async () => {
        try {
          await navigator.clipboard.writeText(emailVal);
          toast.textContent = 'Copied ' + emailVal;
        } catch {
          toast.textContent = 'Copy manually: ' + emailVal;
        }
        toast.classList.add('show');
        clearTimeout(timeout);
        timeout = setTimeout(() => toast.classList.remove('show'), 4500);
      });
    }

    // Functional client-side message composer: prepares mailto cleanly
    const form = document.getElementById('composer-form');
    if (form) {
      listen(form, 'submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('sender-name').value.trim();
        const senderEmail = document.getElementById('sender-email').value.trim();
        const topic = document.getElementById('sender-topic').value.trim() || 'Connecting via Parth Arora Portfolio';
        const message = document.getElementById('sender-msg').value.trim();

        const bodyText = `Hi Parth,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0ABest regards,%0D%0A${encodeURIComponent(name)} (${encodeURIComponent(senderEmail)})`;
        const mailtoUrl = `mailto:${emailVal}?subject=${encodeURIComponent(topic)}&body=${bodyText}`;

        window.location.href = mailtoUrl;

        if (toast) {
          toast.textContent = 'OPENING YOUR EMAIL CLIENT...';
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 4000);
        }
      });
    }
  }

  initCustomCursor();
  initNavigation();
  initTechStackDrawer();
  initContactActions();
  return () => {
    controller.abort();
    document.body.style.overflow = "";
  };
}
