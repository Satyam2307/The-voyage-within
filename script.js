"use strict";

function initLoader() {
  const loader = document.getElementById("loader");
  const revealEls = document.querySelectorAll(".reveal-up");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      // Trigger hero reveal animations
      revealEls.forEach(el => el.classList.add("visible"));
    }, 1800);
  });
}

function initCursor() {
  const cursor = document.getElementById("cursor");
  const trail = document.getElementById("cursor-trail");

  if (!cursor || window.matchMedia("(max-width: 768px)").matches) return;

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  });

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    trail.style.left = trailX + "px";
    trail.style.top = trailY + "px";
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  const hoverTargets = document.querySelectorAll(
    "a, button, .story-card, .timeline-item, .toggle-btn"
  );

  hoverTargets.forEach(el => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });
}

function initNav() {
  const nav = document.getElementById("nav");
  const progressBar = document.getElementById("nav-progress-bar");
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = Math.min((scrollY / maxScroll) * 100, 100);

    progressBar.style.width = progress + "%";

    if (scrollY > 80) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    mobileMenu.classList.toggle("open");
    document.body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
  });

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      mobileMenu.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
}

function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let stars = [];
  let animFrame;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    buildStars();
  }

  function buildStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 3500);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.2,
        speed: Math.random() * 0.015 + 0.003,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.85
          ? `rgba(201,169,110,${Math.random() * 0.7 + 0.2})`
          : `rgba(240,237,232,${Math.random() * 0.6 + 0.15})`
      });
    }
  }

  let tick = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    tick += 0.008;

    stars.forEach(star => {
      const opacity = 0.4 + 0.6 * Math.abs(Math.sin(tick * star.speed * 40 + star.phase));
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = star.color.replace(/[\d.]+\)$/, `${opacity.toFixed(2)})`);
      ctx.fill();
    });

    animFrame = requestAnimationFrame(draw);
  }

  resize();
  draw();

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
}

function initParallax() {
  const orbs = document.querySelectorAll(".parallax-orb[data-speed]");
  if (!orbs.length) return;

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    orbs.forEach(orb => {
      const speed = parseFloat(orb.dataset.speed);
      orb.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".scroll-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = i * 60;
          setTimeout(() => {
            entry.target.classList.add("revealed");
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  elements.forEach(el => observer.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll(".stat-number[data-target]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();

  function step(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); 
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }

  requestAnimationFrame(step);
}

const CARD_DATA = {
  nebula: {
    title: "Nebulae",
    body: "Nebulae are vast interstellar clouds of hydrogen, helium, and ionized gases. They serve as the birthplaces of stars — when regions within a nebula collapse under gravity, they heat up and ignite nuclear fusion. The Orion Nebula, visible to the naked eye, contains hundreds of young stars in the process of formation.",
    fact: "The largest known nebula, the Tarantula Nebula, is about 1,000 light-years across and contains over 800,000 stars."
  },
  blackhole: {
    title: "Black Holes",
    body: "Black holes are regions of spacetime where gravity is so overwhelming that nothing — not even light — can escape once it crosses the event horizon. They form when massive stars collapse at the end of their lives. Supermassive black holes, millions to billions of times the mass of our sun, lurk at the center of most large galaxies.",
    fact: "The black hole at the center of M87 galaxy, the first ever photographed in 2019, is 6.5 billion times the mass of our sun."
  },
  pulsar: {
    title: "Pulsars",
    body: "Pulsars are rapidly rotating neutron stars that emit beams of electromagnetic radiation from their poles. As they spin, these beams sweep across space like a cosmic lighthouse. They are among the most precise timekeepers in the universe — some rival atomic clocks in their accuracy.",
    fact: "The Crab Pulsar, remnant of a supernova observed in 1054 AD, rotates 30 times per second and is slowing down by just 38 nanoseconds per day."
  },
  wormhole: {
    title: "Wormholes",
    body: "Wormholes are hypothetical tunnels through spacetime predicted by Einstein's general relativity. They would theoretically connect two separate points in the universe, or even two different universes, acting as shortcuts through space. No wormhole has ever been observed, but they remain a fascinating frontier of theoretical physics.",
    fact: "For a wormhole to remain stable and traversable, it would require 'exotic matter' with negative energy density — a form of matter not yet confirmed to exist."
  },
  quasar: {
    title: "Quasars",
    body: "Quasars (quasi-stellar objects) are the most luminous and energetic objects in the known universe. They are active galactic nuclei powered by supermassive black holes consuming surrounding matter. The energy released as matter falls into the black hole outshines entire galaxies containing hundreds of billions of stars.",
    fact: "The most luminous quasar known, J0529-4351, shines with the brightness of 500 trillion suns and consumes matter equivalent to our sun every day."
  },
  darkmatter: {
    title: "Dark Matter",
    body: "Dark matter is an invisible form of matter that does not interact with light or electromagnetic radiation, making it impossible to directly observe. Yet it makes up about 27% of the universe's total mass-energy content. We know it exists because of its gravitational effects on visible matter and the large-scale structure of the cosmos.",
    fact: "If dark matter did not exist, galaxies would fly apart — their visible matter alone is not nearly enough gravity to hold them together as they spin."
  }
};

function initCards() {
  const cards = document.querySelectorAll(".story-card[data-card]");
  const modal = document.getElementById("cardModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalFact = document.getElementById("modalFact");
  const modalClose = document.getElementById("modalClose");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      const key = card.dataset.card;
      const data = CARD_DATA[key];
      if (!data) return;

      modalTitle.textContent = data.title;
      modalBody.textContent = data.body;
      modalFact.textContent = data.fact;

      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
}

function initTimeline() {
  const items = document.querySelectorAll(".timeline-item");
  const fill = document.getElementById("timelineFill");
  if (!items.length || !fill) return;

  function setActive(index) {
    items.forEach((item, i) => {
      item.classList.toggle("active", i <= index);
    });
    const pct = (index / (items.length - 1)) * 100;
    fill.style.height = pct + "%";
  }

  items.forEach((item, i) => {
    item.addEventListener("click", () => setActive(i));
    item.addEventListener("mouseenter", () => {
      if (!item.classList.contains("active")) {
        item.querySelector(".tl-dot").style.background = "rgba(201,169,110,0.4)";
      }
    });
    item.addEventListener("mouseleave", () => {
      if (!item.classList.contains("active")) {
        item.querySelector(".tl-dot").style.background = "";
      }
    });
  });

  const timelineEl = document.getElementById("timeline");
  if (!timelineEl) return;

  const scrollObserver = new IntersectionObserver(
    entries => {
      if (entries[0].isIntersecting) {
        let current = 0;
        const interval = setInterval(() => {
          setActive(current);
          current++;
          if (current >= items.length) clearInterval(interval);
        }, 600);
        scrollObserver.disconnect();
      }
    },
    { threshold: 0.3 }
  );

  scrollObserver.observe(timelineEl);
}

function initToggle() {
  const toggleBtns = document.querySelectorAll(".toggle-btn");
  const quote = document.getElementById("toggleQuote");
  if (!toggleBtns.length || !quote) return;

  const quotes = {
    cosmic: "From 14 billion light-years away, Earth is a pale blue dot — a mote of dust suspended in a sunbeam. Every king, every war, every love story — all on that tiny point.",
    human: "Yet on this small blue dot, you felt joy. You loved someone. You wondered about the stars. In the scale of the cosmos, consciousness itself is the most extraordinary event."
  };

  toggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;

      toggleBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const p = quote.querySelector("p");
      p.style.opacity = "0";
      p.style.transform = "translateY(8px)";

      setTimeout(() => {
        p.textContent = quotes[view];
        p.style.opacity = "1";
        p.style.transform = "translateY(0)";
      }, 250);
    });
  });

  const p = quote.querySelector("p");
  if (p) {
    p.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  }
}


function initBeginBtn() {
  const btn = document.getElementById("beginBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" });
  });
}

