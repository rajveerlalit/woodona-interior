import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  buildEstimateWhatsAppMessage,
  buildInquiryWhatsAppMessage,
  buildWhatsAppUrl,
  calculateEstimate,
  filterProjects,
  isValidEmail,
  isValidIndianPhone,
  normalizeIndianPhone,
  validateInquiryForm,
} from '../logic.js';

test('filterProjects returns all items for "all" and filters accurately by category', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, PROJECTS.length);
  const kitchens = filterProjects(PROJECTS, 'kitchen');
  assert.equal(kitchens.length, 1);
  assert.equal(kitchens[0].category, 'kitchen');
  const living = filterProjects(PROJECTS, 'living');
  assert.equal(living.length, 2);
  assert.ok(living.every((p: { category: string }) => p.category === 'living'));
  assert.equal(filterProjects(PROJECTS, 'nonexistent').length, 0);
});

test('calculateEstimate scales with apartment size and tier', () => {
  const small = calculateEstimate({
    homeType: '2bhk',
    tier: 'essential',
    selectedScopes: ['kitchen', 'wardrobes'],
  });
  const large = calculateEstimate({
    homeType: '4bhk',
    tier: 'bespoke',
    selectedScopes: ['kitchen', 'wardrobes', 'ceiling'],
  });
  assert.equal(small.hasSelection, true);
  assert.ok(small.minLakhs > 0 && small.maxLakhs > small.minLakhs);
  assert.ok(large.minLakhs > small.maxLakhs);
  assert.match(large.formattedRange, /^₹\d+\.\dL – ₹\d+\.\dL$/);
});

test('calculateEstimate handles empty selection gracefully', () => {
  const empty = calculateEstimate({
    homeType: '3bhk',
    tier: 'signature',
    selectedScopes: [],
  });
  assert.equal(empty.hasSelection, false);
  assert.equal(empty.formattedRange, 'Select at least one work scope');
});

test('Indian phone normalization and validation accept common formats', () => {
  assert.equal(normalizeIndianPhone('+91 85059-86666'), '8505986666');
  assert.equal(normalizeIndianPhone('08505986666'), '8505986666');
  assert.equal(isValidIndianPhone('+91 85059 86666'), true);
  assert.equal(isValidIndianPhone('9811223344'), true);
  assert.equal(isValidIndianPhone('1234567890'), false);
  assert.equal(isValidIndianPhone('85059'), false);
});

test('isValidEmail allows blank optional email and rejects malformed addresses', () => {
  assert.equal(isValidEmail(''), true);
  assert.equal(isValidEmail('   '), true);
  assert.equal(isValidEmail('client@example.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
});

test('validateInquiryForm rejects missing/invalid required fields and accepts valid data', () => {
  const bad = validateInquiryForm({
    name: 'A',
    phone: '12345',
    email: 'nope',
    area: '',
    service: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.area);
  assert.ok(bad.errors.service);

  const good = validateInquiryForm({
    name: 'Rohit Sharma',
    phone: '+91 98112 34567',
    email: 'rohit@example.com',
    area: 'Gaur City, Noida Extension',
    service: 'Modular Kitchen',
    message: 'Possession next month',
  });
  assert.equal(good.valid, true);
  assert.equal(good.cleaned.phone, '9811234567');
});

test('WhatsApp URL and message builders encode text safely', () => {
  const estimate = calculateEstimate({
    homeType: '3bhk',
    tier: 'signature',
    selectedScopes: ['kitchen', 'wardrobes'],
  });
  const msg = buildEstimateWhatsAppMessage(estimate, 'Sector 16B');
  assert.match(msg, /3 BHK Apartment/);
  assert.match(msg, /Sector 16B/);
  const url = buildWhatsAppUrl(msg, '+91 85059 86666');
  assert.match(url, /^https:\/\/wa\.me\/918505986666\?text=/);

  const inqMsg = buildInquiryWhatsAppMessage({
    name: 'Neha Verma',
    phone: '9811234567',
    email: '',
    area: 'Greater Noida West',
    service: 'Full Home Interior (2/3/4 BHK)',
    message: 'Looking for modern walnut theme',
  });
  assert.match(inqMsg, /Neha Verma/);
  assert.match(inqMsg, /Greater Noida West/);
});
