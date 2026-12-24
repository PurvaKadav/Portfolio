

/* ─── Page Load Stagger Entrance ─── */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
});

/* ─── Custom Minimal Cursor (• normal · VIEW ↗ / OPEN ↗ / EMAIL ↗ on hover) ─── */
const cursorOuter = document.getElementById('cursor-outer');
const cursorDot = document.getElementById('cursor-dot');

let mouseX = 0, mouseY = 0;
let outerX = 0, outerY = 0;
let isCursorVisible = false;

if (cursorOuter && cursorDot) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
    if (!isCursorVisible) {
      cursorDot.style.opacity = '1';
      isCursorVisible = true;
    }
  });

  (function animateOuter() {
    outerX += (mouseX - outerX) * 0.22;
    outerY += (mouseY - outerY) * 0.22;
    cursorOuter.style.left = outerX + 'px';
    cursorOuter.style.top = outerY + 'px';
    requestAnimationFrame(animateOuter);
  })();

  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0';
    document.body.classList.remove('cursor-label', 'cursor-hover');
    isCursorVisible = false;
  });
  document.addEventListener('mouseenter', () => {
    cursorDot.style.opacity = '1';
    isCursorVisible = true;
  });
}

// Contextual Cursor Label & Hover Logic via Event Delegation
document.addEventListener('mouseover', e => {
  const emailEl = e.target.closest('a[href^="mailto:"], [data-cursor="email"]');
  const caseEl = e.target.closest('.open-case, [data-cursor="open"], .featured-card-link');
  const projectEl = e.target.closest('.experiment-card, .work-card, .project-strip-item, [data-cursor="view"]');

  let label = '';
  if (emailEl) {
    label = 'EMAIL ↗';
  } else if (caseEl) {
    const isCaseStudy = caseEl.classList.contains('open-case') ||
      caseEl.getAttribute('data-cursor') === 'open' ||
      /case study/i.test(caseEl.textContent || '');
    label = isCaseStudy ? 'OPEN ↗' : 'VIEW ↗';
  } else if (projectEl) {
    label = 'VIEW ↗';
  }

  if (label && cursorOuter) {
    cursorOuter.textContent = label;
    document.body.classList.add('cursor-label');
    document.body.classList.remove('cursor-hover');
    return;
  }

  document.body.classList.remove('cursor-label');
  const target = e.target.closest('.nav-item, .brand, .hover-text-line, .hero-photo-wrap, button, a, .close, .principle-list button, .flip-card, .vinyl-wrap-standalone, .gallery-card, .gallery-arrow, .gallery-nav-link, .gallery-visit-btn');
  if (target) {
    document.body.classList.add('cursor-hover');
  } else {
    document.body.classList.remove('cursor-hover');
  }
});

// Flip card touch/click support
document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});

// Project Strip Accordion click/touch support
const stripItems = document.querySelectorAll('.project-strip-item');
stripItems.forEach(item => {
  item.addEventListener('click', () => {
    stripItems.forEach(other => {
      if (other !== item) other.classList.remove('active');
    });
    item.classList.toggle('active');
  });
});

/* ─── Portrait 3D Tilt ─── */
const photoWrap = document.querySelector('.hero-photo-wrap');
const photo = document.querySelector('.hero-photo');

if (photoWrap && photo) {
  photoWrap.addEventListener('mousemove', e => {
    const rect = photoWrap.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Subtle 3D rotation angles
    const rotateX = -y / (rect.height / 6);
    const rotateY = x / (rect.width / 6);

    photo.style.transform = `scale(1.03) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    photo.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2 + 18}px 30px rgba(23, 24, 21, 0.2)`;
  });

  photoWrap.addEventListener('mouseleave', () => {
    photo.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
    photo.style.boxShadow = '14px 18px 0 rgba(23,24,21,.14)';
  });
}


const details = {
  "01": { title: "PlantBud", copy: "A people-first plant care experience rooted in learning, guidance, and community, designed to make botany approachable for everyone.", tags: ["UX Research", "UI Design", "Prototyping"] },
  "02": { title: "Fintech", copy: "Simplifying complex insurance journeys through user-centered design and a streamlined digital interface.", tags: ["UX Case Study", "Web Redesign", "Fintech"] },
  "03": { title: "Saakav", copy: "Beyond the Harvest — unlocking the value of Konkan's agricultural resources through a multichannel resource-to-demand connection platform.", tags: ["UX Studio Project", "Service Design", "Multichannel"] },
  "04": { title: "Tambat Ali", copy: "An ethnographic research deep-dive exploring the heritage, crafts, and economic trade of Pune's traditional coppersmith community.", tags: ["Design Research", "Ethnography", "Craft Heritage"] }
};

