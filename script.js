(() => {
  // ===== Navbar scroll + mobile toggle =====
  const nav = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
    // active section
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  });

  toggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
  links.forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));

  // ===== Typing effect =====
  const words = ['Data Analyst', 'Machine Learning Enthusiast', 'Big Data Analytics Student', 'Power BI Developer'];
  const typed = document.querySelector('.typed');
  let wi = 0, ci = 0, deleting = false;
  function type() {
    const w = words[wi];
    typed.textContent = w.substring(0, ci);
    if (!deleting && ci < w.length) { ci++; setTimeout(type, 75); }
    else if (deleting && ci > 0) { ci--; setTimeout(type, 40); }
    else {
      if (!deleting) { deleting = true; setTimeout(type, 1600); }
      else { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 300); }
    }
  }
  if (typed) type();

  // ===== Reveal on scroll =====
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // skill bars
        if (e.target.classList.contains('skill-card')) {
          e.target.querySelectorAll('.bar i').forEach(b => {
            b.style.width = b.dataset.val + '%';
          });
        }
        // counters
        if (e.target.classList.contains('counter')) {
          const el = e.target.querySelector('b');
          const target = +el.dataset.count;
          const suffix = el.dataset.suffix || '';
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 60));
          const t = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(t); }
            el.textContent = cur + suffix;
          }, 24);
        }
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal, .skill-card, .counter').forEach(el => io.observe(el));

  // ===== Particles =====
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, parts;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(80, Math.floor((w * h) / 22000));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 0.4,
        c: Math.random() > 0.5 ? '139,92,246' : '34,211,238',
      }));
    };
    let mx = -9999, my = -9999;
    window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 0.6; p.y += dy / d * 0.6; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},.6)`;
        ctx.fill();
      });
      // connect
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i], b = parts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) {
            ctx.strokeStyle = `rgba(139,92,246,${0.12 * (1 - d / 110)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  // ===== Mouse parallax on hero visual + orbs =====
  const visual = document.querySelector('.hero-visual');
  const orbs = document.querySelectorAll('.bg-orb');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    if (visual) {
      visual.querySelectorAll('.float-card').forEach((c, i) => {
        const f = (i + 1) * 8;
        c.style.transform = `translate3d(${x * f}px,${y * f}px,0)`;
      });
    }
    orbs.forEach((o, i) => {
      const f = (i + 1) * 14;
      o.style.transform = `translate3d(${x * f}px,${y * f}px,0)`;
    });
  });

  // ===== Project card tilt =====
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // ===== Contact form =====
  const form = document.getElementById('contact-form');
  const msg = document.querySelector('.form-msg');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = form.querySelectorAll('.field');
    let ok = true;
    fields.forEach(f => f.classList.remove('error'));
    msg.className = 'form-msg';
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
    };
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.name) { form.name.closest('.field').classList.add('error'); ok = false; }
    if (!emailRe.test(data.email)) { form.email.closest('.field').classList.add('error'); ok = false; }
    if (!data.subject) { form.subject.closest('.field').classList.add('error'); ok = false; }
    if (data.message.length < 10) { form.message.closest('.field').classList.add('error'); ok = false; }
    if (!ok) {
      msg.textContent = 'Please fix the highlighted fields and try again.';
      msg.classList.add('error');
      return;
    }
    msg.textContent = "Thanks " + data.name + "! Your message has been sent. I'll get back to you soon.";
    msg.classList.add('success');
    form.reset();
  });

  // ===== Smooth scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const t = document.querySelector(id);
        if (t) { e.preventDefault(); window.scrollTo({ top: t.offsetTop - 70, behavior: 'smooth' }); }
      }
    });
  });
})();