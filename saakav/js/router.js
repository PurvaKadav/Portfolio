/**
 * SAAKAV - Router & View Renderer
 * Renders all 22 core screens, 3 WhatsApp mockups, and end-to-end flows
 */

const SAAKAV_ROUTER = {
  containerId: 'app-view-container',

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    SAAKAV_STATE.on('role:changed', () => this.handleRoute());
    SAAKAV_STATE.on('contributions:updated', () => {
      if (location.hash === '#screen22-aggregation') this.renderScreen22();
    });
    SAAKAV_STATE.on('messages:updated', () => {
      if (location.hash === '#messages') this.renderMessages();
    });
    SAAKAV_STATE.on('requirements:updated', () => {
      if (location.hash === '#workspace' || location.hash.startsWith('#manage-requirement')) this.handleRoute();
    });

    this.handleRoute();
  },

  navigate(hash) {
    location.hash = hash;
  },

  handleRoute() {
    const rawHash = location.hash.replace('#', '') || 'home';
    const [route, param] = rawHash.split('/');
    SAAKAV_STATE.currentRoute = route;
    SAAKAV_STATE.routeParams = { id: param };

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update active nav links in header and flow strip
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
        this.renderAuth(container);
        break;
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
      case 'profile':
        this.renderProfile(container);
        break;
      case 'post-requirement':
        this.renderPostRequirement(container);
        break;
      case 'manage-requirement':
        this.renderManageRequirement(container, param || 'req-01');
        break;
      case 'share-availability':
        this.renderShareAvailability(container);
        break;
      case 'review-responses':
        this.renderReviewResponses(container, param || 'req-01');
        break;
      case 'response-tracker':
        this.renderResponseTracker(container, param || 'req-01');
        break;
      case 'my-resources':
        this.renderMyResources(container);
        break;
      case 'org-profile':
        this.renderOrgProfile(container);
        break;
      case 'help':
        this.renderHelp(container);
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

  updateActiveNavIndicators(hash) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active', href === `#${hash}` || (hash.startsWith('resource') && href === '#explore'));
    });
    document.querySelectorAll('.flow-step-btn').forEach(btn => {
      const target = btn.getAttribute('data-route') || '';
      btn.classList.toggle('active', target === hash);
    });
  },

  /* =========================================================================
     SCREEN 1: HOMEPAGE (Long Editorial Landing Page - 10 Sections)
     ========================================================================= */
  renderHomepage(container) {
    container.innerHTML = `
      <!-- Section 1: Hero Editorial -->
      <section class="hero-section">
        <div class="container hero-grid">
          <div class="hero-editorial-left">
            <span class="hero-eyebrow">Connecting Konkan's Resource Network</span>
            <h1 class="hero-headline">Every resource has a possibility. Every possibility needs a connection.</h1>
            <p class="hero-subtext">Discover local resources, understand their potential and connect them with business needs across Konkan without replacing existing local value chains.</p>
            <div class="hero-cta-group">
              <a href="#explore" class="btn btn-primary btn-lg">Explore Resources</a>
              <a href="#post-requirement" class="btn btn-outline btn-lg">Post a Requirement</a>
            </div>
            <div class="hero-trust-indicators">
              <div class="trust-item">
                <span>📍</span> Sindhudurg · Ratnagiri · Raigad
              </div>
              <div class="trust-item">
                <span>🤝</span> Respecting Local Intermediaries
              </div>
              <div class="trust-item">
                <span>💬</span> WhatsApp Assisted Coordination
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
              <div class="hero-accent-label">Core Design Principle</div>
              <div class="hero-accent-text">“Don't change the value chain. Change what the resource holder can see.”</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 2: Two Clear Starting Points -->
      <section class="starting-points-section">
        <div class="container">
          <div class="section-header-centered">
            <span class="section-tag">Guided Pathways</span>
            <h2 class="section-title">Where would you like to begin?</h2>
            <p class="section-subtext">Start with what you have — or with what your business needs.</p>
          </div>
          <div class="starting-points-grid">
            <div class="start-choice-card">
              <div>
                <div class="start-choice-icon">🌾</div>
                <h3 class="start-choice-title">I have a resource</h3>
                <p class="start-choice-desc">Explore established and potential uses for your crop or agro by-product, share seasonal availability, or coordinate supply across your village network.</p>
              </div>
              <div class="hero-cta-group">
                <a href="#opportunities" class="btn btn-secondary">Explore Opportunities →</a>
                <a href="#share-availability" class="btn btn-outline">Share Availability</a>
              </div>
            </div>
            <div class="start-choice-card">
              <div>
                <div class="start-choice-icon">🏭</div>
                <h3 class="start-choice-title">I need a resource</h3>
                <p class="start-choice-desc">Post a structured material requirement, specify volume, quality, and timeframe, and connect with local collectors and producers across Konkan districts.</p>
              </div>
              <div class="hero-cta-group">
                <a href="#post-requirement" class="btn btn-primary">Post a Requirement →</a>
                <a href="#explore" class="btn btn-outline">Browse Resources</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 3: Explore Konkan's Resources -->
      <section class="resources-showcase-section">
        <div class="container">
          <div class="section-header-centered">
            <span class="section-tag">Regional Botanical Catalog</span>
            <h2 class="section-title">Explore the resources of Konkan</h2>
            <p class="section-subtext">Discover local materials, understand their established uses, and explore where new industrial possibilities exist.</p>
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
                  <p class="resource-card-desc">${res.overview.substring(0, 115)}...</p>
                  <div class="resource-card-tags">
                    ${res.industries.map(ind => `<span class="tag-pill">${ind}</span>`).join('')}
                  </div>
                  <div class="resource-card-footer">
                    <span>${res.season.split('(')[0]}</span>
                    <a href="#resource/${res.id}" class="resource-cta-link">View Resource →</a>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="showcase-action-center">
            <a href="#explore" class="btn btn-outline btn-lg">Explore All Materials in Directory (${SAAKAV_DATA.resources.length})</a>
          </div>
        </div>
      </section>

      <!-- Section 4: Browse by Possible Use -->
      <section class="industries-section">
        <div class="container">
          <div class="section-header-centered">
            <span class="section-tag">Cross-Sector Demand</span>
            <h2 class="section-title">Know what you need, but not which resource?</h2>
            <p class="section-subtext">Browse relevant manufacturing and processing applications to discover suitable Konkan materials.</p>
          </div>
          <div class="industry-cards-grid">
            ${SAAKAV_DATA.industries.map(ind => `
              <a href="#explore?industry=${ind.id}" class="industry-card">
                <div class="industry-icon-pill">${ind.icon}</div>
                <h3 class="industry-card-title">${ind.name}</h3>
                <p class="industry-card-desc">${ind.desc}</p>
                <div class="industry-card-materials">
                  <strong>Key Materials:</strong> ${ind.relevantResources.join(', ')}
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Section 5: Current Business Requirements -->
      <section class="dark-requirements-section">
        <div class="container">
          <div class="dark-section-header">
            <span class="section-tag">Live Procurement Visibility</span>
            <h2 class="section-title">What are businesses looking for?</h2>
            <p class="section-subtext">Explore published requirements and see what materials businesses currently need across Konkan.</p>
          </div>
          <div class="requirements-carousel-grid">
            ${SAAKAV_DATA.requirements.slice(0, 3).map(req => `
              <div class="requirement-card-dark">
                <div>
                  <div class="req-dark-badge-row">
                    <span class="badge badge-open">Open Demand</span>
                    <span class="badge badge-district">${req.preferredRegion.split('(')[0]}</span>
                  </div>
                  <h3 class="req-dark-title" style="margin-top: 12px;">${req.title}</h3>
                  <div class="req-dark-buyer">Posted by: ${req.companyName}</div>
                </div>
                <div class="req-dark-specs">
                  <div>
                    <span class="req-dark-spec-label">Target Qty</span>
                    <div class="req-dark-spec-val">${req.targetQuantity.toLocaleString()} ${req.unit}</div>
                  </div>
                  <div>
                    <span class="req-dark-spec-label">Timeline</span>
                    <div class="req-dark-spec-val">${req.requiredBy.split('-').slice(1).join('/')}</div>
                  </div>
                  <div>
                    <span class="req-dark-spec-label">Responses</span>
                    <div class="req-dark-spec-val">${req.responsesCount} pending</div>
                  </div>
                </div>
                <div style="display: flex; gap: 8px;">
                  <a href="#requirement/${req.id}" class="btn btn-secondary btn-sm" style="flex: 1;">View Requirement</a>
                  <a href="#screen22-aggregation" class="btn btn-outline-white btn-sm">Coordinate Supply</a>
                </div>
              </div>
            `).join('')}
          </div>
          <div style="text-align: center; margin-top: 32px;">
            <a href="#opportunities" class="btn btn-outline-white">View All Business Requirements (${SAAKAV_DATA.requirements.length}) →</a>
          </div>
        </div>
      </section>

      <!-- Section 6: How SAAKAV Works -->
      <section class="how-it-works-section">
        <div class="container">
          <div class="section-header-centered">
            <span class="section-tag">Platform Mechanics</span>
            <h2 class="section-title">From local resources to business opportunities</h2>
            <p class="section-subtext">A simple, transparent three-step journey connecting supply and demand without friction.</p>
          </div>
          <div class="steps-flow-grid">
            <div class="step-card">
              <div class="step-num-pill">1</div>
              <h3 class="step-card-title">Discover</h3>
              <p class="step-card-desc">Businesses post specific material requirements. Producers and village collectors explore published demands or catalogue locally available resources.</p>
            </div>
            <div class="step-card">
              <div class="step-num-pill">2</div>
              <h3 class="step-card-title">Respond & Aggregate</h3>
              <p class="step-card-desc">Collectors share requirements to their local WhatsApp farmer groups, gather individual replies, record contributions, and aggregate village-level supply on SAAKAV.</p>
            </div>
            <div class="step-card">
              <div class="step-num-pill">3</div>
              <h3 class="step-card-title">Connect & Coordinate</h3>
              <p class="step-card-desc">Parties discuss quality, logistics, and pricing via SAAKAV messaging. When agreed, collection instructions are broadcast back to farmers via WhatsApp.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 7: The Local Network Connection (Service Journey Sequence) -->
      <section class="service-journey-section">
        <div class="container">
          <div class="section-header-centered">
            <span class="section-tag">Multichannel Service Flow</span>
            <h2 class="section-title">Business demand can travel further through local networks</h2>
            <p class="section-subtext">When a business needs a resource, collectors can share the requirement with their existing farmer networks, gather availability, and coordinate supply.</p>
          </div>

          <div class="journey-sequence-diagram">
            <div class="journey-node">
              <span class="journey-node-step">Step 1</span>
              <span class="journey-node-title">Business Requirement</span>
              <span class="journey-node-channel">SAAKAV Web App</span>
            </div>
            <span class="journey-arrow">→</span>
            <div class="journey-node">
              <span class="journey-node-step">Step 2</span>
              <span class="journey-node-title">Collector Shares Notice</span>
              <span class="journey-node-channel">WhatsApp Group (WA1)</span>
            </div>
            <span class="journey-arrow">→</span>
            <div class="journey-node">
              <span class="journey-node-step">Step 3</span>
              <span class="journey-node-title">Farmers Reply with Qty</span>
              <span class="journey-node-channel">WhatsApp Replies (WA2)</span>
            </div>
            <span class="journey-arrow">→</span>
            <div class="journey-node" style="border: 2px solid var(--color-secondary-blue);">
              <span class="journey-node-step">Step 4</span>
              <span class="journey-node-title">Supply Aggregation</span>
              <span class="journey-node-channel">Screen 22 Workspace</span>
            </div>
            <span class="journey-arrow">→</span>
            <div class="journey-node">
              <span class="journey-node-step">Step 5</span>
              <span class="journey-node-title">B2B Terms Discussion</span>
              <span class="journey-node-channel">SAAKAV Messages</span>
            </div>
            <span class="journey-arrow">→</span>
            <div class="journey-node">
              <span class="journey-node-step">Step 6</span>
              <span class="journey-node-title">Collection Announcement</span>
              <span class="journey-node-channel">WhatsApp Notice (WA3)</span>
            </div>
          </div>

          <div style="text-align: center; margin-top: 16px;">
            <a href="#wa1" class="btn btn-whatsapp">Simulate WhatsApp Collector Flow (WA1 → WA2 → WA3)</a>
          </div>
        </div>
      </section>

      <!-- Section 8: Existing Networks, Better Visibility -->
      <section class="networks-visibility-section">
        <div class="container visibility-split-grid">
          <div class="visibility-photo-wrap">
            <img src="assets/collection_point.jpg" alt="Agricultural collection point in Konkan with farmers and weighing scale" />
          </div>
          <div class="visibility-content">
            <span class="section-tag">Inclusive Design Philosophy</span>
            <h2 class="section-title">Built around the networks that already work</h2>
            <p class="section-subtext">SAAKAV helps make relevant supply and business demand more visible while allowing producers, collectors, suppliers, and businesses to continue working through their existing relationships.</p>
            <p class="section-subtext">Local village collectors and intermediaries are not bottlenecks to be removed; they are vital community coordinators who understand trust, local dialects, seasonal yields, and micro-logistics.</p>
            <div style="margin-top: 16px;">
              <a href="#how-it-works" class="btn btn-primary">Read How Roles Work Together →</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 9: Final Call to Action -->
      <section class="final-cta-section">
        <div class="container final-cta-box">
          <h2 class="final-cta-title">Have a resource or a requirement? Let's connect it to an opportunity.</h2>
          <p class="final-cta-subtext">Start by exploring local resources, sharing what your business needs, or coordinating supply across your Konkan village network.</p>
          <div class="final-cta-btns">
            <a href="#explore" class="btn btn-secondary btn-lg">Explore Resources</a>
            <a href="#post-requirement" class="btn btn-outline-white btn-lg">Post a Requirement</a>
          </div>
        </div>
      </section>
    `;
  },

  /* =========================================================================
     SCREEN 2: EXPLORE RESOURCES DIRECTORY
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
      <div class="container" style="padding-top: 24px;">
        <nav class="breadcrumb-nav">
          <a href="#home">Home</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Explore Resources</span>
        </nav>
      </div>

      <header class="explore-page-header">
        <div class="container">
          <h1 class="section-title">Explore Resources of Konkan</h1>
          <p class="section-subtext">Directory of researched regional materials, agricultural by-products, and natural fibres.</p>
          
          <div class="explore-filter-bar">
            <div class="explore-search-input-wrap">
              <span class="search-icon-pos">🔍</span>
              <input type="text" id="explore-search-input" class="explore-search-input" 
                placeholder="Search a material, resource or possible use..." 
                value="${SAAKAV_STATE.resourceFilters.search}" />
            </div>

            <div class="explore-toggle-pills">
              <button class="explore-toggle-btn active">Browse by Material</button>
              <a href="#industries" class="explore-toggle-btn">Browse by Possible Use</a>
            </div>

            <button onclick="document.getElementById('suggest-modal').classList.add('open')" class="btn btn-outline btn-sm">
              + Suggest a Resource
            </button>
          </div>

          <div class="active-filter-chips-row">
            <span style="font-size: 12px; color: var(--color-secondary-text); font-weight: bold;">Filter by District:</span>
            ${['all', 'Sindhudurg', 'Ratnagiri', 'Raigad', 'Thane'].map(d => `
              <button class="chip ${SAAKAV_STATE.resourceFilters.district === d ? 'active' : ''}" 
                onclick="SAAKAV_STATE.resourceFilters.district = '${d}'; SAAKAV_ROUTER.handleRoute();">
                ${d === 'all' ? 'All Districts' : d}
              </button>
            `).join('')}
          </div>
        </div>
      </header>

      <div class="container">
        <div class="explore-main-grid">
          <!-- Sidebar Filters -->
          <aside class="filter-sidebar-group">
            <div>
              <h3 class="filter-group-title">Resource Category</h3>
              <div class="filter-options-list">
                <label class="filter-check-item">
                  <input type="radio" name="cat" value="all" ${SAAKAV_STATE.resourceFilters.category === 'all' ? 'checked' : ''} 
                    onchange="SAAKAV_STATE.resourceFilters.category = 'all'; SAAKAV_ROUTER.handleRoute();" />
                  All Categories
                </label>
                <label class="filter-check-item">
                  <input type="radio" name="cat" value="Agro-Byproduct" ${SAAKAV_STATE.resourceFilters.category === 'Agro-Byproduct' ? 'checked' : ''} 
                    onchange="SAAKAV_STATE.resourceFilters.category = 'Agro-Byproduct'; SAAKAV_ROUTER.handleRoute();" />
                  Agro-Byproducts & Fruit
                </label>
                <label class="filter-check-item">
                  <input type="radio" name="cat" value="Fibre" ${SAAKAV_STATE.resourceFilters.category === 'Fibre' ? 'checked' : ''} 
                    onchange="SAAKAV_STATE.resourceFilters.category = 'Fibre'; SAAKAV_ROUTER.handleRoute();" />
                  Natural Fibres & Biomass
                </label>
                <label class="filter-check-item">
                  <input type="radio" name="cat" value="Nutraceutical" ${SAAKAV_STATE.resourceFilters.category === 'Nutraceutical' ? 'checked' : ''} 
                    onchange="SAAKAV_STATE.resourceFilters.category = 'Nutraceutical'; SAAKAV_ROUTER.handleRoute();" />
                  Nutraceuticals & Specialty
                </label>
              </div>
            </div>

            <div style="padding-top: 16px; border-top: 1px solid var(--color-border);">
              <h3 class="filter-group-title">Material Form</h3>
              <div class="filter-options-list">
                <span class="badge badge-neutral" style="cursor: pointer;">Whole Fresh Fruit</span>
                <span class="badge badge-neutral" style="cursor: pointer;">Raw Fibers & Husk</span>
                <span class="badge badge-neutral" style="cursor: pointer;">Sun-Dried Rind</span>
                <span class="badge badge-neutral" style="cursor: pointer;">Cold-Crushed Pulp</span>
              </div>
            </div>
          </aside>

          <!-- Resources Grid -->
          <main>
            ${list.length === 0 ? `
              <div class="card" style="text-align: center; padding: 48px;">
                <div style="font-size: 36px; margin-bottom: 12px;">🔍</div>
                <h3 class="section-title">No resources found matching filters</h3>
                <p class="section-subtext">Try clearing your search keyword or selected district.</p>
                <button class="btn btn-secondary" style="margin-top: 16px;" 
                  onclick="SAAKAV_STATE.resourceFilters.search = ''; SAAKAV_STATE.resourceFilters.district = 'all'; SAAKAV_STATE.resourceFilters.category = 'all'; SAAKAV_ROUTER.handleRoute();">
                  Reset All Filters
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
                      <div style="font-size: 12px; color: var(--color-secondary-text); font-style: italic; margin-bottom: 8px;">
                        ${res.marathiName} · ${res.botanicalName}
                      </div>
                      <p class="resource-card-desc">${res.overview.substring(0, 140)}...</p>
                      <div class="resource-card-tags">
                        ${res.industries.map(ind => `<span class="tag-pill">${ind}</span>`).join('')}
                      </div>
                      <div class="resource-card-footer">
                        <span>🗓️ ${res.season.split('(')[0]}</span>
                        <a href="#resource/${res.id}" class="btn btn-secondary btn-sm">View Resource Profile →</a>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </main>
        </div>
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
     SCREEN 3: RESOURCE DETAIL
     ========================================================================= */
  renderResourceDetail(container, resId) {
    const res = SAAKAV_DATA.resources.find(r => r.id === resId) || SAAKAV_DATA.resources[0];
    const relatedReq = SAAKAV_DATA.requirements.find(req => req.materialId === res.id) || SAAKAV_DATA.requirements[0];

    container.innerHTML = `
      <div class="container" style="padding-top: 24px;">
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

            <div style="display: flex; gap: 12px; margin-top: 12px;">
              <a href="#share-availability" class="btn btn-secondary" style="flex: 1;">I Have This Resource (Producer/Collector)</a>
              <a href="#post-requirement" class="btn btn-primary" style="flex: 1;">I Need This Resource (Post Demand)</a>
            </div>
          </div>
        </div>

        <!-- Separate Established Uses vs Potential Applications -->
        <section style="margin-top: 40px;">
          <h2 class="section-title">Material Uses Breakdown</h2>
          <p class="section-subtext">Clearly separating verified traditional practices from new commercial possibilities.</p>
          
          <div class="uses-comparison-grid">
            <div class="uses-card established">
              <span class="badge badge-open" style="margin-bottom: 12px;">Established Uses</span>
              <h3 class="section-title" style="font-size: 1.25rem;">Practiced Across Konkan</h3>
              <p class="section-subtext" style="font-size: 14px; margin-bottom: 16px;">These represent current local handling, traditional culinary, or agricultural uses:</p>
              <ul style="display: flex; flex-direction: column; gap: 10px; font-size: 14px;">
                ${res.establishedUses.map(use => `<li style="display: flex; gap: 8px;"><span>✓</span> <strong>${use}</strong></li>`).join('')}
              </ul>
            </div>

            <div class="uses-card potential">
              <span class="badge badge-neutral" style="margin-bottom: 12px;">Potential Applications</span>
              <h3 class="section-title" style="font-size: 1.25rem;">Emerging B2B Opportunities</h3>
              <p class="section-subtext" style="font-size: 14px; margin-bottom: 16px;">Applications identified for industrial, packaging, beverage, or fiber processors:</p>
              <ul style="display: flex; flex-direction: column; gap: 10px; font-size: 14px;">
                ${res.potentialApplications.map(pot => `<li style="display: flex; gap: 8px;"><span>⚡</span> <strong>${pot}</strong></li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        <!-- Processing & Quality Considerations -->
        <section class="card" style="margin: 32px 0;">
          <h3 class="section-title" style="font-size: 1.3rem;">Processing & Quality Considerations</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 16px;">
            <div>
              <strong style="color: var(--color-primary-dark); font-size: 14px;">Post-Harvest Handling & Shelf Life:</strong>
              <p style="font-size: 14px; color: var(--color-secondary-text); margin-top: 6px;">${res.processingNotes}</p>
            </div>
            <div>
              <strong style="color: var(--color-primary-dark); font-size: 14px;">Seasonality & Aggregation Window:</strong>
              <p style="font-size: 14px; color: var(--color-secondary-text); margin-top: 6px;">${res.seasonalityDetails}</p>
            </div>
          </div>
        </section>

        <!-- Related Business Requirements -->
        <section style="margin: 40px 0;">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 16px;">
            <div>
              <span class="section-tag">Active Demands</span>
              <h2 class="section-title">Businesses currently looking for ${res.name}</h2>
            </div>
            <a href="#opportunities" class="resource-cta-link">View all opportunities →</a>
          </div>

          <div class="requirement-card">
            <div class="req-header">
              <div>
                <span class="badge badge-open">Open Demand</span>
                <h3 class="req-title" style="margin-top: 8px;">${relatedReq.title}</h3>
                <div class="req-company">Posted by: <strong>${relatedReq.companyName}</strong> (${relatedReq.preferredRegion})</div>
              </div>
              <span class="badge badge-district">Required by: ${relatedReq.requiredBy}</span>
            </div>
            <div class="req-specs-grid">
              <div class="req-spec-item">
                <span class="req-spec-label">Target Quantity</span>
                <span class="req-spec-val">${relatedReq.targetQuantity.toLocaleString()} ${relatedReq.unit}</span>
              </div>
              <div class="req-spec-item">
                <span class="req-spec-label">Intake Hub</span>
                <span class="req-spec-val">${relatedReq.collectionLocation}</span>
              </div>
              <div class="req-spec-item">
                <span class="req-spec-label">Status</span>
                <span class="req-spec-val">${relatedReq.status}</span>
              </div>
            </div>
            <div class="req-footer">
              <span style="font-size: 13px; color: var(--color-secondary-text);">${relatedReq.qualitySpecs}</span>
              <div style="display: flex; gap: 8px;">
                <a href="#requirement/${relatedReq.id}" class="btn btn-secondary btn-sm">Requirement Specs</a>
                <a href="#screen22-aggregation" class="btn btn-primary btn-sm">Coordinate Village Supply</a>
              </div>
            </div>
          </div>
        </section>

        <!-- Sticky Bottom Bar -->
        <div class="sticky-resource-cta-bar">
          <div class="container" style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <strong>${res.name}</strong> · ${res.districts.join(', ')}
            </div>
            <div style="display: flex; gap: 12px;">
              <a href="#share-availability" class="btn btn-secondary btn-sm">Share Availability</a>
              <a href="#post-requirement" class="btn btn-primary btn-sm">Post a Requirement</a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 4: INDUSTRIES
     ========================================================================= */
  renderIndustries(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px;">
        <nav class="breadcrumb-nav">
          <a href="#home">Home</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Industries</span>
        </nav>

        <header style="margin-bottom: 40px;">
          <span class="section-tag">Sector Applications</span>
          <h1 class="hero-headline">Explore possibilities by industry</h1>
          <p class="section-subtext">Discover which Konkan agricultural by-products and natural materials match your manufacturing or processing requirements.</p>
        </header>

        <div style="display: flex; flex-direction: column; gap: 32px; margin-bottom: 60px;">
          ${SAAKAV_DATA.industries.map(ind => `
            <div class="card" style="display: grid; grid-template-columns: 280px 1fr; gap: 32px; align-items: center;">
              <div>
                <div class="industry-icon-pill" style="width: 56px; height: 56px; font-size: 28px; margin-bottom: 12px;">${ind.icon}</div>
                <h2 class="section-title" style="font-size: 1.35rem;">${ind.name}</h2>
                <span class="badge badge-neutral" style="margin-top: 8px;">${ind.activeDemandsCount} Active Requirements</span>
              </div>
              <div>
                <p class="section-subtext" style="margin-bottom: 16px;">${ind.desc}</p>
                <div style="background: var(--color-light-blue); padding: 16px; border-radius: var(--radius-sm); margin-bottom: 16px;">
                  <strong style="color: var(--color-primary-dark); font-size: 13px;">Key Regional Resources:</strong>
                  <div style="display: flex; gap: 8px; margin-top: 6px; flex-wrap: wrap;">
                    ${ind.relevantResources.map(r => `<span class="tag-pill" style="background: white;">${r}</span>`).join('')}
                  </div>
                  <div style="margin-top: 10px; font-size: 13px; color: var(--color-secondary-text);">
                    <strong>Proven & Emerging Uses:</strong> ${ind.potentialUses}
                  </div>
                </div>
                <div style="display: flex; gap: 12px;">
                  <a href="#explore" class="btn btn-secondary btn-sm">Explore Related Resources</a>
                  <a href="#post-requirement" class="btn btn-outline btn-sm">Post Requirement for this Industry</a>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 5: HOW IT WORKS
     ========================================================================= */
  renderHowItWorks(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px;">
        <nav class="breadcrumb-nav">
          <a href="#home">Home</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">How It Works</span>
        </nav>

        <header class="section-header-centered" style="margin-bottom: 48px;">
          <span class="section-tag">Platform Mechanics & Roles</span>
          <h1 class="hero-headline">Connecting supply & demand respectfully</h1>
          <p class="section-subtext">SAAKAV works with existing village networks and business value chains, giving everyone better visibility through web tools and WhatsApp.</p>
        </header>

        <!-- Role Tabs -->
        <div style="display: flex; justify-content: center; gap: 12px; margin-bottom: 40px; flex-wrap: wrap;">
          <button class="chip active" onclick="SAAKAV_ROUTER.showHowRole('producer', this)">For Producers (Farmers)</button>
          <button class="chip" onclick="SAAKAV_ROUTER.showHowRole('collector', this)">For Village Collectors</button>
          <button class="chip" onclick="SAAKAV_ROUTER.showHowRole('supplier', this)">For Suppliers & Processors</button>
          <button class="chip" onclick="SAAKAV_ROUTER.showHowRole('business', this)">For Businesses & Buyers</button>
        </div>

        <div id="how-role-content" class="card" style="padding: 36px; margin-bottom: 48px;">
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px;">
            <div>
              <div class="step-num-pill">1</div>
              <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Discover Requirements</h3>
              <p style="font-size: 14px; color: var(--color-secondary-text);">Explore what businesses need or receive verified requirement notices from your village collector directly on WhatsApp.</p>
            </div>
            <div>
              <div class="step-num-pill">2</div>
              <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Share Available Quantity</h3>
              <p style="font-size: 14px; color: var(--color-secondary-text);">Reply with your approximate tree yield or harvested weight. No complicated app setup needed for individual growers.</p>
            </div>
            <div>
              <div class="step-num-pill">3</div>
              <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Bring Produce to Hub</h3>
              <p style="font-size: 14px; color: var(--color-secondary-text);">When arrangements are confirmed, receive exact collection point, date, and crate instructions on WhatsApp.</p>
            </div>
          </div>
        </div>

        <!-- FAQs Accordion -->
        <section style="max-width: 800px; margin: 0 auto 60px;">
          <h2 class="section-title" style="text-align: center; margin-bottom: 24px;">Frequently Asked Questions</h2>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div class="card">
              <strong style="color: var(--color-primary-dark); font-size: 16px;">Does SAAKAV replace local middlemen or village collectors?</strong>
              <p style="font-size: 14px; color: var(--color-secondary-text); margin-top: 8px;">No. SAAKAV empowers existing village coordinators and collectors with aggregation tools (Screen 22) and WhatsApp coordination, preserving trusted local relationships.</p>
            </div>
            <div class="card">
              <strong style="color: var(--color-primary-dark); font-size: 16px;">Do individual farmers need a smartphone or email account?</strong>
              <p style="font-size: 14px; color: var(--color-secondary-text); margin-top: 8px;">No. Farmers interact via standard WhatsApp group messages. The local collector records their quantities into the platform on their behalf.</p>
            </div>
            <div class="card">
              <strong style="color: var(--color-primary-dark); font-size: 16px;">Are buyers guaranteed or are orders automatically placed?</strong>
              <p style="font-size: 14px; color: var(--color-secondary-text); margin-top: 8px;">No. SAAKAV is a connection and feasibility platform. Demands are published by real businesses, and terms are mutually agreed upon via direct B2B discussion.</p>
            </div>
          </div>
        </section>
      </div>
    `;
  },

  showHowRole(role, btn) {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const container = document.getElementById('how-role-content');
    if (!container) return;

    if (role === 'collector') {
      container.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px;">
          <div>
            <div class="step-num-pill">1</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Discover & Share (WA1)</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Review business requirements on SAAKAV and click "Share to WhatsApp" to broadcast a structured produce announcement to your farmer groups.</p>
          </div>
          <div>
            <div class="step-num-pill">2</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Aggregate Supply (Screen 22)</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Read farmer WhatsApp replies and record each village contribution into the Village Supply Aggregation workspace. Confirm realistic lot sizes.</p>
          </div>
          <div>
            <div class="step-num-pill">3</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Coordinate Collection (WA3)</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Submit structured response to buyer, finalize pickup terms in platform chat, then broadcast confirmed collection point instructions.</p>
          </div>
        </div>
      `;
    } else if (role === 'business') {
      container.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px;">
          <div>
            <div class="step-num-pill">1</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Post Structured Demands</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Define target volumes, quality thresholds, preferred Konkan districts, timing, and transport arrangements through our 5-step form.</p>
          </div>
          <div>
            <div class="step-num-pill">2</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Review Sourcing Responses</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Evaluate aggregated supply submissions from regional coordinators, noting confirmed vs unconfirmed supplies.</p>
          </div>
          <div>
            <div class="step-num-pill">3</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Discuss & Coordinate</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Chat directly with collectors on SAAKAV to finalize staging locations (like APMC yards) and dispatch transport.</p>
          </div>
        </div>
      `;
    } else if (role === 'supplier') {
      container.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px;">
          <div>
            <div class="step-num-pill">1</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">List Processing Capabilities</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Showcase your decorticating, cold-crushing, pulping, or drying facilities to industrial buyers.</p>
          </div>
          <div>
            <div class="step-num-pill">2</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Respond to Commercial Contracts</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Bid or offer processed volumes (e.g. baled coir or frozen cashew juice) directly to buyers.</p>
          </div>
          <div>
            <div class="step-num-pill">3</div>
            <h3 style="font-size: 1.15rem; margin: 12px 0 6px; color: var(--color-primary-dark);">Source Raw Material</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Coordinate with village collectors to ensure steady farm-gate intake for your processing plant.</p>
          </div>
        </div>
      `;
    } else {
      this.renderHowItWorks(document.getElementById(this.containerId));
    }
  },

  /* =========================================================================
     SCREEN 6: SIGN IN / CREATE ACCOUNT
     ========================================================================= */
  renderAuth(container) {
    container.innerHTML = `
      <div class="container" style="max-width: 520px; padding: 60px 24px;">
        <div class="card" style="padding: 36px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <div class="brand-icon" style="margin: 0 auto 12px; width: 44px; height: 44px; font-size: 22px;">S</div>
            <h2 class="section-title" style="font-size: 1.5rem;">Access SAAKAV</h2>
            <p style="font-size: 13px; color: var(--color-secondary-text);">Sign in or choose an interactive demo role</p>
          </div>

          <div style="display: flex; border-bottom: 1px solid var(--color-border); margin-bottom: 24px;">
            <button class="explore-toggle-btn active" style="flex: 1; text-align: center; border-radius: 0; border-bottom: 2px solid var(--color-primary-dark);">Sign In</button>
            <button class="explore-toggle-btn" style="flex: 1; text-align: center; border-radius: 0;">Create Account</button>
          </div>

          <div class="form-group">
            <label class="form-label">Mobile Number or Email</label>
            <input type="text" class="form-input" placeholder="+91 98231 00000 or name@domain.in" value="ramesh.kadam@sindhudurg-agro.org" />
          </div>

          <div class="form-group">
            <label class="form-label">Password or OTP</label>
            <input type="password" class="form-input" value="••••••••••••" />
          </div>

          <a href="#workspace" class="btn btn-primary" style="width: 100%; margin-top: 12px;">Continue to Workspace →</a>

          <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--color-border); text-align: center;">
            <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: var(--color-secondary-blue); letter-spacing: 0.05em;">
              UI/UX Studio Instant Role Switcher
            </span>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px;">
              <button class="btn btn-light btn-sm" onclick="SAAKAV_STATE.setRole('collector'); SAAKAV_ROUTER.navigate('workspace');">
                🌾 Collector (Ramesh)
              </button>
              <button class="btn btn-light btn-sm" onclick="SAAKAV_STATE.setRole('business'); SAAKAV_ROUTER.navigate('workspace');">
                🏭 Buyer (Pravin)
              </button>
              <button class="btn btn-light btn-sm" onclick="SAAKAV_STATE.setRole('producer'); SAAKAV_ROUTER.navigate('workspace');">
                👩‍🌾 Producer (Savita)
              </button>
              <button class="btn btn-light btn-sm" onclick="SAAKAV_STATE.setRole('supplier'); SAAKAV_ROUTER.navigate('workspace');">
                ⚙️ Processor (Dattaram)
              </button>
            </div>
            <p style="font-size: 11px; color: var(--color-muted-text); margin-top: 12px;">Simulated role environment for evaluation. Real credentials not required.</p>
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 7: CHOOSE YOUR ROLE (ONBOARDING)
     ========================================================================= */
  renderRoleSelect(container) {
    container.innerHTML = `
      <div class="container" style="max-width: 900px; padding: 60px 24px;">
        <header class="section-header-centered" style="margin-bottom: 40px;">
          <span class="section-tag">Role Setup</span>
          <h1 class="hero-headline">How do you participate in the resource network?</h1>
          <p class="section-subtext">Select your primary role. You can coordinate in more than one capacity or change your role later in your workspace.</p>
        </header>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 32px;">
          <div class="card card-hover" style="cursor: pointer; ${SAAKAV_STATE.currentRole === 'producer' ? 'border-color: var(--color-secondary-blue); background: var(--color-light-blue);' : ''}"
               onclick="SAAKAV_STATE.setRole('producer'); SAAKAV_ROUTER.renderRoleSelect(document.getElementById(SAAKAV_ROUTER.containerId));">
            <div style="font-size: 32px; margin-bottom: 8px;">👩‍🌾</div>
            <h3 class="section-title" style="font-size: 1.25rem;">Producer</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Farmer, grower, or smallholder who has raw materials, agro by-products, or orchard produce to offer.</p>
          </div>

          <div class="card card-hover" style="cursor: pointer; ${SAAKAV_STATE.currentRole === 'collector' ? 'border-color: var(--color-secondary-blue); background: var(--color-light-blue);' : ''}"
               onclick="SAAKAV_STATE.setRole('collector'); SAAKAV_ROUTER.renderRoleSelect(document.getElementById(SAAKAV_ROUTER.containerId));">
            <div style="font-size: 32px; margin-bottom: 8px;">🌾</div>
            <h3 class="section-title" style="font-size: 1.25rem;">Collector / Village Coordinator</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Coordinates supply across multiple farmers or villages, shares notices to WhatsApp groups, and aggregates lots.</p>
          </div>

          <div class="card card-hover" style="cursor: pointer; ${SAAKAV_STATE.currentRole === 'supplier' ? 'border-color: var(--color-secondary-blue); background: var(--color-light-blue);' : ''}"
               onclick="SAAKAV_STATE.setRole('supplier'); SAAKAV_ROUTER.renderRoleSelect(document.getElementById(SAAKAV_ROUTER.containerId));">
            <div style="font-size: 32px; margin-bottom: 8px;">⚙️</div>
            <h3 class="section-title" style="font-size: 1.25rem;">Supplier / Processor</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Processes, defibers, crushes, or prepares materials into commercial specifications for industrial buyers.</p>
          </div>

          <div class="card card-hover" style="cursor: pointer; ${SAAKAV_STATE.currentRole === 'business' ? 'border-color: var(--color-secondary-blue); background: var(--color-light-blue);' : ''}"
               onclick="SAAKAV_STATE.setRole('business'); SAAKAV_ROUTER.renderRoleSelect(document.getElementById(SAAKAV_ROUTER.containerId));">
            <div style="font-size: 32px; margin-bottom: 8px;">🏭</div>
            <h3 class="section-title" style="font-size: 1.25rem;">Business / Buyer</h3>
            <p style="font-size: 14px; color: var(--color-secondary-text);">Company seeking raw botanical materials or fibers for manufacturing, packaging, or food processing.</p>
          </div>
        </div>

        <div class="card" style="display: flex; align-items: center; justify-content: space-between; padding: 20px 28px;">
          <div>
            <strong style="color: var(--color-primary-dark);">Active Selection: ${SAAKAV_STATE.getPersona().role}</strong>
            <div style="font-size: 13px; color: var(--color-secondary-text);">Ready to configure your personalized dashboard and actions.</div>
          </div>
          <div style="display: flex; gap: 12px;">
            <a href="#home" class="btn btn-outline btn-sm">Explore Public Website First</a>
            <a href="#workspace" class="btn btn-primary">Set Up My Workspace →</a>
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 8: WORKSPACE OVERVIEW (SHARED ROLE-AWARE DASHBOARD)
     ========================================================================= */
  renderWorkspace(container) {
    const role = SAAKAV_STATE.currentRole;
    const persona = SAAKAV_STATE.getPersona();
    const stats = SAAKAV_STATE.getAggregationStats();

    container.innerHTML = `
      <div class="workspace-shell">
        <!-- Sidebar Navigation -->
        <aside class="workspace-sidebar">
          <div class="workspace-sidebar-top">
            <div class="sidebar-user-card">
              <div class="sidebar-avatar">${persona.avatarInitials}</div>
              <div class="sidebar-user-meta">
                <span class="sidebar-user-name">${persona.name}</span>
                <span class="sidebar-user-role-tag">${persona.role}</span>
              </div>
            </div>

            <nav class="sidebar-nav-list">
              <a href="#workspace" class="sidebar-nav-item active">
                <span class="sidebar-item-left">📊 Overview</span>
              </a>
              <a href="#opportunities" class="sidebar-nav-item">
                <span class="sidebar-item-left">🔍 Explore Opportunities</span>
              </a>
              <a href="#my-resources" class="sidebar-nav-item">
                <span class="sidebar-item-left">🌾 My Resources</span>
              </a>
              <a href="#connections" class="sidebar-nav-item">
                <span class="sidebar-item-left">🤝 Requirements & Responses</span>
              </a>
              ${role === 'collector' ? `
                <a href="#screen22-aggregation" class="sidebar-nav-item" style="border-left: 3px solid var(--color-secondary-blue);">
                  <span class="sidebar-item-left">📦 Village Supply Aggregation</span>
                  <span class="sidebar-item-badge badge-highlight">Key</span>
                </a>
              ` : ''}
              <a href="#messages" class="sidebar-nav-item">
                <span class="sidebar-item-left">💬 Connections & Messages</span>
                <span class="sidebar-item-badge">2</span>
              </a>
              <a href="#org-profile" class="sidebar-nav-item">
                <span class="sidebar-item-left">🏢 Organisation Profile</span>
              </a>
              <a href="#profile" class="sidebar-nav-item">
                <span class="sidebar-item-left">🔔 Notifications & Settings</span>
              </a>
              <a href="#help" class="sidebar-nav-item">
                <span class="sidebar-item-left">❓ Help & Assisted Support</span>
              </a>
            </nav>
          </div>

          <div class="workspace-sidebar-bottom">
            <div style="font-size: 11px; color: var(--color-muted-text);">Active Operating District:</div>
            <div style="font-size: 12px; font-weight: bold; color: var(--color-primary-dark);">${persona.location}</div>
            <a href="#role-select" class="btn btn-outline btn-sm" style="margin-top: 8px;">Switch Role Persona</a>
          </div>
        </aside>

        <!-- Main Workspace Area -->
        <main class="workspace-main-content">
          <!-- Role Switcher Banner -->
          <div class="card" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; padding: 16px 24px; background: white;">
            <div>
              <span class="section-tag" style="margin-bottom: 2px;">Role Workspace</span>
              <h2 style="font-size: 1.4rem; color: var(--color-primary-dark); font-weight: bold;">Namaskar, ${persona.name}</h2>
              <p style="font-size: 13px; color: var(--color-secondary-text);">${persona.org} · ${persona.location}</p>
            </div>

            <div style="display: flex; align-items: center; gap: 12px;">
              <div class="role-badge-selector" style="background: var(--color-light-blue); padding: 6px 14px; border: 1px solid var(--color-pale-blue);">
                <label style="color: var(--color-primary-dark);">Active Role:</label>
                <select onchange="SAAKAV_STATE.setRole(this.value); SAAKAV_ROUTER.handleRoute();" style="color: var(--color-primary-dark);">
                  <option value="collector" ${role === 'collector' ? 'selected' : ''}>Collector (Ramesh)</option>
                  <option value="business" ${role === 'business' ? 'selected' : ''}>Business / Buyer (Pravin)</option>
                  <option value="producer" ${role === 'producer' ? 'selected' : ''}>Producer (Savita)</option>
                  <option value="supplier" ${role === 'supplier' ? 'selected' : ''}>Supplier / Processor (Dattaram)</option>
                </select>
              </div>

              ${role === 'collector' ? `
                <a href="#screen22-aggregation" class="btn btn-primary">Coordinate Village Supply →</a>
              ` : role === 'business' ? `
                <a href="#post-requirement" class="btn btn-primary">+ Post a Requirement</a>
              ` : role === 'producer' ? `
                <a href="#share-availability" class="btn btn-primary">Share Availability →</a>
              ` : `
                <a href="#opportunities" class="btn btn-primary">Respond to Requirement →</a>
              `}
            </div>
          </div>

          <!-- Dynamic Role-Specific Metric Cards -->
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px;">
            ${role === 'collector' ? `
              <div class="metric-stat-card">
                <span class="stat-metric-label">Active Village Lots</span>
                <span class="stat-metric-num">${stats.farmerCount} Farmers</span>
                <span class="stat-metric-sub">Kankavli & Vengurla</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Aggregated Supply</span>
                <span class="stat-metric-num">${stats.totalReported.toLocaleString()} kg</span>
                <span class="stat-metric-sub">${stats.confirmed.toLocaleString()} kg Confirmed</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Target Cashew Apple</span>
                <span class="stat-metric-num">${stats.target.toLocaleString()} kg</span>
                <span class="stat-metric-sub">${stats.confirmedPercent}% Achieved</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Buyer Discussions</span>
                <span class="stat-metric-num">2 Active</span>
                <span class="stat-metric-sub">Western Ghats Bio-Extracts</span>
              </div>
            ` : role === 'business' ? `
              <div class="metric-stat-card">
                <span class="stat-metric-label">Active Demands</span>
                <span class="stat-metric-num">${SAAKAV_DATA.requirements.length} Requirements</span>
                <span class="stat-metric-sub">Sindhudurg & Ratnagiri</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Responses Received</span>
                <span class="stat-metric-num">6 Submissions</span>
                <span class="stat-metric-sub">3 Awaiting Review</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Sourcing Volume</span>
                <span class="stat-metric-num">22,500 kg</span>
                <span class="stat-metric-sub">Across 4 materials</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Active Chats</span>
                <span class="stat-metric-num">3 Discussions</span>
                <span class="stat-metric-sub">Logistics coordination</span>
              </div>
            ` : `
              <div class="metric-stat-card">
                <span class="stat-metric-label">Relevant Demands</span>
                <span class="stat-metric-num">3 Matches</span>
                <span class="stat-metric-sub">Within 40 km</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Submitted Quantity</span>
                <span class="stat-metric-num">1,200 kg</span>
                <span class="stat-metric-sub">Cashew Apple (Janavali)</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Status</span>
                <span class="stat-metric-num">Confirmed</span>
                <span class="stat-metric-sub">Awaiting crate drop</span>
              </div>
              <div class="metric-stat-card">
                <span class="stat-metric-label">Coordinator</span>
                <span class="stat-metric-num">Ramesh Kadam</span>
                <span class="stat-metric-sub">APMC Kankavli Hub</span>
              </div>
            `}
          </div>

          <!-- Role Content Focus -->
          ${role === 'collector' ? `
            <div class="card" style="margin-bottom: 24px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <div>
                  <h3 class="section-title" style="font-size: 1.25rem;">Flagship Action: Cashew Apple Aggregation (REQ-01)</h3>
                  <p class="section-subtext" style="font-size: 13px;">Western Ghats Bio-Extracts needs 5,000 kg. You are coordinating 6 village farmers.</p>
                </div>
                <div style="display: flex; gap: 8px;">
                  <a href="#wa1" class="btn btn-whatsapp btn-sm">📢 WhatsApp Notice (WA1)</a>
                  <a href="#screen22-aggregation" class="btn btn-primary btn-sm">Open Screen 22 Aggregation →</a>
                </div>
              </div>

              <div class="aggregation-progress-bar">
                <div class="bar-segment-confirmed" style="width: ${stats.confirmedPercent}%;"></div>
                <div class="bar-segment-unconfirmed" style="width: ${stats.unconfirmedPercent}%;"></div>
              </div>
              <div class="aggregation-legend">
                <span><span class="legend-dot" style="background: #10B981;"></span> ${stats.confirmed.toLocaleString()} kg Confirmed (${stats.confirmedPercent}%)</span>
                <span><span class="legend-dot" style="background: #F59E0B;"></span> ${stats.unconfirmed.toLocaleString()} kg Unconfirmed (${stats.unconfirmedPercent}%)</span>
                <span><span class="legend-dot" style="background: #CBD5E1;"></span> ${stats.remainingGap.toLocaleString()} kg Remaining Gap</span>
              </div>
            </div>
          ` : ''}

          <!-- Grid: Recent Activity & Relevant Demands -->
          <div style="display: grid; grid-template-columns: 1.4fr 1fr; gap: 24px;">
            <div class="card">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <h3 class="section-title" style="font-size: 1.15rem;">Active Requirements in Your Region</h3>
                <a href="#opportunities" class="resource-cta-link">View all →</a>
              </div>
              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${SAAKAV_DATA.requirements.slice(0, 3).map(req => `
                  <div style="padding: 12px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); display: flex; justify-content: space-between; align-items: center;">
                    <div>
                      <div style="font-weight: bold; color: var(--color-primary-dark); font-size: 14px;">${req.title}</div>
                      <div style="font-size: 12px; color: var(--color-secondary-text);">${req.companyName} · ${req.targetQuantity.toLocaleString()} ${req.unit}</div>
                    </div>
                    <a href="#requirement/${req.id}" class="btn btn-outline btn-sm">Details</a>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="card">
              <h3 class="section-title" style="font-size: 1.15rem; margin-bottom: 16px;">Recent Discussions</h3>
              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${SAAKAV_DATA.connections.map(conn => `
                  <a href="#messages" style="display: flex; gap: 12px; align-items: center; padding: 10px; border-radius: var(--radius-sm); border: 1px solid var(--color-border); text-decoration: none; color: inherit;">
                    <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--color-light-blue); color: var(--color-secondary-blue); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">
                      ${conn.avatar}
                    </div>
                    <div style="flex: 1; overflow: hidden;">
                      <div style="font-size: 13px; font-weight: bold; color: var(--color-primary-dark); text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">${conn.orgName}</div>
                      <div style="font-size: 11px; color: var(--color-secondary-text);">${conn.lastActivity}</div>
                    </div>
                    <span class="badge badge-review" style="font-size: 10px;">${conn.status}</span>
                  </a>
                `).join('')}
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 9: EXPLORE OPPORTUNITIES
     ========================================================================= */
  renderOpportunities(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Explore Opportunities</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Business Demands Marketplace</span>
          <h1 class="hero-headline" style="font-size: 2rem;">Explore Resource Requirements</h1>
          <p class="section-subtext">Discover published commercial demands from verified buyers seeking materials across Konkan.</p>
        </header>

        <div style="display: flex; gap: 12px; margin-bottom: 24px; border-bottom: 1px solid var(--color-border); padding-bottom: 12px;">
          <button class="chip active">All Opportunities (${SAAKAV_DATA.requirements.length})</button>
          <button class="chip">Sindhudurg Region</button>
          <button class="chip">Ratnagiri Region</button>
          <button class="chip">Saved Requirements (1)</button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${SAAKAV_DATA.requirements.map(req => `
            <div class="requirement-card">
              <div class="req-header">
                <div>
                  <div style="display: flex; gap: 8px; align-items: center;">
                    <span class="badge badge-open">${req.status} Demand</span>
                    <span class="badge badge-district">📍 ${req.preferredRegion}</span>
                  </div>
                  <h2 class="req-title" style="margin-top: 8px;">${req.title}</h2>
                  <div class="req-company">Posted by: <strong>${req.companyName}</strong> (${req.procurementLead})</div>
                </div>
                <div style="text-align: right;">
                  <span style="font-size: 12px; color: var(--color-secondary-text);">Posted ${req.datePosted}</span>
                </div>
              </div>

              <div class="req-specs-grid">
                <div class="req-spec-item">
                  <span class="req-spec-label">Target Volume</span>
                  <span class="req-spec-val">${req.targetQuantity.toLocaleString()} ${req.unit}</span>
                </div>
                <div class="req-spec-item">
                  <span class="req-spec-label">Required By</span>
                  <span class="req-spec-val">${req.requiredBy}</span>
                </div>
                <div class="req-spec-item">
                  <span class="req-spec-label">Staging Location</span>
                  <span class="req-spec-val">${req.collectionLocation}</span>
                </div>
              </div>

              <p style="font-size: 13px; color: var(--color-secondary-text);">${req.qualitySpecs}</p>

              <div class="req-footer">
                <div style="font-size: 12px; color: var(--color-secondary-blue);">
                  ${req.responsesCount} Supply responses received
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="btn btn-whatsapp btn-sm" onclick="SAAKAV_ROUTER.openShareWAModal('${req.id}')">
                    Share to WhatsApp
                  </button>
                  <a href="#requirement/${req.id}" class="btn btn-primary btn-sm">
                    View Full Requirement →
                  </a>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 10: REQUIREMENT DETAIL & WHATSAPP SHARING
     ========================================================================= */
  renderRequirementDetail(container, reqId) {
    const req = SAAKAV_DATA.requirements.find(r => r.id === reqId) || SAAKAV_DATA.requirements[0];

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <a href="#opportunities">Opportunities</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">${req.id}</span>
        </nav>

        <div class="card" style="margin-bottom: 24px;">
          <div class="req-header">
            <div>
              <span class="badge badge-open">${req.status} Demand</span>
              <h1 class="hero-headline" style="font-size: 1.8rem; margin-top: 8px;">${req.title}</h1>
              <div class="req-company" style="font-size: 15px; margin-top: 4px;">
                Posted by <strong>${req.companyName}</strong> · Lead: ${req.procurementLead} · Posted on ${req.datePosted}
              </div>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-whatsapp" onclick="SAAKAV_ROUTER.openShareWAModal('${req.id}')">
                💬 Share to WhatsApp
              </button>
              <a href="#screen22-aggregation" class="btn btn-primary">
                Coordinate Village Supply (Screen 22)
              </a>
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
              <span class="req-spec-label">Preferred Sourcing Region</span>
              <span class="req-spec-val">${req.preferredRegion}</span>
            </div>
            <div class="req-spec-item">
              <span class="req-spec-label">Collection Location</span>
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
              <h3 style="font-size: 15px; color: var(--color-primary-dark); margin-bottom: 8px;">Quality & Condition Specifications</h3>
              <p style="font-size: 14px; color: var(--color-secondary-text);">${req.qualitySpecs}</p>
              <div style="margin-top: 12px; font-size: 13px;">
                <strong>Material Form:</strong> ${req.materialForm}
              </div>
            </div>

            <div class="card" style="background: var(--color-page-bg);">
              <h3 style="font-size: 15px; color: var(--color-primary-dark); margin-bottom: 8px;">Logistics & Transport</h3>
              <p style="font-size: 14px; color: var(--color-secondary-text);">${req.transportNotes}</p>
              <div style="margin-top: 12px; font-size: 13px;">
                <strong>Contact Preference:</strong> ${req.contactPreference}
              </div>
            </div>
          </div>
        </div>

        <!-- Next Actions Box -->
        <div class="card" style="background: var(--color-light-blue); border-color: var(--color-pale-blue); display: flex; align-items: center; justify-content: space-between;">
          <div>
            <strong style="color: var(--color-primary-dark);">Collector Supply Aggregation Workflow</strong>
            <p style="font-size: 13px; color: var(--color-secondary-text); margin-top: 4px;">Share this notice with your local farmer WhatsApp group, collect replies, and assemble an aggregate lot.</p>
          </div>
          <div style="display: flex; gap: 12px;">
            <a href="#wa1" class="btn btn-outline">Preview WhatsApp Message (WA1)</a>
            <a href="#screen22-aggregation" class="btn btn-primary">Go to Aggregation Workspace →</a>
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 11: CONNECTIONS
     ========================================================================= */
  renderConnections(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Connections</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">B2B Relationships</span>
          <h1 class="hero-headline" style="font-size: 1.8rem;">Connections & Sourcing Discussions</h1>
          <p class="section-subtext">Manage active sourcing discussions, terms negotiations, and agreed supply arrangements.</p>
        </header>

        <div style="display: flex; gap: 8px; margin-bottom: 20px;">
          <button class="chip active">All Connections (${SAAKAV_DATA.connections.length})</button>
          <button class="chip">In Discussion (1)</button>
          <button class="chip">Supply Agreed (1)</button>
          <button class="chip">New Inquiries (1)</button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${SAAKAV_DATA.connections.map(conn => `
            <div class="card" style="display: flex; align-items: center; justify-content: space-between;">
              <div style="display: flex; gap: 16px; align-items: center;">
                <div style="width: 48px; height: 48px; border-radius: var(--radius-full); background: var(--color-light-blue); color: var(--color-secondary-blue); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 16px;">
                  ${conn.avatar}
                </div>
                <div>
                  <div style="display: flex; gap: 8px; align-items: center;">
                    <h3 style="font-size: 1.1rem; color: var(--color-primary-dark);">${conn.orgName}</h3>
                    <span class="badge ${conn.status === 'Supply Agreed' ? 'badge-confirmed' : 'badge-review'}">${conn.status}</span>
                  </div>
                  <div style="font-size: 13px; color: var(--color-secondary-text); margin-top: 2px;">
                    Contact: ${conn.contactPerson} · Linked Demand: <strong>${conn.requirementTitle}</strong>
                  </div>
                  <div style="font-size: 11px; color: var(--color-muted-text); margin-top: 4px;">Last activity: ${conn.lastActivity}</div>
                </div>
              </div>

              <div style="display: flex; gap: 8px;">
                <a href="#requirement/${conn.linkedRequirementId}" class="btn btn-outline btn-sm">View Requirement</a>
                <a href="#messages" class="btn btn-primary btn-sm">Open Discussion Thread →</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 12: MESSAGES (B2B PLATFORM CHAT)
     ========================================================================= */
  renderMessages(container) {
    const thread = SAAKAV_STATE.messagesThread;
    const persona = SAAKAV_STATE.getPersona();

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Messages</span>
        </nav>

        <div class="card" style="padding: 0; overflow: hidden; display: grid; grid-template-columns: 320px 1fr; height: 680px;">
          <!-- Left Conversation List -->
          <div style="border-right: 1px solid var(--color-border); background: var(--color-page-bg); display: flex; flex-direction: column;">
            <div style="padding: 16px; border-bottom: 1px solid var(--color-border); font-weight: bold; color: var(--color-primary-dark);">
              Conversations (${SAAKAV_DATA.connections.length})
            </div>
            <div style="flex: 1; overflow-y: auto;">
              ${SAAKAV_DATA.connections.map((c, i) => `
                <div style="padding: 14px 16px; border-bottom: 1px solid var(--color-border-subtle); cursor: pointer; ${i === 0 ? 'background: white; border-left: 3px solid var(--color-secondary-blue);' : ''}">
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <strong style="font-size: 13px; color: var(--color-primary-dark);">${c.orgName.substring(0, 24)}...</strong>
                    <span style="font-size: 10px; color: var(--color-muted-text);">${c.lastActivity}</span>
                  </div>
                  <div style="font-size: 11px; color: var(--color-secondary-blue); margin-top: 2px;">${c.requirementTitle.substring(0, 32)}...</div>
                  <span class="badge ${c.status === 'Supply Agreed' ? 'badge-confirmed' : 'badge-review'}" style="font-size: 9px; margin-top: 4px;">${c.status}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Right Active Chat Thread -->
          <div style="display: flex; flex-direction: column; background: white;">
            <!-- Chat Header -->
            <div style="padding: 14px 20px; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; align-items: center; background: var(--color-light-blue);">
              <div>
                <strong style="color: var(--color-primary-dark);">Western Ghats Bio-Extracts Ltd.</strong>
                <div style="font-size: 12px; color: var(--color-secondary-text);">
                  Procurement Lead: Pravin Deshmukh · Linked: <strong>REQ-01 Cashew Apple (5,000 kg)</strong>
                </div>
              </div>
              <div style="display: flex; gap: 8px;">
                <a href="#screen22-aggregation" class="btn btn-outline btn-sm">Supply Progress</a>
                <a href="#wa3" class="btn btn-whatsapp btn-sm">Prepare WA3 Notice</a>
              </div>
            </div>

            <!-- Messages Stream -->
            <div id="messages-stream" style="flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; background: #F8FAFC;">
              ${thread.map(msg => {
                const isMe = (SAAKAV_STATE.currentRole === 'business' && msg.sender === 'buyer') ||
                             (SAAKAV_STATE.currentRole !== 'business' && msg.sender === 'collector');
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

    // Scroll chat to bottom
    const stream = document.getElementById('messages-stream');
    if (stream) stream.scrollTop = stream.scrollHeight;

    // Handle enter key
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
     SCREEN 13: NOTIFICATIONS & PROFILE
     ========================================================================= */
  renderProfile(container) {
    const persona = SAAKAV_STATE.getPersona();

    container.innerHTML = `
      <div class="container" style="max-width: 800px; padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Profile & Settings</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <h1 class="hero-headline" style="font-size: 1.8rem;">Profile & Notifications</h1>
        </header>

        <!-- Notifications Card -->
        <div class="card" style="margin-bottom: 24px;">
          <h2 class="section-title" style="font-size: 1.25rem; margin-bottom: 16px;">Platform Notifications</h2>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${SAAKAV_STATE.notifications.map(n => `
              <div style="padding: 12px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); display: flex; gap: 12px; align-items: center; background: ${n.read ? 'white' : 'var(--color-light-blue)'};">
                <span style="font-size: 20px;">${n.type === 'requirement' ? '📦' : n.type === 'response' ? '🌾' : '💬'}</span>
                <div style="flex: 1;">
                  <strong style="font-size: 13px; color: var(--color-primary-dark);">${n.title}</strong>
                  <p style="font-size: 12px; color: var(--color-secondary-text); margin-top: 2px;">${n.desc}</p>
                </div>
                <span style="font-size: 11px; color: var(--color-muted-text);">${n.time}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Organisation Details Form -->
        <div class="card">
          <h2 class="section-title" style="font-size: 1.25rem; margin-bottom: 16px;">Coordinator / Organisation Profile</h2>
          
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-input" value="${persona.name}" />
          </div>

          <div class="form-group">
            <label class="form-label">Organisation / Cooperative Name</label>
            <input type="text" class="form-input" value="${persona.org}" />
          </div>

          <div class="form-group">
            <label class="form-label">Operating Location & Districts</label>
            <input type="text" class="form-input" value="${persona.location}" />
          </div>

          <div class="form-group">
            <label class="form-label">Contact Mobile</label>
            <input type="text" class="form-input" value="${persona.phone}" />
          </div>

          <button class="btn btn-primary" onclick="alert('Profile preferences updated in session.')">Save Profile Changes</button>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 14: POST A REQUIREMENT (GUIDED 5-STEP FORM WIZARD)
     ========================================================================= */
  renderPostRequirement(container) {
    const f = SAAKAV_STATE.postRequirementForm;
    const step = f.currentStep;

    container.innerHTML = `
      <div class="container container-narrow" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#home">Home</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Post a Requirement</span>
        </nav>

        <header style="margin-bottom: 24px; text-align: center;">
          <span class="section-tag">Business Sourcing Wizard</span>
          <h1 class="hero-headline" style="font-size: 2rem;">Post a Resource Requirement</h1>
          <p class="section-subtext">Specify volume, timing, quality, and location to connect with local Konkan suppliers and collectors.</p>
        </header>

        <!-- Stepper Node Indicator -->
        <div class="wizard-stepper">
          <div class="wizard-step-node ${step === 1 ? 'active' : step > 1 ? 'completed' : ''}">
            <div class="step-circle">${step > 1 ? '✓' : '1'}</div>
            <span class="step-label">Material</span>
          </div>
          <div class="wizard-step-node ${step === 2 ? 'active' : step > 2 ? 'completed' : ''}">
            <div class="step-circle">${step > 2 ? '✓' : '2'}</div>
            <span class="step-label">Quantity</span>
          </div>
          <div class="wizard-step-node ${step === 3 ? 'active' : step > 3 ? 'completed' : ''}">
            <div class="step-circle">${step > 3 ? '✓' : '3'}</div>
            <span class="step-label">Location</span>
          </div>
          <div class="wizard-step-node ${step === 4 ? 'active' : step > 4 ? 'completed' : ''}">
            <div class="step-circle">${step > 4 ? '✓' : '4'}</div>
            <span class="step-label">Timing</span>
          </div>
          <div class="wizard-step-node ${step === 5 ? 'active' : ''}">
            <div class="step-circle">5</div>
            <span class="step-label">Review</span>
          </div>
        </div>

        <div class="card" style="padding: 36px;">
          ${step === 1 ? `
            <h2 class="section-title" style="font-size: 1.3rem; margin-bottom: 20px;">Step 1: Select Material & Application</h2>
            <div class="form-group">
              <label class="form-label">Material Name <span class="form-required">*</span></label>
              <select id="wizard-material" class="form-select" onchange="SAAKAV_STATE.postRequirementForm.materialName = this.options[this.selectedIndex].text;">
                <option value="cashew-apple" ${f.materialId === 'cashew-apple' ? 'selected' : ''}>Cashew Apple</option>
                <option value="coconut-husk" ${f.materialId === 'coconut-husk' ? 'selected' : ''}>Coconut Husk & Coir</option>
                <option value="banana-stem" ${f.materialId === 'banana-stem' ? 'selected' : ''}>Banana Pseudostem</option>
                <option value="kokum" ${f.materialId === 'kokum' ? 'selected' : ''}>Kokum Fruit (Aamsul)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Intended Processing Application <span class="form-required">*</span></label>
              <input type="text" id="wizard-use" class="form-input" value="${f.intendedUse}" placeholder="e.g. Natural Nectar Juice, Geotextile Matting..." />
            </div>
          ` : step === 2 ? `
            <h2 class="section-title" style="font-size: 1.3rem; margin-bottom: 20px;">Step 2: Required Quantity & Unit</h2>
            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 16px;">
              <div class="form-group">
                <label class="form-label">Target Quantity <span class="form-required">*</span></label>
                <input type="number" id="wizard-qty" class="form-input" value="${f.quantity}" />
              </div>
              <div class="form-group">
                <label class="form-label">Unit</label>
                <select id="wizard-unit" class="form-select">
                  <option value="kg" selected>Kilograms (kg)</option>
                  <option value="tonnes">Metric Tonnes</option>
                  <option value="bales">Bales</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Acceptable Variance / Range</label>
              <input type="text" id="wizard-range" class="form-input" value="${f.acceptableRange}" placeholder="e.g. ± 10% or 4,000 – 6,000 kg" />
            </div>
          ` : step === 3 ? `
            <h2 class="section-title" style="font-size: 1.3rem; margin-bottom: 20px;">Step 3: Sourcing District & Collection Hub</h2>
            <div class="form-group">
              <label class="form-label">Preferred Sourcing Region <span class="form-required">*</span></label>
              <select id="wizard-region" class="form-select">
                <option value="Sindhudurg (Kankavli, Vengurla, Sawantwadi)" selected>Sindhudurg (Kankavli, Vengurla, Sawantwadi)</option>
                <option value="Ratnagiri Coastal Belt">Ratnagiri Coastal Belt</option>
                <option value="Raigad / Mahad District">Raigad / Mahad District</option>
                <option value="Any Konkan District">Any Konkan District</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Collection Staging Location</label>
              <input type="text" id="wizard-location" class="form-input" value="${f.collectionLocation}" placeholder="e.g. APMC Sub-Yard Kankavli" />
            </div>
          ` : step === 4 ? `
            <h2 class="section-title" style="font-size: 1.3rem; margin-bottom: 20px;">Step 4: Timing & Quality Details</h2>
            <div class="form-group">
              <label class="form-label">Required By Date <span class="form-required">*</span></label>
              <input type="date" id="wizard-date" class="form-input" value="${f.requiredBy}" />
            </div>
            <div class="form-group">
              <label class="form-label">Quality & Grade Considerations</label>
              <textarea id="wizard-quality" class="form-textarea" placeholder="Moisture content, ripeness, sorting specifications...">${f.qualitySpecs}</textarea>
            </div>
          ` : `
            <h2 class="section-title" style="font-size: 1.3rem; margin-bottom: 20px;">Step 5: Review & Publish Requirement</h2>
            <div style="background: var(--color-light-blue); padding: 20px; border-radius: var(--radius-md); margin-bottom: 20px;">
              <div style="font-size: 13px; color: var(--color-secondary-blue); font-weight: bold; text-transform: uppercase;">Requirement Summary</div>
              <h3 style="font-size: 1.25rem; color: var(--color-primary-dark); margin: 6px 0;">${f.materialName} for ${f.intendedUse}</h3>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 12px;">
                <div><strong>Volume:</strong> ${f.quantity} ${f.unit}</div>
                <div><strong>Region:</strong> ${f.preferredRegion}</div>
                <div><strong>Required By:</strong> ${f.requiredBy}</div>
              </div>
            </div>
            <p style="font-size: 13px; color: var(--color-secondary-text);">Publishing this requirement will make it visible to Konkan village collectors and suppliers on SAAKAV.</p>
          `}

          <!-- Wizard Footer Controls -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--color-border);">
            ${step > 1 ? `
              <button class="btn btn-outline" onclick="SAAKAV_STATE.postRequirementForm.currentStep--; SAAKAV_ROUTER.renderPostRequirement(document.getElementById(SAAKAV_ROUTER.containerId));">← Back</button>
            ` : `<div></div>`}

            ${step < 5 ? `
              <button class="btn btn-primary" onclick="SAAKAV_ROUTER.advanceWizardStep()">Continue →</button>
            ` : `
              <button class="btn btn-primary btn-lg" onclick="SAAKAV_ROUTER.publishNewRequirement()">Publish Requirement Now</button>
            `}
          </div>
        </div>
      </div>
    `;
  },

  advanceWizardStep() {
    const f = SAAKAV_STATE.postRequirementForm;
    if (f.currentStep === 1) {
      const u = document.getElementById('wizard-use');
      if (u) f.intendedUse = u.value;
    } else if (f.currentStep === 2) {
      const q = document.getElementById('wizard-qty');
      if (q) f.quantity = Number(q.value) || 5000;
    } else if (f.currentStep === 3) {
      const l = document.getElementById('wizard-location');
      if (l) f.collectionLocation = l.value;
    } else if (f.currentStep === 4) {
      const d = document.getElementById('wizard-date');
      const qual = document.getElementById('wizard-quality');
      if (d) f.requiredBy = d.value;
      if (qual) f.qualitySpecs = qual.value;
    }
    f.currentStep++;
    this.renderPostRequirement(document.getElementById(this.containerId));
  },

  publishNewRequirement() {
    const newReq = SAAKAV_STATE.publishRequirement(SAAKAV_STATE.postRequirementForm);
    alert(`Requirement published successfully! ID: ${newReq.id}`);
    SAAKAV_STATE.postRequirementForm.currentStep = 1;
    this.navigate(`manage-requirement/${newReq.id}`);
  },

  /* =========================================================================
     SCREEN 15: REVIEW & MANAGE REQUIREMENT
     ========================================================================= */
  renderManageRequirement(container, reqId) {
    const req = SAAKAV_DATA.requirements.find(r => r.id === reqId) || SAAKAV_DATA.requirements[0];

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Manage Requirement: ${req.id}</span>
        </nav>

        <div class="card" style="margin-bottom: 24px;">
          <div class="req-header">
            <div>
              <span class="badge badge-open">Status: ${req.status}</span>
              <h1 class="hero-headline" style="font-size: 1.8rem; margin-top: 8px;">${req.title}</h1>
              <div class="req-company">Target: ${req.targetQuantity.toLocaleString()} ${req.unit} · Location: ${req.collectionLocation}</div>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-outline btn-sm" onclick="alert('Requirement paused.')">Pause</button>
              <button class="btn btn-whatsapp btn-sm" onclick="SAAKAV_ROUTER.openShareWAModal('${req.id}')">Share to WhatsApp</button>
              <a href="#review-responses/${req.id}" class="btn btn-primary btn-sm">Review Responses (${req.responsesCount})</a>
            </div>
          </div>
        </div>

        <div class="card">
          <h2 class="section-title" style="font-size: 1.2rem; margin-bottom: 16px;">Sourcing Responses Overview</h2>
          <p style="font-size: 13px; color: var(--color-secondary-text); margin-bottom: 16px;">Regional collectors and suppliers who have submitted supply availability for this requirement:</p>
          <div style="display: flex; gap: 12px;">
            <a href="#screen22-aggregation" class="btn btn-secondary">Open Collector Aggregation Workspace (Screen 22)</a>
            <a href="#review-responses/${req.id}" class="btn btn-outline">Compare Potential Sources</a>
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 16: SHARE AVAILABILITY (PRODUCER / COLLECTOR SUPPLY ENTRY)
     ========================================================================= */
  renderShareAvailability(container) {
    container.innerHTML = `
      <div class="container container-narrow" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Share Availability</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Resource Supply Entry</span>
          <h1 class="hero-headline" style="font-size: 1.8rem;">Share Material Availability</h1>
          <p class="section-subtext">Record your crop availability, approximate harvest yield, or village collection capacity.</p>
        </header>

        <div class="card" style="padding: 32px;">
          <div class="form-group">
            <label class="form-label">Select Resource Material <span class="form-required">*</span></label>
            <select id="avail-res" class="form-select">
              <option value="cashew-apple">Cashew Apple (Kaju Bondu)</option>
              <option value="coconut-husk">Coconut Husk & Coir</option>
              <option value="banana-stem">Banana Pseudostem</option>
              <option value="kokum">Kokum (Aamsul)</option>
            </select>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div class="form-group">
              <label class="form-label">Source Village / Farm Location <span class="form-required">*</span></label>
              <input type="text" id="avail-village" class="form-input" placeholder="e.g. Janavali, Kankavli" value="Janavali, Kankavli" />
            </div>
            <div class="form-group">
              <label class="form-label">Available Quantity (kg) <span class="form-required">*</span></label>
              <input type="number" id="avail-qty" class="form-input" placeholder="e.g. 1200" value="1200" />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div class="form-group">
              <label class="form-label">Expected Availability Date <span class="form-required">*</span></label>
              <input type="date" id="avail-date" class="form-input" value="2026-04-17" />
            </div>
            <div class="form-group">
              <label class="form-label">Supply Type</label>
              <select id="avail-type" class="form-select">
                <option value="individual">Individual Grower Yield</option>
                <option value="aggregated">Aggregated Village Lot</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Quality, Crating & Condition Notes</label>
            <textarea id="avail-notes" class="form-textarea" placeholder="Fruit maturity, crates needed, road access...">Ripe red apples, requires 30 transport crates at village road junction.</textarea>
          </div>

          <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px;">
            <a href="#workspace" class="btn btn-outline">Cancel</a>
            <button class="btn btn-primary" onclick="SAAKAV_ROUTER.handleSaveAvailability()">Record Supply Availability →</button>
          </div>
        </div>
      </div>
    `;
  },

  handleSaveAvailability() {
    const v = document.getElementById('avail-village').value;
    const q = document.getElementById('avail-qty').value;
    const d = document.getElementById('avail-date').value;
    const n = document.getElementById('avail-notes').value;
    SAAKAV_STATE.addFarmerContribution({
      farmerName: SAAKAV_STATE.getPersona().name,
      village: v,
      reportedQty: q,
      expectedDate: d,
      status: 'Confirmed',
      notes: n
    });
    alert('Supply availability recorded successfully and updated in Aggregation Workspace!');
    this.navigate('screen22-aggregation');
  },

  /* =========================================================================
     SCREEN 17: REVIEW RESPONSES & POTENTIAL SOURCES (BUYER COMPARISON)
     ========================================================================= */
  renderReviewResponses(container, reqId) {
    const req = SAAKAV_DATA.requirements.find(r => r.id === reqId) || SAAKAV_DATA.requirements[0];

    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <a href="#manage-requirement/${req.id}">Requirement</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Review Responses</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Buyer Evaluation View</span>
          <h1 class="hero-headline" style="font-size: 1.8rem;">Potential Sourcing Responses</h1>
          <p class="section-subtext">Responses submitted for <strong>${req.title}</strong> (${req.targetQuantity.toLocaleString()} ${req.unit}).</p>
        </header>

        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Source Coordinator</th>
                <th>Aggregated Villages</th>
                <th>Offered Quantity</th>
                <th>Availability Window</th>
                <th>Condition & Staging</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Ramesh Kadam</strong>
                  <div style="font-size: 11px; color: var(--color-secondary-text);">Sindhudurg Collector Fed.</div>
                </td>
                <td>Vengurla, Kankavli, Sawantwadi (4 clusters)</td>
                <td><strong>3,600 kg confirmed</strong> <span style="font-size: 11px; color: #F59E0B;">(+1,250 pending)</span></td>
                <td>16–18 April 2026</td>
                <td>Dawn harvest, APMC Kankavli staging</td>
                <td><span class="badge badge-review">In Discussion</span></td>
                <td>
                  <a href="#messages" class="btn btn-secondary btn-sm">Message Coordinator</a>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Dattaram Sawant</strong>
                  <div style="font-size: 11px; color: var(--color-secondary-text);">Chiplun Agro Co-op</div>
                </td>
                <td>Guhagar & Chiplun clusters</td>
                <td><strong>1,500 kg</strong></td>
                <td>20–22 April 2026</td>
                <td>Crushed on-site cold pulp</td>
                <td><span class="badge badge-open">Shortlisted</span></td>
                <td>
                  <a href="#messages" class="btn btn-outline btn-sm">Message</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="margin-top: 24px; text-align: right;">
          <a href="#response-tracker/${req.id}" class="btn btn-primary">Open Response Lifecycle Tracker (Screen 18) →</a>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 18: AVAILABILITY RESPONSE & FOLLOW-UP (LIFECYCLE TRACKER)
     ========================================================================= */
  renderResponseTracker(container, reqId) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Response Tracker</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Status Progression</span>
          <h1 class="hero-headline" style="font-size: 1.8rem;">Availability Response Lifecycle</h1>
          <p class="section-subtext">Tracking response stages transparently from preliminary availability to agreed logistics.</p>
        </header>

        <!-- 7-Stage Progression Bar -->
        <div class="card" style="margin-bottom: 24px;">
          <div style="display: flex; justify-content: space-between; position: relative; margin: 12px 0 20px;">
            <div style="text-align: center; font-size: 12px; font-weight: bold; color: #059669;">
              <div style="width: 24px; height: 24px; border-radius: 50%; background: #059669; color: white; margin: 0 auto 4px; display: flex; align-items: center; justify-content: center;">✓</div>
              Published
            </div>
            <div style="text-align: center; font-size: 12px; font-weight: bold; color: #059669;">
              <div style="width: 24px; height: 24px; border-radius: 50%; background: #059669; color: white; margin: 0 auto 4px; display: flex; align-items: center; justify-content: center;">✓</div>
              Responses In
            </div>
            <div style="text-align: center; font-size: 12px; font-weight: bold; color: #059669;">
              <div style="width: 24px; height: 24px; border-radius: 50%; background: #059669; color: white; margin: 0 auto 4px; display: flex; align-items: center; justify-content: center;">✓</div>
              Aggregated
            </div>
            <div style="text-align: center; font-size: 12px; font-weight: bold; color: var(--color-secondary-blue);">
              <div style="width: 24px; height: 24px; border-radius: 50%; background: var(--color-secondary-blue); color: white; margin: 0 auto 4px; display: flex; align-items: center; justify-content: center;">4</div>
              In Discussion
            </div>
            <div style="text-align: center; font-size: 12px; color: var(--color-secondary-text);">
              <div style="width: 24px; height: 24px; border-radius: 50%; background: #CBD5E1; color: white; margin: 0 auto 4px; display: flex; align-items: center; justify-content: center;">5</div>
              Arrangement Agreed
            </div>
          </div>
          <p style="font-size: 13px; color: var(--color-secondary-text); text-align: center;">Currently in <strong>Terms Discussion</strong>: Staging at Kankavli APMC sub-yard on Friday 18th April.</p>
        </div>

        <div style="display: flex; gap: 12px;">
          <a href="#messages" class="btn btn-primary">Open Chat Discussion</a>
          <a href="#wa3" class="btn btn-whatsapp">Preview WA3 Collection Notice</a>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 19: MY RESOURCES
     ========================================================================= */
  renderMyResources(container) {
    container.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">My Resources</span>
        </nav>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
          <div>
            <span class="section-tag">Inventory & Sourcing Portfolio</span>
            <h1 class="hero-headline" style="font-size: 1.8rem;">My Coordinated Materials</h1>
          </div>
          <a href="#share-availability" class="btn btn-primary">+ Add New Resource Lot</a>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
          <div class="card">
            <div style="height: 140px; border-radius: var(--radius-sm); overflow: hidden; margin-bottom: 12px;">
              <img src="assets/cashew_apple.jpg" style="width: 100%; height: 100%; object-fit: cover;" />
            </div>
            <div style="display: flex; justify-content: space-between;">
              <h3 style="font-size: 1.15rem; color: var(--color-primary-dark);">Cashew Apple</h3>
              <span class="badge badge-open">Active Lot</span>
            </div>
            <p style="font-size: 13px; color: var(--color-secondary-text); margin: 6px 0;">3,600 kg confirmed across 4 Kankavli/Vengurla farmers.</p>
            <a href="#screen22-aggregation" class="btn btn-secondary btn-sm" style="width: 100%; margin-top: 10px;">Open Aggregation Workspace</a>
          </div>

          <div class="card">
            <div style="height: 140px; border-radius: var(--radius-sm); overflow: hidden; margin-bottom: 12px;">
              <img src="assets/coconut_husk.jpg" style="width: 100%; height: 100%; object-fit: cover;" />
            </div>
            <div style="display: flex; justify-content: space-between;">
              <h3 style="font-size: 1.15rem; color: var(--color-primary-dark);">Coconut Husk & Coir</h3>
              <span class="badge badge-confirmed">Recurring</span>
            </div>
            <p style="font-size: 13px; color: var(--color-secondary-text); margin: 6px 0;">Year-round staging at Sawantwadi warehouse.</p>
            <a href="#opportunities" class="btn btn-outline btn-sm" style="width: 100%; margin-top: 10px;">Check Buyer Demands</a>
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 20: ORGANISATION PROFILE (PUBLIC B2B VIEW)
     ========================================================================= */
  renderOrgProfile(container) {
    const persona = SAAKAV_STATE.getPersona();

    container.innerHTML = `
      <div class="container" style="max-width: 900px; padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Organisation Profile</span>
        </nav>

        <div class="card" style="padding: 36px; margin-bottom: 24px;">
          <div style="display: flex; gap: 24px; align-items: center; margin-bottom: 24px;">
            <div style="width: 72px; height: 72px; border-radius: var(--radius-md); background: var(--color-primary-dark); color: white; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: bold;">
              ${persona.avatarInitials}
            </div>
            <div>
              <span class="badge badge-open">${persona.badge}</span>
              <h1 class="hero-headline" style="font-size: 1.8rem; margin-top: 4px;">${persona.org}</h1>
              <div style="font-size: 14px; color: var(--color-secondary-text);">
                Representative: <strong>${persona.name}</strong> · ${persona.location}
              </div>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; background: var(--color-light-blue); padding: 16px; border-radius: var(--radius-sm); margin-bottom: 24px;">
            <div>
              <span style="font-size: 11px; color: var(--color-secondary-text); text-transform: uppercase;">Primary Role</span>
              <div style="font-size: 14px; font-weight: bold; color: var(--color-primary-dark);">${persona.role}</div>
            </div>
            <div>
              <span style="font-size: 11px; color: var(--color-secondary-text); text-transform: uppercase;">Operating Region</span>
              <div style="font-size: 14px; font-weight: bold; color: var(--color-primary-dark);">${persona.location}</div>
            </div>
            <div>
              <span style="font-size: 11px; color: var(--color-secondary-text); text-transform: uppercase;">Farmer Network Reach</span>
              <div style="font-size: 14px; font-weight: bold; color: var(--color-primary-dark);">48 Registered Growers</div>
            </div>
          </div>

          <div style="font-size: 14px; color: var(--color-secondary-text); line-height: 1.6;">
            <strong>About Organisation:</strong> Coordinating regional agricultural by-products and seasonal horticulture across Sindhudurg. Specialized in rapid cold-chain aggregation of perishable cashew apples and coconut husk fibers.
          </div>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 21: HELP & ASSISTED SUPPORT
     ========================================================================= */
  renderHelp(container) {
    container.innerHTML = `
      <div class="container" style="max-width: 800px; padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Help & Support</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <span class="section-tag">Guidance & Support</span>
          <h1 class="hero-headline" style="font-size: 1.8rem;">Assisted Support for Konkan Users</h1>
          <p class="section-subtext">Need assistance posting a requirement or coordinating farmer supply? Our regional team provides phone and WhatsApp assistance.</p>
        </header>

        <div class="card" style="margin-bottom: 24px; background: var(--color-light-blue); border-color: var(--color-pale-blue);">
          <h2 class="section-title" style="font-size: 1.25rem;">Request Callback or WhatsApp Assistance</h2>
          <p style="font-size: 14px; color: var(--color-secondary-text); margin: 6px 0 16px;">Speak with our field facilitator in Marathi or English:</p>
          <div style="display: flex; gap: 12px;">
            <button class="btn btn-whatsapp" onclick="alert('WhatsApp support chat simulation opened.')">💬 Chat on WhatsApp</button>
            <button class="btn btn-outline" onclick="alert('Callback request recorded for +91 98231 45012.')">📞 Request Phone Callback</button>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size: 1.15rem; color: var(--color-primary-dark); margin-bottom: 12px;">Step-by-Step Guides</h3>
          <ul style="display: flex; flex-direction: column; gap: 10px; font-size: 14px;">
            <li><a href="#how-it-works" style="color: var(--color-secondary-blue);">📖 How Collectors aggregate farmer quantities using WhatsApp (WA1, WA2, WA3)</a></li>
            <li><a href="#post-requirement" style="color: var(--color-secondary-blue);">📖 How Businesses post clear specifications and acceptable ranges</a></li>
            <li><a href="#explore" style="color: var(--color-secondary-blue);">📖 Understanding perishable vs stable Konkan materials</a></li>
          </ul>
        </div>
      </div>
    `;
  },

  /* =========================================================================
     SCREEN 22: VILLAGE SUPPLY AGGREGATION (FLAGSHIP COLLECTOR WORKSPACE)
     ========================================================================= */
  renderScreen22(container) {
    const targetElement = container || document.getElementById(this.containerId);
    if (!targetElement) return;

    const stats = SAAKAV_STATE.getAggregationStats(5000);
    const contributions = SAAKAV_STATE.farmerContributions;

    targetElement.innerHTML = `
      <div class="container" style="padding-top: 24px; padding-bottom: 60px;">
        <nav class="breadcrumb-nav">
          <a href="#workspace">Workspace</a>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-current">Village Supply Aggregation (Screen 22)</span>
        </nav>

        <!-- Header: Linked Business Demand -->
        <div class="aggregation-workspace-header">
          <div class="agg-header-top">
            <div>
              <span class="agg-requirement-pill">Linked Requirement: REQ-01 · Cashew Apple</span>
              <h1 class="hero-headline" style="font-size: 1.85rem; margin-top: 6px;">Village Supply Aggregation</h1>
              <p style="font-size: 14px; color: var(--color-secondary-text);">
                Buyer: <strong>Western Ghats Bio-Extracts Ltd.</strong> · Target: <strong>5,000 kg</strong> · Window: <strong>16–20 April 2026</strong>
              </p>
            </div>
            <div style="display: flex; gap: 8px;">
              <a href="#wa1" class="btn btn-whatsapp btn-sm">📢 WhatsApp Notice (WA1)</a>
              <a href="#wa2" class="btn btn-outline btn-sm">💬 Farmer Replies (WA2)</a>
            </div>
          </div>

          <!-- Section 1: Dynamic Supply Overview Stats -->
          <div class="supply-metrics-summary-grid">
            <div class="metric-stat-card">
              <span class="stat-metric-label">Target Volume</span>
              <span class="stat-metric-num">5,000 kg</span>
              <span class="stat-metric-sub">Commercial contract</span>
            </div>
            <div class="metric-stat-card">
              <span class="stat-metric-label">Reported Supply</span>
              <span class="stat-metric-num">${stats.totalReported.toLocaleString()} kg</span>
              <span class="stat-metric-sub">From ${stats.farmerCount} farmers</span>
            </div>
            <div class="metric-stat-card" style="border-left: 3px solid #10B981;">
              <span class="stat-metric-label">Confirmed Quantity</span>
              <span class="stat-metric-num" style="color: #065F46;">${stats.confirmed.toLocaleString()} kg</span>
              <span class="stat-metric-sub">${stats.confirmedPercent}% of target</span>
            </div>
            <div class="metric-stat-card" style="border-left: 3px solid #F59E0B;">
              <span class="stat-metric-label">Unconfirmed / Follow-up</span>
              <span class="stat-metric-num" style="color: #92400E;">${stats.unconfirmed.toLocaleString()} kg</span>
              <span class="stat-metric-sub">Awaiting verification</span>
            </div>
            <div class="metric-stat-card">
              <span class="stat-metric-label">Remaining Gap</span>
              <span class="stat-metric-num" style="color: ${stats.remainingGap === 0 ? '#10B981' : '#DC2626'};">
                ${stats.remainingGap.toLocaleString()} kg
              </span>
              <span class="stat-metric-sub">${stats.remainingGap === 0 ? 'Target fully met!' : 'More supply needed'}</span>
            </div>
          </div>

          <!-- Visual Progress Bar -->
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

        <!-- Section 2: Farmer Contributions Editable Table -->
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
                  <th>Farmer Reference / Name</th>
                  <th>Village / Cluster</th>
                  <th>Quantity (kg)</th>
                  <th>Expected Date</th>
                  <th>Confirmation Status</th>
                  <th>Crates & Logistics Notes</th>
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

        <!-- Section 3: Collection and Supply Considerations -->
        <section class="card" style="margin-bottom: 24px;">
          <h3 class="section-title" style="font-size: 1.15rem; margin-bottom: 12px;">Collection & Staging Logistics</h3>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
            <div style="background: var(--color-page-bg); padding: 14px; border-radius: var(--radius-sm);">
              <strong style="color: var(--color-primary-dark); font-size: 13px;">Staging Hub:</strong>
              <p style="font-size: 13px; color: var(--color-secondary-text); margin-top: 4px;">Kankavli APMC Sub-Yard (Shed No. 2, shaded concrete platform)</p>
            </div>
            <div style="background: var(--color-page-bg); padding: 14px; border-radius: var(--radius-sm);">
              <strong style="color: var(--color-primary-dark); font-size: 13px;">Crating Plan:</strong>
              <p style="font-size: 13px; color: var(--color-secondary-text); margin-top: 4px;">120 ventilated plastic crates distributed to Janavali & Vengurla clusters</p>
            </div>
            <div style="background: var(--color-page-bg); padding: 14px; border-radius: var(--radius-sm);">
              <strong style="color: var(--color-primary-dark); font-size: 13px;">Transport Hand-off:</strong>
              <p style="font-size: 13px; color: var(--color-secondary-text); margin-top: 4px;">Buyer's 6-tonne reefer truck arrives Friday 18th April at 9:00 AM</p>
            </div>
          </div>
        </section>

        <!-- Section 4: Structured Business Response Preview -->
        <section class="business-preview-card">
          <span class="section-tag">B2B Transmission Preview</span>
          <h2 class="section-title" style="font-size: 1.25rem;">Supply Response to Western Ghats Bio-Extracts</h2>
          <div class="preview-grid-details">
            <div>
              <span class="req-spec-label">Aggregate Volume</span>
              <div class="req-spec-val">${stats.confirmed.toLocaleString()} kg Confirmed</div>
            </div>
            <div>
              <span class="req-spec-label">Sourcing Region</span>
              <div class="req-spec-val">Sindhudurg (4 Village Clusters)</div>
            </div>
            <div>
              <span class="req-spec-label">Ready Window</span>
              <div class="req-spec-val">17–18 April 2026</div>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px;">
            <span style="font-size: 13px; color: var(--color-secondary-text);">Submitting updates the response status in Western Ghats Bio-Extracts' dashboard.</span>
            <div style="display: flex; gap: 8px;">
              <a href="#messages" class="btn btn-outline">Discuss with Buyer in Chat</a>
              <button class="btn btn-primary" onclick="alert('Supply availability submitted to Western Ghats Bio-Extracts!'); SAAKAV_ROUTER.navigate('messages');">
                Submit Availability to Business →
              </button>
            </div>
          </div>
        </section>

        <!-- Section 5: Collection Coordination (Triggers WA3) -->
        <section class="coordination-box-card">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <span class="badge badge-open" style="background: #D1FAE5; color: #065F46;">Post-Arrangement Coordination</span>
              <h2 style="font-size: 1.3rem; color: #065F46; margin-top: 4px;">Ready to Coordinate Collection Points?</h2>
              <p style="font-size: 14px; color: #047857; margin-top: 2px;">Generate the confirmed collection notice with specific dates, times, and farmer allocations for WhatsApp (WA3).</p>
            </div>
            <a href="#wa3" class="btn btn-whatsapp btn-lg">
              📍 Prepare Collection Announcement (WA3) →
            </a>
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
        <!-- Switcher Banner -->
        <div class="wa-controls-panel">
          <div>
            <strong style="color: var(--color-primary-dark);">WhatsApp Service Journey (WA1 of 3)</strong>
            <div style="font-size: 12px; color: var(--color-secondary-text);">Collector sharing requirement to farmer group</div>
          </div>
          <div class="wa-stage-tabs">
            <a href="#wa1" class="wa-stage-btn active">WA1: Announcement</a>
            <a href="#wa2" class="wa-stage-btn">WA2: Replies</a>
            <a href="#wa3" class="wa-stage-btn">WA3: Collection</a>
          </div>
          <a href="#screen22-aggregation" class="btn btn-outline btn-sm">Return to SAAKAV</a>
        </div>

        <!-- Phone Mockup Frame -->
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

            <!-- WhatsApp Footer Bar -->
            <div style="padding: 10px 14px; background: #F0F2F5; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #E9EDEF;">
              <button class="btn btn-light btn-sm" onclick="navigator.clipboard.writeText(SAAKAV_DATA.whatsappData.wa1Announcement.text); alert('WhatsApp announcement text copied to clipboard!');">
                📋 Copy Text
              </button>
              <a href="#wa2" class="btn btn-whatsapp btn-sm">
                Next: Simulate Farmer Replies (WA2) →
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
        <!-- Switcher Banner -->
        <div class="wa-controls-panel">
          <div>
            <strong style="color: var(--color-primary-dark);">WhatsApp Service Journey (WA2 of 3)</strong>
            <div style="font-size: 12px; color: var(--color-secondary-text);">Farmers replying with approximate quantities</div>
          </div>
          <div class="wa-stage-tabs">
            <a href="#wa1" class="wa-stage-btn">WA1: Announcement</a>
            <a href="#wa2" class="wa-stage-btn active">WA2: Replies</a>
            <a href="#wa3" class="wa-stage-btn">WA3: Collection</a>
          </div>
          <a href="#screen22-aggregation" class="btn btn-primary btn-sm">Record in SAAKAV (Screen 22)</a>
        </div>

        <!-- Phone Mockup Frame -->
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

            <!-- WhatsApp Action Bar -->
            <div style="padding: 10px 14px; background: #F0F2F5; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #E9EDEF;">
              <span style="font-size: 11px; color: var(--wa-text-secondary);">Replies ready for aggregation</span>
              <a href="#screen22-aggregation" class="btn btn-primary btn-sm">
                📥 Open Screen 22 to Record Supplies →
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
        <!-- Switcher Banner -->
        <div class="wa-controls-panel">
          <div>
            <strong style="color: var(--color-primary-dark);">WhatsApp Service Journey (WA3 of 3)</strong>
            <div style="font-size: 12px; color: var(--color-secondary-text);">Confirmed collection point & date notice</div>
          </div>
          <div class="wa-stage-tabs">
            <a href="#wa1" class="wa-stage-btn">WA1: Announcement</a>
            <a href="#wa2" class="wa-stage-btn">WA2: Replies</a>
            <a href="#wa3" class="wa-stage-btn active">WA3: Collection</a>
          </div>
          <a href="#screen22-aggregation" class="btn btn-outline btn-sm">Return to SAAKAV</a>
        </div>

        <!-- Phone Mockup Frame -->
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

            <!-- WhatsApp Action Bar -->
            <div style="padding: 10px 14px; background: #F0F2F5; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #E9EDEF;">
              <button class="btn btn-light btn-sm" onclick="navigator.clipboard.writeText(SAAKAV_DATA.whatsappData.wa3CollectionNotice.text); alert('Collection notice copied to clipboard!');">
                📋 Copy Notice
              </button>
              <a href="#workspace" class="btn btn-primary btn-sm">
                Finish Flow: Back to SAAKAV Workspace →
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  openShareWAModal(reqId) {
    const modal = document.getElementById('share-wa-modal');
    if (modal) modal.classList.add('open');
  }
};