const modal = document.querySelector('.case-modal');
if (modal) {
  document.querySelectorAll('.open-case').forEach(button => button.addEventListener('click', () => {
    const data = details[button.closest('.project').dataset.project];
    modal.querySelector('.modal-count span').textContent = data.title.toUpperCase();
    modal.querySelector('h2').textContent = data.title;
    modal.querySelector('p').textContent = data.copy;
    modal.querySelector('.modal-tags').innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join('');
    modal.showModal();
  }));
  modal.querySelector('.close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
}

/* ─── Scroll Reveal ─── */
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('visible');
}), { threshold: .12 });
document.querySelectorAll('.project, .intro h2, .about-grid, .facts, .principles h2').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

/* ─── Eye Tracking ─── */
document.addEventListener('mousemove', e => {
  const pupils = document.querySelectorAll('.pupil');
  pupils.forEach(pupil => {
    const eye = pupil.parentElement;
    const rect = eye.getBoundingClientRect();
    const eyeX = rect.left + rect.width / 2;
    const eyeY = rect.top + rect.height / 2;

    const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX);
    const distance = 4; // limit range of pupil inside the eye
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    pupil.style.transform = `translate(${x}px, ${y}px)`;
  });
});

/* ─── Mobile Navigation Toggle ─── */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('nav-open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (navHeader) {
      navHeader.classList.toggle('menu-active', isOpen);
    }
  });

  // Close mobile menu when clicking any navigation link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('nav-open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      if (navHeader) navHeader.classList.remove('menu-active');
    });
  });
}

/* ─── Scroll Header Shrink ─── */
const navHeader = document.querySelector('.nav');
if (navHeader) {
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navHeader.classList.add('scrolled');
    } else {
      navHeader.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  // Call once immediately to check initial scroll position
  handleScroll();
}

/* ─── About Hero Poster Letter Scroll Shrink ─── */
const posterCardWrap = document.getElementById('posterCardWrap');
if (posterCardWrap) {
  let isTicking = false;
  const updatePosterScale = () => {
    const scrollY = window.scrollY;
    // Over the first 450px of scroll, smoothly scale from 1 down to 0.74
    const progress = Math.min(Math.max(scrollY / 450, 0), 1);
    const scale = 1 - (progress * 0.26); // 1.0 -> 0.74
    const opacity = 1 - (progress * 0.18); // 1.0 -> 0.82
    const translateY = progress * 30; // subtle depth parallax
    posterCardWrap.style.transform = `scale(${scale}) translateY(${translateY}px)`;
    posterCardWrap.style.opacity = opacity;
    isTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!isTicking) {
      window.requestAnimationFrame(updatePosterScale);
      isTicking = true;
    }
  }, { passive: true });
  updatePosterScale();
}

/* ─── Sony Camera & Side Text Scroll Synchronization ─── */
const aboutNowSection = document.getElementById('now');
const cameraDevice = document.querySelector('.digital-camera-device, .sony-camera-device');
const cameraPhoto = document.querySelector('.camera-photo, .sony-camera-photo');
const aboutRevealTexts = document.querySelectorAll('.current-copy .reveal-text');

if (aboutNowSection && cameraDevice) {
  let isAboutTicking = false;

  const handleCameraScroll = () => {
    const rect = aboutNowSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Calculate how far section has scrolled through viewport (0 to 1)
    const totalDist = windowHeight + rect.height;
    const currentDist = windowHeight - rect.top;
    const rawProgress = currentDist / totalDist;
    const progress = Math.min(Math.max(rawProgress, 0), 1);

    // Subtle parallax tilt and depth zoom for camera on scroll
    const rotateY = (0.5 - progress) * 6; // -3deg to +3deg
    const rotateX = (progress - 0.5) * 4;
    const photoScale = 1 + (progress * 0.08); // 1.0 -> 1.08 scale

    cameraDevice.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    if (cameraPhoto) {
      cameraPhoto.style.transform = `scale(${photoScale})`;
    }

    // Staggered reveal for each line of text on the right side
    aboutRevealTexts.forEach((el, idx) => {
      const triggerThreshold = 0.20 + (idx * 0.06);
      if (progress >= triggerThreshold) {
        el.classList.add('is-visible');
      } else {
        el.classList.remove('is-visible');
      }
    });

    isAboutTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!isAboutTicking) {
      window.requestAnimationFrame(handleCameraScroll);
      isAboutTicking = true;
    }
  }, { passive: true });

  // Initial trigger
  handleCameraScroll();
}

