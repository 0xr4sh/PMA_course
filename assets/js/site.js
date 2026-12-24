/* ==========================================================================
   Practical Malware Analysis · Field Course
   Client-side interactions: theme, sidebar, progress, reading outline,
   figure lightbox, code copy, local search. No external dependencies.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var COURSE = window.WKP_COURSE || { modules: [], chapters: [], totals: {} };
  var SEARCH_INDEX = Array.isArray(window.WKP_SEARCH_INDEX) ? window.WKP_SEARCH_INDEX : [];
  var PAGE = doc.body.getAttribute('data-page') || '';
  var ROOT_PREFIX = root.getAttribute('data-root') || '';
  var CHAPTERS = Array.isArray(COURSE.chapters) ? COURSE.chapters : [];
  var CHAPTER_IDS = CHAPTERS.map(function (c) { return c.id; });
  var CHAPTER_MAP = {};
  CHAPTERS.forEach(function (c) { CHAPTER_MAP[c.id] = c; });

  var KEY_THEME = 'wkp-theme';
  var KEY_PROGRESS = 'wkp-progress';
  var KEY_LAST = 'wkp-last';
  var KEY_LAST_PART = 'wkp-last-part';
  var KEY_SECTIONS = 'wkp-sections';
  var KEY_VIDEOS = 'wkp-videos';

  var ARROW_SVG = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 10h12M11.5 5.5 16 10l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function escapeRegExp(value) { return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function rawGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function rawSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }
  function rawRemove(key) {
    try { window.localStorage.removeItem(key); } catch (e) { /* storage unavailable */ }
  }
  function readJSON(key, fallback) {
    try {
      var value = window.localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }

  /* ------------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------------ */
  var toastEl = null;
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) {
      toastEl = doc.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      doc.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-visible'); }, 2100);
  }

  /* ------------------------------------------------------------------------
     Clipboard helper
     ------------------------------------------------------------------------ */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    var ta = doc.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;';
    doc.body.appendChild(ta);
    var ok = false;
    try {
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = doc.execCommand('copy');
    } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  /* ------------------------------------------------------------------------
     Theme — Editorial Paper / Crimson
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    var crimson = theme === 'crimson';
    root.setAttribute('data-theme', crimson ? 'crimson' : 'light');
    var btn = $('#theme-toggle');
    if (btn) {
      var label = crimson ? 'Switch to Editorial Paper light theme' : 'Switch to Crimson dark theme';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', crimson ? 'true' : 'false');
    }
    var meta = $('meta[name="theme-color"]');
    if (crimson) {
      if (!meta) {
        meta = doc.createElement('meta');
        meta.setAttribute('name', 'theme-color');
        doc.head.appendChild(meta);
      }
      meta.setAttribute('content', '#0c0809');
    } else if (meta) {
      meta.setAttribute('content', '#faf8f4');
    }
  }

  function initTheme() {
    // Migrate the retired 'dark' preference to the crimson theme.
    if (rawGet(KEY_THEME) === 'dark') rawSet(KEY_THEME, 'crimson');
    var booted = root.getAttribute('data-theme') === 'crimson' ? 'crimson' : 'light';
    applyTheme(booted);
    var btn = $('#theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'crimson' ? 'light' : 'crimson';
      rawSet(KEY_THEME, next);
      applyTheme(next);
      showToast(next === 'crimson' ? 'Crimson theme on' : 'Editorial Paper theme on');
    });
  }

  /* ------------------------------------------------------------------------
     Sidebar & accordion
     ------------------------------------------------------------------------ */
  function initSidebar() {
    var body = doc.body;
    var toggle = $('#menu-toggle');
    var backdrop = $('#sidebar-backdrop');
    var sidebar = $('#sidebar');
    if (!sidebar) return;

    function isMobile() { return window.matchMedia('(max-width: 1179.98px)').matches; }
    function setOpen(open) {
      body.classList.toggle('sidebar-open', open);
      if (toggle) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close curriculum' : 'Open curriculum');
      }
    }
    if (toggle) {
      toggle.addEventListener('click', function () {
        setOpen(!body.classList.contains('sidebar-open'));
      });
    }
    if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });

    // Accordion: opening one module folds the others, keeping the list short
    // on small screens and focused on desktop.
    $$('.nav-module', sidebar).forEach(function (mod) {
      var head = $('.nav-module-head', mod);
      if (head) head.setAttribute('aria-expanded', mod.classList.contains('is-open') ? 'true' : 'false');
    });
    $$('.nav-module-head', sidebar).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mod = btn.closest('.nav-module');
        if (!mod) return;
        var open = !mod.classList.contains('is-open');
        $$('.nav-module.is-open', sidebar).forEach(function (other) {
          if (other === mod) return;
          other.classList.remove('is-open');
          var otherHead = $('.nav-module-head', other);
          if (otherHead) otherHead.setAttribute('aria-expanded', 'false');
        });
        mod.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    if (PAGE === 'home' && !$('.nav-module.is-open', sidebar)) {
      var firstMod = $('.nav-module', sidebar);
      var firstHead = firstMod ? $('.nav-module-head', firstMod) : null;
      if (firstMod && firstHead) {
        firstMod.classList.add('is-open');
        firstHead.setAttribute('aria-expanded', 'true');
      }
    }

    $$('.nav-link', sidebar).forEach(function (link) {
      link.addEventListener('click', function () {
        if (isMobile()) setOpen(false);
      });
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('sidebar-open')) setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (!isMobile() && body.classList.contains('sidebar-open')) setOpen(false);
    });

    // Bring the active chapter into view inside the sidebar.
    var active = $('.nav-link.is-active', sidebar);
    var inner = $('.sidebar-inner', sidebar);
    if (active && inner) {
      var ar = active.getBoundingClientRect();
      var ir = inner.getBoundingClientRect();
      if (ar.top < ir.top + 90 || ar.bottom > ir.bottom - 30) {
        inner.scrollTop = Math.max(0, active.offsetTop - inner.clientHeight / 2);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Progress
     ------------------------------------------------------------------------ */
  var progress = readJSON(KEY_PROGRESS, {});
  if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = {};

  function isDone(id) { return progress[id] === true; }

  function saveProgress() {
    if (Object.keys(progress).length) writeJSON(KEY_PROGRESS, progress);
    else rawRemove(KEY_PROGRESS);
  }

  function doneLabelFor(idleLabel) {
    var text = (idleLabel || '').toLowerCase();
    if (text.indexOf('section') !== -1) return 'Section read';
    if (text.indexOf('chapter') !== -1) return 'Chapter complete';
    if (text.indexOf('appendix') !== -1) return 'Appendix complete';
    if (text.indexOf('introduction') !== -1) return 'Introduction complete';
    if (text.indexOf('project') !== -1) return 'Project reviewed';
    if (text.indexOf('review') !== -1) return 'Reviewed';
    return 'Completed';
  }

  var sections = readJSON(KEY_SECTIONS, {});
  if (!sections || typeof sections !== 'object' || Array.isArray(sections)) sections = {};

  function isSectionRead(id) { return sections[id] === true; }

  function saveSections() {
    if (Object.keys(sections).length) writeJSON(KEY_SECTIONS, sections);
    else rawRemove(KEY_SECTIONS);
  }

  function updateSectionsUI() {
    $$('[data-section-complete]').forEach(function (btn) {
      var id = btn.getAttribute('data-section-complete');
      var done = isSectionRead(id);
      btn.classList.toggle('is-complete', done);
      btn.setAttribute('aria-pressed', done ? 'true' : 'false');
      var label = $('.complete-text', btn);
      if (label) {
        if (!btn.dataset.labelIdle) {
          btn.dataset.labelIdle = label.textContent.trim();
          btn.dataset.labelDone = doneLabelFor(btn.dataset.labelIdle);
        }
        label.textContent = done ? btn.dataset.labelDone : btn.dataset.labelIdle;
      }
    });
    var cards = $$('.part-card[data-part-state]');
    var readCount = 0;
    cards.forEach(function (card) {
      var done = isSectionRead(card.getAttribute('data-part-state'));
      card.classList.toggle('is-read', done);
      if (done) readCount += 1;
    });
    var total = cards.length;
    var text = $('#parts-progress-text');
    if (text && total) text.textContent = readCount + ' / ' + total + ' parts read';
    var bar = $('#parts-progress-bar');
    if (bar && total) bar.style.width = Math.round((readCount / total) * 100) + '%';
  }

  function updateContinue(doneCount, total, pct) {
    var countEl = $('#continue-count');
    if (!countEl) return; // not on the home page
    countEl.textContent = doneCount + ' / ' + total + ' complete';
    var bar = $('#continue-bar');
    if (bar) bar.style.width = pct + '%';

    var titleEl = $('#continue-title');
    var descEl = $('#continue-desc');
    var link = $('#continue-link');
    if (!titleEl || !descEl || !link) return;

    var firstIncomplete = CHAPTER_IDS.find(function (id) { return !isDone(id); });
    var last = rawGet(KEY_LAST);
    var target = null;
    var title = '';
    var desc = '';
    var label = '';

    function unitShort(ch) {
      return ch.short || ch.label || ch.title || ch.id;
    }
    function unitLabel(ch) {
      return ch.label || unitShort(ch);
    }
    function readingLabel(ch) {
      return ch.id === 'intro' ? unitLabel(ch) : unitLabel(ch) + ' · ' + ch.title;
    }

    var lastChapter = (last && last !== 'home' && CHAPTER_MAP[last] && !isDone(last)) ? CHAPTER_MAP[last] : null;
    var lastPart = null;
    if (lastChapter) {
      try {
        var lp = rawGet(KEY_LAST_PART) ? JSON.parse(rawGet(KEY_LAST_PART)) : null;
        if (lp && typeof lp === 'object' && lp.chapter === last && lp.file && lp.n) lastPart = lp;
      } catch (err) { lastPart = null; }
    }

    if (!firstIncomplete) {
      target = CHAPTER_MAP.ch01 || CHAPTERS[0];
      title = 'You have finished the full path';
      desc = 'Every unit is marked complete. Revisit any chapter or appendix, or use the curriculum below to review your progress.';
      label = 'Revisit Ch 01';
    } else if (lastChapter && lastPart) {
      // Resume the exact part that was open last, even when it belongs
      // to the first unit that is not yet marked complete.
      target = lastChapter;
      title = 'Pick up where you left off';
      desc = 'You were reading ' + lastPart.title + '. ' + unitLabel(target) +
        ' has ' + target.readMin + ' min of reading' + (target.figures ? ' and ' + target.figures + ' figures' : '') + '.';
      label = 'Continue Part ' + lastPart.n;
    } else if (lastChapter && last !== firstIncomplete) {
      target = lastChapter;
      title = 'Pick up where you left off';
      desc = 'You were reading ' + readingLabel(target) + '. ' +
        target.readMin + ' min read' + (target.figures ? ' \u00b7 ' + target.figures + ' figures' : '') + '.';
      label = 'Continue ' + unitShort(target);
    } else {
      target = CHAPTER_MAP[firstIncomplete];
      if (!target) return;
      if (target.id === 'intro' && !last) {
        title = 'Start with the introduction';
        desc = 'Begin with the incident that frames the book, then work through the primer before touching a sample.';
        label = 'Start Introduction';
      } else {
        title = 'Continue with ' + unitLabel(target);
        desc = 'Next up: ' + target.title + '. ' + target.readMin + ' min read' + (target.figures ? ' \u00b7 ' + target.figures + ' figures' : '') + '.';
        label = 'Continue ' + unitShort(target);
      }
    }

    titleEl.textContent = title;
    descEl.textContent = desc;
    link.setAttribute('href', ROOT_PREFIX + (lastPart ? lastPart.file : target.file));
    link.innerHTML = escapeHtml(label) + ' ' + ARROW_SVG;
  }

  function updateProgressUI() {
    var total = CHAPTER_IDS.length;
    var doneCount = CHAPTER_IDS.filter(isDone).length;
    var pct = total ? Math.round((doneCount / total) * 100) : 0;

    $$('[data-complete]').forEach(function (btn) {
      var id = btn.getAttribute('data-complete');
      var done = isDone(id);
      btn.classList.toggle('is-complete', done);
      btn.setAttribute('aria-pressed', done ? 'true' : 'false');
      var label = $('.complete-text', btn);
      if (label) {
        if (!btn.dataset.labelIdle) {
          btn.dataset.labelIdle = label.textContent.trim();
          btn.dataset.labelDone = doneLabelFor(btn.dataset.labelIdle);
        }
        label.textContent = done ? btn.dataset.labelDone : btn.dataset.labelIdle;
      }
    });

    $$('.nav-link[data-chapter]').forEach(function (link) {
      link.classList.toggle('is-done', isDone(link.getAttribute('data-chapter')));
    });
    $$('.chapter-row[data-chapter]').forEach(function (row) {
      row.classList.toggle('is-done', isDone(row.getAttribute('data-chapter')));
    });

    var ring = $('#sidebar-ring');
    if (ring) {
      ring.style.setProperty('--progress', String(pct));
      var ringLabel = $('#sidebar-ring-label');
      if (ringLabel) ringLabel.textContent = pct + '%';
    }
    var progressText = $('#sidebar-progress-text');
    if (progressText) progressText.textContent = doneCount + ' of ' + total + ' complete';
    var sidebarBar = $('#sidebar-bar');
    if (sidebarBar) sidebarBar.style.width = pct + '%';

    (COURSE.modules || []).forEach(function (mod) {
      var ids = Array.isArray(mod.chapters) ? mod.chapters : [];
      var done = ids.filter(isDone).length;
      var modPct = ids.length ? Math.round((done / ids.length) * 100) : 0;
      var countEl = $('[data-module-count="' + mod.id + '"]');
      if (countEl) countEl.textContent = done + ' / ' + ids.length;
      var pctEl = $('[data-module-pct="' + mod.id + '"]');
      if (pctEl) pctEl.textContent = modPct + '%';
      var barEl = $('[data-module-bar="' + mod.id + '"]');
      if (barEl) barEl.style.width = modPct + '%';
    });

    updateContinue(doneCount, total, pct);
  }

  function initProgress() {
    if (PAGE && PAGE !== 'home' && PAGE !== 'videos') {
      rawSet(KEY_LAST, PAGE);
      var partId = doc.body.getAttribute('data-part');
      if (partId) {
        // Remember the exact mini-chapter so the home Continue card can resume it.
        var lastFile = doc.body.getAttribute('data-last-file') || '';
        var lastTitle = doc.body.getAttribute('data-last-title') || '';
        var partMatch = /Part (\d+) of (\d+)/.exec(lastTitle);
        if (lastFile) {
          rawSet(KEY_LAST_PART, JSON.stringify({
            chapter: PAGE,
            file: lastFile,
            title: lastTitle,
            n: partMatch ? parseInt(partMatch[1], 10) : 0
          }));
        }
      }
    }

    doc.addEventListener('click', function (e) {
      var sectionBtn = e.target.closest('[data-section-complete]');
      if (sectionBtn) {
        var sid = sectionBtn.getAttribute('data-section-complete');
        if (!sid) return;
        var wasRead = isSectionRead(sid);
        if (wasRead) delete sections[sid];
        else sections[sid] = true;
        saveSections();
        updateSectionsUI();
        showToast(wasRead ? 'Marked as not read' : 'Section marked as read \u2014 saved in this browser');
        return;
      }
      var btn = e.target.closest('[data-complete]');
      if (!btn) return;
      var id = btn.getAttribute('data-complete');
      if (!id) return;
      var wasDone = isDone(id);
      if (wasDone) delete progress[id];
      else progress[id] = true;
      saveProgress();
      updateProgressUI();
      showToast(wasDone ? 'Marked as not complete' : 'Marked complete \u2014 saved in this browser');
    });

    var reset = $('#reset-progress');
    if (reset) {
      reset.addEventListener('click', function () {
        if (!Object.keys(progress).length && !Object.keys(sections).length && !rawGet(KEY_LAST) && !rawGet(KEY_LAST_PART)) {
          showToast('No saved progress to reset');
          return;
        }
        var ok = window.confirm('Clear all saved reading progress and your last visited position?');
        if (!ok) return;
        progress = {};
        sections = {};
        rawRemove(KEY_PROGRESS);
        rawRemove(KEY_SECTIONS);
        rawRemove(KEY_LAST);
        rawRemove(KEY_LAST_PART);
        updateProgressUI();
        updateSectionsUI();
        showToast('Reading progress cleared');
      });
    }

    updateProgressUI();
    updateSectionsUI();
  }

  /* ------------------------------------------------------------------------
     Reading progress bar & on-page outline
     ------------------------------------------------------------------------ */
  function initReadingProgress() {
    var bar = $('#read-progress span');
    var tocLinks = $$('[data-toc-target]');
    if (!bar && !tocLinks.length) return;

    var article = $('#article-body');
    var tocInner = $('.toc-inner');
    var tocBar = $('#toc-bar');
    var tocPct = $('#toc-percent');
    var headings = tocLinks.map(function (a) {
      return { link: a, el: doc.getElementById(a.getAttribute('data-toc-target')) };
    }).filter(function (h) { return h.el; });
    var lastActive = -2;
    var ticking = false;

    function update() {
      ticking = false;
      var scrollTop = window.scrollY || root.scrollTop || 0;
      var max = Math.max(1, root.scrollHeight - window.innerHeight);
      if (bar) bar.style.width = Math.min(100, Math.max(0, (scrollTop / max) * 100)).toFixed(2) + '%';

      if (article && (tocBar || tocPct)) {
        var rect = article.getBoundingClientRect();
        var top = rect.top + scrollTop;
        var track = Math.max(1, rect.height - window.innerHeight * 0.35);
        var visible = scrollTop + window.innerHeight * 0.3 - top;
        var pct = Math.min(100, Math.max(0, (visible / track) * 100));
        if (max - scrollTop < 4) pct = 100;
        if (tocBar) tocBar.style.width = pct.toFixed(1) + '%';
        if (tocPct) tocPct.textContent = Math.round(pct) + '%';
      }

      if (headings.length) {
        var offset = 118;
        var activeIdx = 0;
        for (var i = 0; i < headings.length; i++) {
          var r = headings[i].el.getBoundingClientRect();
          if (r.top - offset <= 0) activeIdx = i;
          else break;
        }
        if (activeIdx !== lastActive) {
          lastActive = activeIdx;
          headings.forEach(function (h, idx) { h.link.classList.toggle('is-active', idx === activeIdx); });
          var activeLink = headings[activeIdx].link;
          if (tocInner && activeLink && window.matchMedia('(min-width: 1360px)').matches) {
            var lr = activeLink.getBoundingClientRect();
            var tr = tocInner.getBoundingClientRect();
            if (lr.top < tr.top + 54 || lr.bottom > tr.bottom - 40) {
              var delta = lr.top - tr.top - tr.height / 2 + lr.height / 2;
              tocInner.scrollTop = tocInner.scrollTop + delta;
            }
          }
        }
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    tocLinks.forEach(function (a) {
      a.addEventListener('click', function () {
        var idx = headings.findIndex(function (h) { return h.link === a; });
        if (idx !== -1) {
          lastActive = -2; // force refresh once scroll settles
        }
      });
    });
    update();
  }

  /* ------------------------------------------------------------------------
     Code copy buttons
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    doc.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy]');
      if (!btn) return;
      var block = btn.closest('.code-block');
      var code = block ? block.querySelector('.code-pre code') : null;
      if (!code) return;
      var text = code.textContent;
      var label = $('.copy-label', btn);
      var idle = label ? label.textContent : 'Copy';
      copyText(text).then(function (ok) {
        if (!ok) { showToast('Could not access the clipboard'); return; }
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        if (btn._copyTimer) window.clearTimeout(btn._copyTimer);
        btn._copyTimer = window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.textContent = idle;
        }, 1700);
        showToast('Code copied to clipboard');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Figure lightbox
     ------------------------------------------------------------------------ */
  function initLightbox() {
    var lb = $('#lightbox');
    if (!lb) return;
    var img = $('#lightbox-img');
    var cap = $('#lightbox-caption');
    var closeBtn = $('.lightbox-close', lb);
    var lastFocus = null;

    function open(trigger) {
      lastFocus = trigger;
      var picture = trigger.querySelector('img');
      img.src = trigger.getAttribute('data-full') || (picture ? picture.getAttribute('src') : '');
      img.alt = trigger.getAttribute('data-caption') || (picture ? picture.getAttribute('alt') : 'Figure');
      img.classList.remove('is-zoomed');
      cap.textContent = trigger.getAttribute('data-caption') || '';
      lb.hidden = false;
      doc.body.classList.add('modal-open');
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      if (lb.hidden) return;
      lb.hidden = true;
      img.classList.remove('is-zoomed');
      img.removeAttribute('src');
      if (!doc.body.classList.contains('sidebar-open') && !$('.search-modal:not([hidden])') && !$('.video-modal:not([hidden])')) {
        doc.body.classList.remove('modal-open');
      }
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
      lastFocus = null;
    }

    doc.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-lightbox]');
      if (trigger) { e.preventDefault(); open(trigger); return; }
      if (lb.hidden) return;
      if (e.target.closest('[data-lightbox-close]')) { close(); return; }
      if (e.target === img) img.classList.toggle('is-zoomed');
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hidden) close();
    });
  }

  /* ------------------------------------------------------------------------
     Local search
     ------------------------------------------------------------------------ */
  function initSearch() {
    var modal = $('#search-modal');
    var input = $('#search-input');
    var resultsEl = $('#search-results');
    var statusEl = $('#search-status');
    if (!modal || !input || !resultsEl) return;

    var current = [];
    var activeIdx = -1;
    var lastFocus = null;
    var searchTimer = null;

    var defaultEntries = SEARCH_INDEX.filter(function (entry) {
      return entry.h === 'Unit overview';
    });

    var UNIT_TOTAL = CHAPTERS.length || 26;
    var NO_MATCH_EXAMPLES = '<code>strings</code>, <code>PE header</code>, <code>OllyDbg</code>, or <code>packer</code>';

    function unitShort(id) {
      var ch = CHAPTER_MAP[id];
      return ch && (ch.short || ch.label) ? (ch.short || ch.label) : String(id || '');
    }

    function tokenize(query) {
      return query.toLowerCase().split(/\s+/).filter(function (t) { return t.length > 0; }).slice(0, 8);
    }

    function highlight(text, tokens) {
      var safe = escapeHtml(text);
      if (!tokens.length) return safe;
      var prepared = tokens.map(function (t) { return escapeHtml(t); }).filter(Boolean)
        .sort(function (a, b) { return b.length - a.length; });
      if (!prepared.length) return safe;
      try {
        var re = new RegExp('(' + prepared.map(escapeRegExp).join('|') + ')', 'gi');
        return safe.replace(re, '<mark>$1</mark>');
      } catch (e) { return safe; }
    }

    function makeSnippet(entry, tokens) {
      var text = String(entry.t || '');
      if (!tokens.length) {
        return { lead: '', body: text.slice(0, 150) };
      }
      var lower = text.toLowerCase();
      var first = -1;
      tokens.forEach(function (tok) {
        var idx = lower.indexOf(tok);
        if (idx !== -1 && (first === -1 || idx < first)) first = idx;
      });
      if (first === -1) return { lead: '', body: text.slice(0, 170) };
      var start = Math.max(0, first - 68);
      var end = Math.min(text.length, first + 200);
      return {
        lead: start > 0 ? '\u2026' : '',
        body: (start > 0 ? ' ' : '') + text.slice(start, end) + (end < text.length ? '\u2026' : '')
      };
    }

    function renderList(list, tokens, query) {
      current = list;
      activeIdx = list.length ? 0 : -1;
      if (!list.length) {
        resultsEl.innerHTML = '<div class="search-empty"><strong>No results for \u201c' + escapeHtml(query) + '\u201d</strong>' +
          'Try another keyword, or browse by unit name. For example: ' + NO_MATCH_EXAMPLES + '.</div>';
        if (statusEl) statusEl.textContent = 'No matches found';
        return;
      }
      var html = list.map(function (entry, i) {
        var isVideo = entry.k === 'v';
        var short = entry.c ? unitShort(entry.c) : '';
        var meta, badge, title;
        if (isVideo) {
          badge = '\u25B6';
          meta = 'Video \u00b7 ' + (short ? short + ' \u00b7 ' + entry.ct : entry.ct);
          title = entry.h || entry.ct;
        } else {
          meta = short + ' \u00b7 ' + entry.ct;
          badge = short;
          title = entry.h || entry.ct;
          if (title === 'Unit overview') title = 'Unit overview \u2014 ' + entry.ct;
        }
        var snip = makeSnippet(entry, tokens);
        var href = ROOT_PREFIX + entry.u;
        return '<a class="search-result' + (isVideo ? ' search-result--video' : '') + '" id="search-opt-' + i + '" role="option" aria-selected="false" data-idx="' + i + '" href="' + escapeHtml(href) + '">' +
          '<span class="sr-mark" aria-hidden="true">' + escapeHtml(badge) + '</span>' +
          '<span class="sr-body">' +
          '<span class="sr-meta"><span class="sr-mod">' + highlight(meta, tokens) + '</span></span>' +
          '<span class="sr-title">' + highlight(title, tokens) + '</span>' +
          '<span class="sr-snippet">' + highlight(snip.lead + snip.body, tokens) + '</span>' +
          '</span></a>';
      }).join('');
      resultsEl.innerHTML = html;
      if (statusEl) {
        if (tokens.length) {
          statusEl.textContent = list.length + (list.length === 1 ? ' result' : ' results') + ' for \u201c' + query.trim() + '\u201d';
        } else {
          statusEl.textContent = 'Type to search across all ' + UNIT_TOTAL + ' units.';
        }
      }
      updateSelection();
    }

    function updateSelection() {
      var items = $$('.search-result', resultsEl);
      items.forEach(function (el, i) {
        var selected = i === activeIdx;
        el.classList.toggle('is-selected', selected);
        el.setAttribute('aria-selected', selected ? 'true' : 'false');
        if (selected) {
          var r = el.getBoundingClientRect();
          var pr = resultsEl.getBoundingClientRect();
          if (r.top < pr.top + 4) resultsEl.scrollTop -= (pr.top + 4 - r.top);
          else if (r.bottom > pr.bottom - 4) resultsEl.scrollTop += (r.bottom - pr.bottom + 4);
        }
      });
      if (activeIdx >= 0) input.setAttribute('aria-activedescendant', 'search-opt-' + activeIdx);
      else input.removeAttribute('aria-activedescendant');
    }

    function runSearch() {
      var query = input.value || '';
      var tokens = tokenize(query);
      if (!tokens.length) { renderList(defaultEntries, [], ''); return; }
      var phrase = query.trim().toLowerCase();
      var scored = [];
      for (var i = 0; i < SEARCH_INDEX.length; i++) {
        var entry = SEARCH_INDEX[i];
        var title = String(entry.h || '').toLowerCase();
        var chapterTitle = String(entry.ct || '').toLowerCase();
        var text = String(entry.t || '').toLowerCase();
        var titleLoose = title.replace(/-/g, '');
        var chapterLoose = chapterTitle.replace(/-/g, '');
        var textLoose = text.replace(/-/g, '');
        var score = 0;
        var matchedAll = true;
        for (var t = 0; t < tokens.length; t++) {
          var tok = tokens[t];
          var tokLoose = tok.replace(/-/g, '');
          var titleAt = title.indexOf(tok) !== -1 ? title.indexOf(tok) : titleLoose.indexOf(tokLoose);
          var chapterAt = chapterTitle.indexOf(tok) !== -1 ? chapterTitle.indexOf(tok) : chapterLoose.indexOf(tokLoose);
          var textAt = text.indexOf(tok) !== -1 ? text.indexOf(tok) : textLoose.indexOf(tokLoose);
          var hit = 0;
          if (titleAt !== -1) hit += 12 + (titleAt === 0 ? 4 : 0);
          else if (chapterAt !== -1) hit += 7;
          if (textAt !== -1) {
            hit += 3;
            if (textAt < 240) hit += 1;
          }
          if (!hit) { matchedAll = false; break; }
          score += hit;
        }
        if (!matchedAll) continue;
        if (title.indexOf(phrase) !== -1) score += 8;
        if (text.indexOf(phrase) !== -1) score += 5;
        scored.push({ entry: entry, score: score, order: i });
      }
      scored.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
      var list = scored.slice(0, 40).map(function (s) { return s.entry; });
      renderList(list, tokens, query);
    }

    function open() {
      lastFocus = doc.activeElement;
      modal.hidden = false;
      doc.body.classList.add('modal-open');
      input.value = '';
      renderList(defaultEntries, [], '');
      window.setTimeout(function () { input.focus(); }, 0);
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      if (!doc.body.classList.contains('sidebar-open') && !$('.lightbox:not([hidden])') && !$('.video-modal:not([hidden])')) {
        doc.body.classList.remove('modal-open');
      }
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
      lastFocus = null;
    }

    function move(step) {
      if (!current.length) return;
      activeIdx = (activeIdx + step + current.length) % current.length;
      updateSelection();
    }

    function go() {
      var entry = current[activeIdx];
      if (!entry) return;
      window.location.href = ROOT_PREFIX + entry.u;
    }

    $$('[data-search-open]').forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); open(); });
    });
    doc.addEventListener('click', function (e) {
      if (e.target.closest('[data-search-close]')) close();
    });

    input.addEventListener('input', function () {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(runSearch, 55);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); go(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    // Keep keyboard navigation working if focus moves off the input.
    modal.addEventListener('keydown', function (e) {
      if (e.target === input) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); go(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });

    doc.addEventListener('keydown', function (e) {
      var key = (e.key || '').toLowerCase();
      if ((e.ctrlKey || e.metaKey) && key === 'k') {
        e.preventDefault();
        if (modal.hidden) open();
        else { input.focus(); input.select(); }
        return;
      }
      if (key === '/' && modal.hidden && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var target = e.target;
        var tag = target && target.tagName ? target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) return;
        e.preventDefault();
        open();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Video companion — player modal, watched state, library filters
     ------------------------------------------------------------------------ */
  function initVideos() {
    var modal = $('#video-modal');
    var player = $('#video-modal-player');
    var titleEl = $('#video-modal-title');
    var kickerEl = $('#video-modal-kicker');
    var summaryEl = $('#video-modal-summary');
    var ctxEl = $('#video-modal-context');
    var openEl = $('#video-modal-open');
    var modalWatch = $('#video-modal-watch');
    var closeBtn = modal ? $('.video-modal-close', modal) : null;
    var lastFocus = null;
    var currentNum = '';

    var watched = readJSON(KEY_VIDEOS, {});
    if (!watched || typeof watched !== 'object' || Array.isArray(watched)) watched = {};

    function isWatched(num) { return watched[num] === true; }

    function saveWatched() {
      if (Object.keys(watched).length) writeJSON(KEY_VIDEOS, watched);
      else rawRemove(KEY_VIDEOS);
    }

    function syncWatchButton(btn, num) {
      var on = isWatched(num);
      btn.classList.toggle('is-watched', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Watched — click to mark as not watched' : 'Mark as watched');
      btn.setAttribute('title', on ? 'Watched — click to clear' : 'Mark as watched');
      var label = $('.video-watch-label', btn);
      if (label) label.textContent = on ? 'Watched' : 'Mark watched';
    }

    function syncAll() {
      $$('[data-video-watch]').forEach(function (btn) {
        var num = btn.getAttribute('data-video-watch');
        if (num) syncWatchButton(btn, num);
      });
      $$('.video-card[data-video-num], .video-row[data-video-num]').forEach(function (card) {
        card.classList.toggle('is-watched', isWatched(card.getAttribute('data-video-num')));
      });
      var countEl = $('#video-watched-count');
      var barEl = $('#video-watched-bar');
      if (countEl) {
        var items = $$('.video-library [data-vl-item]');
        var n = items.filter(function (c) { return isWatched(c.getAttribute('data-video-num')); }).length;
        countEl.textContent = n + ' / ' + items.length + ' watched';
        if (barEl) barEl.style.width = (items.length ? Math.round((n / items.length) * 100) : 0) + '%';
      }
    }

    function setContext(label, href) {
      if (!ctxEl) return;
      ctxEl.textContent = '';
      if (!label) { ctxEl.hidden = true; return; }
      ctxEl.hidden = false;
      if (href) {
        ctxEl.appendChild(doc.createTextNode('In the course: '));
        var a = doc.createElement('a');
        a.href = ROOT_PREFIX + href;
        a.textContent = label;
        ctxEl.appendChild(a);
      } else if (label.indexOf('Beyond the book') === 0) {
        ctxEl.textContent = label;
      } else {
        ctxEl.appendChild(doc.createTextNode('In the course: '));
        var span = doc.createElement('span');
        span.textContent = label;
        ctxEl.appendChild(span);
      }
    }

    function openVideo(host, trigger) {
      if (!modal || !player) return;
      var src = host.getAttribute('data-video-src') || '';
      if (!src) return;
      lastFocus = trigger || doc.activeElement;
      currentNum = host.getAttribute('data-video-num') || '';
      if (kickerEl) kickerEl.textContent = host.getAttribute('data-video-meta') || 'TCM Security · Video companion';
      if (titleEl) titleEl.textContent = host.getAttribute('data-video-title') || 'Video';
      if (summaryEl) summaryEl.textContent = host.getAttribute('data-video-summary') || '';
      setContext(host.getAttribute('data-video-context') || '', host.getAttribute('data-video-context-href') || '');
      if (modalWatch) {
        modalWatch.setAttribute('data-video-watch', currentNum);
        if (currentNum) syncWatchButton(modalWatch, currentNum);
      }
      if (openEl) openEl.setAttribute('href', ROOT_PREFIX + src);
      player.src = ROOT_PREFIX + src;
      modal.hidden = false;
      doc.body.classList.add('modal-open');
      if (closeBtn) closeBtn.focus();
      try {
        var p = player.play();
        if (p && typeof p.catch === 'function') p.catch(function () { /* the user can press play */ });
      } catch (e) { /* the user can press play */ }
    }

    function closeVideo() {
      if (!modal || modal.hidden) return;
      try { player.pause(); } catch (e) { /* ignore */ }
      player.removeAttribute('src');
      try { player.load(); } catch (e) { /* ignore */ }
      modal.hidden = true;
      currentNum = '';
      if (!doc.body.classList.contains('sidebar-open') && !$('.search-modal:not([hidden])') && !$('.lightbox:not([hidden])')) {
        doc.body.classList.remove('modal-open');
      }
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
      lastFocus = null;
    }

    /* Library filters (videos.html only) */
    var lib = $('#video-library');
    var searchInput = $('#vl-search');
    var searchClear = $('#vl-search-clear');
    var hideWatched = $('#vl-hide-watched');
    var emptyEl = $('#vl-empty');
    var showingEl = $('#vl-showing');
    var clearBtn = $('#vl-clear');

    function applyFilters() {
      if (!lib) return;
      var raw = searchInput ? searchInput.value : '';
      var tokens = raw.trim().toLowerCase().split(/\s+/).filter(function (t) { return t.length > 0; });
      var hideW = !!(hideWatched && hideWatched.checked);
      var items = $$('[data-vl-item]', lib);
      var shown = 0;
      items.forEach(function (card) {
        var num = card.getAttribute('data-video-num') || '';
        var text = card.getAttribute('data-vl-text') || '';
        var ok = true;
        if (hideW && isWatched(num)) ok = false;
        if (ok) {
          for (var i = 0; i < tokens.length; i++) {
            if (text.indexOf(tokens[i]) === -1) { ok = false; break; }
          }
        }
        card.hidden = !ok;
        if (ok) shown++;
      });
      $$('[data-vl-group]', lib).forEach(function (group) {
        group.hidden = !group.querySelector('[data-vl-item]:not([hidden])');
      });
      $$('[data-vl-jump]').forEach(function (link) {
        var target = doc.getElementById(link.getAttribute('data-vl-jump'));
        link.hidden = !!(target && target.hidden);
      });
      if (emptyEl) emptyEl.hidden = shown > 0;
      if (showingEl) {
        showingEl.textContent = (!tokens.length && !hideW)
          ? 'Showing all ' + items.length
          : shown + ' of ' + items.length + ' shown';
      }
      if (searchClear) searchClear.hidden = !raw;
    }

    function markHashTarget() {
      $$('.video-card.is-target').forEach(function (el) { el.classList.remove('is-target'); });
      var id = (window.location.hash || '').replace(/^#/, '');
      if (!id || !lib) return;
      var target = doc.getElementById(id);
      if (target && target.hasAttribute('data-vl-item')) {
        target.classList.add('is-target');
        window.setTimeout(function () { target.classList.remove('is-target'); }, 2800);
      }
    }

    doc.addEventListener('click', function (e) {
      var openTrigger = e.target.closest('[data-video-open]');
      if (openTrigger) {
        var host = openTrigger.closest('[data-video-src]');
        if (host) { e.preventDefault(); openVideo(host, openTrigger); }
        return;
      }
      var watchBtn = e.target.closest('[data-video-watch]');
      if (watchBtn) {
        var num = watchBtn.getAttribute('data-video-watch');
        if (!num) return;
        if (isWatched(num)) delete watched[num];
        else watched[num] = true;
        saveWatched();
        syncAll();
        applyFilters();
        showToast(isWatched(num) ? 'Lesson ' + num + ' marked watched' : 'Lesson ' + num + ' marked unwatched');
        return;
      }
      if (modal && !modal.hidden && e.target.closest('[data-video-close]')) closeVideo();
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) { e.preventDefault(); closeVideo(); }
    });

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (searchClear) {
      searchClear.addEventListener('click', function () {
        if (searchInput) { searchInput.value = ''; applyFilters(); searchInput.focus(); }
      });
    }
    if (hideWatched) hideWatched.addEventListener('change', applyFilters);
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        if (hideWatched) hideWatched.checked = false;
        applyFilters();
        if (searchInput) searchInput.focus();
      });
    }
    window.addEventListener('hashchange', markHashTarget);

    syncAll();
    applyFilters();
    markHashTarget();
  }

  /* ------------------------------------------------------------------------
     Heading permalinks
     ------------------------------------------------------------------------ */
  function initHeadingAnchors() {
    doc.addEventListener('click', function (e) {
      var anchor = e.target.closest('.heading-anchor');
      if (!anchor) return;
      var href = anchor.getAttribute('href') || '';
      var url = window.location.href.split('#')[0] + href;
      copyText(url).then(function (ok) {
        showToast(ok ? 'Section link copied to clipboard' : 'Section link: ' + url);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    initTheme();
    initSidebar();
    initProgress();
    initReadingProgress();
    initLightbox();
    initVideos();
    initSearch();
    initCopyButtons();
    initHeadingAnchors();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
