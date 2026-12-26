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
const enquiry = document.getElementById('enquiry-form');
if (enquiry) {
  const service = document.getElementById('service-interest');
  const pkg = document.getElementById('package-interest');
  const direct = document.getElementById('direct-email');
  const draft = document.getElementById('draft-text');
  const send = document.getElementById('send-draft');
  const panel = document.getElementById('draft-panel');
  const status = document.getElementById('draft-status');
  enquiry.hidden = false;
  if (enabled) {
    direct.href = 'mailto:' + email;
    direct.textContent = email;
    direct.hidden = false;
    document.getElementById('contact-status').textContent = 'Choose your support needs and prepare a draft email to us.';
  }
  // Selecting a service or package fills the relevant field automatically.
  document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => {
    service.value = a.dataset.service;
    panel.hidden = true;
  }));
  document.querySelectorAll('[data-package]').forEach(a => a.addEventListener('click', () => {
    pkg.value = a.dataset.package;
    if (!service.value) service.value = 'Multiple services';
    panel.hidden = true;
  }));
  const prepare = () => {
    if (!enquiry.reportValidity()) return;
    const business = document.getElementById('business-name').value.trim();
    const message = document.getElementById('message').value.trim();
    draft.value = [
      'Hello Simply Help,', '',
      "I'd like to find out more about your support services.",
      ...(business ? ['Business: ' + business] : []),
      'Service: ' + service.value,
      'Package: ' + (pkg.value || 'Not sure yet'),
      ...(message ? ['', message] : []),
      '', 'Thank you.'
    ].join('\n');
    panel.hidden = false;
    status.textContent = enabled
      ? 'Nothing has been sent. Open your email app to review and send the message yourself.'
      : 'Preview only. Nothing has been sent; our business email is not active yet.';
    if (enabled) {
      send.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Simply Help enquiry') + '&body=' + encodeURIComponent(draft.value);
      send.hidden = false;
    }
    draft.focus({preventScroll: true});
    panel.scrollIntoView({block: 'nearest'});
  };
  document.getElementById('prepare').addEventListener('click', prepare);
  enquiry.addEventListener('submit', e => { e.preventDefault(); prepare(); });
  enquiry.addEventListener('input', () => { panel.hidden = true; });
  document.getElementById('copy-draft').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = 'Enquiry draft copied.';
    } catch {
      draft.focus();
      draft.select();
      status.textContent = 'Select and copy the text above.';
    }
  });
}

// Custom quote requests: prepare locally, with no network submission.
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
  const field = id => document.getElementById('quote-' + id);
  const value = id => field(id).value.trim();
  const draft = field('draft-text');
  const panel = field('draft-panel');
  const status = field('draft-status');
  const send = field('send-draft');
  quoteForm.hidden = false;
  if (enabled) {
    field('contact-status').textContent = 'Tell us what you need and prepare a draft quotation request.';
  }
  quoteForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!quoteForm.reportValidity()) return;
    const lines = [
      'Hello Simply Help,', '',
      "I'd like a free, no-obligation Simply Custom quote.", '',
      'Name: ' + value('name'),
      'Email: ' + value('email'),
      ...(value('organisation') ? ['Organisation: ' + value('organisation')] : []),
      ...(value('phone') ? ['Phone: ' + value('phone')] : []),
      'Customer type: ' + value('type'),
      'Service: ' + value('service'),
      'Delivery: ' + value('delivery'),
      ...(value('hours') ? ['Estimated hours / frequency: ' + value('hours')] : []),
      ...(value('timescale') ? ['Preferred timescale: ' + value('timescale')] : []),
      '', 'Requirements:', value('requirements'), '', 'Thank you.'
    ];
    draft.value = lines.join('\n');
    panel.hidden = false;
    status.textContent = enabled
      ? 'Nothing has been sent. Open your email app to review and send the request yourself.'
      : 'Preview only. Nothing has been sent; our business email is not active yet.';
    if (enabled) {
      send.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Simply Custom quote request') + '&body=' + encodeURIComponent(draft.value);
      send.hidden = false;
    }
    draft.focus({preventScroll: true});
    panel.scrollIntoView({block: 'nearest'});
  });
  quoteForm.addEventListener('input', () => {
    panel.hidden = true;
    send.removeAttribute('href');
    send.hidden = true;
  });
  field('copy-draft').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = 'Quote request copied.';
    } catch {
      draft.focus();
      draft.select();
      status.textContent = 'Select and copy the text above.';
    }
  });
}