/* ─── Physical Paper Filing Folder Interaction (Touch & Accessibility) ─── */
const physicalFolders = document.querySelectorAll('.physical-folder');
if (physicalFolders.length > 0) {
  physicalFolders.forEach((sheet) => {
    sheet.addEventListener('click', (e) => {
      const isAlreadyExpanded = sheet.classList.contains('is-expanded');
      physicalFolders.forEach((s) => s.classList.remove('is-expanded'));
      if (!isAlreadyExpanded) {
        sheet.classList.add('is-expanded');
      }
    });

    sheet.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isAlreadyExpanded = sheet.classList.contains('is-expanded');
        physicalFolders.forEach((s) => s.classList.remove('is-expanded'));
        if (!isAlreadyExpanded) {
          sheet.classList.add('is-expanded');
        }
      }
    });
  });
}


/* ─── Interactive Editorial Project Mosaic Wall (Mobile & Keyboard Expansion) ─── */
const mosaicTiles = document.querySelectorAll('.mosaic-tile');
if (mosaicTiles.length > 0) {
  mosaicTiles.forEach((tile) => {
    // Touch tap / click toggle for mobile touch screens
    tile.addEventListener('click', (e) => {
      // If screen is mobile/tablet, allow first tap to expand tile, second tap to open link
      if (window.innerWidth <= 900) {
        if (!tile.classList.contains('is-expanded')) {
          e.preventDefault();
          mosaicTiles.forEach((t) => t.classList.remove('is-expanded'));
          tile.classList.add('is-expanded');
        }
      }
    });

    tile.addEventListener('focus', () => {
      mosaicTiles.forEach((t) => t.classList.remove('is-expanded'));
      tile.classList.add('is-expanded');
    });

    tile.addEventListener('blur', () => {
      tile.classList.remove('is-expanded');
    });
  });
}

/* ─── Footer Signature Scroll Reveal Animation (Replays on Enter) ─── */
const footerSig = document.getElementById('footerSignatureWrap');
if (footerSig) {
  const sigObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        footerSig.classList.add('is-visible');
      } else {
        footerSig.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.12 });

  sigObserver.observe(footerSig);
}

/* ─── Overlapping Archival Paper Slips Stack Interaction ─── */
const paperSlips = document.querySelectorAll('.paper-slip');
if (paperSlips.length > 0) {
  paperSlips.forEach((slip) => {
    slip.addEventListener('mouseenter', () => {
      paperSlips.forEach((s) => s.classList.remove('is-active'));
      slip.classList.add('is-active');
    });

    slip.addEventListener('click', () => {
      const isActive = slip.classList.contains('is-active');
      paperSlips.forEach((s) => s.classList.remove('is-active'));
      if (!isActive) {
        slip.classList.add('is-active');
      }
    });

    slip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isActive = slip.classList.contains('is-active');
        paperSlips.forEach((s) => s.classList.remove('is-active'));
        if (!isActive) {
          slip.classList.add('is-active');
        }
      }
    });
  });

  const stackContainer = document.querySelector('.paper-stack-container');
  if (stackContainer) {
    stackContainer.addEventListener('mouseleave', () => {
      paperSlips.forEach((s) => s.classList.remove('is-active'));
    });
  }
}

