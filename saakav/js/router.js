/**
 * SAAKAV - Router & View Renderer
 * Streamlined Information Architecture (IA) focused on:
 * 1. Exploring Resources & Demands
 * 2. Copying structured messages for Farmers on WhatsApp
 * 3. Returning and Locking Deals on SAAKAV
 * 4. Unified Role Dashboard featuring Messages, Connections, Requirements, and Aggregation
 */

const SAAKAV_ROUTER = {
  containerId: 'app-view-container',

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    SAAKAV_STATE.on('role:changed', () => this.handleRoute());
    SAAKAV_STATE.on('deal:locked', () => this.handleRoute());
    SAAKAV_STATE.on('contributions:updated', () => {
      if (location.hash === '#screen22-aggregation' || location.hash === '#workspace') this.handleRoute();
    });
    SAAKAV_STATE.on('messages:updated', () => {
      if (location.hash === '#messages' || location.hash === '#workspace') this.handleRoute();
    });
    SAAKAV_STATE.on('requirements:updated', () => {
      if (location.hash === '#workspace' || location.hash === '#opportunities' || location.hash.startsWith('#manage-requirement')) this.handleRoute();
    });

    this.handleRoute();
  },

  navigate(hash) {
    location.hash = hash;
  },

  openLockDealModal() {
    const modal = document.getElementById('deal-locked-modal');
    if (modal) modal.classList.add('open');
  },

  openShareWAModal(reqId = 'req-01') {
    const modal = document.getElementById('share-wa-modal');
    if (modal) modal.classList.add('open');
  },

  updateActiveNavIndicators(hash) {
    const currentRoute = hash.split('/')[0] || 'home';
    
    // Header navigation links
    document.querySelectorAll('.primary-nav .nav-link').forEach(link => {
      const href = (link.getAttribute('href') || '').replace('#', '');
      link.classList.toggle('active', href === currentRoute || (currentRoute === 'resource' && href === 'explore') || (currentRoute === 'requirement' && href === 'opportunities'));
    });

    // Top strip role buttons
    document.querySelectorAll('.role-toggle-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-role') === SAAKAV_STATE.currentRole);
    });

    // Top strip dashboard shortcut
    const dashLink = document.getElementById('topNavDashboardLink');
    if (dashLink) {
      dashLink.classList.toggle('active', currentRoute === 'workspace');
    }
  },

  handleRoute() {
    const rawHash = location.hash.replace('#', '') || 'home';
    const [route, param] = rawHash.split('/');
    SAAKAV_STATE.currentRoute = route;
    SAAKAV_STATE.routeParams = { id: param };

    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.updateActiveNavIndicators(rawHash);

    const container = document.getElementById(this.containerId);
    if (!container) return;

    switch (route) {
      case 'home':
        this.renderHomepage(container);
        break;
      case 'explore':
        this.renderExplore(container);
        break;
      case 'resource':
        this.renderResourceDetail(container, param || 'cashew-apple');
        break;
      case 'industries':
        this.renderIndustries(container);
        break;
      case 'how-it-works':
        this.renderHowItWorks(container);
        break;
      case 'auth':
      case 'role-select':
        this.renderRoleSelect(container);
        break;
      case 'workspace':
        this.renderWorkspace(container);
        break;
      case 'opportunities':
        this.renderOpportunities(container);
        break;
      case 'requirement':
        this.renderRequirementDetail(container, param || 'req-01');
        break;
      case 'connections':
        this.renderConnections(container);
        break;
      case 'messages':
        this.renderMessages(container);
        break;
      case 'post-requirement':
        this.renderPostRequirement(container);
        break;
      case 'screen22-aggregation':
        this.renderScreen22(container);
        break;
      case 'wa1':
        this.renderWA1(container);
        break;
      case 'wa2':
        this.renderWA2(container);
        break;
      case 'wa3':
        this.renderWA3(container);
        break;
      default:
        this.renderHomepage(container);
    }
  },

  /* =========================================================================
     SCREEN 1: HOMEPAGE (Streamlined 5 High-Impact Sections)
     ========================================================================= */
  renderHomepage(container) {
    const role = SAAKAV_STATE.currentRole;
    const persona = SAAKAV_STATE.getPersona();

    container.innerHTML = `
      <!-- Section 1: Hero with 3-Step Journey Indicator -->
      <section class="hero-section">
        <div class="container hero-grid">
          <div class="hero-editorial-left">
            <span class="hero-eyebrow">Konkan Multichannel Resource Network</span>
            <h1 class="hero-headline">Every resource has a possibility. Every possibility needs a connection.</h1>
            <p class="hero-subtext">
              SAAKAV connects Konkan's agricultural by-products and botanical resources with commercial demand. 
              Mobilize farmers through WhatsApp, coordinate village lots, and lock verified supply deals without replacing local intermediaries.
            </p>

            <div class="hero-cta-group" style="margin-bottom: 24px;">
              <a href="#explore" class="btn btn-primary btn-lg">🌿 Explore Resources</a>
              <a href="#workspace" class="btn btn-outline btn-lg">📊 Open Role Dashboard</a>
            </div>

            <!-- Fast Loop Banner -->
            <div style="background: var(--color-light-blue); border: 1px solid var(--color-pale-blue); border-radius: var(--radius-sm); padding: 14px 18px;">
              <div style="font-size: 11px; font-weight: bold; color: var(--color-secondary-blue); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">
                ⚡ The SAAKAV Core Workflow:
              </div>
              <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--color-primary-dark); flex-wrap: wrap;">
                <span>1. Explore Demands</span>
                <span style="color: var(--color-secondary-blue);">→</span>
                <span>2. Copy Message for WhatsApp</span>
                <span style="color: var(--color-secondary-blue);">→</span>
                <span style="color: #059669; background: #D1FAE5; padding: 2px 8px; border-radius: var(--radius-full);">3. Lock Deal on SAAKAV</span>
              </div>
            </div>
          </div>

          <div class="hero-composition-right">
            <div class="hero-main-photo-frame">
              <img src="assets/cashew_apple.jpg" alt="Ripe cashew apples in Konkan orchard" />
            </div>
            <div class="hero-accent-panel-1">
              <img src="assets/banana_stem.jpg" alt="Banana pseudostem plant fiber extraction" />
            </div>
            <div class="hero-accent-card-2">
              <div class="hero-accent-label">Design Principle</div>
              <div class="hero-accent-text">“Don't change the value chain. Change what the resource holder can see.”</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 2: Fast 3-Step Konkan Workflow Showcase -->
      <section class="how-it-works-section" style="padding: 48px 0; background: white; border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="section-header-centered">
            <span class="section-tag">Simplified 3-Step Journey</span>
            <h2 class="section-title">How It Works in 3 Simple Steps</h2>
            <p class="section-subtext">No complex setups. Switch your role, discover demand, broadcast to your WhatsApp farmer group, and lock the deal.</p>
          </div>

          <div class="steps-flow-grid">
            <div class="step-card">
              <div class="step-num-pill">1</div>
              <h3 class="step-card-title">Explore Resources & Demands</h3>
              <p class="step-card-desc">
                Browse researched Konkan materials (Cashew Apple, Kokum, Coir, Banana Stem) or live business purchase requirements with target quantities and deadlines.
              </p>
              <div style="margin-top: 12px;">
                <a href="#explore" class="resource-cta-link">Browse Materials →</a>
              </div>
            </div>

            <div class="step-card" style="border: 2px solid #25D366; background: #F7FDF9;">
              <div class="step-num-pill" style="background: #25D366;">2</div>
              <h3 class="step-card-title">Copy Message for WhatsApp</h3>
              <p class="step-card-desc">
                Click 1 button to copy an authentic Marathi & English broadcast notice. Paste it directly into your local village farmer WhatsApp groups to collect quantity availability.
              </p>
              <div style="margin-top: 12px;">
                <button class="btn btn-whatsapp btn-sm" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('req-01');">
                  📲 Copy Demo WA Message
                </button>
              </div>
            </div>

            <div class="step-card" style="border: 2px solid #10B981; background: #F0FDF4;">
              <div class="step-num-pill" style="background: #10B981;">3</div>
              <h3 class="step-card-title">Lock Deal on SAAKAV</h3>
              <p class="step-card-desc">
                Return to SAAKAV, record farmer replies in your dashboard or Screen 22, and click <strong>“Lock Deal”</strong> to confirm the contract, schedule collection, and dispatch crates.
              </p>
              <div style="margin-top: 12px;">
                <button class="btn btn-secondary btn-sm" onclick="SAAKAV_STATE.lockDeal(); SAAKAV_ROUTER.openLockDealModal();">
                  🔒 Test Lock Deal Action
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 3: Featured Konkan Resources with Instant WhatsApp Copy -->
      <section class="resources-showcase-section" style="padding: 60px 0;">
        <div class="container">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 28px;">
            <div>
              <span class="section-tag">Regional Botanical Catalog</span>
              <h2 class="section-title">Explore Researched Konkan Resources</h2>
              <p class="section-subtext">Verified seasonal materials with commercial bio-processing potential.</p>
            </div>
            <a href="#explore" class="btn btn-outline">View All (${SAAKAV_DATA.resources.length}) →</a>
          </div>

          <div class="resources-grid-4">
            ${SAAKAV_DATA.resources.map(res => `
              <div class="resource-card">
                <div class="resource-card-media">
                  <img src="${res.image}" alt="${res.name}" loading="lazy" />
                  <span class="badge badge-neutral resource-badge-overlay">${res.badge}</span>
                </div>
                <div class="resource-card-body">
                  <div class="resource-meta-top">
                    <span class="resource-category">${res.category}</span>
                    <span class="badge badge-district">${res.districts[0]}</span>
                  </div>
                  <h3 class="resource-card-title">${res.name}</h3>
                  <div style="font-size: 12px; color: var(--color-secondary-text); font-style: italic; margin-bottom: 6px;">
                    ${res.marathiName}
                  </div>
                  <p class="resource-card-desc">${res.overview.substring(0, 110)}...</p>

                  <div style="margin: 10px 0; padding: 6px 10px; background: var(--color-light-blue); border-radius: 6px; font-size: 11px; color: var(--color-primary-dark); font-weight: 600;">
                    ⚡ Active Demand: 5,000 kg (Western Ghats Bio-Extracts)
                  </div>

                  <div style="display: flex; gap: 8px; margin-top: auto; padding-top: 12px;">
                    <a href="#resource/${res.id}" class="btn btn-outline btn-sm" style="flex: 1;">Details</a>
                    <button class="btn btn-whatsapp btn-sm" style="flex: 1;" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${res.relatedRequirementId}');" title="Copy structured WhatsApp notice for this resource">
                      📲 Copy WA
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Section 4: Live Business Demands Marketplace -->
      <section style="padding: 60px 0; background: var(--color-page-bg); border-top: 1px solid var(--color-border);">
        <div class="container">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 24px;">
            <div>
              <span class="section-tag">Active Commercial Requirements</span>
              <h2 class="section-title">What Buyers Are Looking For Right Now</h2>
              <p class="section-subtext">Commercial procurement demands with verified staging hubs across Konkan.</p>
            </div>
            <a href="#opportunities" class="btn btn-outline">View All Demands (${SAAKAV_DATA.requirements.length}) →</a>
          </div>

          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${SAAKAV_DATA.requirements.slice(0, 2).map(req => `
              <div class="card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
                <div style="max-width: 600px;">
                  <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 6px;">
                    <span class="badge ${req.status.includes('Locked') ? 'badge-confirmed' : 'badge-open'}">${req.status}</span>
                    <span class="badge badge-district">📍 ${req.preferredRegion}</span>
                    <span style="font-size: 12px; color: var(--color-secondary-text);">Deadline: <strong>${req.requiredBy}</strong></span>
                  </div>
                  <h3 style="font-size: 1.15rem; color: var(--color-primary-dark); font-weight: 700;">${req.title}</h3>
                  <div style="font-size: 13px; color: var(--color-secondary-text); margin-top: 4px;">
                    Buyer: <strong>${req.companyName}</strong> · Quantity: <strong style="color: var(--color-primary-dark);">${req.targetQuantity.toLocaleString()} ${req.unit}</strong> · Staging: ${req.collectionLocation}
                  </div>
                </div>

                <div style="display: flex; gap: 10px; align-items: center;">
                  <button class="btn btn-whatsapp btn-sm" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${req.id}');">
                    📲 Copy WA Message
                  </button>
                  <a href="#requirement/${req.id}" class="btn btn-outline btn-sm">
                    View Specs
                  </a>
                  <button class="btn btn-secondary btn-sm" onclick="SAAKAV_STATE.lockDeal('${req.id}'); SAAKAV_ROUTER.openLockDealModal();">
                    🔒 Lock Deal
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Section 5: Role Personas Switcher Callout -->
      <section style="padding: 60px 0; background: white; border-top: 1px solid var(--color-border);">
        <div class="container">
          <div class="section-header-centered">
            <span class="section-tag">Role-Based Experience</span>
            <h2 class="section-title">Experience SAAKAV from Any Role</h2>
            <p class="section-subtext">Each role has a simplified workspace focused on exploring, messaging, and locking deals.</p>
          </div>

          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;">
            <div class="card" style="text-align: center; padding: 24px 18px; border-top: 4px solid var(--color-secondary-blue);">
              <div style="font-size: 32px; margin-bottom: 8px;">👤</div>
              <h3 style="font-size: 1.1rem; color: var(--color-primary-dark); font-weight: 700;">Village Collector</h3>
              <div style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 12px;">Ramesh Kadam (Kankavli)</div>
              <p style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 16px; min-height: 48px;">
                Mobilize local farmers via WhatsApp, aggregate supply, and lock contracts with buyers.
              </p>
              <button class="btn btn-primary btn-sm" style="width: 100%;" onclick="SAAKAV_STATE.setRole('collector'); SAAKAV_ROUTER.navigate('workspace');">
                Enter as Collector →
              </button>
            </div>

            <div class="card" style="text-align: center; padding: 24px 18px; border-top: 4px solid #10B981;">
              <div style="font-size: 32px; margin-bottom: 8px;">🏢</div>
              <h3 style="font-size: 1.1rem; color: var(--color-primary-dark); font-weight: 700;">Commercial Buyer</h3>
              <div style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 12px;">Pravin Deshmukh (Western Ghats)</div>
              <p style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 16px; min-height: 48px;">
                Publish raw material demand, review village aggregations, and lock deals with collectors.
              </p>
              <button class="btn btn-outline btn-sm" style="width: 100%;" onclick="SAAKAV_STATE.setRole('business'); SAAKAV_ROUTER.navigate('workspace');">
                Enter as Buyer →
              </button>
            </div>

            <div class="card" style="text-align: center; padding: 24px 18px; border-top: 4px solid #F59E0B;">
              <div style="font-size: 32px; margin-bottom: 8px;">🌾</div>
              <h3 style="font-size: 1.1rem; color: var(--color-primary-dark); font-weight: 700;">Local Producer</h3>
              <div style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 12px;">Savita Parab (Janavali)</div>
              <p style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 16px; min-height: 48px;">
                Discover who needs your harvest, reply via WhatsApp, and confirm your crate allocation.
              </p>
              <button class="btn btn-outline btn-sm" style="width: 100%;" onclick="SAAKAV_STATE.setRole('producer'); SAAKAV_ROUTER.navigate('workspace');">
                Enter as Producer →
              </button>
            </div>

            <div class="card" style="text-align: center; padding: 24px 18px; border-top: 4px solid #6366F1;">
              <div style="font-size: 32px; margin-bottom: 8px;">⚙️</div>
              <h3 style="font-size: 1.1rem; color: var(--color-primary-dark); font-weight: 700;">Agro-Processor</h3>
              <div style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 12px;">Dattaram Sawant (Chiplun)</div>
              <p style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 16px; min-height: 48px;">
                Source reliable raw material batches and coordinate with regional collectors.
              </p>
              <button class="btn btn-outline btn-sm" style="width: 100%;" onclick="SAAKAV_STATE.setRole('supplier'); SAAKAV_ROUTER.navigate('workspace');">
                Enter as Processor →
              </button>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  /* =========================================================================
     SCREEN 2: EXPLORE RESOURCES (Clean Filters + WhatsApp Copy CTAs)
     ========================================================================= */
  renderExplore(container) {
    const list = SAAKAV_DATA.resources.filter(res => {
      const q = SAAKAV_STATE.resourceFilters.search.toLowerCase();
      const matchSearch = !q || res.name.toLowerCase().includes(q) || res.overview.toLowerCase().includes(q) || res.category.toLowerCase().includes(q);
      const matchCat = SAAKAV_STATE.resourceFilters.category === 'all' || res.category.toLowerCase().includes(SAAKAV_STATE.resourceFilters.category.toLowerCase());
      const matchDist = SAAKAV_STATE.resourceFilters.district === 'all' || res.districts.includes(SAAKAV_STATE.resourceFilters.district);
      return matchSearch && matchCat && matchDist;
    });

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#home">Home</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Explore Resources</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Konkan Regional Catalog</span>
          <h1 class="hero-headline" style="font-size: 2rem;">Explore Konkan Regional Resources</h1>
          <p class="section-subtext">Find materials, check current commercial demands, and copy structured messages for your WhatsApp groups.</p>
        </header>

        <!-- Simplified Filter Toolbar -->
        <div class="card" style="margin-bottom: 24px; padding: 16px 20px;">
          <div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center; justify-content: space-between;">
            <div style="flex: 1; min-width: 260px; position: relative;">
              <input type="text" id="explore-search-input" class="form-input" 
                placeholder="🔍 Search materials (e.g. Cashew Apple, Kokum, Coir, Bamboo)..." 
                value="${SAAKAV_STATE.resourceFilters.search}" />
            </div>

            <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
              <span style="font-size: 12px; color: var(--color-secondary-text); font-weight: 600;">Category:</span>
              ${['all', 'Agro-Byproduct', 'Fibre', 'Nutraceutical'].map(cat => {
                const label = cat === 'all' ? 'All Categories' : cat === 'Agro-Byproduct' ? 'Agro-Byproducts' : cat === 'Fibre' ? 'Fibers' : 'Specialty Botanicals';
                return `
                  <button class="chip ${SAAKAV_STATE.resourceFilters.category === cat ? 'active' : ''}" 
                    onclick="SAAKAV_STATE.resourceFilters.category = '${cat}'; SAAKAV_ROUTER.handleRoute();">
                    ${label}
                  </button>
                `;
              }).join('')}
            </div>

            <button onclick="document.getElementById('suggest-modal').classList.add('open')" class="btn btn-outline btn-sm">
              + Suggest Resource
            </button>
          </div>

          <div style="display: flex; gap: 8px; align-items: center; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--color-border); font-size: 12px;">
            <span style="color: var(--color-secondary-text); font-weight: 600;">District:</span>
            ${['all', 'Sindhudurg', 'Ratnagiri', 'Raigad'].map(d => `
              <button class="chip ${SAAKAV_STATE.resourceFilters.district === d ? 'active' : ''}" style="font-size: 11px; padding: 2px 10px;"
                onclick="SAAKAV_STATE.resourceFilters.district = '${d}'; SAAKAV_ROUTER.handleRoute();">
                ${d === 'all' ? 'All Districts' : d}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Resources Grid -->
        ${list.length === 0 ? `
          <div class="card" style="text-align: center; padding: 48px;">
            <div style="font-size: 36px; margin-bottom: 12px;">🔍</div>
            <h3 class="section-title">No resources match your search</h3>
            <p class="section-subtext">Try resetting filters to view all materials.</p>
            <button class="btn btn-secondary" style="margin-top: 16px;" 
              onclick="SAAKAV_STATE.resourceFilters.search = ''; SAAKAV_STATE.resourceFilters.district = 'all'; SAAKAV_STATE.resourceFilters.category = 'all'; SAAKAV_ROUTER.handleRoute();">
              Reset Filters
            </button>
          </div>
        ` : `
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;">
            ${list.map(res => `
              <div class="resource-card">
                <div class="resource-card-media">
                  <img src="${res.image}" alt="${res.name}" loading="lazy" />
                  <span class="badge badge-neutral resource-badge-overlay">${res.badge}</span>
                </div>
                <div class="resource-card-body">
                  <div class="resource-meta-top">
                    <span class="resource-category">${res.category}</span>
                    <span class="badge badge-district">${res.districts.join(', ')}</span>
                  </div>
                  <h2 class="resource-card-title">${res.name}</h2>
                  <div style="font-size: 12px; color: var(--color-secondary-blue); font-style: italic; margin-bottom: 8px;">
                    ${res.marathiName} · ${res.botanicalName}
                  </div>
                  <p class="resource-card-desc">${res.overview.substring(0, 140)}...</p>

                  <div style="background: var(--color-light-blue); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 12px; color: var(--color-primary-dark); margin: 12px 0;">
                    <strong>Active Demand:</strong> 5,000 kg needed by Western Ghats Bio-Extracts (Chiplun/Kankavli).
                  </div>

                  <div class="resource-card-footer" style="padding-top: 10px; border-top: 1px solid var(--color-border); display: flex; gap: 8px;">
                    <a href="#resource/${res.id}" class="btn btn-outline btn-sm" style="flex: 1;">
                      View Details →
                    </a>
                    <button class="btn btn-whatsapp btn-sm" style="flex: 1;" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${res.relatedRequirementId}');" title="Copy ready message for farmer group">
                      📲 Copy WA Message
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;

    // Bind search input
    const input = document.getElementById('explore-search-input');
    if (input) {
      input.addEventListener('input', (e) => {
        SAAKAV_STATE.resourceFilters.search = e.target.value;
      });
      input.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') SAAKAV_ROUTER.handleRoute();
      });
    }
  },

  /* =========================================================================
     SCREEN 3: RESOURCE DETAIL (Botanical specs + WhatsApp Copy & Deal Lock)
     ========================================================================= */
  renderResourceDetail(container, resId) {
    const res = SAAKAV_DATA.resources.find(r => r.id === resId) || SAAKAV_DATA.resources[0];
    const relatedReq = SAAKAV_DATA.requirements.find(req => req.materialId === res.id) || SAAKAV_DATA.requirements[0];

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#home">Home</a>
          <span class="breadcrumb-separator">/</span>
          <a href="#explore">Resources</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">${res.name}</span>
        </nav>

        <div class="resource-detail-header-grid">
          <div class="resource-hero-img-box">
            <img src="${res.image}" alt="${res.name}" />
          </div>

          <div class="resource-detail-meta-box">
            <div>
              <span class="section-tag">${res.category}</span>
              <h1 class="hero-headline" style="font-size: 2.2rem; margin-top: 4px;">${res.name}</h1>
              <div style="font-size: 15px; color: var(--color-secondary-blue); font-weight: 600; margin-top: 4px;">
                ${res.marathiName} — <em>${res.botanicalName}</em>
              </div>
            </div>

            <p class="section-subtext">${res.overview}</p>

            <div class="facts-grid-table">
              <div class="fact-item">
                <span class="fact-title">Primary Districts</span>
                <span class="fact-value">${res.districts.join(', ')}</span>
              </div>
              <div class="fact-item">
                <span class="fact-title">Harvest Season</span>
                <span class="fact-value">${res.season}</span>
              </div>
              <div class="fact-item">
                <span class="fact-title">Typical Yield</span>
                <span class="fact-value">${res.typicalYield}</span>
              </div>
              <div class="fact-item">
                <span class="fact-title">Material Form</span>
                <span class="fact-value">${res.materialForm}</span>
              </div>
            </div>

            <!-- Direct Fast Loop Action Card -->
            <div style="background: var(--color-light-blue); border: 1px solid var(--color-pale-blue); border-radius: var(--radius-sm); padding: 16px; margin-top: 16px;">
              <strong style="color: var(--color-primary-dark); font-size: 14px;">⚡ Ready to coordinate this resource?</strong>
              <div style="display: flex; gap: 10px; margin-top: 10px;">
                <button class="btn btn-whatsapp" style="flex: 1;" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${relatedReq.id}');">
                  📲 Copy WA Broadcast for Farmers
                </button>
                <button class="btn btn-secondary" style="flex: 1;" onclick="SAAKAV_STATE.lockDeal('${relatedReq.id}'); SAAKAV_ROUTER.openLockDealModal();">
                  🔒 Lock Deal on SAAKAV
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Material Uses Breakdown -->
        <section style="margin-top: 40px;">
          <h2 class="section-title">Established Uses vs Potential Applications</h2>
          <div class="uses-comparison-grid" style="margin-top: 16px;">
            <div class="uses-card established">
              <span class="badge badge-open" style="margin-bottom: 12px;">Established Traditional Uses</span>
              <ul style="display: flex; flex-direction: column; gap: 10px; font-size: 14px;">
                ${res.establishedUses.map(use => `<li style="display: flex; gap: 8px;"><span>✓</span> <strong>${use}</strong></li>`).join('')}
              </ul>
            </div>

            <div class="uses-card potential">
              <span class="badge badge-neutral" style="margin-bottom: 12px;">New Industrial & Commercial Possibilities</span>
              <ul style="display: flex; flex-direction: column; gap: 10px; font-size: 14px;">
                ${res.potentialApplications.map(pot => `<li style="display: flex; gap: 8px;"><span>⚡</span> <strong>${pot}</strong></li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        <!-- Linked Business Requirement -->
        <section class="card" style="margin-top: 32px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <div>
              <span class="section-tag">Active Commercial Demand</span>
              <h3 class="section-title" style="font-size: 1.3rem;">${relatedReq.title}</h3>
              <p style="font-size: 13px; color: var(--color-secondary-text);">Posted by ${relatedReq.companyName} · Staging at ${relatedReq.collectionLocation}</p>
            </div>
            <span class="badge badge-open">${relatedReq.status}</span>
          </div>

          <div style="display: flex; gap: 12px; justify-content: flex-end;">
            <button class="btn btn-whatsapp" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${relatedReq.id}');">
              📲 Copy Broadcast for WhatsApp
            </button>
            <a href="#screen22-aggregation" class="btn btn-outline">
              📦 Open Aggregation (Screen 22)
            </a>
            <button class="btn btn-primary" onclick="SAAKAV_STATE.lockDeal('${relatedReq.id}'); SAAKAV_ROUTER.openLockDealModal();">
              🔒 Lock Deal on SAAKAV
            </button>
          </div>
        </section>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 4: ROLE DASHBOARD (The Flagship Workspace requested by user)
     Consolidates Overview, Requirements, Messages, Connections & Deal Lock
     ========================================================================= */
  renderWorkspace(container) {
    const role = SAAKAV_STATE.currentRole;
    const persona = SAAKAV_STATE.getPersona();
    const stats = SAAKAV_STATE.getAggregationStats();
    const isLocked = SAAKAV_STATE.dealLocked;

    container.innerHTML = `
      <div class="workspace-shell">
        <!-- Streamlined Sidebar Navigation -->
        <aside class="workspace-sidebar">
          <div class="workspace-sidebar-top">
            <div class="sidebar-user-card">
              <div class="sidebar-avatar">${persona.avatarInitials}</div>
              <div class="sidebar-user-meta">
                <span class="sidebar-user-name">${persona.name}</span>
                <span class="sidebar-user-role-tag">${persona.role}</span>
              </div>
            </div>

            <!-- Simplified 5-Item Navigation Sidebar -->
            <nav class="sidebar-nav-list">
              <a href="#workspace" class="sidebar-nav-item active">
                <span class="sidebar-item-left">📊 Dashboard Overview</span>
              </a>
              <a href="#opportunities" class="sidebar-nav-item">
                <span class="sidebar-item-left">📋 Requirements & Demands</span>
                <span class="sidebar-item-badge">${SAAKAV_DATA.requirements.length}</span>
              </a>
              <a href="#messages" class="sidebar-nav-item">
                <span class="sidebar-item-left">💬 B2B Messages & Chat</span>
                <span class="sidebar-item-badge">2</span>
              </a>
              <a href="#connections" class="sidebar-nav-item">
                <span class="sidebar-item-left">🤝 Connections & Deals</span>
                ${isLocked ? '<span class="sidebar-item-badge badge-highlight">Locked 🔒</span>' : ''}
              </a>
              <a href="#screen22-aggregation" class="sidebar-nav-item" style="border-left: 3px solid var(--color-secondary-blue);">
                <span class="sidebar-item-left">📦 Village Supply Aggregation</span>
                <span class="sidebar-item-badge badge-highlight">${stats.confirmedPercent}%</span>
              </a>
            </nav>
          </div>

          <div class="workspace-sidebar-bottom">
            <div style="font-size: 11px; color: var(--color-muted-text);">Active Operating District:</div>
            <div style="font-size: 12px; font-weight: bold; color: var(--color-primary-dark);">${persona.location}</div>
            
            <div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--color-border);">
              <span style="font-size: 11px; color: var(--color-secondary-text);">Switch Role:</span>
              <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-top: 6px;">
                <button class="chip ${role === 'collector' ? 'active' : ''}" style="font-size: 10px; padding: 2px 8px;" onclick="SAAKAV_STATE.setRole('collector'); SAAKAV_ROUTER.handleRoute();">Collector</button>
                <button class="chip ${role === 'business' ? 'active' : ''}" style="font-size: 10px; padding: 2px 8px;" onclick="SAAKAV_STATE.setRole('business'); SAAKAV_ROUTER.handleRoute();">Buyer</button>
                <button class="chip ${role === 'producer' ? 'active' : ''}" style="font-size: 10px; padding: 2px 8px;" onclick="SAAKAV_STATE.setRole('producer'); SAAKAV_ROUTER.handleRoute();">Producer</button>
                <button class="chip ${role === 'supplier' ? 'active' : ''}" style="font-size: 10px; padding: 2px 8px;" onclick="SAAKAV_STATE.setRole('supplier'); SAAKAV_ROUTER.handleRoute();">Processor</button>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main Workspace Area -->
        <main class="workspace-main-content">
          <!-- Role Welcome & Action Banner -->
          <div class="card" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; padding: 18px 24px; background: white;">
            <div>
              <span class="section-tag" style="margin-bottom: 2px;">Role Workspace</span>
              <h2 style="font-size: 1.45rem; color: var(--color-primary-dark); font-weight: bold;">Namaskar, ${persona.name}</h2>
              <p style="font-size: 13px; color: var(--color-secondary-text);">${persona.org} · ${persona.location}</p>
            </div>

            <div style="display: flex; align-items: center; gap: 10px;">
              <button class="btn btn-whatsapp" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('req-01');">
                📲 Copy WA Message
              </button>

              ${isLocked ? `
                <button class="btn btn-secondary" onclick="SAAKAV_ROUTER.openLockDealModal();">
                  ✓ Deal Locked (View Receipt)
                </button>
              ` : `
                <button class="btn btn-secondary" onclick="SAAKAV_STATE.lockDeal(); SAAKAV_ROUTER.openLockDealModal();">
                  🔒 Lock Deal on SAAKAV
                </button>
              `}
            </div>
          </div>

          <!-- THE 3-STEP FAST LOOP PIPELINE CARD -->
          <div class="fast-loop-banner-card">
            <div class="fast-loop-banner-header">
              <div class="fast-loop-title-group">
                <span class="fast-loop-pill">Fast Pipeline</span>
                <span style="font-size: 14px; font-weight: 700;">Explore → WhatsApp Farmers → Lock Deal on SAAKAV</span>
              </div>
              ${isLocked ? `
                <span class="badge badge-confirmed" style="font-size: 11px; padding: 4px 10px; background: white; color: #065F46;">
                  🔒 Status: Deal Locked (5,000 kg)
                </span>
              ` : `
                <span class="badge" style="font-size: 11px; padding: 4px 10px; background: rgba(255,255,255,0.2); color: white;">
                  In Progress (${stats.confirmed.toLocaleString()} / 5,000 kg)
                </span>
              `}
            </div>

            <div class="fast-loop-steps-grid">
              <!-- Step 1 -->
              <div class="fast-loop-step-item">
                <div>
                  <div class="fast-loop-step-num">
                    <span>STEP 1</span>
                    <span>🌿</span>
                  </div>
                  <div class="fast-loop-step-title">Explore Active Demand</div>
                  <div class="fast-loop-step-desc">
                    Western Ghats Bio-Extracts needs 5,000 kg Cashew Apple for cold nectar intake.
                  </div>
                </div>
                <a href="#requirement/req-01" class="btn btn-light btn-sm" style="margin-top: 6px;">
                  View Demand Specs →
                </a>
              </div>

              <!-- Step 2 -->
              <div class="fast-loop-step-item">
                <div>
                  <div class="fast-loop-step-num">
                    <span>STEP 2</span>
                    <span>💬</span>
                  </div>
                  <div class="fast-loop-step-title">Mobilize via WhatsApp</div>
                  <div class="fast-loop-step-desc">
                    Copy structured Marathi message and share to your village farmer WhatsApp groups.
                  </div>
                </div>
                <div style="display: flex; gap: 6px; margin-top: 6px;">
                  <button class="btn btn-whatsapp btn-sm" style="flex: 1;" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('req-01');">
                    📲 Copy Notice
                  </button>
                  <a href="#wa1" class="btn btn-light btn-sm" style="flex: 1;">
                    Preview WA1
                  </a>
                </div>
              </div>

              <!-- Step 3 -->
              <div class="fast-loop-step-item ${isLocked ? 'step-locked' : 'step-active'}">
                <div>
                  <div class="fast-loop-step-num">
                    <span>STEP 3</span>
                    <span>🔒</span>
                  </div>
                  <div class="fast-loop-step-title">${isLocked ? 'Deal Locked & Verified' : 'Lock Deal on SAAKAV'}</div>
                  <div class="fast-loop-step-desc">
                    ${isLocked ? '5,000 kg locked at ₹18/kg. Reefer truck scheduled for Kankavli APMC.' : 'Review incoming replies and lock the verified commercial deal.'}
                  </div>
                </div>
                ${isLocked ? `
                  <button class="btn btn-outline-white btn-sm" style="margin-top: 6px;" onclick="SAAKAV_ROUTER.openLockDealModal();">
                    📄 View Agreement Receipt
                  </button>
                ` : `
                  <button class="btn btn-secondary btn-sm" style="margin-top: 6px;" onclick="SAAKAV_STATE.lockDeal(); SAAKAV_ROUTER.openLockDealModal();">
                    🔒 Lock Deal Now
                  </button>
                `}
              </div>
            </div>
          </div>

          <!-- Dynamic Role Metric Cards -->
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px;">
            <div class="metric-stat-card">
              <span class="stat-metric-label">Target Commodity</span>
              <span class="stat-metric-num">${stats.target.toLocaleString()} kg</span>
              <span class="stat-metric-sub">Cashew Apple (REQ-01)</span>
            </div>

            <div class="metric-stat-card" style="border-left: 3px solid #10B981;">
              <span class="stat-metric-label">Confirmed Supply</span>
              <span class="stat-metric-num" style="color: #065F46;">${stats.confirmed.toLocaleString()} kg</span>
              <span class="stat-metric-sub">${stats.confirmedPercent}% achieved (${stats.farmerCount} farmers)</span>
            </div>

            <div class="metric-stat-card">
              <span class="stat-metric-label">B2B Negotiation</span>
              <span class="stat-metric-num">Western Ghats</span>
              <span class="stat-metric-sub">Pravin Deshmukh (Lead)</span>
            </div>

            <div class="metric-stat-card" style="border-left: 3px solid ${isLocked ? '#10B981' : '#F59E0B'};">
              <span class="stat-metric-label">Contract Status</span>
              <span class="stat-metric-num" style="color: ${isLocked ? '#065F46' : '#92400E'};">
                ${isLocked ? '🔒 Locked' : 'Negotiating'}
              </span>
              <span class="stat-metric-sub">${isLocked ? 'Pickup Friday 18th April' : 'Terms in review'}</span>
            </div>
          </div>

          <!-- Flagship Screen 22 Aggregation Snapshot -->
          <div class="card" style="margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
              <div>
                <h3 class="section-title" style="font-size: 1.2rem;">Village Supply Progress (Cashew Apple · REQ-01)</h3>
                <p class="section-subtext" style="font-size: 13px;">Coordinating village producers across Kankavli, Vengurla, and Sawantwadi.</p>
              </div>

              <div style="display: flex; gap: 8px;">
                <button class="btn btn-whatsapp btn-sm" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('req-01');">
                  📲 Copy WA Broadcast
                </button>
                <a href="#screen22-aggregation" class="btn btn-primary btn-sm">
                  Open Aggregation Table (Screen 22) →
                </a>
              </div>
            </div>

            <div class="aggregation-progress-bar">
              <div class="bar-segment-confirmed" style="width: ${stats.confirmedPercent}%;"></div>
              <div class="bar-segment-unconfirmed" style="width: ${stats.unconfirmedPercent}%;"></div>
            </div>

            <div class="aggregation-legend">
              <span><span class="legend-dot" style="background: #10B981;"></span> ${stats.confirmed.toLocaleString()} kg Confirmed (${stats.confirmedPercent}%)</span>
              <span><span class="legend-dot" style="background: #F59E0B;"></span> ${stats.unconfirmed.toLocaleString()} kg Follow-up (${stats.unconfirmedPercent}%)</span>
              <span><span class="legend-dot" style="background: #CBD5E1;"></span> ${stats.remainingGap.toLocaleString()} kg Remaining Gap</span>
            </div>
          </div>

          <!-- 2-Column Grid: Active Requirements & Messages / Connections -->
          <div style="display: grid; grid-template-columns: 1.3fr 1fr; gap: 24px;">
            <!-- Left: Active Regional Requirements -->
            <div class="card">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <h3 class="section-title" style="font-size: 1.15rem;">Active Demands in Region</h3>
                <a href="#opportunities" class="resource-cta-link">View all →</a>
              </div>

              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${SAAKAV_DATA.requirements.map(req => `
                  <div style="padding: 12px 14px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); display: flex; justify-content: space-between; align-items: center; background: white;">
                    <div>
                      <div style="display: flex; gap: 6px; align-items: center;">
                        <span class="badge ${req.id === 'req-01' && isLocked ? 'badge-confirmed' : 'badge-open'}" style="font-size: 10px;">
                          ${req.id === 'req-01' && isLocked ? 'Locked 🔒' : req.status}
                        </span>
                        <strong style="color: var(--color-primary-dark); font-size: 13px;">${req.materialName}</strong>
                      </div>
                      <div style="font-size: 12px; color: var(--color-secondary-text); margin-top: 2px;">
                        ${req.companyName} · ${req.targetQuantity.toLocaleString()} ${req.unit} · By ${req.requiredBy}
                      </div>
                    </div>

                    <div style="display: flex; gap: 6px;">
                      <button class="btn btn-whatsapp btn-sm" style="padding: 4px 8px; font-size: 11px;" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${req.id}');" title="Copy WA Message">
                        📲 Copy WA
                      </button>
                      <a href="#requirement/${req.id}" class="btn btn-outline btn-sm" style="padding: 4px 8px; font-size: 11px;">
                        Specs
                      </a>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Right: Messages & Connections -->
            <div class="card">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <h3 class="section-title" style="font-size: 1.15rem;">Discussions & Deals</h3>
                <a href="#connections" class="resource-cta-link">Connections →</a>
              </div>

              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${SAAKAV_DATA.connections.map(c => `
                  <div style="padding: 12px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); display: flex; gap: 10px; align-items: center; background: white;">
                    <div style="width: 38px; height: 38px; border-radius: 50%; background: var(--color-light-blue); color: var(--color-secondary-blue); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">
                      ${c.avatar}
                    </div>

                    <div style="flex: 1; overflow: hidden;">
                      <div style="font-size: 13px; font-weight: bold; color: var(--color-primary-dark);">${c.orgName}</div>
                      <div style="font-size: 11px; color: var(--color-secondary-text);">${c.contactPerson}</div>
                      <span class="badge ${c.id === 'conn-01' && isLocked ? 'badge-confirmed' : 'badge-review'}" style="font-size: 10px; margin-top: 4px;">
                        ${c.id === 'conn-01' && isLocked ? 'Supply Agreed & Locked 🔒' : c.status}
                      </span>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 4px;">
                      <a href="#messages" class="btn btn-outline btn-sm" style="padding: 3px 8px; font-size: 11px;">Chat</a>
                      ${c.id === 'conn-01' ? `
                        <button class="btn btn-secondary btn-sm" style="padding: 3px 8px; font-size: 11px;" onclick="${isLocked ? 'SAAKAV_ROUTER.openLockDealModal()' : 'SAAKAV_STATE.lockDeal(); SAAKAV_ROUTER.openLockDealModal()'}">
                          ${isLocked ? 'Receipt' : 'Lock'}
                        </button>
                      ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 5: OPPORTUNITIES / REQUIREMENTS
     ========================================================================= */
  renderOpportunities(container) {
    const isLocked = SAAKAV_STATE.dealLocked;

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Requirements</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Business Demands Marketplace</span>
          <h1 class="hero-headline" style="font-size: 2rem;">Active Business Requirements</h1>
          <p class="section-subtext">Procurement demands across Konkan. Copy WhatsApp messages directly for your local village groups.</p>
        </header>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${SAAKAV_DATA.requirements.map(req => {
            const thisLocked = req.id === 'req-01' && isLocked;
            return `
              <div class="requirement-card">
                <div class="req-header">
                  <div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                      <span class="badge ${thisLocked ? 'badge-confirmed' : 'badge-open'}">
                        ${thisLocked ? 'Supply Agreed & Locked 🔒' : req.status + ' Demand'}
                      </span>
                      <span class="badge badge-district">📍 ${req.preferredRegion}</span>
                    </div>
                    <h2 class="req-title" style="margin-top: 8px;">${req.title}</h2>
                    <div class="req-company">Posted by: <strong>${req.companyName}</strong> (${req.procurementLead})</div>
                  </div>
                  <div style="text-align: right;">
                    <span style="font-size: 12px; color: var(--color-secondary-text);">Deadline: <strong>${req.requiredBy}</strong></span>
                  </div>
                </div>

                <div class="req-specs-grid">
                  <div class="req-spec-item">
                    <span class="req-spec-label">Target Volume</span>
                    <span class="req-spec-val">${req.targetQuantity.toLocaleString()} ${req.unit}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Staging Location</span>
                    <span class="req-spec-val">${req.collectionLocation}</span>
                  </div>
                  <div class="req-spec-item">
                    <span class="req-spec-label">Acceptable Range</span>
                    <span class="req-spec-val">${req.acceptableRange}</span>
                  </div>
                </div>

                <div class="req-footer">
                  <span style="font-size: 13px; color: var(--color-secondary-text);">${req.qualitySpecs}</span>
                  <div style="display: flex; gap: 8px;">
                    <button class="btn btn-whatsapp btn-sm" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${req.id}');">
                      📲 Copy WA Notice
                    </button>
                    <a href="#requirement/${req.id}" class="btn btn-outline btn-sm">
                      Details
                    </a>
                    <button class="btn btn-secondary btn-sm" onclick="${thisLocked ? 'SAAKAV_ROUTER.openLockDealModal()' : `SAAKAV_STATE.lockDeal('${req.id}'); SAAKAV_ROUTER.openLockDealModal()`}">
                      ${thisLocked ? '✓ Deal Locked' : '🔒 Lock Deal'}
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 6: REQUIREMENT DETAIL (With 1-Click WhatsApp Broadcast Card)
     ========================================================================= */
  renderRequirementDetail(container, reqId) {
    const req = SAAKAV_DATA.requirements.find(r => r.id === reqId) || SAAKAV_DATA.requirements[0];
    const isLocked = req.id === 'req-01' && SAAKAV_STATE.dealLocked;

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <a href="#opportunities">Requirements</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">${req.id}</span>
        </nav>

        <div class="card" style="margin-bottom: 24px;">
          <div class="req-header">
            <div>
              <span class="badge ${isLocked ? 'badge-confirmed' : 'badge-open'}">
                ${isLocked ? 'Supply Agreed & Locked 🔒' : req.status + ' Demand'}
              </span>
              <h1 class="hero-headline" style="font-size: 1.8rem; margin-top: 8px;">${req.title}</h1>
              <div class="req-company" style="font-size: 15px; margin-top: 4px;">
                Buyer: <strong>${req.companyName}</strong> · Contact: ${req.procurementLead} · Target: <strong>${req.targetQuantity.toLocaleString()} ${req.unit}</strong>
              </div>
            </div>

            <div style="display: flex; gap: 8px;">
              <button class="btn btn-whatsapp" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${req.id}');">
                📲 Copy WA Message
              </button>
              <button class="btn btn-secondary" onclick="${isLocked ? 'SAAKAV_ROUTER.openLockDealModal()' : `SAAKAV_STATE.lockDeal('${req.id}'); SAAKAV_ROUTER.openLockDealModal()`}">
                ${isLocked ? '✓ Deal Locked' : '🔒 Lock Deal on SAAKAV'}
              </button>
            </div>
          </div>

          <div class="req-specs-grid" style="margin: 24px 0;">
            <div class="req-spec-item">
              <span class="req-spec-label">Target Quantity</span>
              <span class="req-spec-val">${req.targetQuantity.toLocaleString()} ${req.unit}</span>
            </div>
            <div class="req-spec-item">
              <span class="req-spec-label">Acceptable Range</span>
              <span class="req-spec-val">${req.acceptableRange}</span>
            </div>
            <div class="req-spec-item">
              <span class="req-spec-label">Preferred Region</span>
              <span class="req-spec-val">${req.preferredRegion}</span>
            </div>
            <div class="req-spec-item">
              <span class="req-spec-label">Staging Hub</span>
              <span class="req-spec-val">${req.collectionLocation}</span>
            </div>
            <div class="req-spec-item">
              <span class="req-spec-label">Required Date</span>
              <span class="req-spec-val">${req.requiredBy}</span>
            </div>
            <div class="req-spec-item">
              <span class="req-spec-label">Supply Type</span>
              <span class="req-spec-val">${req.oneTimeOrRecurring}</span>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
            <div class="card" style="background: var(--color-page-bg);">
              <h3 style="font-size: 14px; color: var(--color-primary-dark); font-weight: bold; margin-bottom: 6px;">Quality & Condition</h3>
              <p style="font-size: 13px; color: var(--color-secondary-text);">${req.qualitySpecs}</p>
            </div>
            <div class="card" style="background: var(--color-page-bg);">
              <h3 style="font-size: 14px; color: var(--color-primary-dark); font-weight: bold; margin-bottom: 6px;">Logistics & Transport</h3>
              <p style="font-size: 13px; color: var(--color-secondary-text);">${req.transportNotes}</p>
            </div>
          </div>
        </div>

        <!-- WhatsApp Broadcast Box -->
        <div class="card" style="background: #F7FDF9; border: 2px solid #25D366;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <span class="badge" style="background: #25D366; color: white;">WhatsApp Farmer Broadcast</span>
              <h3 style="font-size: 1.2rem; color: #065F46; margin-top: 4px;">Share this demand with your farmer group</h3>
              <p style="font-size: 13px; color: var(--color-secondary-text); margin-top: 2px;">
                Formatted in Marathi and English with all quantity and collection point details.
              </p>
            </div>

            <div style="display: flex; gap: 10px;">
              <button class="btn btn-whatsapp" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('${req.id}');">
                📋 Copy Broadcast to Clipboard
              </button>
              <a href="#wa1" class="btn btn-outline">
                Launch WA1 Simulation →
              </a>
              <a href="#screen22-aggregation" class="btn btn-primary">
                Village Aggregation (Screen 22) →
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 7: CONNECTIONS (B2B Partnerships & Locked Deals)
     ========================================================================= */
  renderConnections(container) {
    const isLocked = SAAKAV_STATE.dealLocked;

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Connections</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">B2B Relationships</span>
          <h1 class="hero-headline" style="font-size: 1.8rem;">Connections & Sourcing Agreements</h1>
          <p class="section-subtext">Manage buyer relationships, negotiated terms, and locked supply contracts.</p>
        </header>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${SAAKAV_DATA.connections.map(conn => {
            const thisLocked = conn.id === 'conn-01' && isLocked;
            return `
              <div class="card" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
                <div style="display: flex; gap: 16px; align-items: center;">
                  <div style="width: 50px; height: 50px; border-radius: var(--radius-full); background: var(--color-light-blue); color: var(--color-secondary-blue); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 16px;">
                    ${conn.avatar}
                  </div>
                  <div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                      <h3 style="font-size: 1.15rem; color: var(--color-primary-dark); font-weight: bold;">${conn.orgName}</h3>
                      <span class="badge ${thisLocked ? 'badge-confirmed' : conn.status === 'Supply Agreed' ? 'badge-confirmed' : 'badge-review'}">
                        ${thisLocked ? 'Supply Agreed & Locked 🔒' : conn.status}
                      </span>
                    </div>
                    <div style="font-size: 13px; color: var(--color-secondary-text); margin-top: 2px;">
                      Lead: ${conn.contactPerson} · Linked Demand: <strong>${conn.requirementTitle}</strong>
                    </div>
                    ${thisLocked ? `
                      <div style="font-size: 12px; color: #065F46; font-weight: 600; margin-top: 4px;">
                        ✓ Official Contract Ref: ${SAAKAV_STATE.dealDetails.id} (5,000 kg at ₹18/kg)
                      </div>
                    ` : ''}
                  </div>
                </div>

                <div style="display: flex; gap: 8px;">
                  <a href="#messages" class="btn btn-outline btn-sm">💬 Open Chat</a>
                  ${conn.id === 'conn-01' ? `
                    <button class="btn btn-secondary btn-sm" onclick="${thisLocked ? 'SAAKAV_ROUTER.openLockDealModal()' : 'SAAKAV_STATE.lockDeal(); SAAKAV_ROUTER.openLockDealModal()'}">
                      ${thisLocked ? '📄 View Locked Agreement' : '🔒 Lock Deal on SAAKAV'}
                    </button>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 8: MESSAGES (B2B Platform Chat with Direct Deal Lock Action)
     ========================================================================= */
  renderMessages(container) {
    const thread = SAAKAV_STATE.messagesThread;
    const isLocked = SAAKAV_STATE.dealLocked;

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Messages</span>
        </nav>

        <div class="card" style="padding: 0; overflow: hidden; display: grid; grid-template-columns: 320px 1fr; height: 680px;">
          <!-- Left: Conversations -->
          <div style="border-right: 1px solid var(--color-border); background: var(--color-page-bg); display: flex; flex-direction: column;">
            <div style="padding: 16px; border-bottom: 1px solid var(--color-border); font-weight: bold; color: var(--color-primary-dark);">
              Active Discussions (${SAAKAV_DATA.connections.length})
            </div>
            <div style="flex: 1; overflow-y: auto;">
              ${SAAKAV_DATA.connections.map((c, i) => `
                <div style="padding: 14px 16px; border-bottom: 1px solid var(--color-border-subtle); cursor: pointer; ${i === 0 ? 'background: white; border-left: 3px solid var(--color-secondary-blue);' : ''}">
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <strong style="font-size: 13px; color: var(--color-primary-dark);">${c.orgName.substring(0, 22)}...</strong>
                    <span style="font-size: 10px; color: var(--color-muted-text);">${c.lastActivity}</span>
                  </div>
                  <div style="font-size: 11px; color: var(--color-secondary-blue); margin-top: 2px;">${c.requirementTitle.substring(0, 30)}...</div>
                  <span class="badge ${c.id === 'conn-01' && isLocked ? 'badge-confirmed' : 'badge-review'}" style="font-size: 9px; margin-top: 4px;">
                    ${c.id === 'conn-01' && isLocked ? 'Locked 🔒' : c.status}
                  </span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Right: Chat Window with Direct Deal Lock Button -->
          <div style="display: flex; flex-direction: column; background: white;">
            <div style="padding: 14px 20px; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; align-items: center; background: var(--color-light-blue);">
              <div>
                <strong style="color: var(--color-primary-dark); font-size: 15px;">Western Ghats Bio-Extracts Ltd.</strong>
                <div style="font-size: 12px; color: var(--color-secondary-text);">
                  Procurement Lead: Pravin Deshmukh · REQ-01 Cashew Apple (5,000 kg)
                </div>
              </div>

              <div style="display: flex; gap: 8px; align-items: center;">
                <button class="btn btn-whatsapp btn-sm" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('req-01');">
                  📲 Copy WA Notice
                </button>
                <a href="#screen22-aggregation" class="btn btn-outline btn-sm">Supply Progress</a>
                
                ${isLocked ? `
                  <button class="btn btn-secondary btn-sm" onclick="SAAKAV_ROUTER.openLockDealModal();">
                    ✓ Deal Locked (Receipt)
                  </button>
                ` : `
                  <button class="btn btn-secondary btn-sm" onclick="SAAKAV_STATE.lockDeal(); SAAKAV_ROUTER.openLockDealModal();">
                    🔒 Lock Deal on SAAKAV
                  </button>
                `}
              </div>
            </div>

            <!-- Messages Stream -->
            <div id="messages-stream" style="flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; background: #F8FAFC;">
              ${thread.map(msg => {
                const isSystem = msg.sender === 'system';
                const isMe = (SAAKAV_STATE.currentRole === 'business' && msg.sender === 'buyer') ||
                             (SAAKAV_STATE.currentRole !== 'business' && msg.sender === 'collector');

                if (isSystem) {
                  return `
                    <div style="align-self: center; background: #ECFDF5; border: 1px solid #A7F3D0; padding: 14px 20px; border-radius: var(--radius-md); max-width: 85%; font-size: 13px; color: #065F46; box-shadow: var(--shadow-subtle);">
                      <div style="font-weight: bold; margin-bottom: 4px;">${msg.senderName}</div>
                      <div style="white-space: pre-line; line-height: 1.4;">${msg.text}</div>
                    </div>
                  `;
                }

                return `
                  <div style="max-width: 75%; align-self: ${isMe ? 'flex-end' : 'flex-start'}; background: ${isMe ? 'var(--color-pale-blue)' : 'white'}; border: 1px solid ${isMe ? 'var(--color-secondary-blue)' : 'var(--color-border)'}; padding: 12px 16px; border-radius: var(--radius-md); box-shadow: var(--shadow-subtle);">
                    <div style="font-size: 11px; font-weight: bold; color: ${isMe ? 'var(--color-primary-dark)' : 'var(--color-secondary-blue)'}; margin-bottom: 4px;">
                      ${msg.senderName}
                    </div>
                    <div style="font-size: 14px; color: var(--color-primary-text); line-height: 1.45;">
                      ${msg.text}
                    </div>
                    <div style="font-size: 10px; color: var(--color-muted-text); text-align: right; margin-top: 4px;">
                      ${msg.timestamp}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Chat Input -->
            <div style="padding: 16px; border-top: 1px solid var(--color-border); display: flex; gap: 10px; background: white;">
              <input type="text" id="chat-msg-input" class="form-input" placeholder="Type your response to negotiate logistics, pricing, or crate staging..." />
              <button class="btn btn-primary" onclick="SAAKAV_ROUTER.handleSendChat()">Send</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const stream = document.getElementById('messages-stream');
    if (stream) stream.scrollTop = stream.scrollHeight;

    const chatInput = document.getElementById('chat-msg-input');
    if (chatInput) {
      chatInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') SAAKAV_ROUTER.handleSendChat();
      });
    }
  },

  handleSendChat() {
    const input = document.getElementById('chat-msg-input');
    if (!input || !input.value.trim()) return;
    SAAKAV_STATE.sendMessage(input.value.trim());
    input.value = '';
  },

  /* =========================================================================
     SCREEN 9: VILLAGE SUPPLY AGGREGATION (Screen 22 with direct Deal Lock)
     ========================================================================= */
  renderScreen22(container) {
    const targetElement = container || document.getElementById(this.containerId);
    if (!targetElement) return;

    const stats = SAAKAV_STATE.getAggregationStats(5000);
    const contributions = SAAKAV_STATE.farmerContributions;
    const isLocked = SAAKAV_STATE.dealLocked;

    targetElement.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Village Supply Aggregation (Screen 22)</span>
        </nav>

        <!-- Aggregation Header -->
        <div class="aggregation-workspace-header">
          <div class="agg-header-top">
            <div>
              <span class="agg-requirement-pill">Linked Requirement: REQ-01 · Cashew Apple</span>
              <h1 class="hero-headline" style="font-size: 1.85rem; margin-top: 6px;">Village Supply Aggregation</h1>
              <p style="font-size: 14px; color: var(--color-secondary-text);">
                Buyer: <strong>Western Ghats Bio-Extracts Ltd.</strong> · Target: <strong>5,000 kg</strong> · Staging Hub: <strong>Kankavli APMC</strong>
              </p>
            </div>

            <div style="display: flex; gap: 8px;">
              <button class="btn btn-whatsapp btn-sm" onclick="SAAKAV_STATE.copyWhatsAppBroadcast('req-01');">
                📲 Copy WA Notice
              </button>
              <a href="#wa2" class="btn btn-outline btn-sm">💬 Farmer Replies (WA2)</a>
              <a href="#messages" class="btn btn-outline btn-sm">💬 B2B Chat</a>
            </div>
          </div>

          <!-- Supply Overview Metrics -->
          <div class="supply-metrics-summary-grid">
            <div class="metric-stat-card">
              <span class="stat-metric-label">Target Volume</span>
              <span class="stat-metric-num">5,000 kg</span>
              <span class="stat-metric-sub">Commercial contract</span>
            </div>
            <div class="metric-stat-card">
              <span class="stat-metric-label">Reported Supply</span>
              <span class="stat-metric-num">${stats.totalReported.toLocaleString()} kg</span>
              <span class="stat-metric-sub">${stats.farmerCount} village farmers</span>
            </div>
            <div class="metric-stat-card" style="border-left: 3px solid #10B981;">
              <span class="stat-metric-label">Confirmed Quantity</span>
              <span class="stat-metric-num" style="color: #065F46;">${stats.confirmed.toLocaleString()} kg</span>
              <span class="stat-metric-sub">${stats.confirmedPercent}% of target</span>
            </div>
            <div class="metric-stat-card" style="border-left: 3px solid #F59E0B;">
              <span class="stat-metric-label">Unconfirmed / Follow-up</span>
              <span class="stat-metric-num" style="color: #92400E;">${stats.unconfirmed.toLocaleString()} kg</span>
              <span class="stat-metric-sub">Pending inspection</span>
            </div>
            <div class="metric-stat-card">
              <span class="stat-metric-label">Remaining Gap</span>
              <span class="stat-metric-num" style="color: ${stats.remainingGap === 0 ? '#10B981' : '#DC2626'};">
                ${stats.remainingGap.toLocaleString()} kg
              </span>
              <span class="stat-metric-sub">${stats.remainingGap === 0 ? 'Target fully met!' : 'More supply needed'}</span>
            </div>
          </div>

          <!-- Progress Bar -->
          <div style="margin-top: 16px;">
            <div class="aggregation-progress-bar">
              <div class="bar-segment-confirmed" style="width: ${stats.confirmedPercent}%;"></div>
              <div class="bar-segment-unconfirmed" style="width: ${stats.unconfirmedPercent}%;"></div>
            </div>
            <div class="aggregation-legend">
              <span><span class="legend-dot" style="background: #10B981;"></span> ${stats.confirmed.toLocaleString()} kg Confirmed</span>
              <span><span class="legend-dot" style="background: #F59E0B;"></span> ${stats.unconfirmed.toLocaleString()} kg Unconfirmed (Follow-up)</span>
              <span><span class="legend-dot" style="background: #E2E8F0;"></span> ${stats.remainingGap.toLocaleString()} kg Remaining Gap</span>
            </div>
          </div>
        </div>

        <!-- Farmer Contributions Table -->
        <section class="farmer-table-section">
          <div class="table-action-header">
            <div>
              <h2 class="section-title" style="font-size: 1.25rem;">Recorded Farmer Contributions</h2>
              <p style="font-size: 13px; color: var(--color-secondary-text);">Replies collected from WhatsApp group and entered by collector:</p>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="SAAKAV_ROUTER.openAddContributionModal()">+ Add Farmer Reply</button>
          </div>

          <div class="data-table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Farmer Name</th>
                  <th>Village</th>
                  <th>Quantity</th>
                  <th>Expected Date</th>
                  <th>Confirmation Status</th>
                  <th>Crates & Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${contributions.map(fc => `
                  <tr>
                    <td><strong>${fc.farmerName}</strong></td>
                    <td>${fc.village}</td>
                    <td><strong>${Number(fc.reportedQty).toLocaleString()} kg</strong></td>
                    <td>${fc.expectedDate}</td>
                    <td>
                      <button class="badge ${fc.status === 'Confirmed' ? 'badge-confirmed' : 'badge-review'}" 
                        style="cursor: pointer;" onclick="SAAKAV_STATE.toggleContributionStatus('${fc.id}')" title="Click to toggle status">
                        ${fc.status === 'Confirmed' ? '✓ Confirmed' : '⏳ Unconfirmed'}
                      </button>
                    </td>
                    <td style="font-size: 12px; color: var(--color-secondary-text);">${fc.notes}</td>
                    <td>
                      <button class="btn btn-outline btn-sm" style="color: #DC2626; border-color: #FECACA; padding: 3px 8px;" 
                        onclick="SAAKAV_STATE.removeContribution('${fc.id}')" title="Remove entry">✕</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <!-- PRIME ACTION: LOCK DEAL ON SAAKAV -->
        <section class="business-preview-card" style="border: 2px solid ${isLocked ? '#10B981' : 'var(--color-primary-dark)'};">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
            <div>
              <span class="section-tag">${isLocked ? 'Confirmed Smart Contract' : 'Ready to Seal Transaction'}</span>
              <h2 class="section-title" style="font-size: 1.35rem; color: var(--color-primary-dark); margin-top: 4px;">
                ${isLocked ? '🎉 Deal Locked & Confirmed on SAAKAV' : 'Lock Deal with Western Ghats Bio-Extracts'}
              </h2>
              <p style="font-size: 14px; color: var(--color-secondary-text); margin-top: 2px;">
                ${isLocked ? '5,000 kg Cashew Apple confirmed at ₹18/kg. Staging at Kankavli APMC Shed 2 on Friday 18th April.' : 'Locking confirms the supply arrangement, notifies the buyer, and generates the final WhatsApp collection notice for farmers.'}
              </p>
            </div>

            <div style="display: flex; gap: 10px;">
              ${isLocked ? `
                <button class="btn btn-outline" onclick="SAAKAV_ROUTER.openLockDealModal();">
                  📄 View Locked Agreement Receipt
                </button>
                <a href="#wa3" class="btn btn-whatsapp btn-lg">
                  📢 Open WhatsApp Notice (WA3) →
                </a>
              ` : `
                <button class="btn btn-secondary btn-lg" onclick="SAAKAV_STATE.lockDeal(); SAAKAV_ROUTER.openLockDealModal();">
                  🔒 Lock Deal on SAAKAV →
                </button>
              `}
            </div>
          </div>
        </section>
      </div>
    `;
  },

  openAddContributionModal() {
    const name = prompt("Enter Farmer Name (e.g., Prakash Rane):", "Prakash Rane");
    if (!name) return;
    const village = prompt("Enter Village (e.g., Kankavli, Sawantwadi):", "Kankavli");
    const qty = prompt("Enter Reported Quantity in kg (e.g., 600):", "600");
    if (!qty) return;

    SAAKAV_STATE.addFarmerContribution({
      farmerName: name,
      village: village || "Kankavli",
      reportedQty: Number(qty) || 600,
      expectedDate: "2026-04-18",
      status: "Confirmed",
      notes: "Entered manually by collector"
    });
  },

  /* =========================================================================
     WHATSAPP SIMULATION SUITE: WA1, WA2, WA3
     ========================================================================= */
  renderWA1(container) {
    const wa = SAAKAV_DATA.whatsappData;

    container.innerHTML = `
      <div class="whatsapp-simulation-container">
        <div class="wa-controls-panel">
          <div>
            <strong style="color: var(--color-primary-dark);">WhatsApp Sourcing Journey (Step 1 of 3: Broadcast)</strong>
            <div style="font-size: 12px; color: var(--color-secondary-text);">Collector sharing requirement notice with local farmers</div>
          </div>
          <div class="wa-stage-tabs">
            <a href="#wa1" class="wa-stage-btn active">WA1: Announcement</a>
            <a href="#wa2" class="wa-stage-btn">WA2: Replies</a>
            <a href="#wa3" class="wa-stage-btn">WA3: Collection</a>
          </div>
          <a href="#workspace" class="btn btn-outline btn-sm">Return to SAAKAV</a>
        </div>

        <div class="phone-mockup-frame">
          <div class="phone-screen">
            <div class="wa-app-bar">
              <div class="wa-group-info">
                <div class="wa-group-avatar">🌳</div>
                <div>
                  <div class="wa-group-name">${wa.groupName}</div>
                  <div class="wa-group-meta">${wa.membersCount} participants · You, Ramesh, Savita...</div>
                </div>
              </div>
              <div style="font-size: 18px;">⋮</div>
            </div>

            <div class="wa-chat-body">
              <div class="wa-bubble wa-bubble-outgoing">
                <div class="wa-sender-name">You (Collector)</div>
                <div style="white-space: pre-line;">${wa.wa1Announcement.text}</div>
                <div class="wa-timestamp">${wa.wa1Announcement.timestamp} <span style="color: var(--wa-blue-tick);">✓✓</span></div>
              </div>
            </div>

            <div style="padding: 10px 14px; background: #F0F2F5; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #E9EDEF;">
              <button class="btn btn-light btn-sm" onclick="navigator.clipboard.writeText(SAAKAV_DATA.whatsappData.wa1Announcement.text); SAAKAV_STATE.showToast('Copied to Clipboard!', 'Ready to paste in WhatsApp.', '✓');">
                📋 Copy Text
              </button>
              <a href="#wa2" class="btn btn-whatsapp btn-sm">
                Next: View Farmer Replies (WA2) →
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderWA2(container) {
    const wa = SAAKAV_DATA.whatsappData;

    container.innerHTML = `
      <div class="whatsapp-simulation-container">
        <div class="wa-controls-panel">
          <div>
            <strong style="color: var(--color-primary-dark);">WhatsApp Sourcing Journey (Step 2 of 3: Replies)</strong>
            <div style="font-size: 12px; color: var(--color-secondary-text);">Farmers replying with approximate harvest quantities</div>
          </div>
          <div class="wa-stage-tabs">
            <a href="#wa1" class="wa-stage-btn">WA1: Announcement</a>
            <a href="#wa2" class="wa-stage-btn active">WA2: Replies</a>
            <a href="#wa3" class="wa-stage-btn">WA3: Collection</a>
          </div>
          <a href="#screen22-aggregation" class="btn btn-primary btn-sm">Record in SAAKAV (Screen 22)</a>
        </div>

        <div class="phone-mockup-frame">
          <div class="phone-screen">
            <div class="wa-app-bar">
              <div class="wa-group-info">
                <div class="wa-group-avatar">🌳</div>
                <div>
                  <div class="wa-group-name">${wa.groupName}</div>
                  <div class="wa-group-meta">${wa.membersCount} participants</div>
                </div>
              </div>
              <div style="font-size: 18px;">⋮</div>
            </div>

            <div class="wa-chat-body">
              <div class="wa-bubble wa-bubble-outgoing" style="opacity: 0.85;">
                <div class="wa-sender-name">You (Collector)</div>
                <div style="white-space: pre-line; font-size: 11px;">📢 Produce Requirement: 5,000 kg Cashew Apple needed...</div>
                <div class="wa-timestamp">11:15 AM</div>
              </div>

              ${wa.wa2Replies.map(r => `
                <div class="wa-bubble wa-bubble-incoming">
                  <div class="wa-sender-name">${r.sender}</div>
                  <div>${r.text}</div>
                  <div class="wa-timestamp">${r.time}</div>
                </div>
              `).join('')}
            </div>

            <div style="padding: 10px 14px; background: #F0F2F5; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #E9EDEF;">
              <span style="font-size: 11px; color: var(--wa-text-secondary);">5 replies received (4,850 kg)</span>
              <a href="#screen22-aggregation" class="btn btn-primary btn-sm">
                📥 Record in SAAKAV & Lock Deal →
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderWA3(container) {
    const wa = SAAKAV_DATA.whatsappData;

    container.innerHTML = `
      <div class="whatsapp-simulation-container">
        <div class="wa-controls-panel">
          <div>
            <strong style="color: var(--color-primary-dark);">WhatsApp Sourcing Journey (Step 3 of 3: Pickup Notice)</strong>
            <div style="font-size: 12px; color: var(--color-secondary-text);">Broadcast confirmed collection point and timing after locking deal</div>
          </div>
          <div class="wa-stage-tabs">
            <a href="#wa1" class="wa-stage-btn">WA1: Announcement</a>
            <a href="#wa2" class="wa-stage-btn">WA2: Replies</a>
            <a href="#wa3" class="wa-stage-btn active">WA3: Collection</a>
          </div>
          <a href="#workspace" class="btn btn-outline btn-sm">Return to SAAKAV</a>
        </div>

        <div class="phone-mockup-frame">
          <div class="phone-screen">
            <div class="wa-app-bar">
              <div class="wa-group-info">
                <div class="wa-group-avatar">🌳</div>
                <div>
                  <div class="wa-group-name">${wa.groupName}</div>
                  <div class="wa-group-meta">${wa.membersCount} participants</div>
                </div>
              </div>
              <div style="font-size: 18px;">⋮</div>
            </div>

            <div class="wa-chat-body">
              <div class="wa-bubble wa-bubble-outgoing">
                <div class="wa-sender-name">You (Collector)</div>
                <div style="white-space: pre-line;">${wa.wa3CollectionNotice.text}</div>
                <div class="wa-timestamp">${wa.wa3CollectionNotice.timestamp} <span style="color: var(--wa-blue-tick);">✓✓</span></div>
              </div>

              <div class="wa-bubble wa-bubble-incoming" style="margin-top: 10px;">
                <div class="wa-sender-name">Savita Parab (Kankavli)</div>
                <div>Understood Ramesh-ji. We will have 1,200 kg harvested at dawn and arrive at APMC shed by 7:30 AM.</div>
                <div class="wa-timestamp">3:42 PM</div>
              </div>
            </div>

            <div style="padding: 10px 14px; background: #F0F2F5; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #E9EDEF;">
              <button class="btn btn-light btn-sm" onclick="navigator.clipboard.writeText(SAAKAV_DATA.whatsappData.wa3CollectionNotice.text); SAAKAV_STATE.showToast('Notice Copied!', 'Collection instructions ready.', '✓');">
                📋 Copy Notice
              </button>
              <a href="#workspace" class="btn btn-primary btn-sm">
                Finish: Back to Dashboard →
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     AUXILIARY SCREENS: Post Requirement, Role Select, Industries, How It Works
     ========================================================================= */
  renderPostRequirement(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px; max-width: 760px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Post Requirement</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Procurement Intake</span>
          <h1 class="hero-headline" style="font-size: 1.9rem;">Post a Material Requirement</h1>
          <p class="section-subtext">Publish a structured demand that collectors can broadcast to local village farmer groups.</p>
        </header>

        <div class="card" style="padding: 28px;">
          <form onsubmit="event.preventDefault(); SAAKAV_ROUTER.handlePublishForm(this);">
            <div class="form-group">
              <label class="form-label">Material Name</label>
              <select class="form-select" name="materialId" required>
                <option value="cashew-apple">Cashew Apple (काजू बोंडू)</option>
                <option value="coconut-husk">Coconut Husk & Coir (नारळाची शेंडी)</option>
                <option value="banana-pseudostem">Banana Pseudostem (केळीचे खोड)</option>
                <option value="kokum">Kokum Fruit / Aamsul (रातांबा)</option>
              </select>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 16px;">
              <div class="form-group">
                <label class="form-label">Target Quantity</label>
                <input type="number" class="form-input" name="quantity" value="5000" required />
              </div>
              <div class="form-group">
                <label class="form-label">Unit</label>
                <select class="form-select" name="unit">
                  <option value="kg">kg (Kilograms)</option>
                  <option value="tonnes">Tonnes</option>
                  <option value="crates">Crates</option>
                </select>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
              <div class="form-group">
                <label class="form-label">Preferred Region</label>
                <input type="text" class="form-input" name="preferredRegion" value="Sindhudurg (Kankavli, Vengurla)" required />
              </div>
              <div class="form-group">
                <label class="form-label">Required Date</label>
                <input type="date" class="form-input" name="requiredBy" value="2026-04-20" required />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Collection Location / Hub</label>
              <input type="text" class="form-input" name="collectionLocation" value="APMC Sub-Yard, Kankavli" required />
            </div>

            <div class="form-group">
              <label class="form-label">Quality Specifications & Form</label>
              <textarea class="form-textarea" name="qualitySpecs" rows="3">Firm, freshly harvested within 12h of picking. Grade A sound ripe apples.</textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px;">
              <a href="#workspace" class="btn btn-outline">Cancel</a>
              <button type="submit" class="btn btn-primary">
                Publish Requirement →
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  handlePublishForm(form) {
    const data = {
      materialId: form.materialId.value,
      materialName: form.materialId.options[form.materialId.selectedIndex].text.split('(')[0].trim(),
      quantity: form.quantity.value,
      unit: form.unit.value,
      preferredRegion: form.preferredRegion.value,
      requiredBy: form.requiredBy.value,
      collectionLocation: form.collectionLocation.value,
      qualitySpecs: form.qualitySpecs.value
    };
    SAAKAV_STATE.publishRequirement(data);
    this.navigate('opportunities');
  },

  renderRoleSelect(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 40px; padding-bottom: 60px; max-width: 800px;">
        <div class="section-header-centered">
          <span class="section-tag">Role Switcher</span>
          <h1 class="hero-headline" style="font-size: 2rem;">Select Your Role Persona</h1>
          <p class="section-subtext">Switch role to experience SAAKAV from different perspectives across the Konkan value chain.</p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 32px;">
          ${Object.keys(SAAKAV_DATA.personas).map(key => {
            const p = SAAKAV_DATA.personas[key];
            const isActive = SAAKAV_STATE.currentRole === key;
            return `
              <div class="card" style="border: 2px solid ${isActive ? 'var(--color-secondary-blue)' : 'var(--color-border)'}; background: ${isActive ? 'var(--color-light-blue)' : 'white'};">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                  <div>
                    <h3 style="font-size: 1.2rem; color: var(--color-primary-dark); font-weight: bold;">${p.name}</h3>
                    <div style="font-size: 13px; color: var(--color-secondary-text);">${p.role}</div>
                  </div>
                  <span class="badge ${isActive ? 'badge-confirmed' : 'badge-neutral'}">${isActive ? 'Active' : p.badge}</span>
                </div>
                <div style="font-size: 12px; color: var(--color-secondary-text); margin-bottom: 16px;">
                  🏢 ${p.org} · 📍 ${p.location}
                </div>
                <button class="btn ${isActive ? 'btn-primary' : 'btn-outline'} btn-sm" style="width: 100%;" 
                  onclick="SAAKAV_STATE.setRole('${key}'); SAAKAV_ROUTER.navigate('workspace');">
                  ${isActive ? 'Continue to Workspace →' : 'Switch to ' + p.name}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  renderIndustries(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#home">Home</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Industries</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Cross-Sector Applications</span>
          <h1 class="hero-headline" style="font-size: 2rem;">Industry Applications</h1>
          <p class="section-subtext">Discover which Konkan agricultural resources match your manufacturing and processing needs.</p>
        </header>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
          ${SAAKAV_DATA.industries.map(ind => `
            <div class="card">
              <div style="font-size: 32px; margin-bottom: 10px;">${ind.icon}</div>
              <h3 style="font-size: 1.25rem; color: var(--color-primary-dark); font-weight: bold;">${ind.name}</h3>
              <p style="font-size: 13px; color: var(--color-secondary-text); margin: 8px 0 14px 0;">${ind.desc}</p>
              <div style="font-size: 13px; color: var(--color-primary-dark);">
                <strong>Relevant Materials:</strong> ${ind.relevantResources.join(', ')}
              </div>
              <div style="margin-top: 16px;">
                <a href="#explore" class="btn btn-outline btn-sm">Explore Relevant Resources →</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderHowItWorks(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px; max-width: 860px;">
        <nav class="breadcrumb-nav">
          <a href="#home">Home</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">How It Works</span>
        </nav>

        <header style="margin-bottom: 32px; text-align: center;">
          <span class="section-tag">Platform Guide</span>
          <h1 class="hero-headline" style="font-size: 2.2rem;">How SAAKAV Works</h1>
          <p class="section-subtext">A simple, transparent 3-step loop connecting Konkan supply and business demand.</p>
        </header>

        <div style="display: flex; flex-direction: column; gap: 24px;">
          <div class="card" style="padding: 24px; border-left: 5px solid var(--color-secondary-blue);">
            <div style="display: flex; gap: 14px; align-items: center;">
              <span class="step-num-pill">1</span>
              <div>
                <h3 style="font-size: 1.2rem; color: var(--color-primary-dark); font-weight: bold;">Step 1: Explore Resources & Demands</h3>
                <p style="font-size: 13px; color: var(--color-secondary-text); margin-top: 4px;">
                  Discover what regional materials are available across Konkan districts, or review live requirements published by verified commercial buyers.
                </p>
              </div>
            </div>
          </div>

          <div class="card" style="padding: 24px; border-left: 5px solid #25D366;">
            <div style="display: flex; gap: 14px; align-items: center;">
              <span class="step-num-pill" style="background: #25D366;">2</span>
              <div>
                <h3 style="font-size: 1.2rem; color: var(--color-primary-dark); font-weight: bold;">Step 2: Mobilize Farmers via WhatsApp</h3>
                <p style="font-size: 13px; color: var(--color-secondary-text); margin-top: 4px;">
                  With 1-click, copy structured bilingual broadcast notices to paste into your village WhatsApp farmer groups. Collect quantity replies effortlessly.
                </p>
              </div>
            </div>
          </div>

          <div class="card" style="padding: 24px; border-left: 5px solid #10B981;">
            <div style="display: flex; gap: 14px; align-items: center;">
              <span class="step-num-pill" style="background: #10B981;">3</span>
              <div>
                <h3 style="font-size: 1.2rem; color: var(--color-primary-dark); font-weight: bold;">Step 3: Return to SAAKAV & Lock the Deal</h3>
                <p style="font-size: 13px; color: var(--color-secondary-text); margin-top: 4px;">
                  Record replies in Screen 22 or your dashboard, verify terms with the buyer in chat, and click “Lock Deal” to seal the transaction, allocate crates, and dispatch trucks.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div style="text-align: center; margin-top: 36px;">
          <a href="#workspace" class="btn btn-primary btn-lg">Open Role Dashboard →</a>
        </div>
      </div>
    `;
  }
};