function initShare() {
  const shareBtn = document.getElementById("shareBtn");
  const toast = document.getElementById("shareToast");
  if (!shareBtn || !toast) return;

  shareBtn.addEventListener("click", e => {
    e.preventDefault();
    navigator.clipboard.writeText(window.location.href).then(() => {
      toast.classList.add("visible");
      setTimeout(() => toast.classList.remove("visible"), 3000);
    }).catch(() => {
      // Fallback for older browsers
      toast.textContent = "Copy the URL to share ✓";
      toast.classList.add("visible");
      setTimeout(() => toast.classList.remove("visible"), 3000);
    });
  });
}

function initFinalCanvas() {
  const canvas = document.getElementById("finalCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  let animFrame;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    buildParticles();
  }

  function buildParticles() {
    particles = [];
    const count = 60;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.6
          ? [201, 169, 110]
          : Math.random() > 0.5
          ? [78, 205, 196]
          : [240, 237, 232]
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      const [r, g, b] = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${p.alpha})`;
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const opacity = (1 - dist / 100) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(201,169,110,${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    animFrame = requestAnimationFrame(draw);
  }

  resize();
  draw();

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
}

function initSectionHighlight() {
  const sections = document.querySelectorAll(".section");
  const navLinks = document.querySelectorAll(".nav-links a[data-section]");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.style.color = link.getAttribute("href") === `#${id}`
              ? "var(--text)"
              : "";
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => observer.observe(s));
}

function initCardIconAnimations() {
  const featuredCard = document.querySelector(".story-card--featured .card-icon svg");
  if (!featuredCard) return;

  const ellipses = featuredCard.querySelectorAll("ellipse");
  let angle = 0;

  function spinRings() {
    angle += 0.3;
    if (ellipses[0]) {
      ellipses[0].style.transform = `rotate(${angle}deg)`;
      ellipses[0].style.transformOrigin = "center";
    }
    requestAnimationFrame(spinRings);
  }

  spinRings();
}

function initScrollTint() {
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = Array.from(sections).indexOf(entry.target);
          const hue = index * 15;

          document.documentElement.style.setProperty(
            "--dynamic-tint",
            `hsla(${220 + hue}, 60%, 10%, 0.03)`
          );
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach(s => observer.observe(s));
}

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initCursor();
  initNav();
  initStarfield();
  initParallax();
  initScrollReveal();
  initCounters();
  initCards();
  initTimeline();
  initToggle();
  initBeginBtn();
  initShare();
  initFinalCanvas();
  initSectionHighlight();
  initCardIconAnimations();
  initScrollTint();
});