/* ─── Split Editorial Work Showcase & Revolving Dial System ─── */
function initEditorialWorkShowcase() {
  const workGrid = document.getElementById('workGrid');
  const cards = Array.from(document.querySelectorAll('.work-card'));
  const catButtons = Array.from(document.querySelectorAll('.work-cat-btn'));
  const orbInnerRing = document.getElementById('orbInnerRing');
  const orbOuterSvg = document.querySelector('.orb-ring-outer-svg');
  const orbTexture = document.getElementById('workOrbTexture');
  const activeIndicator = document.getElementById('workActiveIndicator');
  const endSpacer = document.getElementById('workGridEndSpacer');
  const resetBtn = document.getElementById('workRailResetBtn');

  if (!workGrid || cards.length === 0) return;

  let activeFilter = null;
  let ambientAngle = 0;
  let scrollAngle = 0;
  let boostAngle = 0;
  let targetBoost = 0;
  let lastScrollY = window.scrollY;
  let lastTime = performance.now();

  // Continuous ambient + scroll-driven revolution loop
  function tickDial(now) {
    const dt = Math.min((now - lastTime) / 16.667, 3);
    lastTime = now;

    ambientAngle += 0.14 * dt;
    boostAngle += (targetBoost - boostAngle) * 0.08;

    const innerDeg = ambientAngle + scrollAngle + boostAngle;
    const outerDeg = -(ambientAngle * 0.65) + (scrollAngle * 0.55) - (boostAngle * 0.45);
    const sphereDeg = (ambientAngle * 0.3) + (scrollAngle * 0.25);

    if (orbInnerRing) {
      orbInnerRing.style.transform = `rotate(${innerDeg.toFixed(2)}deg)`;
    }
    if (orbOuterSvg) {
      orbOuterSvg.style.transform = `rotate(${outerDeg.toFixed(2)}deg)`;
    }
    if (orbTexture) {
      orbTexture.style.transform = `rotate(${sphereDeg.toFixed(2)}deg)`;
    }

    requestAnimationFrame(tickDial);
  }
  requestAnimationFrame(tickDial);

  // Rotate dial smoothly in sync with page scroll
  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    const delta = currentY - lastScrollY;
    scrollAngle += delta * 0.22;
    lastScrollY = currentY;
  }, { passive: true });

  function updateCategoryHighlights(catsCsv) {
    if (activeFilter) return;
    const cats = (catsCsv || '').split(',').map(c => c.trim().toUpperCase()).filter(Boolean);
    catButtons.forEach(btn => {
      const btnCat = (btn.getAttribute('data-cat') || '').toUpperCase();
      btn.classList.toggle('is-active', cats.includes(btnCat));
    });
  }

  function activateCard(card) {
    if (!card || card.classList.contains('is-hidden')) return;
    cards.forEach(c => c.classList.remove('is-active'));
    card.classList.add('is-active');

    const num = String(card.getAttribute('data-num') || '1').padStart(2, '0');
    const total = String(cards.filter(c => !c.classList.contains('is-hidden')).length).padStart(2, '0');
    if (activeIndicator) {
      activeIndicator.textContent = `${num} / ${total}`;
    }

    updateCategoryHighlights(card.getAttribute('data-cats'));
  }

  function applyCategoryFilter(catName) {
    if (activeFilter === catName) {
      activeFilter = null;
    } else {
      activeFilter = catName;
    }

    targetBoost += 55;

    catButtons.forEach(btn => {
      const btnCat = btn.getAttribute('data-cat');
      const isMatch = activeFilter && btnCat === activeFilter;
      btn.classList.toggle('is-filtered', Boolean(isMatch));
      if (activeFilter) {
        btn.classList.toggle('is-active', Boolean(isMatch));
      }
    });

    let visibleSlot = 0;
    cards.forEach(card => {
      const cardCats = (card.getAttribute('data-cats') || '').split(',').map(c => c.trim().toUpperCase());
      const matches = !activeFilter || cardCats.includes(activeFilter.toUpperCase());
      if (matches) {
        visibleSlot += 1;
        card.classList.remove('is-hidden');
        card.setAttribute('data-slot', String(visibleSlot));
      } else {
        card.classList.add('is-hidden');
        card.removeAttribute('data-slot');
      }
    });

    if (endSpacer) {
      if (visibleSlot > 0) {
        endSpacer.style.display = 'block';
        endSpacer.style.gridColumn = visibleSlot % 2 === 1 ? '1' : '2';
        endSpacer.style.gridRow = String(visibleSlot + 1);
      } else {
        endSpacer.style.display = 'none';
      }
    }

    const firstVisible = cards.find(c => !c.classList.contains('is-hidden'));
    if (firstVisible) {
      activateCard(firstVisible);
    }
  }

  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyCategoryFilter(btn.getAttribute('data-cat'));
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (activeFilter) {
        applyCategoryFilter(activeFilter);
      } else {
        targetBoost += 75;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => activateCard(card));
    card.addEventListener('focus', () => activateCard(card));
  });

  // Scroll-spy for cards scrolling past the viewport center
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
        activateCard(entry.target);
      }
    });
  }, {
    threshold: 0.4,
    rootMargin: '-18% 0px -35% 0px'
  });

  cards.forEach(card => cardObserver.observe(card));
  if (cards[0]) {
    activateCard(cards[0]);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initEditorialWorkShowcase();
    initOnboardingAnimation();
  });
} else {
  initEditorialWorkShowcase();
  initOnboardingAnimation();
}

