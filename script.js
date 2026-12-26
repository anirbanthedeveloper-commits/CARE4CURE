
// 20 real photos of Indian healthcare (free Pexels licence): [Pexels photo ID, category, caption]
const ALL_GALLERY = [
  [31499386,'nursing','Nurses coordinating patient care'],
  [35645529,'nursing','Trained nurses monitoring vitals'],
  [21826918,'nursing','Round-the-clock recovery support'],
  [12820069,'nursing','Safe, hygienic procedures'],
  [7351823,'physio','Guided mobility exercises'],
  [31427093,'physio','Stretching for flexibility'],
  [30945119,'physio','Strength and balance training'],
  [38494113,'physio','Therapy for back pain relief'],
  [38252281,'elderly','Bringing smiles to our elders'],
  [9031825,'elderly','Dignity in every stage of life'],
  [19170999,'elderly','Care that feels like family'],
  [35854304,'elderly','Attentive senior care'],
  [40060833,'elderly','Keeping families together at home'],
  [19438563,'doctors','Experienced doctors on call'],
  [27298084,'doctors','Doctor visits at your doorstep'],
  [34573451,'doctors','Specialists you can trust'],
  [36665085,'doctors','Clinical excellence'],
  [37517307,'doctors','A skilled medical team'],
  [34642915,'lab','Accurate lab diagnostics'],
  [34212681,'lab','Continuous staff training']
];
const GALLERY = document.body.dataset.service ? JSON.parse(document.getElementById('servicePhotos').textContent) : ALL_GALLERY;
const CAT_NAMES = {nursing:'Home Nursing',physio:'Physiotherapy',elderly:'Elderly Care',doctors:'Doctors',lab:'Lab & Training'};
const img = (id, w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}${h ? `&h=${h}&fit=crop` : ''}`;

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  // Preloader
  window.addEventListener('load', () => document.getElementById('preloader').classList.add('hide'));
  setTimeout(() => document.getElementById('preloader').classList.add('hide'), 2500);

  const heroVideo = document.querySelector('.hero-video'), heroPause = document.getElementById('heroPause');
  if (heroVideo && heroPause) {
    heroPause.addEventListener('click', () => { if (heroVideo.paused) { heroVideo.play().catch(() => {}); heroPause.textContent = 'Pause video'; } else { heroVideo.pause(); heroPause.textContent = 'Play video'; } });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { heroVideo.pause(); heroPause.textContent = 'Play video'; }
  }
  const selectedService = document.body.dataset.serviceName;
  if (selectedService) document.getElementById('service').value = selectedService;

  // Header + scroll progress
  const header = document.getElementById('header');
  const progress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (scrollY / h * 100) + '%';
  });

  // Mobile menu
  const toggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  toggle.setAttribute('aria-expanded','false');
  toggle.addEventListener('click', () => { const open = toggle.classList.toggle('open'); navLinks.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    toggle.classList.remove('open'); navLinks.classList.remove('open'); toggle.setAttribute('aria-expanded','false');
    document.querySelectorAll('.nav-services').forEach(d => d.open = false);
  }));

  // Heartbeat ripple where you click (stethoscope cursor effect)
  document.addEventListener('click', e => {
    const r = document.createElement('span');
    r.className = 'pulse-ripple';
    r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 700);
  });

  // Typing effect in hero
  const words = ['Home Nursing', 'Physiotherapy', 'Elderly Care', 'ICU Care', 'Post-Surgery Care'];
  const typed = document.getElementById('typed');
  let w = 0, c = words[0].length, deleting = true;
  const type = () => {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    if (deleting) { c--; if (c < 0) { deleting = false; w = (w + 1) % words.length; c = 0; } }
    else { c++; if (c > words[w].length) { deleting = true; setTimeout(type, 1800); return; } }
    setTimeout(type, deleting ? 45 : 90);
  };
  if (typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(type, 2200);

  // Gallery
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = GALLERY.map(([id, cat, cap], i) => `
    <figure class="gallery-item reveal" data-cat="${cat}" data-index="${i}">
      <img src="${img(id, 600)}" alt="${cap}" loading="lazy" />
      <figcaption class="cap"><small>${CAT_NAMES[cat]}</small>${cap}</figcaption>
    </figure>`).join('');

  // Marquee strip (duplicated for a seamless loop)
  const track = document.getElementById('marqueeTrack');
  const strip = GALLERY.map(([id, , cap]) => `<img src="${img(id, 440, 300)}" alt="${cap}" loading="lazy" />`).join('');
  if (track) track.innerHTML = strip + strip;

  // Filters
  document.querySelectorAll('#filters button').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('#filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    grid.querySelectorAll('.gallery-item').forEach(item => {
      item.classList.toggle('hidden', f !== 'all' && item.dataset.cat !== f);
    });
  }));

  // Lightbox
  const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  let lbIndex = 0;
  const visibleItems = () => [...grid.querySelectorAll('.gallery-item:not(.hidden)')].map(el => +el.dataset.index);
  const show = i => { const [id, , cap] = GALLERY[i]; lbIndex = i; lbImg.src = img(id, 1400); lbImg.alt = cap; lbCap.textContent = cap; };
  const step = d => { const v = visibleItems(); const pos = v.indexOf(lbIndex); show(v[(pos + d + v.length) % v.length]); };
  grid.addEventListener('click', e => {
    const item = e.target.closest('.gallery-item'); if (!item) return;
    show(+item.dataset.index); lb.classList.add('open');
  });
  document.getElementById('lbClose').onclick = () => lb.classList.remove('open');
  document.getElementById('lbPrev').onclick = e => { e.stopPropagation(); step(-1); };
  document.getElementById('lbNext').onclick = e => { e.stopPropagation(); step(1); };
  lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  // Reveal on scroll
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // 3D tilt on service cards (desktop only)
  if (matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => card.style.transform = '');
    });
  }

  // Animated counters
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.target, start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / 1800, 1);
        el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target).toLocaleString('en-IN') + (p === 1 && target >= 100 ? '+' : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

  // Testimonial slider (homepage only)
  const slides = document.getElementById('slides'), dotsWrap = document.getElementById('dots');
  if (slides && dotsWrap) {
    const total = slides.children.length; let current = 0, timer;
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
    const goTo = i => { current = i; slides.style.transform = `translateX(-${i * 100}%)`; [...dotsWrap.children].forEach((d, k) => d.classList.toggle('active', k === i)); };
    const pause = document.createElement('button');
    pause.className = 'motion-toggle'; pause.textContent = 'Pause reviews'; pause.setAttribute('aria-pressed','false');
    dotsWrap.after(pause);
    const start = () => { timer = setInterval(() => goTo((current + 1) % total), 5000); };
    pause.addEventListener('click', () => { if (timer) { clearInterval(timer); timer = null; pause.textContent = 'Play reviews'; pause.setAttribute('aria-pressed','true'); } else { start(); pause.textContent = 'Pause reviews'; pause.setAttribute('aria-pressed','false'); } });
    goTo(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) start();
    else { pause.textContent = 'Play reviews'; pause.setAttribute('aria-pressed','true'); }
  }

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight = null; });
      if (!isOpen) { item.classList.add('open'); const a = item.querySelector('.faq-a'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  // Booking form validation
  const form = document.getElementById('bookingForm'), msg = document.getElementById('formMsg');
  const nameInput = form.elements.namedItem('name');
  const phoneInput = form.elements.namedItem('phone');
  const serviceInput = form.elements.namedItem('service');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('.field').forEach(f => f.classList.remove('error'));
    const name = nameInput.value.trim(), phone = phoneInput.value.replace(/\D/g, ''), service = serviceInput.value;
    if (name.length < 2) { nameInput.parentElement.classList.add('error'); valid = false; }
    if (phone.length < 10) { phoneInput.parentElement.classList.add('error'); valid = false; }
    if (!service) { serviceInput.parentElement.classList.add('error'); valid = false; }
    if (!valid) { msg.className = 'form-msg fail'; msg.textContent = 'Please fill in your name, a valid phone number and the service required.'; return; }
    // Connect this to your backend, email service or WhatsApp here
    msg.className = 'form-msg success';
    msg.textContent = 'Your details have been checked, but this form is not connected to a delivery service yet. Please contact Help2Cure directly to arrange care.';
  });
});
