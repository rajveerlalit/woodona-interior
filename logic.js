/**
 * Woodona Interior — Pure business logic module (no DOM dependencies).
 * Shared directly between the browser app (script.js) and automated unit tests.
 */

export const CONTACT = Object.freeze({
  brandName: 'Woodona Interior',
  primaryPhoneDisplay: '+91 85059 86666',
  primaryPhoneTel: '+918505986666',
  primaryWhatsApp: '918505986666',
  secondaryPhoneDisplay: '+91 85059 96666',
  secondaryPhoneTel: '+918505996666',
  secondaryWhatsApp: '918505996666',
  youtubeUrl: 'https://www.youtube.com/@Woodonainterior',
  instagramUrl: 'https://www.instagram.com/woodonainterior',
  googleListingUrl: 'https://share.google/DByfAowRDsVVuzwL0',
  serviceArea: 'Noida Extension, Greater Noida West & Ghaziabad',
});

export const PROJECTS = Object.freeze([
  {
    id: 'turnkey-3bhk-living',
    title: 'Warm Walnut 3 BHK Living & Dining',
    category: 'living',
    categoryLabel: 'Living & TV Units',
    location: 'Noida Extension',
    scope: 'Full Flat Interior · Turnkey',
    timeline: '55 Days',
    image: './src/assets/images/hero_living_room_1798449481204.jpg',
    alt: 'Contemporary 3 BHK apartment living room featuring fluted walnut wall paneling, subtle architectural wall molding, floating TV console, and warm concealed cove lighting',
    summary:
      'End-to-end living and dining transformation combining fluted walnut joinery, architectural wall moldings, warm cove lighting, and concealed wiring around a floating media console.',
    materials: [
      'Fluted walnut veneer & charcoal backing on TV feature wall',
      'Architectural POP & PVC molding frames in matte limestone paint',
      'Soft-close laminated floating media drawers with recessed LED strip',
      'False ceiling with layered warm indirect cove illumination',
    ],
  },
  {
    id: 'u-shape-modular-kitchen',
    title: 'Cashmere & Walnut U-Shape Kitchen',
    category: 'kitchen',
    categoryLabel: 'Modular Kitchens',
    location: 'Greater Noida West',
    scope: 'Modular Kitchen · Tall Unit',
    timeline: '24 Days',
    image: './src/assets/images/project_modular_kitchen_1798449481001.jpg',
    alt: 'Modern U-shaped modular kitchen with matte cashmere upper cabinets, warm walnut lower drawers, veined white quartz countertop, built-in tall unit, and warm task lighting',
    summary:
      'High-storage U-shaped layout engineered for Indian cooking with boiling-water-resistant carcass, matte acrylic uppers, brushed brass pulls, and an appliance tower housing built-in ovens.',
    materials: [
      'BWR plywood carcass with moisture-sealed edge banding',
      'Matte cashmere taupe acrylic uppers & walnut woodgrain base units',
      'Seamless white veined quartz countertop & easy-clean dado',
      'Soft-close tandem baskets, tall pantry unit & under-cabinet LED strips',
    ],
  },
  {
    id: 'smoked-bronze-wardrobe',
    title: 'Smoked Glass Sliding Wardrobe with Loft',
    category: 'wardrobe',
    categoryLabel: 'Wardrobes',
    location: 'Noida Extension',
    scope: 'Master Bedroom · Floor-to-Ceiling',
    timeline: '18 Days',
    image: './src/assets/images/project_sliding_wardrobe_1798449481433.jpg',
    alt: 'Master bedroom with a floor-to-ceiling sliding wardrobe featuring smoked bronze glass shutters, light oak loft cabinets, and recessed warm internal lighting',
    summary:
      'Full-height sliding wardrobe pairing aluminum-framed smoked glass shutters with overhead oak loft storage and automatic warm interior strip lighting for calm daily visibility.',
    materials: [
      'Heavy-duty anodized bronze aluminum sliding track system',
      'Toughened smoked bronze glass shutters with slim profile handles',
      'Internal light oak laminate shelving, trouser pull-outs & drawers',
      'Handleless overhead loft cabinets aligned flush to ceiling height',
    ],
  },
  {
    id: 'marble-louver-tv-wall',
    title: 'Bookmatched Marble & Teak TV Wall',
    category: 'living',
    categoryLabel: 'Living & TV Units',
    location: 'Ghaziabad',
    scope: 'LED Feature Wall · Louvers',
    timeline: '10 Days',
    image: './src/assets/images/project_tv_wall_panel_1798449480722.jpg',
    alt: 'Designer living room TV unit with vertical teakwood louver slats flanking a bookmatched ivory marble panel and floating walnut console drawers',
    summary:
      'Refined focal wall uniting a bookmatched marble-finish centerpiece with vertical teak louver slats, recessed ceiling spotlights, and concealed cable channels inside a floating walnut console.',
    materials: [
      'Bookmatched ivory marble-pattern UV/porcelain center cladding',
      'Vertical fluted teakwood louver paneling on left & right wings',
      'Four-drawer floating walnut console with concealed set-top box routing',
      'Overhead soffit pelmet with warm directional architectural spotlights',
    ],
  },
  {
    id: 'backlit-home-mandir',
    title: 'Backlit Jaali & Marble Home Mandir',
    category: 'mandir',
    categoryLabel: 'Mandir & Ceilings',
    location: 'Noida Extension',
    scope: 'Custom Pooja Unit · Storage',
    timeline: '12 Days',
    image: './src/assets/images/project_home_mandir_1798449482024.jpg',
    alt: 'Contemporary home pooja mandir niche with warm teak fluted side panels, backlit geometric CNC jaali backdrop, marble plinth, and handleless storage drawers',
    summary:
      'Serene alcove pooja unit framed in fluted teakwood, anchored by a white veined marble plinth and softly backlit lattice jaali with spacious handleless drawers for ritual essentials.',
    materials: [
      'Teak-veneered enclosure with curved fluted vertical side slats',
      'Warm backlit CNC geometric jaali screen with diffused acrylic layer',
      'White veined marble plinth raised above twin pull-out storage drawers',
      'Heat-safe recessed top spotlight & seamless edge-finished carpentry',
    ],
  },
  {
    id: 'layered-false-ceiling',
    title: 'Layered Gypsum Ceiling & Wall Molding',
    category: 'mandir',
    categoryLabel: 'Mandir & Ceilings',
    location: 'Greater Noida West',
    scope: 'False Ceiling · Profile Lights',
    timeline: '14 Days',
    image: './src/assets/images/project_false_ceiling_1798449481618.jpg',
    alt: 'Open-plan living and dining room with layered gypsum false ceiling, recessed black linear profile lights, warm cove lighting, and decorative wall molding frames',
    summary:
      'Open-plan living and dining envelope uniting multi-level gypsum ceiling coves, slim linear magnetic profile lighting, and classic proportioned wall molding frames.',
    materials: [
      'Moisture-resistant gypsum board ceiling with GI channel framing',
      'Recessed matte black linear profile lights & warm 3000K cove LEDs',
      'Proportioned PVC/POP decorative wall molding panels painted matte white',
      'Coordinated dining chandelier wiring & multi-zone dimming points',
    ],
  },
]);