/* ─── Onboarding Writing Animation Launch ─── */
function initOnboardingAnimation() {
  const overlay = document.getElementById('onboardingOverlay');
  const skipBtn = document.getElementById('skipOnboarding');
  if (!overlay) {
    return;
  }

  let dismissed = false;
  const autoDismissTimer = setTimeout(() => {
    dismissOnboarding();
  }, 2300);

  function dismissOnboarding() {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(autoDismissTimer);
    overlay.classList.add('dismissed');
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 1000);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', dismissOnboarding);
  }
}

/* ─── About Sony Camera: Show & Play Full Clip on Hover ─── */
function initAboutCameraVideo() {
  const device = document.getElementById('sonyCameraDevice');
  const video = document.getElementById('aboutCameraVideo');
  if (!device || !video) return;

  const startVideo = () => {
    video.currentTime = 0;
    video.playbackRate = 1.8;
    video.play().catch(() => { });
  };
  const stopVideo = () => {
    video.pause();
  };

  device.addEventListener('mouseenter', startVideo);
  device.addEventListener('focus', startVideo);
  device.addEventListener('mouseleave', stopVideo);
  device.addEventListener('blur', stopVideo);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAboutCameraVideo);
} else {
  initAboutCameraVideo();
}

/* ─── Hero Entrance IntersectionObserver (replays every time hero enters viewport) ─── */
function initHeroEntranceAnimation() {
  const heroSection = document.querySelector('.hero');
  if (!heroSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        heroSection.classList.add('hero-visible');
      } else {
        heroSection.classList.remove('hero-visible');
      }
    });
  }, { threshold: 0.5 });

  observer.observe(heroSection);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeroEntranceAnimation);
} else {
  initHeroEntranceAnimation();
}

/* ─── Featured Projects Stack & Bouncy Name IntersectionObserver ─── */
function initFeaturedProjectsAnimation() {
  const projectsSection = document.querySelector('.featured-projects');
  const projectsGrid = document.querySelector('.featured-projects .featured-grid');
  if (!projectsSection || !projectsGrid) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        projectsSection.classList.add('projects-visible');
      } else {
        projectsSection.classList.remove('projects-visible');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '-60px 0px -120px 0px'
  });

  observer.observe(projectsGrid);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFeaturedProjectsAnimation);
} else {
  initFeaturedProjectsAnimation();
}

