(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIG: edit these when you have the real links.
     ------------------------------------------------------------------ */
  var WHATSAPP_LINK = '#';        // e.g. 'https://wa.me/233XXXXXXXXX?text=Hello%20KLIT'
  var DONATE_LINK = '#donate';    // swap for your donation page or details later

  /* ------------------------------------------------------------------ */

  var header = document.querySelector('.site-header');
  var hamburger = document.getElementById('hamburger');
  var nav = document.getElementById('nav');

  /* WhatsApp links */
  ['whatsapp-btn', 'whatsapp-float'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.setAttribute('href', WHATSAPP_LINK);
    if (WHATSAPP_LINK === '#') {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        alert('The WhatsApp link will be connected soon. Please email klit@gmail.com in the meantime.');
      });
    }
  });

  /* Donate links */
  document.querySelectorAll('[data-donate]').forEach(function (el) {
    el.setAttribute('href', DONATE_LINK);
  });

  /* Hamburger menu */
  function setMenu(open) {
    nav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
  }

  hamburger.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) setMenu(false);
  });

  /* Header shadow on scroll */
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* Contact form: opens the visitor's email app with the message filled in.
     Swap this for a form service (Formspree, Netlify Forms) later if you like. */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();

      status.className = 'form-status';
      if (!name || !email || !message) {
        status.textContent = 'Please fill in your name, email and message.';
        status.classList.add('error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'Please enter a valid email address.';
        status.classList.add('error');
        return;
      }

      var subject = encodeURIComponent('KLIT enquiry from ' + name);
      var body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
      window.location.href = 'mailto:klit@gmail.com?subject=' + subject + '&body=' + body;

      status.textContent = 'Thank you! Your email app should open so you can send the message.';
      status.classList.add('ok');
      form.reset();
    });
  }

  /* Donation request: email the selected amount and frequency for instructions. */
  var donationForm = document.getElementById('donation-form');
  if (donationForm) {
    donationForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var selectedAmount = donationForm.querySelector('input[name="donation-amount"]:checked');
      var selectedFrequency = donationForm.querySelector('input[name="donation-frequency"]:checked');
      var customAmount = donationForm.elements['custom-amount'].value.trim();
      var status = document.getElementById('donation-status');
      var amount;

      status.className = 'form-status';
      if (!selectedAmount || !selectedFrequency) {
        status.textContent = 'Please choose a donation amount and frequency.';
        status.classList.add('error');
        return;
      }

      if (selectedAmount.value === 'custom') {
        amount = Number(customAmount);
        if (!Number.isFinite(amount) || amount <= 0) {
          status.textContent = 'Please enter a valid custom amount greater than $0.';
          status.classList.add('error');
          donationForm.elements['custom-amount'].focus();
          return;
        }
      } else {
        amount = Number(selectedAmount.value);
      }

      var formattedAmount = amount.toFixed(2);
      var subject = encodeURIComponent('KLIT ' + selectedFrequency.value + ' donation request');
      var body = encodeURIComponent(
        'Hello KLIT,\n\nI would like to make a ' + selectedFrequency.value.toLowerCase() +
        ' donation of $' + formattedAmount + '. Please send me payment instructions.'
      );
      status.textContent = 'Your email app should open with your donation request. No payment has been processed yet.';
      status.classList.add('ok');
      window.location.href = 'mailto:klit@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
