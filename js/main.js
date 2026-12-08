/* ─── AGE GATE ─────────────────────────────────────────────────────────── */
(function () {
  const gate = document.getElementById('age-gate');
  if (!gate) return;

  if (localStorage.getItem('hop_age_verified') === '1') {
    gate.style.display = 'none';
    document.body.classList.remove('no-scroll');
    return;
  }

  document.body.classList.add('no-scroll');

  document.getElementById('age-yes').addEventListener('click', () => {
    localStorage.setItem('hop_age_verified', '1');
    gate.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { gate.style.display = 'none'; }, 500);
  });

  document.getElementById('age-no').addEventListener('click', () => {
    window.location.href = 'https://www.google.com';
  });
})();

/* ─── NAV SCROLL ───────────────────────────────────────────────────────── */
(function () {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const hasHero = !!document.querySelector('.hero');
  const threshold = 80;
  const check = () => nav.classList.toggle('nav--scrolled', !hasHero || window.scrollY > threshold);
  window.addEventListener('scroll', check, { passive: true });
  check();
})();

/* ─── MOBILE NAV ───────────────────────────────────────────────────────── */
(function () {
  const btn = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!btn || !mobileNav) return;

  btn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    btn.classList.toggle('active', open);
    document.body.classList.toggle('no-scroll', open);
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      btn.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });
})();

/* ─── SCROLL REVEAL ────────────────────────────────────────────────────── */
(function () {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ─── CART DRAWER ──────────────────────────────────────────────────────── */
(function () {
  const overlay = document.getElementById('drawer-overlay');
  const drawer  = document.getElementById('cart-drawer');
  const iframe  = document.getElementById('cart-iframe');
  const loading = document.getElementById('cart-loading');
  const closeBtn = document.getElementById('drawer-close');
  const locationSelect = document.getElementById('drawer-location');
  if (!overlay || !drawer || !iframe) return;

  const SAUCEY_BASE = 'https://direct.saucey.com/shop/house-of-pipes';
  const SAUCEY_URLS = {
    main:        SAUCEY_BASE,
    portland:    SAUCEY_BASE,
    hillsboro:   SAUCEY_BASE,
    salem:       SAUCEY_BASE,
    milwaukie:   SAUCEY_BASE,
    gresham:     SAUCEY_BASE,
    wilsonville: SAUCEY_BASE,
  };

  function openDrawer(locationKey, directUrl, zoneName) {
    const loc = locationKey || (locationSelect ? locationSelect.value : 'main');
    const url = directUrl || SAUCEY_URLS[loc] || SAUCEY_URLS.main;

    // Update drawer title with zone context
    const titleEl = drawer.querySelector('.cart-drawer__title');
    const zoneBar = document.getElementById('drawer-zone-bar');
    if (zoneName && titleEl) {
      titleEl.textContent = 'Delivering to ' + zoneName;
      if (zoneBar) { zoneBar.textContent = 'Enter your address at checkout to confirm delivery availability.'; zoneBar.style.display = 'block'; }
    } else {
      if (titleEl) titleEl.textContent = 'Shop House of Pipes';
      if (zoneBar) zoneBar.style.display = 'none';
    }

    loading && loading.classList.remove('hidden');
    iframe.src = url;
    iframe.onload = () => loading && loading.classList.add('hidden');

    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { iframe.src = ''; }, 400);
  }

  closeBtn && closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  locationSelect && locationSelect.addEventListener('change', () => {
    const loc = locationSelect.value;
    const url = SAUCEY_URLS[loc] || SAUCEY_URLS.main;
    loading && loading.classList.remove('hidden');
    iframe.src = url;
    iframe.onload = () => loading && loading.classList.add('hidden');
  });

  document.querySelectorAll('[data-shop]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openDrawer(el.dataset.shop, el.dataset.shopUrl || null, el.dataset.zoneName || null);
    });
  });

  window.openShopDrawer = openDrawer;
})();

/* ─── PRODUCT TABS ─────────────────────────────────────────────────────── */
(function () {
  const tabs = document.querySelectorAll('.product-tab');
  const cards = document.querySelectorAll('.product-card[data-category]');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.tab;
      cards.forEach(c => {
        const show = cat === 'all' || c.dataset.category === cat;
        c.style.display = show ? '' : 'none';
      });
    });
  });
})();

/* ─── LOCATION SEARCH ──────────────────────────────────────────────────── */
(function () {
  const input = document.getElementById('location-search');
  const cards = document.querySelectorAll('.location-card[data-city]');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    cards.forEach(c => {
      const city = c.dataset.city.toLowerCase();
      c.style.display = (!q || city.includes(q)) ? '' : 'none';
    });
  });

  const searchBtn = document.getElementById('location-search-btn');
  searchBtn && searchBtn.addEventListener('click', () => input.dispatchEvent(new Event('input')));
})();

/* ─── DYNAMIC YEAR ─────────────────────────────────────────────────────── */
(function () {
  const yr = new Date().getFullYear();
  document.querySelectorAll('#yr').forEach(el => { el.textContent = yr; });
})();

