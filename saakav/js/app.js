/**
 * SAAKAV - Core Application Bootstrapper & Flow Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Router
  SAAKAV_ROUTER.init();

  // Sync role buttons in top strip on change
  SAAKAV_STATE.on('role:changed', (data) => {
    document.querySelectorAll('.role-toggle-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-role') === data.role);
    });
  });

  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const closeDrawer = document.getElementById('closeMobileDrawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
    });
  }

  if (closeDrawer && mobileDrawer) {
    closeDrawer.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
    });
  }

  // Close mobile drawer when clicking any nav link
  document.querySelectorAll('.mobile-drawer-link').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer) mobileDrawer.classList.remove('open');
    });
  });

  // Modal Closers
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });

  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.modal-overlay').forEach(o => o.classList.remove('open'));
    });
  });
});

// Studio Flow Jump Helpers (Flows A through F)
function startStudioFlow(flowKey) {
  switch (flowKey) {
    case 'flow-a':
      // Flow A: Business requirement to farmer group
      // Home -> Post Requirement -> Publish -> Detail -> Share to WhatsApp -> WA1
      alert("Starting Flow A: Business Requirement to Farmer WhatsApp Group.");
      location.hash = '#post-requirement';
      break;

    case 'flow-b':
      // Flow B: Farmer replies to aggregated supply
      // WA1 -> WA2 -> Record Contributions in Screen 22 -> Confirm supply
      alert("Starting Flow B: Farmer Replies to Village Supply Aggregation.");
      location.hash = '#wa2';
      break;

    case 'flow-c':
      // Flow C: Collector coordinates with business
      // Screen 22 -> Submit Availability -> Messages discussion -> Terms agreed
      alert("Starting Flow C: Collector Coordinates Supply with Business.");
      location.hash = '#screen22-aggregation';
      break;

    case 'flow-d':
      // Flow D: Collection coordination
      // Arrangement agreed -> Prepare Collection Announcement -> WA3
      alert("Starting Flow D: Confirmed Collection Announcement (WA3).");
      location.hash = '#wa3';
      break;

    case 'flow-e':
      // Flow E: Business discovers a resource
      // Home -> Explore Resources -> Resource Detail -> Find Source / Post Requirement
      alert("Starting Flow E: Business Discovers a Konkan Resource.");
      location.hash = '#explore';
      break;

    case 'flow-f':
      // Flow F: Producer discovers an opportunity
      // Explore Opportunities -> Requirement Detail -> Share Availability
      alert("Starting Flow F: Local Producer Discovers an Opportunity.");
      location.hash = '#opportunities';
      break;

    default:
      location.hash = '#home';
  }
}
