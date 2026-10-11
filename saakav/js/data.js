/**
 * SAAKAV - Authentic Konkan Regional Resource & Demand Sample Data Store
 * Grounded in documentary research: Sindhudurg, Ratnagiri, Raigad, Thane, Palghar
 */

const SAAKAV_DATA = {
  resources: [
    {
      id: "cashew-apple",
      name: "Cashew Apple",
      marathiName: "काजू बोंडू (Kaju Bondu)",
      botanicalName: "Anacardium occidentale",
      category: "Agro-Byproduct & Fruit",
      districts: ["Sindhudurg", "Ratnagiri"],
      season: "March – May (Peak Spring Harvest)",
      image: "assets/cashew_apple.jpg",
      badge: "High Perishability",
      overview: "In Konkan's cashew orchards, the prized cashew nut is harvested, while millions of metric tons of the fleshy, juicy pseudo-fruit (cashew apple) are often discarded due to rapid 24-hour fermentation. SAAKAV bridges this gap by coordinating rapid aggregation for beverage, pectin, and industrial bio-processing.",
      establishedUses: [
        "Traditional Konkan Feni and fermented spirit distillation",
        "Farm animal feed supplement",
        "Direct orchard floor mulch and organic compost"
      ],
      potentialApplications: [
        "Commercial clarified fruit juice, nectar, and RTD beverage blends",
        "Natural food-grade pectin extraction",
        "High-tannin bio-preservatives and dietary fiber formulations",
        "Bio-ethanol and microbial fermentation substrates"
      ],
      industries: ["Food Processing", "Nutraceuticals", "Bio-Based Products"],
      materialForm: "Whole fresh fruit / On-site pressed pulp",
      processingNotes: "Must be collected and processed or chilled within 12–18 hours of harvest. Requires food-grade crates to prevent bruising and premature fermentation.",
      seasonalityDetails: "Harvest begins mid-March and peaks across April. Window for processing is intense and requires localized aggregation points.",
      typicalYield: "Approx. 8–10 kg of cashew apple per 1 kg of raw cashew nut",
      relatedRequirementId: "req-01"
    },
    {
      id: "coconut-husk",
      name: "Coconut Husk & Coir",
      marathiName: "नारळाची शेंडी (Naralachi Shendi)",
      botanicalName: "Cocos nucifera",
      category: "Natural Fibre & Biomass",
      districts: ["Sindhudurg", "Ratnagiri", "Raigad"],
      season: "Year-round (Peak post-monsoon & summer)",
      image: "assets/coconut_husk.jpg",
      badge: "Abundant Biomass",
      overview: "Konkan's coastal coconut groves yield steady year-round husk volumes. Traditionally burned as fuel or partially spun into coarse twine, coconut husk represents a premier natural fiber for geo-textiles, horticultural substrates, and eco-packaging.",
      establishedUses: [
        "Traditional hand-spun coir rope and cordage",
        "Domestic cooking fuel and hearth kindling",
        "Coarse floor mats and mattress padding"
      ],
      potentialApplications: [
        "Erosion control geotextile blankets for hill cuttings and riverbanks",
        "Desalinated hydroponic coir pith peat for precision agriculture",
        "Molded acoustic insulation panels and automotive composites",
        "Biodegradable nursery pots and seedling mulch mats"
      ],
      industries: ["Natural Fibres & Materials", "Sustainable Packaging", "Agriculture"],
      materialForm: "Raw fibrous husks / Baled defibered coir / Pith block",
      processingNotes: "Moisture content must be below 15% for long-distance transport. Mechanical decortication requires minimal water when processed dry.",
      seasonalityDetails: "Continuous availability throughout the year, with harvesting cycles every 45–60 days in coastal plantations.",
      typicalYield: "Approx. 80–90 grams of dry coir fiber per nut husk",
      relatedRequirementId: "req-02"
    },
    {
      id: "banana-pseudostem",
      name: "Banana Pseudostem",
      marathiName: "केळीचे खोड (Keliche Khod)",
      botanicalName: "Musa acuminata / Musa balbisiana",
      category: "Agricultural Residue & Fibre",
      districts: ["Raigad", "Ratnagiri", "Thane"],
      season: "Year-round (Post-fruiting cycle)",
      image: "assets/banana_stem.jpg",
      badge: "Zero-Waste Potential",
      overview: "After harvesting the banana bunch, each plant stem is cut down and conventionally dumped on field edges. Pseudostems contain high-tensile cellulosic fibers and potassium-rich sap, offering prime raw material for paper, textiles, and organic bio-fertilizers.",
      establishedUses: [
        "Field decomposition as green manure",
        "Traditional ceremonial cordage",
        "Temporary cattle fodder during dry periods"
      ],
      potentialApplications: [
        "High-tensile blended yarn for sustainable apparel and canvas bags",
        "Chemical-free specialty handmade paper and tea-bag filter stock",
        "Liquid bio-fertilizer and micro-nutrient foliage spray from extracted sap",
        "Compostable thermoformed food containers and packaging trays"
      ],
      industries: ["Natural Fibres & Materials", "Sustainable Packaging", "Agriculture"],
      materialForm: "Fresh harvested trunks / Raspador-extracted dried fiber hanks",
      processingNotes: "Fiber extraction works best within 48–72 hours of stem cutting before microbial degradation sets in. Extracted fibers must be sun-dried.",
      seasonalityDetails: "Consistent supply tied to rotational harvest schedules of Konkan banana farmers.",
      typicalYield: "Approx. 1.2–1.5 kg of dry commercial fiber per 100 kg of fresh stem",
      relatedRequirementId: "req-03"
    },
    {
      id: "kokum",
      name: "Kokum Fruit (Aamsul)",
      marathiName: "रातांबा / कोकम (Ratamba / Kokum)",
      botanicalName: "Garcinia indica",
      category: "Nutraceutical & Specialty Crop",
      districts: ["Sindhudurg", "Ratnagiri"],
      season: "April – May (Summer Harvest)",
      image: "assets/kokum_harvest.jpg",
      badge: "High-Value Botanical",
      overview: "Endemic to the Western Ghats of Konkan, Kokum produces rich purple-crimson rinds loaded with anthocyanins and Hydroxycitric Acid (HCA). SAAKAV connects smallholder collectors with pharmaceutical, cosmetic, and functional beverage enterprises.",
      establishedUses: [
        "Sun-dried rind (Aamsul) as culinary souring agent in Konkan cuisine",
        "Traditional Kokum Sarbat and Solkadhi cooling beverages",
        "Seed-pressed traditional Kokum butter for skin ailments"
      ],
      potentialApplications: [
        "Standardized Hydroxycitric Acid (HCA) nutraceutical supplements",
        "Natural antioxidant and stable food colorant extracts",
        "Ultra-pure cosmetic butter for high-end skincare and lip balms",
        "Cardioprotective and metabolic health formulations"
      ],
      industries: ["Food Processing", "Nutraceuticals"],
      materialForm: "Fresh whole fruit / Clean sun-dried rind / Pressed seed",
      processingNotes: "Requires sorting by ripeness; rinds are sun-dried on hygienic mesh racks to prevent mold contamination.",
      seasonalityDetails: "Strict seasonal harvest window from mid-April through May before monsoon rains commence.",
      typicalYield: "Approx. 15–20 kg of fresh fruit per mature tree annually",
      relatedRequirementId: "req-04"
    }
  ],

  industries: [
    {
      id: "food-processing",
      name: "Food & Beverage Processing",
      icon: "🍎",
      desc: "Fruit pulping, natural beverage blending, culinary preserves, and food-grade extract processing.",
      relevantResources: ["Cashew Apple", "Kokum", "Raw Mango"],
      potentialUses: "Clarified cashew nectar, Kokum syrups, shelf-stable pulps, natural pectin",
      activeDemandsCount: 3
    },
    {
      id: "natural-fibres",
      name: "Natural Fibres & Geotextiles",
      icon: "🧵",
      desc: "Coir erosion mats, banana stem yarn, non-woven bio-textiles, and acoustic damping materials.",
      relevantResources: ["Coconut Husk", "Banana Pseudostem", "Areca Leaf"],
      potentialUses: "Soil reinforcement blankets, blended textiles, industrial rope, upholstery padding",
      activeDemandsCount: 4
    },
    {
      id: "sustainable-packaging",
      name: "Sustainable Packaging & Biomaterials",
      icon: "📦",
      desc: "Molded pulp cushioning, biodegradable tableware, corrugated alternatives, and agricultural mulch.",
      relevantResources: ["Coconut Husk", "Banana Pseudostem"],
      potentialUses: "Thermoformed food containers, protective shipping buffers, eco-mulch mats",
      activeDemandsCount: 2
    },
    {
      id: "soil-agriculture",
      name: "Agriculture & Soil Amendments",
      icon: "🌱",
      desc: "Desalinated coir peat for greenhouse cultivation, organic composting, and botanical bio-nutrients.",
      relevantResources: ["Coconut Husk", "Cashew Apple Pomace", "Banana Stem Sap"],
      potentialUses: "Horticultural substrates, liquid bio-potash foliage spray, vermicompost enricher",
      activeDemandsCount: 2
    }
  ],

  requirements: [
    {
      id: "req-01",
      title: "Fresh Cashew Apple Pulp for Natural Nectar Beverage",
      materialId: "cashew-apple",
      materialName: "Cashew Apple",
      category: "Agro-Byproduct & Fruit",
      companyName: "Western Ghats Bio-Extracts Ltd.",
      procurementLead: "Pravin Deshmukh",
      targetQuantity: 5000,
      unit: "kg",
      acceptableRange: "4,000 – 6,000 kg",
      preferredRegion: "Sindhudurg (Kankavli, Vengurla, Sawantwadi)",
      collectionLocation: "APMC Sub-Yard, Kankavli",
      requiredBy: "2026-04-20",
      urgency: "Immediate Harvest Window",
      oneTimeOrRecurring: "Batch Supply (Repeatable across season)",
      status: "Open", // 'Open', 'Reviewing', 'Supply Agreed', 'Closed'
      qualitySpecs: "Firm, freshly harvested within 12h of picking. No rot or heavy mold. Minimum 85% sound ripe apples.",
      materialForm: "Whole fresh apples in crates or fresh cold-crushed juice",
      transportNotes: "Buyer arranges refrigerated truck from Kankavli aggregation hub to Chiplun facility.",
      contactPreference: "Website messaging followed by collector coordination",
      responsesCount: 3,
      datePosted: "10 April 2026"
    },
    {
      id: "req-02",
      title: "Clean Coir Fiber (Semi-Carded) for Slope Erosion Mats",
      materialId: "coconut-husk",
      materialName: "Coconut Husk & Coir",
      category: "Natural Fibre & Biomass",
      companyName: "Konkan GeoSolutions Pvt. Ltd.",
      procurementLead: "Aniket Shinde",
      targetQuantity: 12000,
      unit: "kg",
      acceptableRange: "10,000 – 15,000 kg",
      preferredRegion: "Sindhudurg & Ratnagiri Coastal Belt",
      collectionLocation: "Collector warehouse or village aggregation point",
      requiredBy: "2026-05-15",
      urgency: "Pre-Monsoon Deployment",
      oneTimeOrRecurring: "Recurring Monthly Supply",
      status: "Open",
      qualitySpecs: "Moisture content strictly under 15%. Free from stones, sand, and unseparated pith.",
      materialForm: "Baled coir fiber strands, 50kg bales",
      transportNotes: "Ex-collector staging point. Buyer will send 10-wheeler container truck.",
      contactPreference: "Platform verification & direct supply response",
      responsesCount: 2,
      datePosted: "08 April 2026"
    },
    {
      id: "req-03",
      title: "Banana Pseudostem Extracted Fiber (Sun-Dried)",
      materialId: "banana-pseudostem",
      materialName: "Banana Pseudostem",
      category: "Agricultural Residue & Fibre",
      companyName: "Sahyadri Eco-Packaging Co.",
      procurementLead: "Meenal Chitnis",
      targetQuantity: 2500,
      unit: "kg",
      acceptableRange: "2,000 – 3,000 kg",
      preferredRegion: "Raigad & North Ratnagiri",
      collectionLocation: "Mangaon / Mahad collection hub",
      requiredBy: "2026-04-30",
      urgency: "Regular Sourcing",
      oneTimeOrRecurring: "Monthly Contract",
      status: "Open",
      qualitySpecs: "First-grade mechanical raspador extracted fibers, creamy white to light gold, moisture < 12%.",
      materialForm: "Strand hanks tied in 5kg bundles",
      transportNotes: "Aggregated shipment to Mangaon terminal.",
      contactPreference: "Direct response via SAAKAV workspace",
      responsesCount: 1,
      datePosted: "05 April 2026"
    },
    {
      id: "req-04",
      title: "Clean Sun-Dried Kokum Rind (Aamsul)",
      materialId: "kokum",
      materialName: "Kokum Fruit (Aamsul)",
      category: "Nutraceutical & Specialty Crop",
      companyName: "AyurNutra Laboratories",
      procurementLead: "Dr. Sandeep Kulkarni",
      targetQuantity: 3000,
      unit: "kg",
      acceptableRange: "2,500 – 3,500 kg",
      preferredRegion: "Sindhudurg (Dodamarg, Sawantwadi)",
      collectionLocation: "Sawantwadi APMC Yard",
      requiredBy: "2026-05-25",
      urgency: "Seasonal Harvest Intake",
      oneTimeOrRecurring: "Seasonal Single Lot",
      status: "Reviewing",
      qualitySpecs: "Hygienically solar-dried, free from insect infestation, dark crimson-purple, moisture 18-20%.",
      materialForm: "Dried rind pieces packed in food-grade poly-lined gunny bags",
      transportNotes: "Delivery to Sawantwadi warehouse.",
      contactPreference: "Direct messaging",
      responsesCount: 4,
      datePosted: "02 April 2026"
    }
  ],

  // SCREEN 22 DATA: Farmer contributions recorded by Collector for REQ-01 Cashew Apple
  farmerContributions: [
    {
      id: "fc-01",
      farmerName: "Ramesh Sawant",
      village: "Vengurla",
      reportedQty: 800,
      unit: "kg",
      expectedDate: "2026-04-16",
      status: "Confirmed", // 'Confirmed', 'Unconfirmed', 'Follow-up'
      notes: "Orchard of 45 trees, can harvest at 6:00 AM. Requires 20 crates."
    },
    {
      id: "fc-02",
      farmerName: "Savita Parab",
      village: "Kankavli (Janavali)",
      reportedQty: 1200,
      unit: "kg",
      expectedDate: "2026-04-17",
      status: "Confirmed",
      notes: "High-yield red apple variety. Can bring produce to village school junction."
    },
    {
      id: "fc-03",
      farmerName: "Ganesh Patil",
      village: "Sawantwadi (Banda)",
      reportedQty: 950,
      unit: "kg",
      expectedDate: "2026-04-18",
      status: "Confirmed",
      notes: "Located near state highway. Fruit is mature and ready."
    },
    {
      id: "fc-04",
      farmerName: "Sunil Naik",
      village: "Malvan (Achara)",
      reportedQty: 650,
      unit: "kg",
      expectedDate: "2026-04-17",
      status: "Confirmed",
      notes: "Morning harvest. Crates needed by 15th evening."
    },
    {
      id: "fc-05",
      farmerName: "Anant Joshi",
      village: "Kudal (Pinguli)",
      reportedQty: 750,
      unit: "kg",
      expectedDate: "2026-04-19",
      status: "Unconfirmed",
      notes: "Awaiting tree ripening check this Sunday before final commitment."
    },
    {
      id: "fc-06",
      farmerName: "Meena Gavas",
      village: "Dodamarg (Bhedshi)",
      reportedQty: 500,
      unit: "kg",
      expectedDate: "2026-04-20",
      status: "Unconfirmed",
      notes: "Tentative supply depending on local tractor availability."
    }
  ],

  // B2B Connections List
  connections: [
    {
      id: "conn-01",
      orgName: "Western Ghats Bio-Extracts Ltd.",
      contactPerson: "Pravin Deshmukh (Procurement Lead)",
      requirementTitle: "Fresh Cashew Apple Pulp (5,000 kg)",
      linkedRequirementId: "req-01",
      lastActivity: "10 mins ago",
      status: "In Discussion", // 'New', 'In Discussion', 'Supply Agreed', 'Closed'
      avatar: "WG"
    },
    {
      id: "conn-02",
      orgName: "Konkan GeoSolutions Pvt. Ltd.",
      contactPerson: "Aniket Shinde",
      requirementTitle: "Clean Coir Fiber for Erosion Mats (12,000 kg)",
      linkedRequirementId: "req-02",
      lastActivity: "2 hours ago",
      status: "Supply Agreed",
      avatar: "KG"
    },
    {
      id: "conn-03",
      orgName: "AyurNutra Laboratories",
      contactPerson: "Dr. Sandeep Kulkarni",
      requirementTitle: "Clean Sun-Dried Kokum Rind (3,000 kg)",
      linkedRequirementId: "req-04",
      lastActivity: "Yesterday",
      status: "New",
      avatar: "AN"
    }
  ],

  // B2B Messages Thread for Connection 01
  messagesThread: [
    {
      id: "msg-01",
      sender: "buyer",
      senderName: "Pravin Deshmukh (Western Ghats Bio-Extracts)",
      timestamp: "Yesterday, 3:15 PM",
      text: "Namaskar Ramesh-ji. We reviewed your preliminary cashew apple response from Sindhudurg. Given the 12-hour fermentation window, what is your plan for staging and crating?"
    },
    {
      id: "msg-02",
      sender: "collector",
      senderName: "Ramesh Kadam (Sindhudurg Collector Federation)",
      timestamp: "Yesterday, 4:40 PM",
      text: "Namaskar Pravin-ji. We have 4 confirmed farmer clusters in Vengurla, Kankavli, Sawantwadi, and Malvan. They will harvest at dawn (5:30 AM). We are staging at Kankavli APMC sub-yard with clean shaded ventilation."
    },
    {
      id: "msg-03",
      sender: "buyer",
      senderName: "Pravin Deshmukh",
      timestamp: "Today, 10:20 AM",
      text: "That sounds viable. We can schedule our refrigerated 6-tonne van to reach Kankavli APMC at 9:00 AM on 18th April. What is your confirmed aggregate quantity right now?"
    },
    {
      id: "msg-04",
      sender: "collector",
      senderName: "Ramesh Kadam",
      timestamp: "Today, 10:45 AM",
      text: "We currently have 3,600 kg confirmed across 4 farmers, with another 1,250 kg unconfirmed awaiting ripening verification. We can comfortably meet your 5,000 kg target."
    }
  ],

  // WhatsApp Farmer Group Chat Initial Data (WA1, WA2, WA3)
  whatsappData: {
    groupName: "🌳 Kankavli Cashew & Fruit Farmers Group",
    membersCount: 48,
    // WA1: Collector Requirement Announcement
    wa1Announcement: {
      timestamp: "11:15 AM",
      text: `📢 *Produce Requirement — Cashew Apple*

A business requirement has been received through SAAKAV.

• *Quantity needed:* 5,000 kg
• *Preferred area:* Sindhudurg (Kankavli, Vengurla, Sawantwadi)
• *Required by:* 18–20 April 2026
• *Intended use:* Cold nectar juice processing (Western Ghats Bio-Extracts)

If you have ripe cashew apples available, please reply with:
1. Your name and village
2. Approximate quantity in kg
3. Expected availability date

The collector will coordinate collection crates and logistics.`
    },
    // WA2: Incoming farmer replies
    wa2Replies: [
      {
        sender: "Ramesh Sawant (Vengurla)",
        time: "11:22 AM",
        text: "Namaskar Ramesh-ji. I have around 800 kg ready by next Thursday (16th April). Need around 20 crates."
      },
      {
        sender: "Savita Parab (Kankavli)",
        time: "11:35 AM",
        text: "We have approximately 1,200 kg from our Janavali orchard ready for 17th April morning. Can bring to main road junction."
      },
      {
        sender: "Ganesh Patil (Sawantwadi)",
        time: "11:58 AM",
        text: "Around 950 kg ready by 18th April. Highway pickup near Banda would be convenient."
      },
      {
        sender: "Sunil Naik (Malvan)",
        time: "12:14 PM",
        text: "We have 650 kg good sound fruit, ready for 17th April morning harvest."
      },
      {
        sender: "Anant Joshi (Kudal)",
        time: "12:45 PM",
        text: "I might have around 750 kg, but checking ripening on Sunday before I confirm exact date."
      }
    ],
    // WA3: Confirmed Collection Announcement
    wa3CollectionNotice: {
      timestamp: "3:30 PM",
      text: `📍 *Cashew Apple Collection Update*

The collection arrangement with Western Ghats Bio-Extracts has been coordinated.

• *Collection point:* APMC Sub-Yard, Kankavli (Shaded Shed No. 2)
• *Date:* Friday, 18th April 2026
• *Time window:* 7:00 AM – 11:30 AM
• *Target lot:* 5,000 kg Cold Intake

*Confirmed Farmer Lots:*
• Savita Parab: 1,200 kg
• Ganesh Patil: 950 kg
• Ramesh Sawant: 800 kg
• Sunil Naik: 650 kg

*Instructions:*
Please harvest at dawn to prevent sun softening. Food-grade plastic crates will be distributed at village hubs on Thursday evening. Please confirm by replying to this message.`
    }
  },

  // Notifications Feed
  notifications: [
    {
      id: "notif-01",
      type: "requirement",
      title: "New Matching Requirement",
      desc: "Western Ghats Bio-Extracts posted a demand for 5,000 kg Cashew Apple in Sindhudurg.",
      time: "2 hours ago",
      read: false
    },
    {
      id: "notif-02",
      type: "response",
      title: "Supply Response Updated",
      desc: "Savita Parab confirmed 1,200 kg for Cashew Apple aggregation.",
      time: "4 hours ago",
      read: false
    },
    {
      id: "notif-03",
      type: "message",
      title: "New Message from Pravin Deshmukh",
      desc: "“We can schedule our refrigerated 6-tonne van to reach Kankavli APMC at 9:00 AM...”",
      time: "5 hours ago",
      read: true
    }
  ],

  // Role Personas
  personas: {
    collector: {
      name: "Ramesh Kadam",
      role: "Collector / Village Coordinator",
      org: "Sindhudurg Agro-Collector Federation",
      location: "Kankavli, Sindhudurg",
      phone: "+91 98231 45012",
      badge: "Active Coordinator",
      avatarInitials: "RK"
    },
    business: {
      name: "Pravin Deshmukh",
      role: "Business / Buyer",
      org: "Western Ghats Bio-Extracts Ltd.",
      location: "Chiplun & Pune",
      phone: "+91 94220 88719",
      badge: "Verified Buyer",
      avatarInitials: "PD"
    },
    producer: {
      name: "Savita Parab",
      role: "Producer / Grower",
      org: "Janavali Orchard Farms",
      location: "Kankavli, Sindhudurg",
      phone: "+91 97654 33210",
      badge: "Local Producer",
      avatarInitials: "SP"
    },
    supplier: {
      name: "Dattaram Sawant",
      role: "Supplier / Processor",
      org: "Konkan Krishi Agro-Processing Co-Op",
      location: "Chiplun, Ratnagiri",
      phone: "+91 98901 22345",
      badge: "Primary Processor",
      avatarInitials: "DS"
    }
  }
};
