/* Greenrose Media — small progressive enhancements. Everything works without this file. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Footer year
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Mobile nav
  var toggle = $('.nav-toggle'), nav = $('#site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
  }

  // "Show all photos" buttons
  $$('[data-expand]').forEach(function (btn) {
    var g = document.getElementById(btn.getAttribute('data-expand'));
    if (!g) return;
    btn.hidden = false;
    btn.addEventListener('click', function () { g.removeAttribute('data-collapsed'); btn.parentNode.remove(); });
  });

  // YouTube click-to-load (no YouTube code is downloaded until a visitor presses play)
  $$('.yt[data-yt]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var id = a.getAttribute('data-yt'), list = a.getAttribute('data-list');
      var f = document.createElement('iframe');
      // With a playlist, play it from its current first video so YouTube reordering is picked up automatically
      f.src = list
        ? 'https://www.youtube-nocookie.com/embed/videoseries?list=' + list + '&autoplay=1&rel=0'
        : 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.title = a.getAttribute('aria-label') || 'YouTube video';
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      var box = document.createElement('div');
      box.className = 'yt';
      box.appendChild(f);
      a.replaceWith(box);
    });
  });

  // Lightbox for photo galleries
  var groups = $$('[data-lightbox]');
  if (groups.length && typeof HTMLDialogElement === 'function') {
    var icon = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML =
      '<span class="lb-count" aria-live="polite"></span>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button class="lb-btn lb-close" type="button" aria-label="Close">' + icon('M6 6l12 12M18 6L6 18') + '</button>' +
      '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">' + icon('M15 5l-7 7 7 7') + '</button>' +
      '<button class="lb-btn lb-next" type="button" aria-label="Next photo">' + icon('M9 5l7 7-7 7') + '</button>';
    document.body.appendChild(dlg);
    var img = $('img', dlg), cap = $('figcaption', dlg), count = $('.lb-count', dlg);
    var items = [], idx = 0;

    var show = function (i) {
      idx = (i + items.length) % items.length;
      var a = items[idx], thumb = $('img', a);
      img.src = a.href;
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = a.getAttribute('data-caption') || '';
      count.textContent = (idx + 1) + ' / ' + items.length;
      var next = new Image(); next.src = items[(idx + 1) % items.length].href; // preload
    };
    groups.forEach(function (g) {
      $$('a', g).forEach(function (a, i) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          items = $$('a', g);
          show(i);
          dlg.showModal();
        });
      });
    });
    $('.lb-close', dlg).addEventListener('click', function () { dlg.close(); });
    $('.lb-prev', dlg).addEventListener('click', function () { show(idx - 1); });
    $('.lb-next', dlg).addEventListener('click', function () { show(idx + 1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.tagName === 'FIGURE') dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    var x0 = null;
    dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    dlg.addEventListener('close', function () { img.removeAttribute('src'); });
  }

  // Contact form (Formspree) — submits in place; falls back to a normal POST without JS
  var form = $('#contact-form');
  if (form) {
    var status = $('.form-status', form), btn = $('button[type="submit"]', form);
    form.addEventListener('submit', function (e) {
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        status.className = 'form-status err';
        status.textContent = 'The form is not connected yet. Please call or email us in the meantime.';
        return;
      }
      e.preventDefault();
      btn.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset();
          status.className = 'form-status ok';
          status.textContent = 'Thanks! Your message was sent. We will get back to you soon.';
        })
        .catch(function () {
          status.className = 'form-status err';
          status.textContent = 'Sorry, something went wrong. Please call 732-606-0678 or email info@greenrosemedia.tv.';
        })
        .then(function () { btn.disabled = false; });
    });
  }
})();
