/**
 * Shared client-side store, plan sync, scroll motion, and navigation utilities
 * for Varnana Creative Agency.
 */
(function () {
  const WHATSAPP_NUMBER = '919849022114';

  const STORAGE_KEYS = {
    PLANS: 'varnana_plans_v1',
    REELS: 'varnana_reels_v1',
    BOOKINGS: 'varnana_bookings_v1',
    ADMIN_SESSION: 'varnana_admin_unlocked_v1',
  };

  const FALLBACK_REEL_IMAGES = {
    Weddings: 'assets/reel-wedding.jpg',
    Birthdays: 'assets/reel-birthday.jpg',
    Brands: 'assets/reel-brand.jpg',
    Creators: 'assets/reel-creator.jpg',
  };

  const DEFAULT_REELS = [
    {
      id: 'sangeet-night-drop',
      img: 'assets/reel-wedding.jpg',
      alt: 'Sangeet dance floor highlight reel',
      cat: 'Weddings',
      dur: '00:38',
      views: '48.2K views',
      title: 'Sangeet Night Drop',
      meta: 'Delivered in 6 hours · Jubilee Hills',
    },
    {
      id: 'rooftop-25th-toast',
      img: 'assets/reel-birthday.jpg',
      alt: 'Rooftop birthday dinner celebration reel',
      cat: 'Birthdays',
      dur: '00:29',
      views: '19.4K views',
      title: 'Rooftop 25th Toast',
      meta: 'Delivered same night · Indiranagar',
    },
    {
      id: 'roastery-launch-cut',
      img: 'assets/reel-brand.jpg',
      alt: 'Specialty coffee shop launch reel',
      cat: 'Brands',
      dur: '00:24',
      views: '112K views',
      title: 'Roastery Launch Cut',
      meta: 'Delivered in 8 hours · Bandra West',
    },
    {
      id: 'street-lookbook-edit',
      img: 'assets/reel-creator.jpg',
      alt: 'Fashion creator street lookbook reel',
      cat: 'Creators',
      dur: '00:19',
      views: '74.8K views',
      title: 'Street Lookbook Edit',
      meta: 'Delivered in 4 hours · Banjara Hills',
    },
  ];

  const DEFAULT_BOOKINGS = [
    {
      id: 'VRN-4091',
      client: 'Ananya & Rohan Sangeet',
      contact: '+91 98490 22114 · Jubilee Hills',
      plan: 'Standard Package',
      schedule: 'Hyderabad · 24 Dec',
      total: '₹45,000',
      status: 'Pending',
    },
    {
      id: 'VRN-4088',
      client: 'Third Wave Roastery',
      contact: '@thirdwaveroast · Indiranagar',
      plan: 'Growth Retainer',
      schedule: 'Bengaluru · Monthly',
      total: '₹22,000/mo',
      status: 'In Edit',
    },
    {
      id: 'VRN-4082',
      client: 'FinTech Summit Keynote',
      contact: 'BKC Convention · Mumbai',
      plan: 'Corporate Event',
      schedule: 'Mumbai · 14 Dec',
      total: '₹19,999',
      status: 'Delivered',
    },
  ];

  function formatINR(num) {
    const val = Number(num);
    if (!Number.isFinite(val)) return '₹0';
    return '₹' + val.toLocaleString('en-IN');
  }

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getPlans() {
    const saved = readJSON(STORAGE_KEYS.PLANS, null);
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  }

  function savePlans(plans) {
    return writeJSON(STORAGE_KEYS.PLANS, plans);
  }

  function getReels() {
    const saved = readJSON(STORAGE_KEYS.REELS, null);
    if (Array.isArray(saved)) return saved;
    return DEFAULT_REELS.map((item) => Object.assign({}, item));
  }

  function saveReels(reels) {
    return writeJSON(STORAGE_KEYS.REELS, reels);
  }

  function getBookings() {
    const saved = readJSON(STORAGE_KEYS.BOOKINGS, null);
    if (Array.isArray(saved) && saved.length > 0 && typeof saved[0] === 'object' && saved[0] !== null) {
      return saved;
    }
    if (Array.isArray(saved) && saved.length === 0) {
      return [];
    }
    return DEFAULT_BOOKINGS.map((item) => Object.assign({}, item));
  }

  function saveBookings(bookings) {
    return writeJSON(STORAGE_KEYS.BOOKINGS, bookings);
  }

  function addBooking(booking) {
    const current = getBookings();
    current.unshift(booking);
    return saveBookings(current);
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (!menuBtn || !mobileNav) return;

    const closeNav = () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) closeNav();
    });
  }

  function initScrollReveal() {
    document.documentElement.classList.add('js-motion');
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    targets.forEach((el) => {
      const delay = el.getAttribute('data-delay');
      if (delay) el.style.setProperty('--reveal-delay', delay + 'ms');
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function syncPlanCards() {
    const savedPlans = getPlans();
    const slugs = ['basic', 'standard', 'premium', 'ultimate', 'corporate', 'half-day', 'newborn', 'starter', 'growth', 'pro'];
    slugs.forEach((slug) => {
      const card = document.querySelector('article[data-pack-id="' + slug + '"]');
      if (!card) return;

      const priceVal = Number(savedPlans[slug + '-price']);
      const durationVal = savedPlans[slug + '-duration'];
      const descVal = savedPlans[slug + '-desc'];

      if (priceVal > 0) {
        const formatted = formatINR(priceVal);
        const bigPrice = card.querySelector('.pack-price');
        const monoPrice = card.querySelector('.pack-mono');
        if (bigPrice) bigPrice.textContent = formatted;
        if (monoPrice) {
          const parts = monoPrice.textContent.split('·');
          monoPrice.textContent = formatted + (parts[1] ? ' ·' + parts[1] : '');
        }
      }

      if (durationVal) {
        const durEl = card.querySelector('.pack-duration');
        const monoPrice = card.querySelector('.pack-mono');
        if (durEl) durEl.textContent = '/ ' + durationVal;
        if (monoPrice) {
          const left = monoPrice.textContent.split('·')[0].trim();
          monoPrice.textContent = left + ' · ' + durationVal;
        }
      }

      if (descVal) {
        const descEl = card.querySelector('.pack-desc');
        const listEl = card.querySelector('.pack-features');
        if (descEl) {
          descEl.textContent = descVal;
        } else if (listEl) {
          const items = descVal.split('·').map((s) => s.trim()).filter(Boolean);
          if (items.length > 0) {
            listEl.innerHTML = '';
            items.forEach((text) => {
              const li = document.createElement('li');
              li.className = 'flex items-center gap-2.5';
              const icon = document.createElement('span');
              icon.className = 'material-symbols-outlined text-title-lg text-dark-secondary';
              icon.setAttribute('aria-hidden', 'true');
              icon.textContent = 'check_circle';
              const span = document.createElement('span');
              span.className = 'font-body text-body-md text-dark-on-surface';
              span.textContent = text;
              li.appendChild(icon);
              li.appendChild(span);
              listEl.appendChild(li);
            });
          }
        }
      }
    });
  }

  function initPricingToggle() {
    const toggles = document.querySelectorAll('.mode-toggle');
    const retainers = document.getElementById('panel-retainers');
    const shoots = document.getElementById('panel-shoots');
    if (!toggles.length || !retainers || !shoots) return;

    const ACTIVE_TOGGLE = 'mode-toggle rounded-full bg-dark-inverse-surface px-4 py-2 text-dark-inverse-on-surface transition-colors duration-state-change ease-state-change';
    const IDLE_TOGGLE = 'mode-toggle rounded-full px-4 py-2 text-dark-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-dark-on-surface';

    function setMode(mode) {
      toggles.forEach((t) => {
        const active = t.getAttribute('data-mode') === mode;
        t.setAttribute('aria-pressed', active ? 'true' : 'false');
        t.className = active ? ACTIVE_TOGGLE : IDLE_TOGGLE;
      });
      retainers.hidden = mode !== 'retainers';
      shoots.hidden = mode !== 'shoots';

      const targetPanel = mode === 'retainers' ? retainers : shoots;
      targetPanel.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    }

    toggles.forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.getAttribute('data-mode')));
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'retainers') {
      setMode('retainers');
    }
  }

  function initFaqAccordions() {
    document.querySelectorAll('.faq-item').forEach((item) => {
      const btn = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      if (!btn || !panel) return;
      btn.addEventListener('click', () => {
        const isOpen = item.getAttribute('data-open') === 'true';
        const nextOpen = !isOpen;
        item.setAttribute('data-open', nextOpen ? 'true' : 'false');
        btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        panel.hidden = !nextOpen;
      });
    });
  }

  function sanitizeImageSrc(src, cat) {
    const fallback = FALLBACK_REEL_IMAGES[cat] || FALLBACK_REEL_IMAGES.Weddings;
    if (!src || typeof src !== 'string') return fallback;
    if (src.startsWith('https://lh3.googleusercontent.com/aida/')) return fallback;
    if (src.startsWith('assets/') || src.startsWith('data:image/') || src.startsWith('https://')) {
      return src;
    }
    return fallback;
  }

  window.VarnanaStore = {
    WHATSAPP_NUMBER,
    STORAGE_KEYS,
    FALLBACK_REEL_IMAGES,
    DEFAULT_REELS,
    DEFAULT_BOOKINGS,
    formatINR,
    getPlans,
    savePlans,
    getReels,
    saveReels,
    getBookings,
    saveBookings,
    addBooking,
    initMobileMenu,
    initScrollReveal,
    syncPlanCards,
    initPricingToggle,
    initFaqAccordions,
    sanitizeImageSrc,
  };
})();
