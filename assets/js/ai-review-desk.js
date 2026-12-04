/* BeCurrent | AI6 Exam Review Desk | the move tracker beside the MagicSchool chat.
 * Progress lives in this browser only (localStorage). Nothing is sent anywhere.
 */
(function () {
  'use strict';
  var KEY = 'becurrent-ai6-review-v1';
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: progress just will not persist */ } }

  var boxes = Array.prototype.slice.call(document.querySelectorAll('[data-box]'));
  var checks = Array.prototype.slice.call(document.querySelectorAll('[data-mission]'));
  var ring = document.querySelector('[data-ring]');
  var overall = document.querySelector('[data-overall]');
  var C = 2 * Math.PI * 52;

  function render() {
    var done = 0;
    boxes.forEach(function (box) {
      var code = box.getAttribute('data-box');
      var own = box.querySelectorAll('[data-mission]');
      var got = 0;
      Array.prototype.forEach.call(own, function (c) {
        var on = !!state[c.getAttribute('data-mission')];
        c.checked = on;
        c.closest('.rd-mission').classList.toggle('rd-got', on);
        if (on) got++;
      });
      done += got;
      var count = box.querySelector('[data-count="' + code + '"]');
      if (count) count.textContent = got + ' of ' + own.length + (got === own.length ? ' · earned' : '');
      var bar = box.querySelector('[data-bar="' + code + '"]');
      if (bar) bar.style.width = (own.length ? 100 * got / own.length : 0) + '%';
      box.classList.toggle('rd-done', got === own.length && own.length > 0);
    });
    if (overall) overall.textContent = done;
    if (ring) {
      ring.style.strokeDasharray = C.toFixed(1);
      ring.style.strokeDashoffset = (C * (1 - (checks.length ? done / checks.length : 0))).toFixed(1);
    }
    var label = document.querySelector('.rd-ring');
    if (label) label.setAttribute('aria-label', 'Overall progress: ' + done + ' of ' + checks.length + ' moves done');
  }

  checks.forEach(function (c) {
    c.addEventListener('change', function () {
      var id = c.getAttribute('data-mission');
      if (c.checked) state[id] = 1; else delete state[id];
      save();
      render();
    });
  });

  var reset = document.querySelector('[data-reset]');
  if (reset) reset.addEventListener('click', function () {
    if (!window.confirm('Clear all your checks on this device?')) return;
    state = {};
    save();
    render();
  });

  render();
}());