/* ─── PAGE TRANSITIONS ─────────────────────────────────────────────────── */
(function () {
  const overlay = document.getElementById('page-transition');
  if (!overlay) return;
  // Fade in the page on load
  requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add('loaded')));
  // Intercept internal links — fade out, then navigate
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:') || link.target === '_blank') return;
    link.addEventListener('click', e => {
      e.preventDefault();
      overlay.classList.remove('loaded');
      setTimeout(() => { window.location.href = href; }, 380);
    });
  });
})();

/* ─── HERO VIDEO SEQUENCER ─────────────────────────────────────────────── */
(function () {
  const videos = document.querySelectorAll('.hero__video');
  if (videos.length < 2) return;
  // Skip on mobile (background videos hidden anyway)
  if (window.matchMedia('(max-width: 768px)').matches) return;

  let current = 0;

  // Kick off the first video
  const playSafe = (v) => {
    const p = v.play();
    if (p && p.catch) p.catch(() => {/* autoplay blocked — ignore */});
  };
  playSafe(videos[0]);

  // When a video ends, fade to the next one
  videos.forEach((video, i) => {
    video.addEventListener('ended', () => {
      const next = (i + 1) % videos.length;
      // Reset next video to start
      videos[next].currentTime = 0;
      playSafe(videos[next]);
      // Crossfade
      videos[next].classList.add('active');
      video.classList.remove('active');
      current = next;
    });
    // Safety: if a video errors, skip to next
    video.addEventListener('error', () => {
      const next = (i + 1) % videos.length;
      videos[next].currentTime = 0;
      playSafe(videos[next]);
      videos[next].classList.add('active');
      video.classList.remove('active');
    });
  });
})();

/* ─── ANNOUNCE BAR ROTATOR ─────────────────────────────────────────────── */
(function () {
  const msgs = document.querySelectorAll('.bar__msg');
  if (msgs.length < 2) return;
  let idx = 0;
  setInterval(() => {
    msgs[idx].style.opacity = '0';
    setTimeout(() => {
      msgs[idx].classList.remove('bar__msg--active');
      idx = (idx + 1) % msgs.length;
      msgs[idx].classList.add('bar__msg--active');
      msgs[idx].style.opacity = '1';
    }, 300);
  }, 4000);
})();

/* ─── PARALLAX ─────────────────────────────────────────────────────────── */
(function () {
  const targets = document.querySelectorAll('[data-parallax]');
  if (!targets.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tick = () => {
    targets.forEach(el => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      const speed = parseFloat(el.dataset.parallax) || 0.18;
      el.style.transform = `translateY(${center * speed}px)`;
    });
  };
  window.addEventListener('scroll', tick, { passive: true });
  tick();
})();

/* ─── ETA ESTIMATOR ────────────────────────────────────────────────────── */
(function () {
  const input  = document.getElementById('eta-zip');
  const btn    = document.getElementById('eta-btn');
  const result = document.getElementById('eta-result');
  if (!input || !btn || !result) return;

  const zones = {
    '970': 'Salem', '971': 'Portland / Beaverton', '972': 'Portland',
    '973': 'Wilsonville', '974': 'Gresham', '975': 'Seaside / Coast',
    '976': 'Astoria', '986': 'Vancouver, WA',
  };
  const deliverable = new Set(['970','971','972','973','974','975','976','986']);

  function show(type, html) {
    result.className = 'eta-result eta-result--' + type;
    result.innerHTML = html;
    result.style.display = 'block';
  }

  function check() {
    const zip = input.value.trim();
    if (!/^\d{5}$/.test(zip)) { show('error', 'Please enter a valid 5-digit ZIP code.'); return; }
    const prefix = zip.slice(0, 3);
    const zone   = zones[prefix];
    const h = new Date().getHours();
    const m = new Date().getMinutes();

    if (deliverable.has(prefix)) {
      if (h < 18) {
        const etaH = Math.min(h + 2 + (m > 30 ? 1 : 0), 20);
        const ap   = etaH >= 12 ? 'PM' : 'AM';
        const h12  = etaH > 12 ? etaH - 12 : etaH || 12;
        show('success', `<strong>✓ We deliver to ${zone}!</strong><br>Estimated delivery by <strong>${h12}:00 ${ap} today</strong>. Order now to secure your slot.`);
      } else {
        show('warning', `<strong>We deliver to ${zone}.</strong><br>Same-day cutoff is 6 PM. Place your order <strong>tomorrow by noon</strong> for next same-day window.`);
      }
    } else if (zone) {
      show('info', `We don't currently deliver to ${zone}, but there may be a store nearby. <a href="locations.html">Find a location &rarr;</a>`);
    } else {
      show('info', `No delivery to ZIP ${zip} yet — but we're growing. <a href="locations.html">Find a store near you &rarr;</a>`);
    }
  }

  btn.addEventListener('click', check);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, 5); });
})();

