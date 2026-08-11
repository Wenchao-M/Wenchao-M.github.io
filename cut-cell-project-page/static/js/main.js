(function () {
  'use strict';

  /* ------------------------- nav section highlight ------------------------ */

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.topbar-nav a[href^="#"]')
  );
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var visible = new Set();

    var setCurrent = function () {
      var first = sections.find(function (s) { return visible.has(s.id); });
      navLinks.forEach(function (link) {
        link.classList.toggle(
          'is-current',
          Boolean(first) && link.getAttribute('href') === '#' + first.id
        );
      });
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { visible.add(entry.target.id); }
        else { visible.delete(entry.target.id); }
      });
      setCurrent();
    }, { rootMargin: '-56px 0px -65% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* --------------------------------- tabs --------------------------------- */

  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));

    var select = function (tab, moveFocus) {
      tabs.forEach(function (other) {
        var selected = other === tab;
        other.setAttribute('aria-selected', String(selected));
        other.tabIndex = selected ? 0 : -1;
        document.getElementById(other.getAttribute('aria-controls')).hidden = !selected;
      });
      if (moveFocus) { tab.focus(); }
    };

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { select(tab, false); });

      tab.addEventListener('keydown', function (event) {
        var offset = { ArrowRight: 1, ArrowLeft: -1, Home: -Infinity, End: Infinity }[event.key];
        if (offset === undefined) { return; }
        event.preventDefault();
        var next = offset === -Infinity ? 0
                 : offset === Infinity ? tabs.length - 1
                 : (index + offset + tabs.length) % tabs.length;
        select(tabs[next], true);
      });
    });
  });

  /* ------------------------------- lightbox ------------------------------- */

  var lightbox = document.getElementById('lightbox');

  if (lightbox) {
    var lightboxImg = lightbox.querySelector('.lightbox-img');
    var lastFocused = null;

    var close = function () {
      lightbox.hidden = true;
      lightboxImg.src = '';
      document.body.style.removeProperty('overflow');
      if (lastFocused) { lastFocused.focus({ preventScroll: true }); }
    };

    document.querySelectorAll('.figure img').forEach(function (img) {
      img.addEventListener('click', function () {
        lastFocused = document.activeElement;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        lightbox.querySelector('.lightbox-close').focus({ preventScroll: true });
      });
    });

    lightbox.addEventListener('click', close);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !lightbox.hidden) { close(); }
    });
  }

  /* ------------------------------ copy button ----------------------------- */

  document.querySelectorAll('[data-copy-target]').forEach(function (button) {
    var source = document.getElementById(button.dataset.copyTarget);
    if (!source) { return; }

    button.addEventListener('click', function () {
      var done = function (ok) {
        button.textContent = ok ? 'Copied' : 'Selected';
        button.classList.toggle('is-copied', ok);
        setTimeout(function () {
          button.textContent = 'Copy';
          button.classList.remove('is-copied');
        }, 1800);
      };

      if (navigator.clipboard) {
        navigator.clipboard.writeText(source.innerText).then(
          function () { done(true); },
          function () { done(false); }
        );
      } else {
        // Selecting the text is the best fallback on browsers without the API.
        var range = document.createRange();
        range.selectNodeContents(source);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        done(false);
      }
    });
  });
}());
