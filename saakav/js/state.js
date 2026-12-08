/**
 * SAAKAV - Global Reactive State & Event Bus
 * Manages roles, farmer supply aggregation, WhatsApp message distribution, and deal-locking
 */

class SaakavStateManager {
  constructor() {
    this.currentRole = 'collector'; // 'collector' | 'business' | 'producer' | 'supplier'
    this.currentRoute = 'home';
    this.routeParams = {};
    
    // Active Data (cloned from SAAKAV_DATA for in-memory interactivity)
    this.requirements = JSON.parse(JSON.stringify(SAAKAV_DATA.requirements));
    this.farmerContributions = JSON.parse(JSON.stringify(SAAKAV_DATA.farmerContributions));
    this.connections = JSON.parse(JSON.stringify(SAAKAV_DATA.connections));
    this.messagesThread = JSON.parse(JSON.stringify(SAAKAV_DATA.messagesThread));
    this.notifications = JSON.parse(JSON.stringify(SAAKAV_DATA.notifications));

    // Deal Lock State (Core closing loop)
    this.dealLocked = false;
    this.dealDetails = {
      id: "SAAKAV-DEAL-2026-084",
      reqId: "req-01",
      materialName: "Cashew Apple (Fresh Fruit, Grade A)",
      targetQuantity: 5000,
      unit: "kg",
      buyerName: "Western Ghats Bio-Extracts Ltd.",
      procurementLead: "Pravin Deshmukh",
      collectorName: "Sindhudurg Agro-Collector Federation",
      collectorLead: "Ramesh Kadam",
      pickupLocation: "APMC Sub-Yard, Kankavli (Shed No. 2, Shaded Bay)",
      deliveryDate: "Friday, 18th April 2026",
      deliveryWindow: "7:00 AM – 10:30 AM",
      agreedRate: "₹18 per kg",
      totalContractValue: "₹90,000",
      cratesAllocated: "120 Food-Grade Plastic Crates",
      transportType: "Refrigerated 6-Tonne Van (MH-07-AG-4412)",
      status: "Verified & Locked"
    };
    
    // Explore Resources Filter State
    this.resourceFilters = {
      search: '',
      category: 'all',
      district: 'all'
    };

    // Active Stepper for Post Requirement Wizard
    this.postRequirementForm = {
      currentStep: 1,
      materialId: 'cashew-apple',
      materialName: 'Cashew Apple',
      category: 'Agro-Byproduct & Fruit',
      intendedUse: 'Commercial clarified fruit juice and nectar beverage',
      quantity: 5000,
      unit: 'kg',
      acceptableRange: '4,000 – 6,000 kg',
      preferredRegion: 'Sindhudurg',
      collectionLocation: 'APMC Yard Kankavli',
      requiredBy: '2026-05-10',
      timingType: 'Batch Supply',
      qualitySpecs: 'Grade A, freshly harvested, unfermented',
      materialForm: 'Whole fresh fruit in plastic crates',
      transportNotes: 'Refrigerated van provided by buyer',
      contactPref: 'Platform messaging first'
    };

    // Listeners map
    this.listeners = {};
  }

