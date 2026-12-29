'use strict';
const config = window.SIMPLY_HELP_CONFIG || {};
const email = String(config.businessEmail || '').trim();
const enabled = config.enquiriesEnabled === true && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email);
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('navigation');
if (menu && nav) {
  document.documentElement.classList.add('js');
  menu.hidden = false;
  const closeMenu = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  };
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 851px)').addEventListener('change', e => {
    if (e.matches) closeMenu();
  });
}
// Preserve the service and pricing card selection behaviour.
const service = document.getElementById('service-interest');
const pkg = document.getElementById('package-interest');
if (service && pkg) {
  document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => {
    service.value = a.dataset.service;
  }));
  document.querySelectorAll('[data-package]').forEach(a => a.addEventListener('click', () => {
    pkg.value = a.dataset.package;
    if (!service.value) service.value = 'Multiple services';
  }));
}

// Never expose the live forms over an unencrypted public page.
const securePage = location.protocol === 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const endpoint = 'https://api.web3forms.com/submit';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function connectForm(formId, infoId, key, subject, successMessage) {
  const form = document.getElementById(formId);
  const info = document.getElementById(infoId);
  const status = document.getElementById(formId + '-status');
  if (!form || !info || !status) return;
  if (!enabled || !uuid.test(String(key || '')) || !securePage) {
    info.textContent = 'Online submissions are not available on this connection yet. Please email contactus@simplyhelp.co.uk directly.';
    form.hidden = true;
    return;
  }
  form.hidden = false;
  const button = form.querySelector('button[type="submit"]');
  const buttonText = button.innerHTML;
  let busy = false;
  function show(message, state) {
    status.hidden = false;
    status.dataset.state = state;
    status.textContent = message;
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy || !form.reportValidity()) return;
    if (form.querySelector('[name="botcheck"]').checked) return;
    busy = true;
    button.disabled = true;
    button.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    show('Sending your request…', 'pending');
    const data = Object.fromEntries(new FormData(form).entries());
    data.access_key = key;
    data.subject = subject;
    data.from_name = 'Simply Help website';
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 20000);
    try {
      const response = await fetch(endpoint, {
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify(data),
        signal:abort.signal
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission unsuccessful');
      form.reset();
      show(successMessage, 'success');
    } catch {
      show('We couldn’t confirm your submission. Your details are still here; please try again or email contactus@simplyhelp.co.uk directly.', 'error');
    } finally {
      clearTimeout(timeout);
      busy = false;
      button.disabled = false;
      button.innerHTML = buttonText;
      form.removeAttribute('aria-busy');
      status.focus({preventScroll:true});
      status.scrollIntoView({block:'nearest'});
    }
  });
}
connectForm('enquiry-form','contact-status',config.enquiryFormKey,'Simply Help – General enquiry','Thank you! Your enquiry has been submitted. We’ll be in touch using the email address you provided.');
connectForm('quote-form','quote-contact-status',config.quoteFormKey,'Simply Help – Bespoke quotation request','Thank you! Your quote request has been submitted. We’ll be in touch to discuss your requirements.');