export const ESTIMATE_CONFIG = Object.freeze({
  homeMultipliers: {
    '2bhk': { label: '2 BHK Apartment', factor: 1.0 },
    '3bhk': { label: '3 BHK Apartment', factor: 1.38 },
    '4bhk': { label: '4 BHK Apartment', factor: 1.78 },
    villa: { label: 'Builder Floor / Villa', factor: 2.15 },
  },
  tiers: {
    essential: { label: 'Essential', minFactor: 0.85, maxFactor: 1.02 },
    signature: { label: 'Signature', minFactor: 1.08, maxFactor: 1.32 },
    bespoke: { label: 'Bespoke', minFactor: 1.38, maxFactor: 1.72 },
  },
  scopes: [
    { id: 'kitchen', label: 'Modular Kitchen', baseLakhs: 1.65, scalesWithSize: false, defaultOn: true },
    { id: 'wardrobes', label: 'Wardrobes & Lofts', baseLakhs: 1.45, scalesWithSize: true, defaultOn: true },
    { id: 'tv_wall', label: 'TV Unit & Wall Paneling', baseLakhs: 0.72, scalesWithSize: false, defaultOn: true },
    { id: 'ceiling', label: 'False Ceiling & Lighting', baseLakhs: 0.95, scalesWithSize: true, defaultOn: true },
    { id: 'mandir', label: 'Custom Home Mandir', baseLakhs: 0.42, scalesWithSize: false, defaultOn: false },
    { id: 'painting_civil', label: 'Painting, Electrical & Civil', baseLakhs: 0.85, scalesWithSize: true, defaultOn: true },
  ],
});

/**
 * Calculates an indicative INR estimate range (in Lakhs) for a home interior brief.
 * @param {{ homeType?: string, tier?: string, selectedScopes?: string[] }} [options]
 */
