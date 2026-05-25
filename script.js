/**
 * Premium Gym Template — Main Script
 * Populates content from config.js & handles interactions
 */

(function () {
  'use strict';

  const config = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG : {};
  const currentPage = document.body.dataset.page || 'home';

  function link(path) {
    if (!path) return '#';
    return path;
  }

  function btnLink(obj, fallbackHref) {
    const href = obj?.href || fallbackHref || '#';
    const text = obj?.text || 'Learn More';
    return { href: link(href), text };
  }

  /* ─── Load typography from config ─── */
  function applyTypography() {
    const t = config.typography;
    if (!t) return;
    const root = document.documentElement;
    root.style.setProperty('--font-display', `'${t.displayFont}', Georgia, serif`);
    root.style.setProperty('--font-body', `'${t.bodyFont}', system-ui, sans-serif`);

    const display = t.displayFont?.replace(/ /g, '+');
    const body = t.bodyFont?.replace(/ /g, '+');
    if (!display || !body) return;

    const displayW = (t.displayWeights || '0,500;0,600;0,700').replace(/;/g, ';');
    const bodyW = (t.bodyWeights || '400;500;600;700').split(';').map(w => `0,${w}`).join(';');
    const href = `https://fonts.googleapis.com/css2?family=${display}:ital,wght@${displayW}&family=${body}:wght@${bodyW}&display=swap`;
    if (!document.getElementById('config-fonts')) {
      const el = document.createElement('link');
      el.id = 'config-fonts';
      el.rel = 'stylesheet';
      el.href = href;
      document.head.appendChild(el);
    }
  }

  /* ─── Apply theme colors from config ─── */
  function applyTheme() {
    const c = config.colors;
    if (!c) return;
    const root = document.documentElement;
    const cssMap = {
      bgPrimary: '--bg-primary',
      bgSecondary: '--bg-secondary',
      bgElevated: '--bg-elevated',
      surface: '--surface',
      surfaceHover: '--surface-hover',
      textPrimary: '--text-primary',
      textSecondary: '--text-secondary',
      textMuted: '--text-muted',
      accent: '--accent',
      accentLight: '--accent-light',
      accentGlow: '--accent-glow',
      accentSecondary: '--accent-secondary',
      border: '--border',
      borderLight: '--border-light',
      gradientPrimary: '--gradient-primary',
      gradientDark: '--gradient-dark',
    };
    Object.entries(cssMap).forEach(([key, prop]) => {
      if (c[key]) root.style.setProperty(prop, c[key]);
    });
  }

  /* ─── Build Navbar ─── */
  function buildNavbar() {
    const nav = document.getElementById('navbar');
    if (!nav) return;

    const { brandName, logoText } = config.website || {};
    const links = config.navigation || [];
    const navJoin = btnLink(config.links?.buttons?.navJoin, config.links?.pages?.pricing);

    nav.innerHTML = `
      <div class="container nav-inner">
        <a href="${link(config.links?.pages?.home || 'index.html')}" class="nav-logo">
          <span class="nav-logo-icon">${logoText || 'YG'}</span>
          <span>${brandName || 'Your Gym'}</span>
        </a>
        <nav class="nav-links" aria-label="Main navigation">
          ${links.map(l => `
            <a href="${link(l.href)}" class="nav-link${l.page === currentPage ? ' active' : ''}">${l.label}</a>
          `).join('')}
        </nav>
        <a href="${navJoin.href}" class="nav-cta">${navJoin.text}</a>
        <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    `;

    buildMobileMenu(links);
  }

  function buildMobileMenu(links) {
    let menu = document.getElementById('mobile-menu');
    if (!menu) {
      menu = document.createElement('div');
      menu.id = 'mobile-menu';
      menu.className = 'mobile-menu';
      document.body.appendChild(menu);
    }
    menu.innerHTML = `
      ${links.map((l, i) => `
        <a href="${link(l.href)}" class="mobile-menu-link${l.page === currentPage ? ' active' : ''}" style="transition-delay: ${i * 0.05}s">${l.label}</a>
      `).join('')}
      <a href="${btnLink(config.links?.buttons?.mobileJoin, config.links?.pages?.pricing).href}" class="mobile-menu-cta">${btnLink(config.links?.buttons?.mobileJoin).text}</a>
    `;
  }

  /* ─── Build Footer ─── */
  function buildFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;

    const { brandName, copyright } = config.website || {};
    const { description, quickLinks } = config.footer || {};
    const social = config.social || {};
    const contact = config.contact || {};
    const contactLinks = config.links?.contact || {};
    const homeHref = link(config.links?.pages?.home || 'index.html');

    const socialIcons = {
      instagram: 'IG',
      facebook: 'FB',
      twitter: 'X',
      youtube: 'YT',
      linkedin: 'IN',
    };

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${homeHref}" class="nav-logo">
              <span class="nav-logo-icon">${config.website?.logoText || 'YG'}</span>
              <span>${brandName}</span>
            </a>
            <p>${description || ''}</p>
            <div class="footer-social">
              ${Object.entries(social).map(([key, url]) =>
                url ? `<a href="${link(url)}" aria-label="${key}"${url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${socialIcons[key] || key}</a>` : ''
              ).join('')}
            </div>
          </div>
          <div>
            <h4 class="footer-heading">Quick Links</h4>
            <div class="footer-links">
              ${(quickLinks || []).map(l => `<a href="${link(l.href)}">${l.label}</a>`).join('')}
            </div>
          </div>
          <div>
            <h4 class="footer-heading">Programs</h4>
            <div class="footer-links">
              ${(config.programs || []).slice(0, 4).map(p => `<a href="${link((config.links?.pages?.programs || 'programs.html') + '#' + p.id)}">${p.title}</a>`).join('')}
            </div>
          </div>
          <div>
            <h4 class="footer-heading">Contact</h4>
            <div class="footer-links">
              <a href="${link(contactLinks.addressHref || '#')}">${contact.address || 'Your Address'}</a>
              <a href="${link(contactLinks.phoneHref || 'tel:')}">${contact.phone || 'Your Number'}</a>
              <a href="${link(contactLinks.emailHref || 'mailto:')}">${contact.email || 'Your Email'}</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${copyright || ''}</span>
          <span>Premium Fitness Template</span>
        </div>
      </div>
    `;
  }

  /* ─── Build Marquee ─── */
  function buildMarquee() {
    const el = document.getElementById('marquee');
    if (!el || !config.marquee) return;
    const items = [...config.marquee, ...config.marquee];
    el.innerHTML = `<div class="marquee-track">${items.map(t => `<span class="marquee-item">${t}</span>`).join('')}</div>`;
  }

  /* ─── Hero: Home (split cinematic) ─── */
  function buildHomeHero() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const h = config.heroes?.home || {};
    const imgs = config.images || {};
    const cta1 = btnLink(h.ctaPrimary);
    const cta2 = btnLink(h.ctaSecondary);

    hero.innerHTML = `
      <div class="glow-orb glow-orb-gold" style="top: 20%; right: 10%;"></div>
      <div class="glow-orb glow-orb-purple" style="bottom: 30%; left: 5%;"></div>
      <div class="hero-bg">
        <picture>
          <source media="(max-width: 1023px)" srcset="${imgs.heroMobile}">
          <img src="${imgs.heroDesktop}" alt="${config.website?.brandName} fitness facility" fetchpriority="high">
        </picture>
      </div>
      <div class="hero-content container">
        <div class="hero-inner">
          <div class="hero-text reveal">
            <p class="eyebrow">${h.eyebrow || ''}</p>
            <h1 class="hero-title">
              <span class="line">${h.title || ''}</span>
              <span class="line accent">${h.titleAccent || ''}</span>
            </h1>
            <p class="hero-subtitle">${h.subtitle || ''}</p>
            <div class="btn-group">
              <a href="${cta1.href}" class="btn btn-primary">${cta1.text}</a>
              <a href="${cta2.href}" class="btn btn-secondary">${cta2.text}</a>
            </div>
          </div>
          <div class="hero-stats reveal reveal-delay-2" id="hero-stats"></div>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll</span>
        <div class="hero-scroll-line"></div>
      </div>
    `;

    const statsEl = document.getElementById('hero-stats');
    if (statsEl && h.stats) {
      statsEl.innerHTML = h.stats.map(s => `
        <div class="hero-stat">
          <div class="hero-stat-value" data-count="${s.value}" data-suffix="${s.suffix || ''}">0</div>
          <div class="hero-stat-label">${s.label}</div>
        </div>
      `).join('');
    }
  }

  /* ─── Page Hero (inner pages) ─── */
  function buildPageHero() {
    const hero = document.getElementById('page-hero');
    if (!hero) return;

    const h = config.heroes?.[currentPage] || {};
    const cta1 = btnLink(h.ctaPrimary);
    const cta2 = btnLink(h.ctaSecondary);
    const imgKeys = {
      about: 'aboutHero',
      programs: 'programsHero',
      pricing: 'pricingHero',
      gallery: 'galleryHero',
      contact: 'contactHero',
    };
    const img = config.images?.[imgKeys[currentPage]] || config.images?.heroDesktop;

    hero.innerHTML = `
      <div class="page-hero-bg">
        <img src="${img}" alt="">
      </div>
      <div class="container page-hero-content">
        <p class="eyebrow reveal">${h.eyebrow || ''}</p>
        <h1 class="page-hero-title reveal reveal-delay-1">
          ${h.title || ''} <span class="accent">${h.titleAccent || ''}</span>
        </h1>
        <p class="section-desc reveal reveal-delay-2">${h.subtitle || ''}</p>
        <div class="btn-group reveal reveal-delay-3" style="margin-top: 2rem;">
          <a href="${cta1.href}" class="btn btn-primary">${cta1.text}</a>
          <a href="${cta2.href}" class="btn btn-secondary">${cta2.text}</a>
        </div>
      </div>
    `;
  }

  /* ─── Home section headers (config-driven links) ─── */
  function buildHomeSections() {
    const header = document.getElementById('featured-programs-header');
    const s = config.homeSections?.featuredPrograms;
    if (!header || !s) return;
    const sectionLink = btnLink(s.link, config.links?.pages?.programs);
    header.innerHTML = `
      <div>
        <p class="eyebrow">${s.eyebrow}</p>
        <h2 class="section-title">${s.title} <span class="accent">${s.titleAccent}</span></h2>
        <p class="section-desc">${s.desc}</p>
      </div>
      <a href="${sectionLink.href}" class="btn-ghost">${sectionLink.text}</a>
    `;
  }

  function buildGalleryItem(item, index) {
    const layoutClass = item.layout ? `gallery-item--${item.layout}` : 'gallery-item--standard';
    return `
      <article class="gallery-item ${layoutClass} glass-card reveal reveal-delay-${(index % 3) + 1}">
        <div class="gallery-item-media">
          <img src="${item.src}" alt="${item.alt || item.caption || 'Gallery image'}" loading="lazy" decoding="async">
        </div>
        <div class="gallery-item-content">
          <span class="gallery-item-caption">${item.caption || ''}</span>
          <span class="gallery-item-icon" aria-hidden="true">+</span>
        </div>
      </article>
    `;
  }

  function buildGalleryPage() {
    const header = document.getElementById('gallery-section-header');
    const grid = document.getElementById('gallery-grid');
    const g = config.gallery || {};
    const section = g.section || {};

    if (header) {
      header.innerHTML = `
        <div>
          <p class="eyebrow">${section.eyebrow || ''}</p>
          <h2 class="section-title">${section.title || ''} <span class="accent">${section.titleAccent || ''}</span></h2>
          <p class="section-desc">${section.desc || ''}</p>
        </div>
      `;
    }

    if (grid && g.images?.length) {
      grid.innerHTML = g.images.map((item, i) => buildGalleryItem(item, i)).join('');
    }
  }

  function buildHomeGalleryPreview() {
    const header = document.getElementById('gallery-preview-header');
    const preview = document.getElementById('gallery-preview');
    const s = config.homeSections?.gallery;
    const images = config.gallery?.images || [];
    if (!preview || !images.length) return;

    const sectionLink = btnLink(s?.link || config.links?.buttons?.viewGallery, config.links?.pages?.gallery);
    const count = s?.previewCount || 3;
    const previewImages = images.slice(0, count);

    if (header && s) {
      header.innerHTML = `
        <div>
          <p class="eyebrow">${s.eyebrow}</p>
          <h2 class="section-title">${s.title} <span class="accent">${s.titleAccent}</span></h2>
          <p class="section-desc">${s.desc}</p>
        </div>
        <a href="${sectionLink.href}" class="btn-ghost">${sectionLink.text}</a>
      `;
    }

    preview.innerHTML = `
      ${previewImages.map((item, i) => `
        <a href="${sectionLink.href}" class="gallery-preview-card reveal reveal-delay-${(i % 3) + 1}">
          <img src="${item.src}" alt="${item.alt || item.caption}" loading="lazy" decoding="async">
          <span class="gallery-preview-caption">${item.caption || ''}</span>
        </a>
      `).join('')}
      <div class="gallery-preview-cta reveal reveal-delay-3">
        <a href="${sectionLink.href}" class="btn btn-primary">${sectionLink.text}</a>
      </div>
    `;
  }

  /* ─── Featured Programs ─── */
  function buildFeaturedPrograms() {
    const el = document.getElementById('featured-programs');
    if (!el) return;

    const programs = config.featuredPrograms || [];
    const icons = config.images?.programIcons || {};
    const explore = btnLink(config.links?.buttons?.exploreProgram);

    el.innerHTML = programs.map((p, i) => {
      const cardHref = link(p.link || `${config.links?.pages?.programs || 'programs.html'}#${p.id}`);
      return `
      <a href="${cardHref}" class="program-card featured glass-card reveal reveal-delay-${(i % 3) + 1}">
        <img src="${icons[p.image] || icons.strength}" alt="${p.title}" loading="lazy">
        <div class="program-card-overlay">
          <span class="program-card-tag">Program</span>
          <h3 class="program-card-title">${p.title}</h3>
          <p class="program-card-desc">${p.desc}</p>
          <span class="btn-ghost">${explore.text}</span>
        </div>
      </a>
    `;
    }).join('');
  }

  /* ─── Full Programs Page ─── */
  function buildProgramsPage() {
    const el = document.getElementById('programs-list');
    if (!el) return;

    const icons = config.images?.programIcons || {};

    el.innerHTML = (config.programs || []).map((p, i) => `
      <article class="program-detail-card glass-card reveal" id="${p.id}">
        <div class="program-detail-image">
          <img src="${icons[p.image] || ''}" alt="${p.title}" loading="lazy">
        </div>
        <div class="program-detail-body">
          <span class="eyebrow">${p.category}</span>
          <h2 class="section-title" style="font-size: 1.75rem; margin-bottom: 12px;">${p.title}</h2>
          <p class="section-desc" style="max-width: none;">${p.desc}</p>
          <div class="program-features">
            ${(p.features || []).map(f => `<span class="program-feature-tag">${f}</span>`).join('')}
          </div>
          <p style="margin-top: 16px; font-size: 0.85rem; color: var(--accent);">${p.duration}</p>
        </div>
      </article>
    `).join('');
  }

  /* ─── Stats / Achievements ─── */
  function buildStatsBar() {
    const el = document.getElementById('stats-bar');
    if (!el) return;

    const stats = config.about?.achievements || config.heroes?.home?.stats || [];
    el.innerHTML = stats.map(s => `
      <div class="stat-item reveal">
        <div class="stat-value" data-count="${s.value}" data-suffix="${s.suffix || ''}">0</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join('');
  }

  /* ─── Transformations ─── */
  function buildTransformations() {
    const el = document.getElementById('transformations');
    if (!el) return;

    el.innerHTML = (config.images?.transformation || []).map((t, i) => `
      <div class="transform-card reveal reveal-delay-${(i % 3) + 1}">
        <div class="transform-images">
          <img src="${t.before}" alt="Before">
          <img src="${t.after}" alt="After">
          <span class="transform-label">Before</span>
          <span class="transform-label after">After</span>
        </div>
        <div class="transform-info">
          <div class="transform-name">${t.name}</div>
          <div class="transform-duration">${t.duration}</div>
        </div>
      </div>
    `).join('');
  }

  /* ─── Testimonials ─── */
  function buildTestimonials() {
    const el = document.getElementById('testimonials');
    if (!el) return;

    el.innerHTML = (config.testimonials || []).map((t, i) => `
      <div class="testimonial-card glass-card reveal reveal-delay-${(i % 2) + 1}">
        <div class="testimonial-quote">"</div>
        <div class="testimonial-stars">${'★'.repeat(t.rating || 5)}</div>
        <p class="testimonial-text">${t.quote}</p>
        <div class="testimonial-author">
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-role">${t.role}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  /* ─── CTA Banner ─── */
  function buildCTA() {
    const el = document.getElementById('cta-banner');
    if (!el) return;

    const c = config.cta?.primary || {};
    const ctaBtn = btnLink(c.button, config.links?.pages?.pricing);
    el.innerHTML = `
      <div class="cta-banner-content reveal">
        <p class="eyebrow">${c.eyebrow || ''}</p>
        <h2 class="section-title">${c.title || ''} <span class="accent">${c.titleAccent || ''}</span></h2>
        <p class="section-desc">${c.text || ''}</p>
        <a href="${ctaBtn.href}" class="btn btn-primary">${ctaBtn.text}</a>
      </div>
    `;
  }

  /* ─── About sections ─── */
  function buildAboutSections() {
    const story = document.getElementById('about-story');
    if (story && config.about?.story) {
      const s = config.about.story;
      story.innerHTML = `
        <div class="about-split">
          <div class="about-image reveal">
            <img src="${config.images?.aboutHero}" alt="Your Fitness Club" loading="lazy">
          </div>
          <div class="reveal reveal-delay-1">
            <p class="eyebrow">${s.eyebrow}</p>
            <h2 class="section-title">${s.title} <span class="accent">${s.titleAccent}</span></h2>
            ${(s.paragraphs || []).map(p => `<p class="section-desc" style="margin-top: 1rem; max-width: none;">${p}</p>`).join('')}
          </div>
        </div>
      `;
    }

    const mission = document.getElementById('about-mission');
    if (mission && config.about?.mission) {
      const m = config.about.mission;
      mission.innerHTML = `
        <div class="section-header centered reveal">
          <div>
            <p class="eyebrow">${m.eyebrow}</p>
            <h2 class="section-title">${m.title} <span class="accent">${m.titleAccent}</span></h2>
            <p class="section-desc">${m.text}</p>
          </div>
        </div>
        <div class="values-grid">
          ${(m.values || []).map((v, i) => `
            <div class="value-card glass-card reveal reveal-delay-${i + 1}">
              <div class="value-icon">${v.icon}</div>
              <h3 class="value-title">${v.title}</h3>
              <p class="value-desc">${v.desc}</p>
            </div>
          `).join('')}
        </div>
      `;
    }

    const timeline = document.getElementById('timeline');
    if (timeline && config.about?.timeline) {
      timeline.innerHTML = config.about.timeline.map((t, i) => `
        <div class="timeline-item reveal reveal-delay-${(i % 3) + 1}">
          <div class="timeline-dot"></div>
          <div class="timeline-year">${t.year}</div>
          <h3 class="timeline-title">${t.title}</h3>
          <p class="timeline-desc">${t.desc}</p>
        </div>
      `).join('');
    }

    const atmosphere = document.getElementById('atmosphere');
    if (atmosphere && config.about?.atmosphere) {
      const a = config.about.atmosphere;
      atmosphere.innerHTML = `
        <div class="atmosphere-bg">
          <img src="${config.images?.aboutAtmosphere}" alt="Gym atmosphere" loading="lazy">
        </div>
        <div class="atmosphere-content reveal">
          <p class="eyebrow">${a.eyebrow}</p>
          <h2 class="section-title">${a.title} <span class="accent">${a.titleAccent}</span></h2>
          <p class="section-desc" style="margin-top: 1rem;">${a.text}</p>
        </div>
      `;
    }
  }

  /* ─── Pricing (Monthly / Quarterly / Yearly) ─── */
  function buildPricingSectionHeader() {
    const el = document.getElementById('pricing-section-header');
    if (!el) return;
    const mem = config.membership || {};
    el.innerHTML = `
      <div style="text-align: center; width: 100%;">
        <p class="eyebrow">${mem.sectionEyebrow || 'Membership'}</p>
        <h2 class="section-title">${mem.sectionTitle || 'Plans'} <span class="accent">${mem.sectionTitleAccent || ''}</span></h2>
        <p class="section-desc" style="margin: 0 auto;">${mem.sectionDesc || ''}</p>
      </div>
    `;
  }

  function buildPricing() {
    const grid = document.getElementById('pricing-grid');
    if (!grid) return;

    buildPricingSectionHeader();
    renderPricingCards();
  }

  function formatPlanPrice(plan) {
    const mem = config.membership || {};
    const prefix = mem.pricePrefix ?? '';
    const price = plan.price ?? 0;
    const period = plan.periodLabel ?? '';
    return `${prefix}${price}${period}`;
  }

  function renderPricingCards() {
    const grid = document.getElementById('pricing-grid');
    if (!grid) return;

    const defaultCta = btnLink(config.links?.buttons?.membershipDefault, config.links?.pages?.contact);
    const plans = config.membership?.plans || [];
    const mem = config.membership || {};

    grid.innerHTML = plans.map((p, i) => {
      const planCta = btnLink(p.cta, defaultCta.href);
      const badge = p.badge || (p.featured ? 'Most Popular' : '');
      const priceDisplay = formatPlanPrice(p);
      const amountOnly = `${mem.pricePrefix ?? ''}${p.price ?? 0}`;
      const periodSuffix = p.periodLabel || '';
      return `
        <div class="pricing-card glass-card reveal reveal-delay-${(i % 3) + 1}${p.featured ? ' featured' : ''}">
          ${badge ? `<span class="pricing-badge">${badge}</span>` : ''}
          <h3 class="pricing-name">${p.name}</h3>
          <p class="pricing-tagline">${p.tagline}</p>
          <div class="pricing-price" aria-label="${priceDisplay}">
            <span class="pricing-amount">${amountOnly}</span>${periodSuffix ? `<span class="pricing-period-suffix">${periodSuffix}</span>` : ''}
          </div>
          <p class="pricing-period">${p.billingNote || ''}</p>
          <ul class="pricing-features">
            ${(p.features || []).map(f => `<li>${f}</li>`).join('')}
          </ul>
          <a href="${planCta.href}" class="btn ${p.featured ? 'btn-primary' : 'btn-secondary'}">${planCta.text}</a>
        </div>
      `;
    }).join('');
  }

  /* ─── Contact ─── */
  function buildContactSectionHeader() {
    const el = document.getElementById('contact-section-header');
    const s = config.contact?.section || {};
    if (!el) return;
    el.innerHTML = `
      <div>
        <p class="eyebrow">${s.eyebrow || 'Get In Touch'}</p>
        <h2 class="section-title">${s.title || 'Contact'} <span class="accent">${s.titleAccent || 'Us'}</span></h2>
        <p class="section-desc">${s.desc || ''}</p>
      </div>
    `;
  }

  function buildContact() {
    buildContactSectionHeader();

    const intro = document.getElementById('contact-intro');
    const info = document.getElementById('contact-info');
    const actionsEl = document.getElementById('contact-actions');
    const socialEl = document.getElementById('contact-social');
    const map = document.getElementById('map-embed');
    const c = config.contact || {};
    const contactLinks = config.links?.contact || {};

    if (intro && c.intro) {
      intro.textContent = c.intro;
    }

    if (info) {
      info.innerHTML = `
        <div class="contact-item">
          <div class="contact-icon">📍</div>
          <div>
            <div class="contact-label">Address</div>
            <div class="contact-value"><a href="${link(contactLinks.addressHref || contactLinks.mapLink || '#')}">${c.address}</a></div>
          </div>
        </div>
        <div class="contact-item">
          <div class="contact-icon">📞</div>
          <div>
            <div class="contact-label">Phone</div>
            <div class="contact-value"><a href="${link(contactLinks.phoneHref || 'tel:')}">${c.phone}</a></div>
          </div>
        </div>
        <div class="contact-item">
          <div class="contact-icon">✉️</div>
          <div>
            <div class="contact-label">Email</div>
            <div class="contact-value"><a href="${link(contactLinks.emailHref || 'mailto:')}">${c.email}</a></div>
          </div>
        </div>
        ${(c.hours || []).map(h => `
          <div class="contact-item">
            <div class="contact-icon">🕐</div>
            <div>
              <div class="contact-label">${h.day}</div>
              <div class="contact-value">${h.time}</div>
            </div>
          </div>
        `).join('')}
      `;
    }

    if (actionsEl && c.actions?.length) {
      actionsEl.innerHTML = c.actions.map(a => {
        const b = btnLink(a);
        return `<a href="${b.href}" class="btn ${a.primary ? 'btn-primary' : 'btn-secondary'}">${b.text}</a>`;
      }).join('');
    }

    if (map && c.mapEmbed) {
      map.innerHTML = `<iframe src="${c.mapEmbed}" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Location map"></iframe>`;
    }

    if (socialEl && config.social) {
      const icons = { instagram: 'IG', facebook: 'FB', twitter: 'X', youtube: 'YT', linkedin: 'IN' };
      socialEl.innerHTML = Object.entries(config.social)
        .filter(([, url]) => url)
        .map(([key, url]) => `<a href="${link(url)}" aria-label="${key}"${String(url).startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${icons[key] || key}</a>`)
        .join('');
    }
  }

  /* ─── FAQ ─── */
  function buildFAQ() {
    const el = document.getElementById('faq-list');
    if (!el) return;

    el.innerHTML = (config.faq || []).map((item, i) => `
      <div class="faq-item${i === 0 ? ' active' : ''}">
        <button class="faq-question" aria-expanded="${i === 0}">
          <span>${item.question}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer">
          <p>${item.answer}</p>
        </div>
      </div>
    `).join('');

    el.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const wasActive = item.classList.contains('active');
        el.querySelectorAll('.faq-item').forEach(i => {
          i.classList.remove('active');
          i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        if (!wasActive) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ─── Animated Counters ─── */
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.animated) return;
        el.dataset.animated = 'true';

        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString() + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    }, { threshold: 0.3 });

    counters.forEach(c => observer.observe(c));
  }

  /* ─── Scroll Reveal ─── */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
  }

  /* ─── Navbar scroll behavior ─── */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('mobile-menu');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (navbar) {
        navbar.classList.toggle('scrolled', y > 50);
        if (y > lastScroll && y > 200) {
          navbar.classList.add('hidden');
        } else {
          navbar.classList.remove('hidden');
        }
      }
      lastScroll = y;
    }, { passive: true });

    toggle?.addEventListener('click', () => {
      const open = menu?.classList.toggle('open');
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    menu?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle?.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ─── Set document title & meta ─── */
  function setPageMeta() {
    const brand = config.website?.brandName || 'Your Gym';
    const titles = {
      home: `${brand} — ${config.website?.tagline || 'Premium Fitness'}`,
      about: `About — ${brand}`,
      programs: `Programs — ${brand}`,
      pricing: `Membership — ${brand}`,
      gallery: `Gallery — ${brand}`,
      contact: `Contact — ${brand}`,
    };
    document.title = titles[currentPage] || brand;
  }

  /* ─── Init ─── */
  function init() {
    applyTheme();
    applyTypography();
    setPageMeta();
    buildNavbar();
    buildFooter();
    buildMarquee();

    if (currentPage === 'home') {
      buildHomeHero();
      buildHomeSections();
      buildFeaturedPrograms();
      buildStatsBar();
      buildHomeGalleryPreview();
      buildTransformations();
      buildTestimonials();
    } else {
      buildPageHero();
    }

    if (currentPage === 'about') {
      buildAboutSections();
      buildStatsBar();
    }

    if (currentPage === 'programs') buildProgramsPage();
    if (currentPage === 'gallery') buildGalleryPage();
    if (currentPage === 'pricing') buildPricing();
    if (currentPage === 'contact') {
      buildContact();
      buildFAQ();
    }

    buildCTA();
    if (document.getElementById('faq-list') && currentPage !== 'contact') buildFAQ();

    initNavbar();
    initScrollReveal();
    animateCounters();

    // Trigger reveal on hero immediately
    requestAnimationFrame(() => {
      document.querySelectorAll('.hero .reveal, .page-hero .reveal').forEach(el => {
        setTimeout(() => el.classList.add('visible'), 100);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