/* ─── NEAREST STORE (GEOLOCATION) ─────────────────────────────────────── */
(function () {
  const btn = document.getElementById('nearest-store-btn');
  const out = document.getElementById('nearest-result');
  if (!btn) return;

  const stores = [
    { name:'Portland — NE Broadway',    lat:45.5427, lng:-122.6565, addr:'923 NE Broadway' },
    { name:'Portland — SE Division',     lat:45.5044, lng:-122.6491, addr:'2038 SE Division' },
    { name:'Portland — SE Hawthorne',    lat:45.5121, lng:-122.6328, addr:'4119 SE Hawthorne' },
    { name:'Portland — SE 82nd',         lat:45.4756, lng:-122.5775, addr:'7035 SE 82nd Ave' },
    { name:'Portland — NW St Helens',    lat:45.6108, lng:-122.7784, addr:'11080 NW St Helens Rd' },
    { name:'Portland — SE Powell',       lat:45.4731, lng:-122.5143, addr:'17120 SE Powell Blvd' },
    { name:'Gresham',                    lat:45.5046, lng:-122.4313, addr:'901 SW Highland Dr' },
    { name:'Milwaukie',                  lat:45.4544, lng:-122.6213, addr:'17185 SE McLoughlin' },
    { name:'Beaverton',                  lat:45.4695, lng:-122.8061, addr:'8622 SW Hall Blvd' },
    { name:'Hillsboro',                  lat:45.5098, lng:-122.9369, addr:'5121 SE Tualatin Valley Hwy' },
    { name:'Cornelius',                  lat:45.5199, lng:-123.0430, addr:'1886 E Baseline St' },
    { name:'Wilsonville — Boones Ferry', lat:45.2963, lng:-122.7609, addr:'30100 SW Boones Ferry Rd' },
    { name:'Wilsonville — Citizens Dr',  lat:45.3025, lng:-122.7753, addr:'8750 SW Citizens Dr' },
    { name:'Salem — Lancaster',          lat:44.9582, lng:-122.9897, addr:'605 Lancaster Dr NE' },
    { name:'Salem — Commercial',         lat:44.9118, lng:-123.0094, addr:'2946 Commercial St SE' },
    { name:'Oregon City 1',              lat:45.3565, lng:-122.6059, addr:'410 Molalla Ave' },
    { name:'Oregon City 2',              lat:45.3560, lng:-122.6054, addr:'502 Molalla Ave' },
    { name:'Happy Valley — 82nd',        lat:45.4497, lng:-122.5776, addr:'9980 SE 82nd Ave' },
    { name:'Happy Valley — Town Center', lat:45.4298, lng:-122.5350, addr:'15735 SE Town Center Dr' },
    { name:'Woodburn',                   lat:45.1543, lng:-122.8550, addr:'1537 MT Hood Ave' },
    { name:'Astoria',                    lat:46.1879, lng:-123.8313, addr:'1138 Commercial St' },
    { name:'Seaside',                    lat:45.9984, lng:-123.9218, addr:'S Roosevelt Dr' },
    { name:'Vancouver — 4th Plain',      lat:45.6417, lng:-122.6036, addr:'5210 E 4th Plain Blvd' },
    { name:'Vancouver — NE 72nd',        lat:45.6564, lng:-122.6012, addr:'3021 NE 72nd Dr' },
    { name:'Woodland, WA',               lat:45.9056, lng:-122.7429, addr:'1999 Pacific Ave' },
  ];

  function haversineMi(lat1, lon1, lat2, lon2) {
    const R = 3959, toR = Math.PI / 180;
    const dLat = (lat2 - lat1) * toR, dLon = (lon2 - lon1) * toR;
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*toR)*Math.cos(lat2*toR)*Math.sin(dLon/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  }

  btn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      if (out) { out.style.display='block'; out.textContent='Geolocation not supported in this browser.'; }
      return;
    }
    btn.textContent = 'Locating...';
    btn.disabled = true;
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      let nearest = null, minD = Infinity;
      stores.forEach(s => { const d = haversineMi(lat, lng, s.lat, s.lng); if (d < minD) { minD = d; nearest = s; } });
      btn.textContent = '📍 Find My Nearest Store';
      btn.disabled = false;
      if (out && nearest) {
        out.style.display = 'block';
        out.innerHTML = `<strong>${nearest.name}</strong>${nearest.addr} &mdash; ${minD.toFixed(1)} mi away`;
      }
      if (window.hopMap && nearest) window.hopMap.setView([nearest.lat, nearest.lng], 14, { animate: true });
    }, () => {
      btn.textContent = '📍 Find My Nearest Store';
      btn.disabled = false;
      if (out) { out.style.display='block'; out.textContent='Could not access your location. Please enable location permissions.'; }
    });
  });
})();

/* ─── MOBILE STICKY CTA — hide when hero CTAs in view */
(function () {
  const bar = document.getElementById('mobile-sticky-cta');
  if (!bar) return;
  const heroCtas = document.querySelector('.hero__ctas');
  if (!heroCtas) return;
  const obs = new IntersectionObserver(([entry]) => {
    bar.style.transform = entry.isIntersecting ? 'translateY(100%)' : 'translateY(0)';
    bar.style.transition = 'transform 0.3s ease';
  }, { threshold: 0.5 });
  obs.observe(heroCtas);
})();