/* ─── Experiment Cards: Hugo-Style Expanding Accordion ─── */
function initExperimentCardsAnimation() {
  const accordion = document.getElementById('expAccordion');
  if (!accordion) return;

  const cards = Array.from(accordion.querySelectorAll('.exp-accordion-card'));
  const prevBtn = document.getElementById('expPrevBtn');
  const nextBtn = document.getElementById('expNextBtn');
  if (!cards.length) return;

  function expandIndex(idx) {
    const safeIdx = ((idx % cards.length) + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const active = i === safeIdx;
      card.classList.toggle('is-expanded', active);
      card.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
  }

  cards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      expandIndex(idx);
    });
    card.addEventListener('click', (e) => {
      if (e.target.closest('.exp-acc-link')) return;
      expandIndex(idx);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        expandIndex(idx);
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const current = cards.findIndex(c => c.classList.contains('is-expanded'));
      expandIndex((current === -1 ? 0 : current) - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const current = cards.findIndex(c => c.classList.contains('is-expanded'));
      expandIndex((current === -1 ? 0 : current) + 1);
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initExperimentCardsAnimation);
} else {
  initExperimentCardsAnimation();
}

/* ─── Work Page: Folioir Typographic Index Showcase ─── */
function initWorkCreativeHero() {
  const section = document.getElementById('workFolioir');
  const listEl = document.getElementById('wfList');
  if (!section || !listEl) return;

  const projects = [
    { title: 'PlantBud', category: 'PRODUCT', year: '2025', desc: 'A people-first plant-care app rooted in learning, guidance, and community', img: 'assets/plantbud_cover.jpg', url: 'https://www.behance.net/gallery/252331817/PlantBud-A-Thoughtful-Plant-Care-Companion' },
    { title: 'Nivaara', category: 'RESEARCH', year: '2026', desc: 'Designing anemia care for women through preventive health tracking and insights', img: 'assets/nivaara_cover.png', url: 'https://www.behance.net/gallery/243197947/Nivaara-Designing-Anemia-Care-For-Women' },
    { title: 'Saakav', category: 'PRODUCT', year: '2026', desc: "Unlocking the value of Konkan's agricultural resources through a multichannel platform", img: 'assets/saakav_cover.jpg', url: 'https://www.behance.net/gallery/259073553/Saakav-Turning-Hidden-Resources-into-Possibilities' },
    { title: 'Tambat Ali', category: 'RESEARCH', year: '2026', desc: "Bridging Pune's traditional copper craft heritage with modern trade", img: 'assets/tambat_ali_cover.png', url: 'https://www.behance.net/gallery/250634023/Tambat-Ali-Bridging-Tradition-and-Trade' },
    { title: 'FleetLens', category: 'PRODUCT', year: '2026', desc: 'From raw fleet data to trusted decisions — real-time video telematics UX', img: 'assets/fleetlens.jpg', url: 'https://www.behance.net/gallery/255315781/FleetLens-From-Fleet-Data-to-Trusted-Decisions' },
    { title: 'PlantBud — AI Evolution', category: 'PRODUCT', year: '2026', desc: 'Designing for AI and reimagining intelligent, empathetic plant care', img: 'assets/plantbud_ai_cover.jpg', url: 'https://www.behance.net/gallery/258170721/Designing-for-AI-Reimagining-Plant-Care' },
    { title: 'Robo Arm (NexGrip)', category: 'VISUAL', year: '2026', desc: "Your hand, the robot's movement — intuitive robotic arm & HMI design", img: 'assets/nexgrip_cover.jpg', url: 'https://www.behance.net/gallery/259350507/NexGrip-Your-Hand-The-Robots-Movement' },
    { title: 'PosturX', category: 'VISUAL', year: '2026', desc: 'Small inputs, a healthier you — tangible posture awareness hardware UI', img: 'assets/cover_09_posturx.jpg', url: 'https://www.behance.net/5c5c5eb4' },
    { title: 'Belan', category: 'PRODUCT', year: '2025', desc: 'Smart roti vending & home kitchen product', img: 'assets/belan.png', url: 'https://www.behance.net/5c5c5eb4' },
    { title: 'Fintech', category: 'PRODUCT', year: '2026', desc: 'Travel insurance website redesign case study', img: 'assets/fintech.jpg', url: 'https://www.behance.net/gallery/247076405/Fintech-UX-Case-Study-Website-Redesign' },
    { title: 'Nestly', category: 'PRODUCT', year: '2025', desc: 'Sustainable home decor & artisan commerce', img: 'assets/cover_04_nestly.jpg', url: 'https://www.behance.net/5c5c5eb4' },
    { title: 'Public Service Access', category: 'RESEARCH', year: '2025', desc: 'Reframing civic service touchpoints in India', img: 'assets/strip_03_public_service.png', url: 'https://www.behance.net/gallery/249836531/Reframing-Public-Service-Access-in-India' },
    { title: 'Beyond ID Cards', category: 'RESEARCH', year: '2025', desc: 'Designing for compliance & campus identity', img: 'assets/strip_04_compliance.png', url: 'https://www.behance.net/gallery/250634993/Beyond-ID-Cards-Frictionless-Campus-Access' },
    { title: 'Notion Audit', category: 'RESEARCH', year: '2025', desc: 'If Notion Was a Person — emotional UX study', img: 'assets/cover_03_notion_audit.png', url: 'https://www.behance.net/5c5c5eb4' },
    { title: 'PMPL Bus Navigator', category: 'PRODUCT', year: '2025', desc: 'Public transit navigation & live arrival clarity', img: 'assets/cover_01_pmpl.jpg', url: 'https://www.behance.net/5c5c5eb4' }
  ];

  const countLabel = document.getElementById('wfCountLabel');
  const cntAll = document.getElementById('wfCntAll');
  const cntProduct = document.getElementById('wfCntProduct');
  const cntResearch = document.getElementById('wfCntResearch');
  const cntVisual = document.getElementById('wfCntVisual');

  const previewMedia = document.getElementById('wfPreviewMedia');
  const previewImg = document.getElementById('wfPreviewImg');
  const previewDesc = document.getElementById('wfPreviewDesc');
  const previewCat = document.getElementById('wfPreviewCat');
  const previewYear = document.getElementById('wfPreviewYear');
  const previewLink = document.getElementById('wfPreviewLink');
  const themeBtn = document.getElementById('wfThemeToggle');
  const themeIcon = document.getElementById('wfThemeIcon');

  if (cntAll) cntAll.textContent = projects.length;
  if (cntProduct) cntProduct.textContent = projects.filter(p => p.category === 'PRODUCT').length;
  if (cntResearch) cntResearch.textContent = projects.filter(p => p.category === 'RESEARCH').length;
  if (cntVisual) cntVisual.textContent = projects.filter(p => p.category === 'VISUAL').length;

  const rows = [];

  function setActiveProject(idx) {
    const p = projects[idx];
    if (!p) return;
    rows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
    if (previewImg) { previewImg.src = p.img; previewImg.alt = p.title; }
    if (previewDesc) previewDesc.textContent = p.desc;
    if (previewCat) previewCat.textContent = p.category.charAt(0) + p.category.slice(1).toLowerCase();
    if (previewYear) previewYear.textContent = p.year;
    if (previewMedia) previewMedia.href = p.url;
    if (previewLink) previewLink.href = p.url;
  }

  let isHoveringList = false;

  projects.forEach((proj, i) => {
    const row = document.createElement('a');
    row.className = 'wf-row';
    row.href = proj.url;
    row.target = '_blank';
    row.rel = 'noopener noreferrer';
    row.setAttribute('data-cursor', 'open');
    row.innerHTML = `<span class="wf-row-title">${proj.title}</span><span class="wf-row-meta">${proj.category} &nbsp;${proj.year}</span>`;

    row.addEventListener('mouseenter', () => {
      isHoveringList = true;
      listEl.classList.add('has-hover');
      setActiveProject(i);
    });
    row.addEventListener('focus', () => {
      listEl.classList.add('has-hover');
      setActiveProject(i);
    });

    listEl.appendChild(row);
    rows.push(row);
  });

  listEl.addEventListener('mouseleave', () => {
    isHoveringList = false;
    listEl.classList.remove('has-hover');
  });

  function syncPreviewWithScroll() {
    const focusY = window.innerHeight * 0.38;
    let bestIdx = -1;
    let bestDist = Infinity;
    rows.forEach((row, idx) => {
      if (row.classList.contains('is-hidden')) return;
      const rect = row.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - focusY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    if (bestIdx !== -1) {
      listEl.classList.add('has-hover');
      setActiveProject(bestIdx);
    }
  }

  window.addEventListener('scroll', syncPreviewWithScroll, { passive: true });
  setActiveProject(0);

  // Filter buttons
  const filterBtns = document.querySelectorAll('.wf-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter;
      let visibleCount = 0;
      let firstVisibleIdx = -1;

      rows.forEach((row, idx) => {
        const match = filter === 'all' || projects[idx].category === filter;
        row.classList.toggle('is-hidden', !match);
        if (match) {
          visibleCount++;
          if (firstVisibleIdx === -1) firstVisibleIdx = idx;
        }
      });

      if (countLabel) countLabel.textContent = `${visibleCount} PROJECT${visibleCount === 1 ? '' : 'S'}`;
      if (firstVisibleIdx !== -1) setActiveProject(firstVisibleIdx);
    });
  });

  // Light / Dark theme toggle
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = section.classList.toggle('is-dark');
      if (themeIcon) themeIcon.textContent = isDark ? '☀' : '☾';
      const fnNav = document.getElementById('fnNav');
      const fnIcon = document.getElementById('fnThemeIcon');
      if (fnNav) fnNav.classList.toggle('is-dark', isDark);
      if (fnIcon) fnIcon.textContent = isDark ? '☀' : '☾';
      try { localStorage.setItem('pk-theme', isDark ? 'dark' : 'light'); } catch (e) { }
    });
  }
}

