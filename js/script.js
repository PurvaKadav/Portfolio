

/* ─── Page Load Stagger Entrance ─── */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
});

/* ─── Custom Premium Cursor ─── */
const cursorOuter = document.getElementById('cursor-outer');
const cursorDot   = document.getElementById('cursor-dot');

let mouseX = 0, mouseY = 0;
let outerX = 0, outerY = 0;
let isCursorVisible = false;

if (cursorOuter && cursorDot) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
    if (!isCursorVisible) {
      cursorOuter.style.opacity = '1';
      cursorDot.style.opacity = '1';
      isCursorVisible = true;
    }
  });

  (function animateOuter() {
    outerX += (mouseX - outerX) * 0.15;
    outerY += (mouseY - outerY) * 0.15;
    cursorOuter.style.left = outerX + 'px';
    cursorOuter.style.top  = outerY + 'px';
    requestAnimationFrame(animateOuter);
  })();

  document.addEventListener('mouseleave', () => {
    cursorOuter.style.opacity = '0';
    cursorDot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursorOuter.style.opacity = '1';
    cursorDot.style.opacity = '1';
  });
}

// Cursor hover logic using Event Delegation
document.addEventListener('mouseover', e => {
  const target = e.target.closest('.nav-item, .brand, .hover-text-line, .hero-photo-wrap, button, a, .open-case, .close, .principle-list button, .flip-card, .vinyl-wrap-standalone, .project-strip-item, .gallery-card, .gallery-arrow, .gallery-nav-link, .gallery-visit-btn');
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
  "01": { title: "PlantBud",    copy: "A people-first plant care experience rooted in learning, guidance, and community, designed to make botany approachable for everyone.",              tags: ["UX Research","UI Design","Prototyping"] },
  "02": { title: "Fintech",     copy: "Simplifying complex insurance journeys through user-centered design and a streamlined digital interface.",                                          tags: ["UX Case Study","Web Redesign","Fintech"] },
  "03": { title: "FleetLens",   copy: "From raw fleet data to trusted decisions — empowering fleet operators with real-time video telematics and intelligent risk insights.", tags: ["B2B Industrial UX","Video Telematics","Multichannel"] },
  "04": { title: "Tambat Ali",  copy: "An ethnographic research deep-dive exploring the heritage, crafts, and economic trade of Pune's traditional coppersmith community.",               tags: ["Design Research","Ethnography","Craft Heritage"] }
};

const modal = document.querySelector('.case-modal');
if (modal) {
  document.querySelectorAll('.open-case').forEach(button => button.addEventListener('click', () => {
    const data = details[button.closest('.project').dataset.project];
    modal.querySelector('.modal-count span').textContent = data.title.toUpperCase();
    modal.querySelector('h2').textContent = data.title;
    modal.querySelector('p').textContent  = data.copy;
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
const navLinks  = document.getElementById('navLinks');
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

/* ─── Footer Signature Scroll Reveal Animation ─── */
const footerSig = document.getElementById('footerSignatureWrap');
if (footerSig) {
  const sigObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        footerSig.classList.add('is-visible');
      }
    });
  }, { threshold: 0.15 });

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

/* ─── Split Editorial Work Showcase & Interactive Orb System ─── */
function initEditorialWorkShowcase() {
  const rows = document.querySelectorAll('.grid-project-row, .project-index-row');
  const showcaseNum = document.getElementById('showcaseNum');
  const showcaseTitle = document.getElementById('showcaseTitle');
  const showcaseDesc = document.getElementById('showcaseDesc');
  const showcaseTags = document.getElementById('showcaseTags');
  const activeCounter = document.getElementById('activeCounter');
  const orbCore = document.getElementById('orbCore');
  const orbDot = document.getElementById('orbDot');
  const catTags = document.querySelectorAll('.cat-tag');

  if (rows.length === 0 || !showcaseTitle || !orbCore) return;

  function activateProject(row) {
    if (!row) return;

    // Remove active state from all rows
    rows.forEach(r => r.classList.remove('active'));
    row.classList.add('active');

    // Extract dataset attributes
    const num = row.getAttribute('data-num') || '01';
    const title = row.getAttribute('data-title') || '';
    const desc = row.getAttribute('data-desc') || '';
    const tags = row.getAttribute('data-tags') || '';
    const catsStr = row.getAttribute('data-cats') || '';
    const gradient = row.getAttribute('data-gradient') || 'linear-gradient(135deg, #1b5e20, #2e7d32)';
    const cats = catsStr.split(',').map(c => c.trim().toUpperCase());

    // Fade text slightly & update content
    if (showcaseTitle.textContent !== title) {
      showcaseTitle.style.opacity = '0';
      showcaseDesc.style.opacity = '0';

      setTimeout(() => {
        if (showcaseNum) showcaseNum.textContent = num;
        if (showcaseTitle) showcaseTitle.textContent = title;
        if (showcaseDesc) showcaseDesc.textContent = desc;
        if (showcaseTags) showcaseTags.textContent = tags;
        const totalCountStr = String(rows.length).padStart(2, '0');
        if (activeCounter) activeCounter.textContent = `${num} / ${totalCountStr}`;

        showcaseTitle.style.opacity = '1';
        showcaseDesc.style.opacity = '1';
      }, 150);
    }

    // Dynamic subtle dial color tint per active project
    if (orbCore && gradient) {
      orbCore.style.background = gradient;
    }

    // Move orbit dot position subtly based on project number
    const numInt = parseInt(num, 10) || 1;
    const topOffset = 10 + (numInt % 5) * 14;
    const rightOffset = 15 + (numInt % 4) * 10;
    if (orbDot) {
      orbDot.style.top = `${topOffset}%`;
      orbDot.style.right = `${rightOffset}%`;
    }

    // Update vertical category tags highlights
    catTags.forEach(tag => {
      const catName = tag.getAttribute('data-cat') || '';
      if (cats.includes(catName.toUpperCase())) {
        tag.classList.add('active');
      } else {
        tag.classList.remove('active');
      }
    });
  }

  // Hover & Mouseenter interaction for immediate activation
  rows.forEach(row => {
    row.addEventListener('mouseenter', () => {
      activateProject(row);
    });

    row.addEventListener('focus', () => {
      activateProject(row);
    });
  });

  // Intersection Observer for scroll activation on right column
  const rowObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        activateProject(entry.target);
      }
    });
  }, {
    threshold: 0.5,
    rootMargin: "-20% 0px -40% 0px"
  });

  rows.forEach(row => rowObserver.observe(row));

  // Initialize first project
  if (rows[0]) {
    activateProject(rows[0]);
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

/* ─── Onboarding Writing Animation Launch & Hero Fade Up ─── */
function initOnboardingAnimation() {
  const overlay = document.getElementById('onboardingOverlay');
  const skipBtn = document.getElementById('skipOnboarding');
  if (!overlay) {
    document.body.classList.add('hero-entered');
    return;
  }

  // Auto dismiss onboarding overlay after animation completes (~3.3s)
  const autoDismissTimer = setTimeout(() => {
    dismissOnboarding();
  }, 3300);

  function dismissOnboarding() {
    clearTimeout(autoDismissTimer);
    overlay.classList.add('dismissed');
    document.body.classList.add('hero-entered');
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 950);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', dismissOnboarding);
  }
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