export function calculateEstimate({ homeType = '3bhk', tier = 'signature', selectedScopes = [] } = {}) {
  const home = ESTIMATE_CONFIG.homeMultipliers[homeType] || ESTIMATE_CONFIG.homeMultipliers['3bhk'];
  const grade = ESTIMATE_CONFIG.tiers[tier] || ESTIMATE_CONFIG.tiers.signature;
  const scopeSet = new Set(Array.isArray(selectedScopes) ? selectedScopes : []);

  let baseTotal = 0;
  const chosenLabels = [];

  for (const item of ESTIMATE_CONFIG.scopes) {
    if (scopeSet.has(item.id)) {
      const scaled = item.scalesWithSize ? item.baseLakhs * home.factor : item.baseLakhs;
      baseTotal += scaled;
      chosenLabels.push(item.label);
    }
  }

  if (baseTotal === 0) {
    return {
      minLakhs: 0,
      maxLakhs: 0,
      formattedRange: 'Select at least one work scope',
      homeLabel: home.label,
      tierLabel: grade.label,
      chosenLabels,
      hasSelection: false,
    };
  }

  const minLakhs = roundToOneDecimal(baseTotal * grade.minFactor);
  const maxLakhs = roundToOneDecimal(Math.max(minLakhs + 0.3, baseTotal * grade.maxFactor));

  return {
    minLakhs,
    maxLakhs,
    formattedRange: `₹${minLakhs.toFixed(1)}L – ₹${maxLakhs.toFixed(1)}L`,
    homeLabel: home.label,
    tierLabel: grade.label,
    chosenLabels,
    hasSelection: true,
  };
}

function roundToOneDecimal(value) {
  return Math.round(value * 10) / 10;
}

/**
 * Filters project cards by category id.
 */
export function filterProjects(projects, category = 'all') {
  if (!category || category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

/**
 * Validates Indian mobile numbers (accepts optional +91 / 0 prefix and separators).
 */
export function normalizeIndianPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianPhone(raw) {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidEmail(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return true; // optional field
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/**
 * Validates the Free Site Visit inquiry form payload.
 */
export function validateInquiryForm(data = {}) {
  const errors = {};
  const name = String(data.name || '').trim();
  const phone = String(data.phone || '').trim();
  const email = String(data.email || '').trim();
  const area = String(data.area || '').trim();
  const service = String(data.service || '').trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!phone) {
    errors.phone = 'Please enter a 10-digit mobile number so our team can reach you.';
  } else if (!isValidIndianPhone(phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }
  if (area.length < 3) {
    errors.area = 'Please enter your society, sector, or area (e.g., Gaur City, Noida Extension).';
  }
  if (!service) {
    errors.service = 'Please select the interior service you need.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      name,
      phone: normalizeIndianPhone(phone),
      email,
      area,
      service,
      message: String(data.message || '').trim(),
    },
  };
}

/**
 * Builds a properly encoded WhatsApp click-to-chat URL.
 * @param {string} message
 * @param {string} [phone]
 */
export function buildWhatsAppUrl(message, phone = CONTACT.primaryWhatsApp) {
  const cleanPhone = String(phone || CONTACT.primaryWhatsApp).replace(/\D/g, '');
  const text = encodeURIComponent(String(message || 'Hello Woodona Interior, I would like to discuss a home interior project.'));
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export function buildEstimateWhatsAppMessage(estimate, society = '') {
  const lines = [
    'Hello Woodona Interior,',
    'I would like a site visit & detailed quotation based on this brief:',
    `• Home Type: ${estimate.homeLabel}`,
    `• Finish Grade: ${estimate.tierLabel}`,
    `• Work Scope: ${estimate.chosenLabels.join(', ') || 'To be discussed'}`,
  ];
  if (estimate.hasSelection) {
    lines.push(`• Indicative Range: ${estimate.formattedRange}`);
  }
  if (String(society || '').trim()) {
    lines.push(`• Location / Society: ${String(society).trim()}`);
  }
  lines.push('Please share available slots for a free site measurement.');
  return lines.join('\n');
}

export function buildInquiryWhatsAppMessage(inquiry) {
  const lines = [
    'Hello Woodona Interior, I requested a free site visit via your website:',
    `• Name: ${inquiry.name}`,
    `• Mobile: +91 ${inquiry.phone}`,
  ];
  if (inquiry.email) {
    lines.push(`• Email: ${inquiry.email}`);
  }
  lines.push(`• Area / Society: ${inquiry.area}`);
  lines.push(`• Service: ${inquiry.service}`);
  if (inquiry.message) {
    lines.push(`• Notes: ${inquiry.message}`);
  }
  return lines.join('\n');
}