/* ─── Folioir Segmented Floating Navbar (Light & Dark) ─── */
function initFolioirNavbar() {
  const nav = document.getElementById('fnNav');
  if (!nav) return;

  const menuBtn = document.getElementById('fnMenuBtn');
  const pageBtn = document.getElementById('fnPageBtn');
  const dropdown = document.getElementById('fnDropdown');
  const themeBtn = document.getElementById('fnThemeBtn');
  const themeIcon = document.getElementById('fnThemeIcon');
  const timeEl = document.getElementById('fnPuneTime');

  function applyTheme(isDark) {
    nav.classList.toggle('is-dark', isDark);
    if (themeIcon) themeIcon.textContent = isDark ? '☀' : '☾';
    const wf = document.getElementById('workFolioir');
    const wfIcon = document.getElementById('wfThemeIcon');
    if (wf) wf.classList.toggle('is-dark', isDark);
    if (wfIcon) wfIcon.textContent = isDark ? '☀' : '☾';
  }

  function isSectionBehindNavDark() {
    const x = Math.round(window.innerWidth / 2);
    const y = 40;
    const els = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
    for (const el of els) {
      if (nav.contains(el)) continue;
      const hero = el.closest('section.hero');
      if (hero) {
        return !hero.matches(':hover');
      }
      if (el.closest('.projects-band, .tools-keyboard-tray, footer.redesigned-footer, .work-folioir.is-dark')) {
        return true;
      }
      if (el.closest('section, main')) {
        return false;
      }
    }
    const wf = document.getElementById('workFolioir');
    if (wf) return wf.classList.contains('is-dark');
    return false;
  }

  let manualOverride = false;
  function syncNavbarContrast() {
    if (manualOverride) return;
    const behindDark = isSectionBehindNavDark();
    // Dark background -> white navbar (is-dark=false); White/light background -> black navbar (is-dark=true)
    nav.classList.toggle('is-dark', !behindDark);
    if (themeIcon) themeIcon.textContent = !behindDark ? '☀' : '☾';
  }

  const heroEl = document.querySelector('section.hero');
  if (heroEl) {
    heroEl.addEventListener('mouseenter', () => { manualOverride = false; syncNavbarContrast(); });
    heroEl.addEventListener('mouseleave', () => { manualOverride = false; syncNavbarContrast(); });
  }

  window.addEventListener('scroll', () => { manualOverride = false; syncNavbarContrast(); }, { passive: true });
  window.addEventListener('resize', syncNavbarContrast, { passive: true });
  syncNavbarContrast();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const wf = document.getElementById('workFolioir');
      if (wf) {
        const nextWorkDark = !wf.classList.contains('is-dark');
        wf.classList.toggle('is-dark', nextWorkDark);
        const wfIcon = document.getElementById('wfThemeIcon');
        if (wfIcon) wfIcon.textContent = nextWorkDark ? '☀' : '☾';
        manualOverride = false;
        syncNavbarContrast();
        return;
      }
      manualOverride = true;
      const nextDark = !nav.classList.contains('is-dark');
      applyTheme(nextDark);
    });
  }

  function setMenuOpen(open) {
    nav.classList.toggle('is-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (pageBtn) pageBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (dropdown) dropdown.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  if (menuBtn) menuBtn.addEventListener('click', () => setMenuOpen(!nav.classList.contains('is-open')));
  if (pageBtn) pageBtn.addEventListener('click', () => setMenuOpen(!nav.classList.contains('is-open')));

  nav.querySelectorAll('.fn-close-on-click').forEach(el => {
    el.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) setMenuOpen(false);
  });

  function updatePuneTime() {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utc + 5.5 * 3600000);
    const pad = (n) => String(n).padStart(2, '0');
    const hhmm = `${pad(ist.getHours())}:${pad(ist.getMinutes())}`;
    if (timeEl) timeEl.textContent = `PUNE ${hhmm}`;
    const ffTimeEl = document.getElementById('ffPuneTime');
    if (ffTimeEl) ffTimeEl.textContent = `Pune ${hhmm}`;
  }
  updatePuneTime();
  setInterval(updatePuneTime, 15000);
}

initFolioirNavbar();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initWorkCreativeHero);
} else {
  initWorkCreativeHero();
}

/* ─── Scroll-driven & Ambient Vinyl Rotation ─── */
function initVinylRotation() {
  const vinylRecord = document.querySelector('.vinyl-record-standalone');
  if (!vinylRecord) return;

  let currentAngle = 0;
  let lastScrollY = window.scrollY;

  // Smooth ambient rotation loop
  function animate() {
    currentAngle += 0.4;
    vinylRecord.style.transform = `scale(1.06) rotate(${currentAngle}deg)`;
    requestAnimationFrame(animate);
  }

  // Clear CSS animation so JS requestAnimationFrame loop takes over cleanly
  vinylRecord.style.animation = 'none';
  requestAnimationFrame(animate);

  // Accelerate rotation dynamically as user scrolls down/up the page
  window.addEventListener('scroll', () => {
    const newScrollY = window.scrollY;
    const diff = newScrollY - lastScrollY;
    currentAngle += diff * 0.45;
    lastScrollY = newScrollY;
  }, { passive: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initVinylRotation);
} else {
  initVinylRotation();
}





