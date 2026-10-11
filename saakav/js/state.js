/**
 * SAAKAV - Global Reactive State & Event Bus
 */

class SaakavStateManager {
  constructor() {
    this.currentRole = 'collector'; // 'collector' | 'business' | 'producer' | 'supplier'
    this.currentRoute = 'home';
    this.routeParams = {};
    
    // Active Data (cloned from SAAKAV_DATA for in-memory interactivity)
    this.requirements = [...SAAKAV_DATA.requirements];
    this.farmerContributions = [...SAAKAV_DATA.farmerContributions];
    this.connections = [...SAAKAV_DATA.connections];
    this.messagesThread = [...SAAKAV_DATA.messagesThread];
    this.notifications = [...SAAKAV_DATA.notifications];
    
    // Explore Resources Filter State
    this.resourceFilters = {
      search: '',
      viewMode: 'material', // 'material' | 'use'
      category: 'all',
      district: 'all',
      industry: 'all'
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
    }
  }

  getPersona() {
    return SAAKAV_DATA.personas[this.currentRole];
  }

  // Supply Aggregation Calculations (Flagship Screen 22)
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
      isTargetMet: confirmed >= target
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
    return newEntry;
  }

  toggleContributionStatus(id) {
    const item = this.farmerContributions.find(i => i.id === id);
    if (item) {
      item.status = item.status === 'Confirmed' ? 'Unconfirmed' : 'Confirmed';
      this.emit('contributions:updated', this.farmerContributions);
    }
  }

  removeContribution(id) {
    this.farmerContributions = this.farmerContributions.filter(i => i.id !== id);
    this.emit('contributions:updated', this.farmerContributions);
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
    return newReq;
  }
}

const SAAKAV_STATE = new SaakavStateManager();
