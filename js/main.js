document.addEventListener('DOMContentLoaded', () => {
  // Sticky Header Scroll Class
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile Drawer Toggle
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Hero Video Toggle
  const video = document.querySelector('.hero-video');
  const videoBtn = document.querySelector('.video-control-btn');
  if (video && videoBtn) {
    videoBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        videoBtn.setAttribute('aria-label', 'Pause background travel film');
        videoBtn.innerHTML = '&#10074;&#10074;';
      } else {
        video.pause();
        videoBtn.setAttribute('aria-label', 'Play background travel film');
        videoBtn.innerHTML = '&#9658;';
      }
    });
  }

  // IntersectionObserver Glide-In Animations
  const glideEls = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    glideEls.forEach(el => obs.observe(el));
  } else {
    glideEls.forEach(el => el.classList.add('in-view'));
  }

  // Animated Telemetry Stat Counters
  const counters = document.querySelectorAll('.stat-counter');
  counters.forEach(el => {
    const target = parseInt(el.dataset.target || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = current + suffix;
      }
    }, 28);
  });

  // Dynamic Typewriter Headline
  const typeEl = document.querySelector('.dynamic-typewriter');
  if (typeEl) {
    let phrases = ['Darjeeling & Tea Estates', 'North Sikkim & Gangtok', 'Sundarban & Dooars'];
    try {
      if (typeEl.dataset.phrases) phrases = JSON.parse(typeEl.dataset.phrases);
    } catch (e) {}
    let pIdx = 0, cIdx = 0, deleting = false;
    const tick = () => {
      const phrase = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        typeEl.textContent = phrase.slice(0, cIdx);
        if (cIdx === phrase.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 55);
      } else {
        cIdx--;
        typeEl.textContent = phrase.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 32);
      }
    };
    tick();
  }

  // Destination / Gallery Category Filter Rail
  const filterBtns = document.querySelectorAll('.filter-pill');
  const filterCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        filterCards.forEach(card => {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.display = show ? '' : 'none';
          if (show) card.classList.add('in-view');
        });
      });
    });
  }

  // Interactive Custom Route Recommender (Portfolio Utility - Zero Pricing)
  const regionSel = document.getElementById('plannerRegion');
  const paceSel = document.getElementById('plannerPace');
  const groupSel = document.getElementById('plannerGroup');
  const outTitle = document.getElementById('plannerTitle');
  const outList = document.getElementById('plannerList');
  const outLink = document.getElementById('plannerWaLink');
  if (regionSel && paceSel && groupSel && outTitle && outList && outLink) {
    const circuits = {
      sikkim: {
        title: 'Gangtok • Tsomgo • Lachung Yumthang',
        stops: ['NJP / Bagdogra direct private pickup', 'MG Marg walk, Tsomgo Lake & Baba Mandir', 'Lachen or Lachung alpine valley homestay']
      },
      darjeeling: {
        title: 'Darjeeling • Tiger Hill • Mirik & Takdah',
        stops: ['Sunrise Kanchenjunga view at Tiger Hill', 'Ghum Monastery & UNESCO Toy Train ride', 'Emerald tea estate bungalows & Ahaldara']
      },
      himachal: {
        title: 'Shimla • Kufri • Manali & Solang',
        stops: ['Christ Church Ridge heritage stroll', 'Cedar forest trails & Kullu riverside stops', 'Handpicked mountain-view family suites']
      },
      sundarban: {
        title: 'Sundarban • Dooars Forest Sanctuary',
        stops: ['Private canal cruise & watchtower permits', 'Gorumara & Jaldapara jeep safaris', 'Eco-village hospitality from Kolkata departures']
      }
    };
    const updatePlanner = () => {
      const r = regionSel.value;
      const p = paceSel.value;
      const g = groupSel.value;
      const data = circuits[r] || circuits.sikkim;
      outTitle.textContent = data.title;
      outList.innerHTML = data.stops.map(s => `<li>&#10003; ${s}</li>`).join('') + `<li>&#9733; Tailored for ${g} (${p})</li>`;
      const msg = encodeURIComponent(`Hi Aikatan Tours & Travels, we'd like a custom itinerary for ${data.title} (${g}, ${p}). Please share available departure dates.`);
      outLink.href = `https://wa.me/918481920180?text=${msg}`;
    };
    [regionSel, paceSel, groupSel].forEach(el => el.addEventListener('change', updatePlanner));
    updatePlanner();
  }

  // Contact Form -> WhatsApp Routing
  const contactForm = document.getElementById('inquiryForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('leadName')?.value.trim() || 'Traveler';
      const phone = document.getElementById('leadPhone')?.value.trim() || '';
      const dest = document.getElementById('leadDest')?.value || 'Sikkim & Darjeeling';
      const dates = document.getElementById('leadDates')?.value.trim() || 'Flexible dates';
      const notes = document.getElementById('leadNotes')?.value.trim() || '';
      const text = encodeURIComponent(`Hello Aikatan Tours & Travels,\nName: ${name}\nPhone: ${phone}\nCircuit: ${dest}\nTravel Window: ${dates}\nNotes: ${notes}`);
      window.open(`https://wa.me/918481920180?text=${text}`, '_blank', 'noopener');
    });
  }
});
