/**
 * Woodona Interior — Interactive DOM wiring (Pure Vanilla ES Module)
 * Works directly on GitHub Pages without any build step or framework.
 */

import {
  CONTACT,
  ESTIMATE_CONFIG,
  PROJECTS,
  buildEstimateWhatsAppMessage,
  buildInquiryWhatsAppMessage,
  buildWhatsAppUrl,
  calculateEstimate,
  filterProjects,
  validateInquiryForm,
} from './logic.js';

const STORAGE_KEY_LAST_INQUIRY = 'woodona_last_inquiry_v1';

const state = {
  activeCategory: 'all',
  homeType: '3bhk',
  tier: 'signature',
  selectedScopes: new Set(
    ESTIMATE_CONFIG.scopes.filter((s) => s.defaultOn).map((s) => s.id)
  ),
};

let toastTimer = null;

function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2600);
}

/* --------------------------------------------------------------------------
   Image Fallback Protection (Zero Broken Images)
   -------------------------------------------------------------------------- */
function attachImageFallbacks(root = document) {
  root.querySelectorAll('img[data-fallback-label]').forEach((img) => {
    if (img.dataset.fallbackBound === '1') return;
    img.dataset.fallbackBound = '1';
    img.addEventListener('error', () => {
      const parent = img.parentElement;
      if (!parent) return;
      const fallback = document.createElement('div');
      fallback.className = 'image-fallback';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', img.alt || img.dataset.fallbackLabel);
      fallback.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg><span>${escapeHtml(img.dataset.fallbackLabel)}</span>`;
      img.replaceWith(fallback);
    });
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* --------------------------------------------------------------------------
   Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   Active Navigation Highlighting on Scroll
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          links.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        }
      }
    },
    { rootMargin: '-25% 0px -60% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   Portfolio Filter & Project Detail Modal
   -------------------------------------------------------------------------- */
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  const countEl = document.getElementById('gallery-count');
  const emptyEl = document.getElementById('gallery-empty');
  if (!grid) return;

  const filtered = filterProjects(PROJECTS, state.activeCategory);
  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} featured spaces`;
  }

  grid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card" data-category="${escapeHtml(project.category)}">
        <button type="button" class="project-trigger" data-project-id="${escapeHtml(project.id)}" aria-label="View details for ${escapeHtml(project.title)}">
          <div class="project-image-frame">
            <img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(project.alt)}"
              loading="lazy"
              referrerpolicy="no-referrer"
              data-fallback-label="${escapeHtml(project.title)}"
            />
          </div>
          <div class="project-meta">
            <span>${escapeHtml(project.categoryLabel)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(project.location)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(project.timeline)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <span class="project-footer-link">Inspect specifications &amp; inquire</span>
        </button>
      </article>`
    )
    .join('');

  if (emptyEl) {
    emptyEl.hidden = filtered.length > 0;
  }

  attachImageFallbacks(grid);

  grid.querySelectorAll('.project-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openProjectDialog(btn.dataset.projectId));
  });
}

function initPortfolioFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.filter || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderGallery();
    });
  });

  renderGallery();
}

function openProjectDialog(projectId) {
  const dialog = document.getElementById('project-dialog');
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!dialog || !project) return;

  const img = dialog.querySelector('#dialog-img');
  const meta = dialog.querySelector('#dialog-meta');
  const title = dialog.querySelector('#dialog-title');
  const summary = dialog.querySelector('#dialog-summary');
  const specs = dialog.querySelector('#dialog-specs');
  const waBtn = dialog.querySelector('#dialog-whatsapp');
  const callBtn = dialog.querySelector('#dialog-call');

  if (img) {
    img.src = project.image;
    img.alt = project.alt;
    img.dataset.fallbackLabel = project.title;
  }
  if (meta) {
    meta.textContent = `${project.categoryLabel} · ${project.location} · ${project.timeline}`;
  }
  if (title) title.textContent = project.title;
  if (summary) summary.textContent = project.summary;
  if (specs) {
    specs.innerHTML = project.materials.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  }
  if (waBtn) {
    waBtn.href = buildWhatsAppUrl(
      `Hello Woodona Interior, I saw "${project.title}" (${project.scope}) on your website and would like a similar quotation for my home.`
    );
  }
  if (callBtn) {
    callBtn.href = `tel:${CONTACT.primaryPhoneTel}`;
  }

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', 'open');
  }
}

function initProjectDialog() {
  const dialog = document.getElementById('project-dialog');
  const closeBtn = document.getElementById('dialog-close');
  if (!dialog) return;

  if (closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  dialog.addEventListener('click', (event) => {
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (clickedOutside) {
      dialog.close();
    }
  });
}

/* --------------------------------------------------------------------------
   Interactive Quick Estimate & WhatsApp Brief Builder
   -------------------------------------------------------------------------- */
function updateEstimateUI() {
  const rangeEl = document.getElementById('estimate-range');
  const homeEl = document.getElementById('estimate-home-label');
  const tierEl = document.getElementById('estimate-tier-label');
  const scopesEl = document.getElementById('estimate-scopes-label');
  const waBtn = document.getElementById('estimate-whatsapp-btn');
  const societyInput = document.getElementById('estimate-society');

  const estimate = calculateEstimate({
    homeType: state.homeType,
    tier: state.tier,
    selectedScopes: Array.from(state.selectedScopes),
  });

  if (rangeEl) rangeEl.textContent = estimate.formattedRange;
  if (homeEl) homeEl.textContent = estimate.homeLabel;
  if (tierEl) tierEl.textContent = estimate.tierLabel;
  if (scopesEl) {
    scopesEl.textContent = estimate.chosenLabels.length
      ? `${estimate.chosenLabels.length} selected`
      : 'None selected';
  }
  if (waBtn) {
    const message = buildEstimateWhatsAppMessage(estimate, societyInput?.value || '');
    waBtn.href = buildWhatsAppUrl(message);
    waBtn.setAttribute('aria-disabled', String(!estimate.hasSelection));
  }
}

function initEstimator() {
  document.querySelectorAll('[data-home-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.homeType = btn.dataset.homeType;
      document.querySelectorAll('[data-home-type]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateEstimateUI();
    });
  });

  document.querySelectorAll('[data-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tier = btn.dataset.tier;
      document.querySelectorAll('[data-tier]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateEstimateUI();
    });
  });

  document.querySelectorAll('input[name="estimate-scope"]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        state.selectedScopes.add(checkbox.value);
      } else {
        state.selectedScopes.delete(checkbox.value);
      }
      updateEstimateUI();
    });
  });

  const societyInput = document.getElementById('estimate-society');
  if (societyInput) {
    societyInput.addEventListener('input', updateEstimateUI);
  }

  const copyBriefBtn = document.getElementById('estimate-copy-btn');
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const estimate = calculateEstimate({
        homeType: state.homeType,
        tier: state.tier,
        selectedScopes: Array.from(state.selectedScopes),
      });
      const text = buildEstimateWhatsAppMessage(estimate, societyInput?.value || '');
      await copyText(text, 'Project brief copied to clipboard');
    });
  }

  updateEstimateUI();
}

/* --------------------------------------------------------------------------
   Copy Phone / Brief Helper
   -------------------------------------------------------------------------- */
async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
    }
    showToast(successMsg);
  } catch {
    showToast('Copy unavailable — please dial directly');
  }
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy-phone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.copyPhone || CONTACT.primaryPhoneDisplay;
      copyText(value, `Copied ${value}`);
    });
  });
}

/* --------------------------------------------------------------------------
   Validated Site Visit Inquiry Form + localStorage persistence
   -------------------------------------------------------------------------- */
function renderRecentRequestNote() {
  const noteEl = document.getElementById('recent-request-note');
  if (!noteEl) return;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_LAST_INQUIRY);
    if (!saved) {
      noteEl.hidden = true;
      return;
    }
    const data = JSON.parse(saved);
    if (!data || !data.name || !data.area) {
      noteEl.hidden = true;
      return;
    }
    noteEl.hidden = false;
    noteEl.textContent = `Last saved inquiry: ${data.name} (${data.service}) in ${data.area}. Reach us anytime at ${CONTACT.primaryPhoneDisplay}.`;
  } catch {
    noteEl.hidden = true;
  }
}

function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  const confirmation = document.getElementById('inquiry-confirmation');
  const confirmText = document.getElementById('confirmation-text');
  const confirmWa = document.getElementById('confirmation-whatsapp');
  const resetBtn = document.getElementById('confirmation-reset');
  if (!form || !confirmation) return;

  const fields = ['name', 'phone', 'email', 'area', 'service'];

  const setFieldError = (fieldName, message) => {
    const input = form.querySelector(`[name="${fieldName}"]`);
    const errEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (errEl) {
      errEl.textContent = message || '';
    }
  };

  fields.forEach((name) => {
    const input = form.querySelector(`[name="${name}"]`);
    if (input) {
      input.addEventListener('input', () => setFieldError(name, ''));
      input.addEventListener('change', () => setFieldError(name, ''));
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      area: formData.get('area'),
      service: formData.get('service'),
      message: formData.get('message'),
    };

    const result = validateInquiryForm(payload);
    fields.forEach((field) => setFieldError(field, result.errors[field] || ''));

    if (!result.valid) {
      const firstInvalid = fields.find((field) => result.errors[field]);
      if (firstInvalid) {
        form.querySelector(`[name="${firstInvalid}"]`)?.focus();
      }
      return;
    }

    try {
      window.localStorage.setItem(
        STORAGE_KEY_LAST_INQUIRY,
        JSON.stringify({
          ...result.cleaned,
          savedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage quota issues gracefully
    }

    if (confirmText) {
      confirmText.textContent = `Thank you, ${result.cleaned.name}. Your ${result.cleaned.service.toLowerCase()} inquiry for ${result.cleaned.area} is ready to send. Tap below to send this directly to our team on WhatsApp or call us immediately.`;
    }
    if (confirmWa) {
      confirmWa.href = buildWhatsAppUrl(buildInquiryWhatsAppMessage(result.cleaned));
    }

    form.hidden = true;
    confirmation.hidden = false;
    renderRecentRequestNote();
    showToast('Inquiry details prepared');
    confirmation.focus();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      fields.forEach((field) => setFieldError(field, ''));
      confirmation.hidden = true;
      form.hidden = false;
      form.querySelector('[name="name"]')?.focus();
    });
  }

  renderRecentRequestNote();
}

/* --------------------------------------------------------------------------
   FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      triggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });
}

/* --------------------------------------------------------------------------
   Bootstrap
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  attachImageFallbacks(document);
  initMobileDrawer();
  initScrollSpy();
  initPortfolioFilters();
  initProjectDialog();
  initEstimator();
  initCopyButtons();
  initInquiryForm();
  initFaqAccordion();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
