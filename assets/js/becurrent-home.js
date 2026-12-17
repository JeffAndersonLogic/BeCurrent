'use strict';
/**
 * The front door's "Today in class" band (scripts/lib/front-door.js draws it).
 *
 * Reads the class schedule (assets/data/announcements-schedule.js), which is the
 * one source of truth for what happens on each date. It never guesses: on a day
 * with no scheduled class it says so and names the next scheduled class, if the
 * schedule has one. The date is today's in the school's time zone, the same one
 * daily-news-hydrate.js uses for the class notice.
 *
 * Also shows only the Current Wire slots the headline script actually filled.
 * Nothing here sends anything anywhere.
 */
(function () {
  var ZONE = 'America/Indiana/Indianapolis';
  var schedule = window.BECURRENT_SCHEDULE || {};
  var days = (schedule.days || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var q = function (sel) { return document.querySelector(sel); };

  function todayIso() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  function longDate(iso) {
    var p = iso.split('-').map(Number);
    return new Date(Date.UTC(p[0], p[1] - 1, p[2], 12)).toLocaleDateString('en-US',
      { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
  }
  function setText(sel, text) { var el = q(sel); if (el) el.textContent = text; }
  function drawPath(items) {
    var list = q('[data-today-path]');
    if (!list || !items.length) return;
    list.replaceChildren();
    var lunchDone = false;
    items.forEach(function (text) {
      if (!lunchDone && /^after lunch/i.test(text)) {
        var lunch = document.createElement('li');
        lunch.className = 'fd-lunch';
        lunch.textContent = 'Lunch';
        list.append(lunch);
        lunchDone = true;
      }
      var li = document.createElement('li');
      li.textContent = text;
      list.append(li);
    });
  }

  var today = todayIso();
  var day = days.filter(function (d) { return d.date === today; })[0];
  if (day) {
    setText('[data-today-label]', 'Today in class \u00b7 ' + longDate(today));
    setText('[data-today-title]', day.topicTitle || 'Today\u2019s class');
    setText('[data-today-note]', day.note || day.doNow || 'The TODAY board has the class plan and the Canvas assignment.');
    drawPath(day.agenda || []);
    // The class notice: daily-news-hydrate.js writes the words; show the line only
    // on a day whose schedule entry has its own announcement.
    var notice = q('[data-today-notice]');
    if (notice) notice.hidden = !day.homeAnnouncement;
    // A topic page link, when the schedule names one. Otherwise the board.
    if (day.href) {
      var link = q('[data-today-link]');
      if (link) { link.href = day.href; link.textContent = 'Open today\u2019s topic'; }
    }
  } else {
    var next = days.filter(function (d) { return d.date > today; })[0];
    // The default path describes a class day; there is none today.
    var pathBox = q('.fd-path');
    if (pathBox) pathBox.hidden = true;
    setText('[data-today-label]', 'No class today \u00b7 ' + longDate(today));
    if (next) {
      setText('[data-today-title]', 'Next class: ' + longDate(next.date));
      setText('[data-today-note]', next.topicTitle ? next.topicTitle + '.' : 'The TODAY board will have the plan.');
    } else {
      setText('[data-today-title]', 'No class is scheduled');
      setText('[data-today-note]', 'Earlier units stay open for review below. The Desk has today\u2019s reporting.');
    }
  }

  // The headline script fills wire slots in order and points each filled one at
  // its story in a new tab. Show those; an unfilled slot is only placeholder text.
  function showWire() {
    var shown = 0;
    document.querySelectorAll('[data-daily-wire]').forEach(function (a) {
      var filled = a.target === '_blank';
      a.parentElement.hidden = !filled;
      if (filled) shown++;
    });
    var wire = q('.fd-wire');
    if (wire) wire.hidden = shown === 0;
  }
  if (document.readyState === 'complete') showWire();
  else window.addEventListener('load', showWire);
})();
