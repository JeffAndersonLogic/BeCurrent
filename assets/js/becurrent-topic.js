'use strict';
/**
 * The topic page's browser script (scripts/lib/topic-page.js draws the page).
 *
 * Four jobs, and none of them sends anything anywhere:
 *   1. save every answer on this device as it is typed, under the keys the page
 *      names in its data attributes (the same keys the page it replaces used);
 *   2. open and close the module pop-outs and the concept-card projector, only
 *      through bcOpenModal / bcCloseModal;
 *   3. the practice sort and the confidence scale;
 *   4. Gather All My Work, through the shared record grammar in
 *      assets/js/video-first-record.js (generated from
 *      scripts/lib/canvas-record-block.js). This file never writes a #BHV line itself.
 *
 * Without this script the page still works as a long read: every module panel is
 * visible in order, and only the pop-out behaviour is lost.
 */
(function () {
  var body = document.body;
  if (!body || !body.classList.contains('bt')) return;
  document.documentElement.classList.add('bt-js');

  var byId = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // ── Storage ────────────────────────────────────────────────────────────────
  var prefix = body.dataset.prefix;
  var textKey = body.dataset.textKey || 'text-{slot}';
  var sortKey = body.dataset.sortKey || 'sort-{n}';
  var storage = {
    get: function (key) { try { return localStorage.getItem(prefix + key); } catch (_) { return null; } },
    put: function (key, value) {
      try { localStorage.setItem(prefix + key, value); return true; } catch (_) {
        var warning = byId('storage-warning');
        if (!warning) {
          warning = document.createElement('p');
          warning.id = 'storage-warning';
          warning.className = 'bt-warn';
          byId('modules').querySelector('.bt-wrap').prepend(warning);
        }
        warning.textContent = 'This browser is not saving. Keep this tab open and gather your work into Canvas before you leave.';
        return false;
      }
    }
  };

  var slots = all('[data-capture="text"]');
  var sorts = all('[data-sort]');
  var confButtons = all('[data-conf]');
  var editVersion = 0;

  function markEdited() {
    editVersion++;
    var preview = byId('copy-preview'), status = byId('copy-status');
    if (preview && preview.value) {
      preview.dataset.stale = 'true';
      if (status) {
        status.classList.add('bt-error');
        status.textContent = 'Your work changed after you gathered it. Choose Gather All My Work again before pasting into Canvas.';
      }
    }
  }

  // Under each answer: a word count, and "Saved on this device" once the browser
  // has really kept it. Both are for the student's eye only (aria-hidden).
  function drawAnswerMeta(el, saved) {
    var n = (el.value.trim().match(/\S+/g) || []).length;
    var wc = document.querySelector('[data-wc="' + el.dataset.slot + '"]');
    if (wc) wc.textContent = n ? n + (n === 1 ? ' word' : ' words') : 'No words yet';
    var mark = document.querySelector('[data-saved="' + el.dataset.slot + '"]');
    if (mark) mark.hidden = !(saved && el.value.trim());
  }
  slots.forEach(function (el) {
    var key = textKey.replace('{slot}', el.dataset.slot);
    el.value = storage.get(key) || '';
    drawAnswerMeta(el, !!el.value);
    el.addEventListener('input', function () { drawAnswerMeta(el, storage.put(key, el.value)); markEdited(); updateProgress(); });
  });
  sorts.forEach(function (el) {
    var key = sortKey.replace('{n}', el.dataset.sort);
    el.value = storage.get(key) || '';
    el.addEventListener('change', function () {
      storage.put(key, el.value); markEdited(); updateProgress();
      var fb = document.querySelector('[data-sort-feedback="' + el.dataset.sort + '"]');
      if (fb) fb.hidden = true;
    });
  });

  // ── Confidence ─────────────────────────────────────────────────────────────
  var CONF_WORDS = { 1: 'Lost', 2: 'Shaky', 3: 'Getting it', 4: 'Solid', 5: 'Could teach it' };
  function confidence() { var v = storage.get('confidence') || ''; return /^[1-5]$/.test(v) ? v : ''; }
  function drawConfidence() {
    var v = confidence();
    confButtons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.conf === v ? 'true' : 'false'); });
  }
  confButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      storage.put('confidence', confidence() === b.dataset.conf ? '' : b.dataset.conf);
      drawConfidence(); markEdited();
    });
  });
  drawConfidence();

  // ── Progress ───────────────────────────────────────────────────────────────
  function parts() {
    var list = [];
    all('[data-capture]').forEach(function (el) {
      if (el.dataset.capture === 'sort') {
        var picks = all('[data-sort]', el);
        // An optional sort is never on the to-do list.
        if (el.dataset.optional === 'true') return;
        list.push({ label: 'Practice sort', started: picks.some(function (s) { return s.value; }),
          ready: picks.every(function (s) { return s.value; }), target: picks.filter(function (s) { return !s.value; })[0] || picks[0] });
      } else {
        list.push({ label: el.dataset.label, started: !!el.value.trim(), ready: !!el.value.trim(), target: el });
      }
    });
    return list;
  }
  function goTo(target) {
    var panel = target.closest('[data-module-panel]');
    if (panel) openPanel(panel.id);
    setTimeout(function () { target.focus(); }, 30);
  }
  function linkTo(item) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'bt-link';
    b.dataset.state = item.ready ? 'done' : item.started ? 'started' : 'todo';
    b.textContent = item.label + ': ' + (item.ready ? 'answered' : item.started ? 'started' : 'not started');
    b.addEventListener('click', function () { goTo(item.target); });
    return b;
  }
  function updateProgress() {
    var list = parts();
    var done = list.filter(function (p) { return p.ready; }).length;
    all('[data-work-progress]').forEach(function (el) { el.textContent = done + ' of ' + list.length + ' parts answered'; });
    var checklist = byId('work-checklist');
    if (checklist) {
      checklist.replaceChildren();
      list.forEach(function (p) { var li = document.createElement('li'); li.append(linkTo(p)); checklist.append(li); });
    }
    all('[data-module-status]').forEach(function (el) {
      var mine = slots.filter(function (s) { return s.dataset.module === el.dataset.moduleStatus; });
      var answered = mine.filter(function (s) { return s.value.trim(); }).length;
      el.textContent = answered + ' of ' + mine.length + ' answered';
      // The meter on the module's tile, and the tile marked done when it is.
      var meter = document.querySelector('[data-module-meter="' + el.dataset.moduleStatus + '"]');
      if (meter) meter.style.width = (mine.length ? Math.round(answered / mine.length * 100) : 0) + '%';
      var tile = el.closest('.bt-mod');
      if (tile) tile.classList.toggle('bt-done', mine.length > 0 && answered === mine.length);
    });
  }
  updateProgress();

  // ── The practice sort ──────────────────────────────────────────────────────
  var check = byId('check-sort');
  if (check) check.addEventListener('click', function () {
    var correct = 0;
    sorts.forEach(function (el) {
      var right = el.value === el.dataset.correct;
      if (right) correct++;
      var fb = document.querySelector('[data-sort-feedback="' + el.dataset.sort + '"]');
      if (fb) {
        fb.hidden = false;
        fb.textContent = (el.closest('[data-suggested="true"]')
          ? (el.value ? 'Sample: ' + el.dataset.correct + '. ' : 'Choose one first. ')
          : (right ? 'Correct. ' : el.value ? 'Try again. ' : 'Choose an answer. ')) + (el.dataset.explanation || '');
        el.setAttribute('aria-describedby', fb.id);
      }
    });
    var status = byId('sort-status');
    var suggested = sorts.length && sorts[0].closest('[data-suggested="true"]');
    if (status) status.textContent = suggested
      ? 'These are sample workflows, not a score. Compare who is responsible, who checks, and what could go wrong.'
      : correct + ' of ' + sorts.length + ' correct. ' + (correct === sorts.length ? 'You have it.' : 'Use the reading, then try again. This is practice, not a grade.');
  });

  // ── Modals ─────────────────────────────────────────────────────────────────
  //
  // The same focus contract as assets/js/becurrent-week-renderer-v1.js, and the
  // same two guards: bcOpenModal is idempotent per element (the projector arrows
  // call it again on an open dialog), and the scroll lock lifts on "no visible
  // dialog", never on "empty stack". docs/claude/accessibility-and-modals.md has the
  // bug each guard exists for. validate.js checks both guards in this file too.
  var BCModalStack = [];
  var BC_FOCUSABLE = ['a[href]', 'button:not([disabled])', 'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])', 'textarea:not([disabled])', '[tabindex]:not([tabindex="-1"])'].join(',');

  function bcFocusable(root) {
    return all(BC_FOCUSABLE, root).filter(function (el) { return el.getClientRects().length > 0; });
  }

  function bcTrapTab(event) {
    if (event.key !== 'Tab' || !BCModalStack.length) return;
    var top = BCModalStack[BCModalStack.length - 1].el;
    var items = bcFocusable(top);
    if (!items.length) { event.preventDefault(); top.focus(); return; }
    var first = items[0], last = items[items.length - 1], active = document.activeElement;
    var outside = !top.contains(active);
    if (event.shiftKey && (active === first || outside)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (active === last || outside)) { event.preventDefault(); first.focus(); }
  }

  function bcOpenModal(modalId, labelId) {
    var el = byId(modalId);
    if (!el) return;
    if (!BCModalStack.some(item => item.el === el)) {
      BCModalStack.push({ el: el, launcher: document.activeElement });
    }
    el.setAttribute('aria-modal', 'true');
    if (labelId && byId(labelId)) el.setAttribute('aria-labelledby', labelId);
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    if (BCModalStack.length === 1) {
      document.addEventListener('keydown', bcTrapTab, true);
      document.body.style.overflow = 'hidden';
    }
    setTimeout(function () { if (el.classList.contains('show') && !el.contains(document.activeElement)) el.focus(); }, 0);
  }

  function bcCloseModal(modalId) {
    var el = byId(modalId);
    if (!el) return;
    var entry = null;
    for (var i = BCModalStack.length - 1; i >= 0; i--) {
      var item = BCModalStack[i];
      BCModalStack.splice(i, 1);
      item.el.classList.remove('show');
      item.el.removeAttribute('aria-modal');
      if (item.el === el) { entry = item; break; }
    }
    for (var j = BCModalStack.length - 1; j >= 0; j--) {
      if (BCModalStack[j].el === el) BCModalStack.splice(j, 1);
    }
    if (!BCModalStack.some(item => item.el.classList.contains('show'))) {
      BCModalStack.length = 0;
      document.removeEventListener('keydown', bcTrapTab, true);
      document.body.style.overflow = '';
    }
    var launcher = entry && entry.launcher;
    if (launcher && launcher.focus && launcher.getClientRects().length) launcher.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && BCModalStack.length) bcCloseModal(BCModalStack[BCModalStack.length - 1].el.id);
  });

  // Panels are plain sections until this script runs, so the page reads top to
  // bottom without it. Here they become dialogs.
  all('.bt-panel').forEach(function (p) {
    p.setAttribute('role', 'dialog');
    p.hidden = false;
    p.addEventListener('click', function (e) { if (e.target === p) bcCloseModal(p.id); });
  });
  // The red line under a module's header: how far through the module you are.
  function drawReadbar(panel) {
    var d = panel.querySelector('.bt-dialog'), bar = panel.querySelector('[data-readbar]');
    if (!d || !bar) return;
    var max = d.scrollHeight - d.clientHeight;
    bar.style.width = (max > 0 ? Math.min(100, Math.round(d.scrollTop / max * 100)) : 100) + '%';
  }
  all('[data-module-panel]').forEach(function (p) {
    var d = p.querySelector('.bt-dialog');
    if (d) d.addEventListener('scroll', function () { drawReadbar(p); }, { passive: true });
  });
  function openPanel(id) {
    var el = byId(id);
    if (!el) return;
    el.classList.add('show');
    bcOpenModal(id, id + '-title');
    var scroller = el.querySelector('.bt-dialog');
    if (scroller) scroller.scrollTop = 0;
    drawReadbar(el);
  }
  all('[data-open]').forEach(function (b) { b.addEventListener('click', function () { openPanel(b.dataset.open); }); });
  all('[data-close]').forEach(function (b) { b.addEventListener('click', function () { bcCloseModal(b.dataset.close); }); });
  // The hero's quick buttons open a module without being its card.
  all('[data-go]').forEach(function (b) { b.addEventListener('click', function () { openPanel(b.dataset.go); }); });

  // ── Module to module ───────────────────────────────────────────────────────
  //
  // The arrows, the dots and the Previous / Next bar inside a module. Moving is a
  // close and an open through the same two functions, never a class swap, and the
  // new module's card becomes its launcher, so Close returns focus to the card of
  // the module the student was last in.
  function stepTo(id) {
    var top = BCModalStack.length ? BCModalStack[BCModalStack.length - 1].el : null;
    if (top && top.id === id) return;
    if (top) bcCloseModal(top.id);
    var card = document.querySelector('[data-open="' + id + '"]');
    if (card) card.focus({ preventScroll: true });
    openPanel(id);
  }
  all('[data-goto]').forEach(function (b) { b.addEventListener('click', function () { stepTo(b.dataset.goto); }); });
  document.addEventListener('keydown', function (e) {
    if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var top = BCModalStack.length ? BCModalStack[BCModalStack.length - 1].el : null;
    if (!top || !top.hasAttribute('data-module-panel') || !top.classList.contains('show')) return;
    // Arrow keys still move the caret in an answer and change a sort choice.
    if (e.target && e.target.closest && e.target.closest('textarea, input, select, [contenteditable]')) return;
    var step = top.querySelector('.bt-arrow-' + (e.key === 'ArrowRight' ? 'next' : 'prev'));
    if (step) { e.preventDefault(); stepTo(step.dataset.goto); }
  });

  // ── The concept-card projector ─────────────────────────────────────────────
  var slides = all('[data-slide]');
  var slide = 0;
  function drawSlide() {
    slides.forEach(function (s, i) { s.hidden = i !== slide; });
    var count = byId('proj-count');
    if (count) count.textContent = 'Card ' + (slide + 1) + ' of ' + slides.length;
    var prev = byId('proj-prev'), next = byId('proj-next');
    if (prev) prev.disabled = slide === 0;
    if (next) next.disabled = slide === slides.length - 1;
  }
  function showSlide(i) {
    slide = Math.max(0, Math.min(slides.length - 1, i));
    drawSlide();
    var proj = byId('proj');
    if (!proj.classList.contains('show')) openPanel('proj');
  }
  all('[data-card]').forEach(function (b) { b.addEventListener('click', function () { showSlide(Number(b.dataset.card)); }); });
  if (byId('proj-prev')) byId('proj-prev').addEventListener('click', function () { showSlide(slide - 1); });
  if (byId('proj-next')) byId('proj-next').addEventListener('click', function () { showSlide(slide + 1); });
  document.addEventListener('keydown', function (e) {
    var proj = byId('proj');
    if (!proj || !proj.classList.contains('show')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); showSlide(slide + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); showSlide(slide - 1); }
  });
  if (slides.length) drawSlide();

  // ── Gather All My Work ─────────────────────────────────────────────────────
  //
  // One record per question and one for the practice sort, in module order (the
  // order the student met them). Labels, IDs and prompts come from the page, which
  // took them from the content file, so a topic that replaces an older page files
  // the same slots under the same names. Confidence sits ABOVE "My response:",
  // because everything below that marker is hashed against the footer.
  function confidencePhrase(v) { return v ? v + ' of 5, ' + CONF_WORDS[v] : 'not rated'; }
  function records() {
    var out = [], ord = 1, conf = confidence();
    all('[data-capture]').forEach(function (el) {
      if (el.dataset.capture === 'sort') {
        var picks = all('[data-sort]', el);
        // An optional sort is filed only if the student tried it.
        if (el.dataset.optional === 'true' && !picks.some(function (s) { return s.value; })) return;
        out.push({ ord: String(ord++).padStart(2, '0'), id: body.dataset.sortSlot, label: body.dataset.sortLabel,
          prompt: body.dataset.sortPrompt || '', confidence: '',
          text: picks.some(function (s) { return s.value; })
            ? picks.map(function (s) { return s.dataset.prompt + ': ' + (s.value || '(not selected)'); }).join('\n') : '' });
      } else {
        var withConf = el.dataset.confidence === 'checkpoint';
        out.push({ ord: String(ord++).padStart(2, '0'), id: el.dataset.slot, label: el.dataset.label,
          prompt: el.dataset.prompt || '', text: el.value || '', confidence: withConf ? conf : '', showConf: withConf });
      }
    });
    return out;
  }
  function gather() {
    var recs = records();
    var heading = body.dataset.gatherHeading, title = body.dataset.topicTitle;
    var manifest = bcRecordManifest(recs, { topic: body.dataset.lesson, expected: recs.length, isoStamp: new Date().toISOString() });
    var html = '<h1>' + bcEsc(heading) + '</h1><p>' + bcEsc(title) + '</p>' + recs.map(function (r) {
      return '<h2>' + bcEsc(r.label) + '</h2>' + (r.showConf ? '<p>Confidence: ' + bcEsc(confidencePhrase(r.confidence)) + '</p>' : '')
        + '<p>Prompt: ' + bcEsc(r.prompt) + '</p><p>My response:</p>' + bcParagraphsHtml(r.text, '');
    }).join('') + bcRecordFooterHtml(manifest);
    var plain = heading + '\n' + title + '\n\n' + recs.map(function (r) {
      return r.label + '\n' + (r.showConf ? 'Confidence: ' + confidencePhrase(r.confidence) + '\n' : '')
        + 'Prompt: ' + r.prompt + '\nMy response:\n' + r.text;
    }).join('\n\n') + '\n\n' + manifest.join('\n');
    return { html: html, plain: plain };
  }
  function showStatus(message, isError) {
    var status = byId('copy-status');
    if (!status) return;
    status.classList.toggle('bt-error', !!isError);
    status.replaceChildren(document.createTextNode(message));
    var missing = parts().filter(function (p) { return !p.ready; });
    if (missing.length) {
      status.append(document.createTextNode(' Still to do:'));
      var ul = document.createElement('ul');
      missing.forEach(function (p) { var li = document.createElement('li'); li.append(linkTo(p)); ul.append(li); });
      status.append(ul);
    } else {
      status.append(document.createTextNode(' Every part has an answer. Read it over before you submit.'));
    }
    status.append(document.createTextNode(' Paste into today\'s Canvas Text Entry assignment and submit there. BeCurrent does not submit for you.'));
  }
  function freshPreview() {
    var payload = gather(), preview = byId('copy-preview');
    preview.value = payload.plain;
    preview.hidden = false;
    if (byId('copy-preview-label')) byId('copy-preview-label').hidden = false;
    preview.dataset.stale = 'false';
    return payload;
  }
  var gatherBtn = byId('gather-work');
  if (gatherBtn) gatherBtn.addEventListener('click', function () {
    var version = editVersion, payload = freshPreview(), preview = byId('copy-preview');
    var done = function (copied) {
      showStatus(copied ? 'Copied your latest work.' : 'Copying is blocked here. Use Select all, then copy from the box below.', !copied);
      if (version !== editVersion) { preview.dataset.stale = 'true'; showStatus('Your work changed while copying. Gather again before pasting.', true); }
      if (!copied) { preview.focus(); preview.select(); }
    };
    try {
      if (navigator.clipboard && navigator.clipboard.write && window.ClipboardItem) {
        navigator.clipboard.write([new ClipboardItem({
          'text/html': new Blob([payload.html], { type: 'text/html' }),
          'text/plain': new Blob([payload.plain], { type: 'text/plain' })
        })]).then(function () { done(true); }, function () { done(false); });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload.plain).then(function () { done(true); }, function () { done(false); });
      } else done(false);
    } catch (_) { done(false); }
  });
  // ── MagicSchool message ────────────────────────────────────────────────────
  //
  // Jeff, 2026-12-17: the student's own answers may go to the MagicSchool chat by
  // the student's own paste, the one route besides Canvas. This builds plain text
  // only: the starter word, the topic, and each answered question with its prompt.
  // It is never a Canvas record (no footer, no response IDs, no confidence), and it
  // sends nothing: it copies, and the student decides whether to paste.
  function magicSchoolMessage(btn) {
    var parts = [];
    (btn.dataset.msSlots || '').split(' ').forEach(function (slot) {
      var el = slot && document.querySelector('[data-capture="text"][data-slot="' + slot + '"]');
      if (el && el.value.trim()) parts.push(el.dataset.label + ': ' + el.dataset.prompt + '\nMy answer: ' + el.value.trim());
    });
    if (!parts.length) return '';
    var head = (btn.dataset.msStarter ? btn.dataset.msStarter + '\n\n' : '')
      + 'My work so far on ' + body.dataset.gatherHeading + ': ' + body.dataset.topicTitle;
    return head + '\n\n' + parts.join('\n\n');
  }
  all('[data-ms-build]').forEach(function (btn) {
    var box = btn.closest('.bt-msg');
    var status = box.querySelector('[data-ms-status]');
    var preview = box.querySelector('[data-ms-preview]');
    var label = box.querySelector('[data-ms-label]');
    btn.addEventListener('click', function () {
      var text = magicSchoolMessage(btn);
      if (!text) { status.textContent = 'Answer at least one question on this page first. The message is built from your own answers.'; return; }
      preview.value = text; preview.hidden = false; label.hidden = false;
      var done = function (copied) {
        status.textContent = copied
          ? 'Copied. Paste it into the MagicSchool chat as your first message. Your Canvas submission is still Gather All My Work.'
          : 'Copying is blocked here. Select the message below, copy it, then paste it into the chat.';
        if (!copied) { preview.focus(); preview.select(); }
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
        else done(false);
      } catch (_) { done(false); }
    });
  });

  var selectBtn = byId('select-work');
  if (selectBtn) selectBtn.addEventListener('click', function () {
    freshPreview();
    showStatus('Your latest work is selected. Copy it, then paste into Canvas.', false);
    var box = byId('copy-preview'); box.focus(); box.select();
  });
})();