  on(event, callback) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
  }

  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(cb => cb(data));
    }
  }

  setRole(role) {
    if (SAAKAV_DATA.personas[role]) {
      this.currentRole = role;
      this.emit('role:changed', { role, persona: SAAKAV_DATA.personas[role] });
      this.showToast('Role Switched', `Active persona: ${SAAKAV_DATA.personas[role].name} (${SAAKAV_DATA.personas[role].role})`, '👤');
    }
  }

  getPersona() {
    return SAAKAV_DATA.personas[this.currentRole];
  }

  // Supply Aggregation Calculations (Screen 22)
  getAggregationStats(target = 5000) {
    const list = this.farmerContributions;
    const totalReported = list.reduce((sum, item) => sum + Number(item.reportedQty), 0);
    const confirmed = list.filter(i => i.status === 'Confirmed')
                          .reduce((sum, item) => sum + Number(item.reportedQty), 0);
    const unconfirmed = list.filter(i => i.status === 'Unconfirmed')
                            .reduce((sum, item) => sum + Number(item.reportedQty), 0);
    const remainingGap = Math.max(0, target - confirmed);
    const confirmedPercent = Math.min(100, Math.round((confirmed / target) * 100));
    const unconfirmedPercent = Math.min(100 - confirmedPercent, Math.round((unconfirmed / target) * 100));

    return {
      target,
      totalReported,
      confirmed,
      unconfirmed,
      remainingGap,
      farmerCount: list.length,
      confirmedPercent,
      unconfirmedPercent,
      isTargetMet: confirmed >= target,
      dealLocked: this.dealLocked
    };
  }

  addFarmerContribution(contribution) {
    const newEntry = {
      id: 'fc-' + (this.farmerContributions.length + 1),
      farmerName: contribution.farmerName || 'Local Producer',
      village: contribution.village || 'Kankavli',
      reportedQty: Number(contribution.reportedQty) || 500,
      unit: contribution.unit || 'kg',
      expectedDate: contribution.expectedDate || '2026-04-18',
      status: contribution.status || 'Confirmed',
      notes: contribution.notes || 'Recorded via SAAKAV aggregation workspace'
    };
    this.farmerContributions.unshift(newEntry);
    this.emit('contributions:updated', this.farmerContributions);
    this.showToast('Farmer Reply Recorded', `Added ${newEntry.reportedQty} kg from ${newEntry.farmerName}`, '✓');
    return newEntry;
  }

  toggleContributionStatus(id) {
    const item = this.farmerContributions.find(i => i.id === id);
    if (item) {
      item.status = item.status === 'Confirmed' ? 'Unconfirmed' : 'Confirmed';
      this.emit('contributions:updated', this.farmerContributions);
      this.showToast('Status Updated', `${item.farmerName} is now ${item.status}`, 'ℹ️');
    }
  }

  removeContribution(id) {
    this.farmerContributions = this.farmerContributions.filter(i => i.id !== id);
    this.emit('contributions:updated', this.farmerContributions);
    this.showToast('Entry Removed', 'Farmer lot removed from aggregation', '🗑️');
  }

  // CORE DEAL LOCKING WORKFLOW (Locks the deal on SAAKAV)
  lockDeal(reqId = 'req-01') {
    this.dealLocked = true;

    // Confirm all unconfirmed farmer contributions to meet full target
    this.farmerContributions.forEach(fc => {
      fc.status = 'Confirmed';
    });

    // Update Connection status
    const conn = this.connections.find(c => c.linkedRequirementId === reqId) || this.connections[0];
    if (conn) {
      conn.status = 'Supply Agreed & Deal Locked 🔒';
      conn.lastActivity = 'Just now';
    }

    // Update Requirement status
    const req = this.requirements.find(r => r.id === reqId) || this.requirements[0];
    if (req) {
      req.status = 'Supply Agreed & Deal Locked 🔒';
    }

    // Insert official Deal Lock Confirmation receipt in messages thread
    const dealMsg = {
      id: 'msg-' + (this.messagesThread.length + 1),
      sender: 'system',
      senderName: 'SAAKAV Smart Contract & Verification Hub',
      timestamp: 'Just now',
      text: `🔒 DEAL LOCKED & CONFIRMED (Ref: ${this.dealDetails.id})\n• Volume: 5,000 kg Cashew Apple (100% Village Supply Confirmed)\n• Buyer: Western Ghats Bio-Extracts Ltd.\n• Coordinator: Ramesh Kadam (Sindhudurg Collector Federation)\n• Intake Point: APMC Sub-Yard Kankavli (Shed 2)\n• Date & Time: Friday, 18th April 2026, 7:00 AM – 10:30 AM\n• Reefer Truck MH-07-AG-4412 dispatched.`
    };
    this.messagesThread.push(dealMsg);

    this.emit('deal:locked', this.dealDetails);
    this.emit('contributions:updated', this.farmerContributions);
    this.emit('connections:updated', this.connections);
    this.emit('messages:updated', this.messagesThread);
    this.emit('requirements:updated', this.requirements);

    this.showToast('Deal Locked on SAAKAV! 🔒', 'Supply contract confirmed. Crates and dispatch logistics are locked.', '🎉');
  }

  unlockDeal() {
    this.dealLocked = false;
    if (this.connections[0]) {
      this.connections[0].status = 'In Discussion';
    }
    if (this.requirements[0]) {
      this.requirements[0].status = 'Open';
    }
    this.emit('deal:locked', null);
    this.emit('connections:updated', this.connections);
    this.emit('requirements:updated', this.requirements);
    this.showToast('Deal Unlocked', 'Contract returned to negotiation state.', 'ℹ️');
  }

  // Messaging state
  sendMessage(text, linkedReqId = 'req-01') {
    const persona = this.getPersona();
    const newMsg = {
      id: 'msg-' + (this.messagesThread.length + 1),
      sender: this.currentRole === 'business' ? 'buyer' : 'collector',
      senderName: `${persona.name} (${persona.org})`,
      timestamp: 'Just now',
      text: text
    };
    this.messagesThread.push(newMsg);
    this.emit('messages:updated', this.messagesThread);

    // Realistic automated B2B partner reply
    setTimeout(() => {
      let replyText = '';
      if (this.currentRole === 'collector') {
        replyText = "Thank you for the update, Ramesh-ji. Our logistics coordinator is reviewing the staging at Kankavli APMC. We will confirm the driver details tomorrow morning.";
      } else {
        replyText = "Understood Pravin-ji. We are verifying the morning collection crates with our village farmers and will ensure quality inspections before dispatch.";
      }
      this.messagesThread.push({
        id: 'msg-' + (this.messagesThread.length + 1),
        sender: this.currentRole === 'collector' ? 'buyer' : 'collector',
        senderName: this.currentRole === 'collector' ? "Pravin Deshmukh (Western Ghats Bio-Extracts)" : "Ramesh Kadam (Sindhudurg Collector Federation)",
        timestamp: 'Just now',
        text: replyText
      });
      this.emit('messages:updated', this.messagesThread);
    }, 1200);
  }

  // WhatsApp Message Formatter & One-Click Copy Helper
  copyWhatsAppBroadcast(reqId = 'req-01') {
    const req = this.requirements.find(r => r.id === reqId) || this.requirements[0];
    const text = `📢 *शेतकरी बंधूंनो — साकव (SAAKAV) खरेदी मागणी*
📢 *PRODUCE REQUIREMENT — ${req.materialName.toUpperCase()}*

कंपनी मागणी: ${req.companyName}
• *आवश्यक प्रमाण (Quantity):* ${req.targetQuantity.toLocaleString()} ${req.unit}
• *जिल्हा / तालुका:* ${req.preferredRegion}
• *संकलन तारीख (Date):* ${req.requiredBy}
• *संकलन केंद्र:* ${req.collectionLocation}
• *वापर (Intended Use):* ${req.title}

*जर आपल्या बागेत माल तयार असेल तर त्वरित खालील माहितीसह मेसेज करा:*
१. आपले नाव आणि गाव
२. अंदाजे उपलब्ध वजन (किलो मध्ये)
३. माल तोडणीची तारीख

📦 क्रेट्स (Crates) व गाडीचे नियोजन संकलक (Collector) करतील.
— साकव (SAAKAV) कोकण रिसोर्स नेटवर्क`;

    // Always display visual toast immediately so user gets positive confirmation
    this.showToast('Copied for WhatsApp! 📲', 'Structured message ready to paste in farmer WhatsApp group.', '✓');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {
        this.fallbackCopy(text);
      });
    } else {
      this.fallbackCopy(text);
    }
  }

  fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {
      // Handled silently since toast is already presented
    }
  }

  // Floating Toast Notification
  showToast(title, message, icon = '✓') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = 'position: fixed; bottom: 24px; right: 24px; z-index: 9999; display: flex; flex-direction: column; gap: 10px; pointer-events: none;';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'saakav-toast';
    toast.style.cssText = 'pointer-events: auto; background: #013977; color: white; padding: 12px 18px; border-radius: 10px; box-shadow: 0 10px 25px rgba(1, 57, 119, 0.3); display: flex; align-items: center; gap: 12px; font-family: var(--font-family-sans, sans-serif); min-width: 300px; max-width: 420px; animation: slideUpToast 0.3s cubic-bezier(0.16, 1, 0.3, 1); border-left: 4px solid #10B981;';
    toast.innerHTML = `
      <div style="font-size: 20px; background: rgba(255,255,255,0.15); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${icon}</div>
      <div style="flex: 1;">
        <div style="font-weight: 700; font-size: 13px; line-height: 1.2;">${title}</div>
        <div style="font-size: 12px; opacity: 0.9; margin-top: 2px; line-height: 1.35;">${message}</div>
      </div>
      <button style="background: none; border: none; color: white; opacity: 0.7; cursor: pointer; font-size: 16px; padding: 0 4px;" onclick="this.parentElement.remove()">✕</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // Add Published Requirement
  publishRequirement(data) {
    const newReq = {
      id: 'req-0' + (this.requirements.length + 1),
      title: `${data.materialName} for ${data.intendedUse || 'Processing'}`,
      materialId: data.materialId,
      materialName: data.materialName,
      category: data.category || 'Agro-Byproduct & Fruit',
      companyName: this.getPersona().org,
      procurementLead: this.getPersona().name,
      targetQuantity: Number(data.quantity) || 5000,
      unit: data.unit || 'kg',
      acceptableRange: data.acceptableRange || '± 10%',
      preferredRegion: data.preferredRegion || 'Sindhudurg',
      collectionLocation: data.collectionLocation || 'Regional APMC Hub',
      requiredBy: data.requiredBy || '2026-05-15',
      urgency: 'Active Demand',
      oneTimeOrRecurring: data.timingType || 'Batch Supply',
      status: 'Open',
      qualitySpecs: data.qualitySpecs || 'Standard commercial grade',
      materialForm: data.materialForm || 'Raw / Fresh',
      transportNotes: data.transportNotes || 'Buyer coordinated transport',
      contactPreference: 'SAAKAV Platform Messaging',
      responsesCount: 0,
      datePosted: 'Today'
    };
    this.requirements.unshift(newReq);
    this.emit('requirements:updated', this.requirements);
    this.showToast('Requirement Published', `${newReq.materialName} demand posted to SAAKAV`, '✓');
    return newReq;
  }
}

const SAAKAV_STATE = new SaakavStateManager();
