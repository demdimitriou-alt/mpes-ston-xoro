(function () {
  "use strict";

  // ---------- Αποθήκευση ----------
  var KEY = "mpes.v1";
  var store = { lang: null, learned: {}, reps: {}, last: null, speed: 0.75, sound: true };
  try { Object.assign(store, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  if (!store.lang) store.lang = (navigator.language || "el").toLowerCase().indexOf("el") === 0 ? "el" : "en";
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

  function S() { return STR[store.lang]; }
  function t(o) { return o[store.lang]; }
  function fmt(s, m) { return s.replace(/\{(\w+)\}/g, function (_, k) { return m[k]; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function byId(id) { for (var i = 0; i < DANCES.length; i++) if (DANCES[i].id === id) return DANCES[i]; return null; }
  function learnedCount() { return DANCES.filter(function (d) { return store.learned[d.id]; }).length; }

  var app = document.getElementById("app");
  var player = null;

  // ---------- Δρομολόγηση ----------
  function route() {
    if (player) { player.destroy(); player = null; }
    document.documentElement.lang = store.lang;
    document.title = S().appName;
    var h = location.hash.replace(/^#/, "").split("/");
    if (h[0] === "d" && byId(h[1])) renderDance(byId(h[1]), h[2] || "practice");
    else if (h[0] === "guide") renderGuide();
    else if (h[0] === "settings") renderSettings();
    else renderHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  function go(hash, replace) {
    if (replace) location.replace("#" + hash); else location.hash = hash;
  }

  // ---------- Εικονίδια ----------
  var ICON = {
    play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><rect x="5.5" y="4.5" width="4.5" height="15" rx="1.2" fill="currentColor"/><rect x="14" y="4.5" width="4.5" height="15" rx="1.2" fill="currentColor"/></svg>',
    gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>'
  };

  function circleArt() {
    var s = '<svg class="circle-art" viewBox="0 0 170 170" aria-hidden="true">';
    s += '<circle cx="85" cy="85" r="58" fill="none" stroke="#E0A43B" stroke-width="2" stroke-dasharray="3 6" opacity=".6"/>';
    for (var i = 0; i < 9; i++) {
      var a = (i / 9) * Math.PI * 2 - Math.PI / 2;
      var x = 85 + Math.cos(a) * 58, y = 85 + Math.sin(a) * 58;
      var col = i === 0 ? "#C8553D" : (i % 2 ? "#FFFBF4" : "#E0A43B");
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + (y - 9).toFixed(1) + '" r="5" fill="' + col + '"/>';
      s += '<path d="M' + (x - 6).toFixed(1) + ' ' + (y + 8).toFixed(1) + ' Q' + x.toFixed(1) + ' ' + (y - 6).toFixed(1) + ' ' + (x + 6).toFixed(1) + ' ' + (y + 8).toFixed(1) + 'Z" fill="' + col + '"/>';
    }
    s += '<path d="M72 34 l7 10 l-9 2z" fill="#C8553D"/>';
    return s + "</svg>";
  }

  // ---------- Αρχική ----------
  function renderHome() {
    var s = S(), n = learnedCount(), tot = DANCES.length;
    var html = '<div class="screen">';
    html += '<header class="hero">' + circleArt() +
      '<button class="gear" data-go="settings" aria-label="' + s.settings + '">' + ICON.gear + "</button>" +
      "<h1>" + s.appName + "</h1><p>" + s.subtitle + "</p>" +
      '<div class="progress"><div class="bar"><i style="width:' + Math.round((n / tot) * 100) + '%"></i></div>' +
      fmt(s.progress, { n: n, t: tot }) + "</div></header>";
    html += '<div class="meander"></div>';
    if (n === tot) html += '<div class="done-banner">' + s.allLearned + "</div>";
    html += '<button class="guide-card" data-go="guide"><div class="icon">💃</div><div><h3>' + s.guideCard + "</h3><p>" + s.guideSub + "</p></div></button>";
    html += '<div class="section-title">' + s.dances + '</div><div class="list">';
    DANCES.forEach(function (d, i) {
      var done = store.learned[d.id];
      html += '<button class="card' + (done ? " done" : "") + '" data-go="d/' + d.id + '">' +
        '<div class="num">' + (done ? "✓" : i + 1) + "</div>" +
        '<div class="body"><h3>' + t(d.name) + '</h3><div class="tag">' + t(d.tagline) + "</div>" +
        '<div class="chips"><span class="chip">' + d.meter + '</span><span class="chip lv' + d.level + '">' + s.level[d.level] + "</span></div></div>" +
        '<div class="chev">›</div></button>';
    });
    html += "</div></div>";
    app.innerHTML = html;
  }

  // ---------- Σελίδα χορού ----------
  function renderDance(d, tab) {
    var s = S();
    store.last = d.id; save();
    var html = '<div class="screen"><div class="top"><div class="top-row">' +
      '<button class="back" data-back aria-label="back">‹</button><h2>' + t(d.name) + '</h2><span class="meterbadge">' + d.meter + "</span></div>" +
      '<div class="tabs">' +
      ["practice", "steps", "info"].map(function (k) {
        var lbl = { practice: s.practice, steps: s.stepsTab, info: s.infoTab }[k];
        return '<button class="tab' + (tab === k ? " on" : "") + '" data-tab="' + k + '">' + lbl + "</button>";
      }).join("") + "</div></div>";
    html += '<div class="meander"></div><div id="tabbody"></div></div>';
    app.innerHTML = html;
    var body = document.getElementById("tabbody");
    if (tab === "steps") renderSteps(d, body);
    else if (tab === "info") renderInfo(d, body);
    else renderPractice(d, body, parseInt((location.hash.split("/")[3]) || "-1", 10));
  }

  function renderSteps(d, body) {
    var s = S(), html = '<div class="steps">';
    d.steps.forEach(function (st, i) {
      html += '<button class="steprow" data-preview="' + i + '"><span class="n">' + (i + 1) + "</span>" +
        '<span class="foot ' + st.f + '">' + (st.f === "L" ? s.left : s.right) + "</span>" +
        '<span class="d">' + esc(st[store.lang]) + '</span><span class="dur">' + "●".repeat(st.dur) + "</span></button>";
    });
    html += '</div><p class="hint">' + s.tapStep + "</p>";
    body.innerHTML = html;
  }

  function renderInfo(d, body) {
    var s = S();
    var html = '<div class="info"><p>' + esc(t(d.about)) + "</p>" +
      '<div class="facts"><div class="fact"><b>' + s.meter + "</b>" + d.meter + " · " + d.groups.join("+") + "</div>" +
      '<div class="fact"><b>' + s.region + "</b>" + esc(t(d.region)) + "</div>" +
      '<div class="fact"><b>' + s.hold + "</b>" + esc(t(d.hold)) + "</div></div>" +
      "<h4>" + s.tips + "</h4><ul>" + t(d.tips).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    body.innerHTML = html;
  }

  function renderPractice(d, body, previewIdx) {
    var s = S();
    var spd = [[0.5, s.slow], [0.75, s.medium], [1, s.normal]];
    var groupsHtml = d.groups.map(function (g) {
      var cells = "";
      for (var i = 0; i < g; i++) cells += '<span class="t' + (i === 0 ? " first" : "") + '"></span>';
      return '<div class="g">' + cells + "</div>";
    }).join("");
    body.innerHTML =
      '<div class="stage-wrap"><svg class="stage" id="stage" viewBox="0 0 360 250"></svg>' +
      '<div class="now"><div class="count" id="count"></div><div class="txt" id="txt"></div></div></div>' +
      '<div class="rhythm" id="rhythm">' + groupsHtml + "</div>" +
      '<div class="controls"><button class="small" id="prev">‹ ' + s.prev + '</button>' +
      '<button class="big" id="play" aria-label="play">' + ICON.play + "</button>" +
      '<button class="small" id="next">' + s.next + " ›</button></div>" +
      '<div class="opts"><div class="opt"><label>' + s.speed + '</label><div class="seg" id="speed">' +
      spd.map(function (x) { return '<button data-v="' + x[0] + '"' + (store.speed === x[0] ? ' class="on"' : "") + ">" + x[1] + "</button>"; }).join("") +
      '</div></div><div class="opt"><label>' + s.sound + '</label><div class="seg" id="sound">' +
      '<button data-v="1"' + (store.sound ? ' class="on"' : "") + ">" + s.on + '</button><button data-v="0"' + (!store.sound ? ' class="on"' : "") + ">" + s.off + "</button></div></div></div>" +
      '<button class="learn-btn' + (store.learned[d.id] ? " undo" : "") + '" id="learn">' + (store.learned[d.id] ? s.unmark : s.markLearned) + "</button>" +
      '<div class="reps" id="reps">' + fmt(s.reps, { n: store.reps[d.id] || 0 }) + "</div>";
    player = new Player(d);
    if (previewIdx >= 0) player.jumpTo(previewIdx);
  }

  // ---------- Οδηγός / Ρυθμίσεις ----------
  function simpleTop(title) {
    return '<div class="top"><div class="top-row"><button class="back" data-back aria-label="back">‹</button><h2>' + title + '</h2></div></div><div class="meander"></div>';
  }
  function renderGuide() {
    var g = GUIDE[store.lang];
    app.innerHTML = '<div class="screen">' + simpleTop(g.title) + '<div class="qa">' +
      g.items.map(function (it) { return '<div class="item"><h4>' + esc(it[0]) + "</h4><p>" + esc(it[1]) + "</p></div>"; }).join("") + "</div></div>";
  }
  function renderSettings() {
    var s = S();
    app.innerHTML = '<div class="screen">' + simpleTop(s.settings) +
      '<div class="opts"><div class="opt"><label>' + s.language + '</label><div class="seg" id="lang">' +
      '<button data-v="el"' + (store.lang === "el" ? ' class="on"' : "") + '>Ελληνικά</button><button data-v="en"' + (store.lang === "en" ? ' class="on"' : "") + ">English</button></div></div></div>" +
      '<div class="note"><b>' + s.about + "</b><br>" + esc(s.aboutText) + "<br><br>" + esc(s.privacy) +
      '<br><br><span style="font-size:12px">Fonts: Commissioner, GFS Didot (SIL Open Font License 1.1).</span></div></div>';
  }

  // ---------- Γενικά clicks ----------
  app.addEventListener("click", function (e) {
    var el = e.target.closest("button");
    if (!el) return;
    if (el.hasAttribute("data-go")) return go(el.getAttribute("data-go"));
    if (el.hasAttribute("data-back")) { if (history.length > 1) history.back(); else go("", true); return; }
    var h = location.hash.replace(/^#/, "").split("/");
    if (el.hasAttribute("data-tab")) return go("d/" + h[1] + "/" + el.getAttribute("data-tab"), true);
    if (el.hasAttribute("data-preview")) return go("d/" + h[1] + "/practice/" + el.getAttribute("data-preview"), true);
    if (el.parentNode && el.parentNode.id === "lang") { store.lang = el.getAttribute("data-v"); save(); route(); return; }
  });

  // ---------- Ήχος ----------
  var actx = null, noiseBuf = null;
  function audio() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      actx = new AC();
      noiseBuf = actx.createBuffer(1, Math.floor(actx.sampleRate * 0.12), actx.sampleRate);
      var ch = noiseBuf.getChannelData(0);
      for (var i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    }
    if (actx.state === "suspended") actx.resume();
    return actx;
  }
  function dum(time, vol) {
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(120, time);
    o.frequency.exponentialRampToValueAtTime(52, time + 0.14);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vol, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.32);
    o.connect(g).connect(actx.destination);
    o.start(time); o.stop(time + 0.34);
  }
  function tek(time, vol) {
    var src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
    src.buffer = noiseBuf; f.type = "bandpass"; f.frequency.value = 2600; f.Q.value = 0.9;
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.06);
    src.connect(f).connect(g).connect(actx.destination);
    src.start(time); src.stop(time + 0.08);
  }

  // ---------- Κινηματική ποδιών ----------
  var W = 0.62, R0 = 0.72;
  function initState(d) {
    var circ = d.steps[0].move === "circle";
    return { L: { x: -0.18, y: circ ? -0.14 : 0, lift: false }, R: { x: circ ? 0.0 : 0.3, y: circ ? 0.14 : 0, lift: false }, face: circ ? 90 : 0, circ: circ, weight: null };
  }
  function clone(st) { return { L: Object.assign({}, st.L), R: Object.assign({}, st.R), face: st.face, circ: st.circ, weight: st.weight }; }
  function applyStep(st, step) {
    var n = clone(st), me = n[step.f], o = n[step.f === "L" ? "R" : "L"], dir = step.dir || 1;
    switch (step.move) {
      case "side": me.x = o.x + dir * W; me.y = 0; me.lift = false; break;
      case "behind": me.x = o.x + dir * 0.06; me.y = 0.3; me.lift = false; break;
      case "front": me.x = o.x + dir * 0.12; me.y = -0.3; me.lift = false; break;
      case "fwd": me.x = o.x + dir * 0.55; me.y = (step.f === "L" ? -1 : 1) * dir * 0.14; me.lift = false; break;
      case "place": me.lift = false; break;
      case "lift": me.x = o.x + (step.f === "L" ? -0.14 : 0.14); me.y = -0.22; me.lift = true; break;
      case "circle":
        var a = (step.a * Math.PI) / 180;
        var px = R0 * Math.sin(a), py = -R0 + R0 * Math.cos(a);
        var lx = -Math.sin(a), ly = -Math.cos(a), side = step.f === "L" ? 1 : -1;
        me.x = px + lx * 0.15 * side; me.y = py + ly * 0.15 * side; me.lift = false;
        n.face = (Math.atan2(Math.cos(a), Math.sin(a)) * 180) / Math.PI;
        break;
    }
    if (step.face !== undefined) n.face = step.face;
    if (step.move !== "lift") n.weight = step.f;
    return n;
  }

  // ---------- Player ----------
  function Player(d) {
    var self = this;
    this.d = d;
    this.svg = document.getElementById("stage");
    this.barTicks = d.groups.reduce(function (a, b) { return a + b; }, 0);
    this.groupStart = {}; var acc = 0;
    d.groups.forEach(function (g) { self.groupStart[acc] = true; acc += g; });
    this.cycleTicks = d.steps.reduce(function (a, s) { return a + s.dur; }, 0);
    this.stepStartTick = []; acc = 0;
    d.steps.forEach(function (s) { self.stepStartTick.push(acc); acc += s.dur; });
    this.playing = false;
    this.reset();
    this.cam = this.camTarget();
    this.cells = Array.prototype.slice.call(document.querySelectorAll("#rhythm .t"));
    this.bind();
    this.raf = requestAnimationFrame(function loop() { self.frame(); self.raf = requestAnimationFrame(loop); });
    this.updateText();
  }
  Player.prototype.reset = function () {
    this.state = initState(this.d); this.prevState = clone(this.state);
    this.idx = -1; this.cycle = 0; this.history = [];
    this.anim = { start: 0, dur: 0.001, foot: null };
  };
  Player.prototype.camTarget = function () {
    if (this.state.circ) return 0;
    return (this.state.L.x + this.state.R.x) / 2;
  };
  Player.prototype.tickSec = function () { return 60 / (this.d.tempo * store.speed); };
  Player.prototype.bind = function () {
    var self = this;
    this.onPlay = function () { self.playing ? self.pause() : self.play(); };
    document.getElementById("play").addEventListener("click", this.onPlay);
    document.getElementById("next").addEventListener("click", function () { self.pause(); self.manual(+1); });
    document.getElementById("prev").addEventListener("click", function () { self.pause(); self.manual(-1); });
    document.getElementById("speed").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var now = actx ? actx.currentTime : 0, cur = self.playing ? self.tickAt(now) : 0;
      store.speed = parseFloat(b.getAttribute("data-v")); save();
      if (self.playing) { self.anchorTick = cur; self.anchorTime = now; }
      Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); });
    });
    document.getElementById("sound").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      store.sound = b.getAttribute("data-v") === "1"; save();
      Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); });
    });
    document.getElementById("learn").addEventListener("click", function () {
      store.learned[self.d.id] = !store.learned[self.d.id]; save();
      this.className = "learn-btn" + (store.learned[self.d.id] ? " undo" : "");
      this.textContent = store.learned[self.d.id] ? S().unmark : S().markLearned;
    });
    this.onVis = function () { if (document.hidden) self.pause(); };
    document.addEventListener("visibilitychange", this.onVis);
  };
  Player.prototype.tickAt = function (now) { return this.anchorTick + (now - this.anchorTime) / this.tickSec(); };
  Player.prototype.play = function () {
    audio();
    this.reset();
    this.playing = true;
    this.updateText();
    this.anchorTime = actx.currentTime + 0.08;
    this.anchorTick = -this.barTicks; // ένα μέτρο «ετοιμάσου»
    this.nextK = this.anchorTick;
    var self = this;
    this.sched = setInterval(function () { self.schedule(); }, 25);
    this.schedule();
    document.getElementById("play").innerHTML = ICON.pause;
  };
  Player.prototype.pause = function () {
    if (!this.playing) return;
    this.playing = false;
    clearInterval(this.sched);
    document.getElementById("play").innerHTML = ICON.play;
    this.cells.forEach(function (c) { c.classList.remove("hit"); });
  };
  Player.prototype.schedule = function () {
    var now = actx.currentTime;
    while (true) {
      var time = this.anchorTime + (this.nextK - this.anchorTick) * this.tickSec();
      if (time > now + 0.12) break;
      if (time >= now - 0.02 && store.sound) {
        var pos = ((this.nextK % this.barTicks) + this.barTicks) % this.barTicks;
        if (pos === 0) { dum(time, 0.9); tek(time, 0.12); }
        else if (this.groupStart[pos]) dum(time, 0.45);
        else tek(time, 0.22);
      }
      this.nextK++;
    }
  };
  Player.prototype.setStep = function (newIdx, animDur) {
    this.prevState = clone(this.state);
    this.state = applyStep(this.state, this.d.steps[newIdx]);
    this.idx = newIdx;
    this.anim = { start: performance.now() / 1000, dur: animDur, foot: this.d.steps[newIdx].f };
    this.updateText();
  };
  Player.prototype.manual = function (dir) {
    if (dir > 0) {
      this.history.push(clone(this.state));
      var ni = this.idx + 1;
      if (ni >= this.d.steps.length) ni = 0;
      this.setStep(ni, 0.45);
    } else {
      if (this.idx < 0 || !this.history.length) return;
      var target = this.history.pop();
      this.prevState = clone(this.state);
      this.state = target;
      this.anim = { start: performance.now() / 1000, dur: 0.35, foot: this.d.steps[this.idx].f };
      this.idx = this.idx - 1;
      if (this.idx < 0 && this.history.length) this.idx = this.d.steps.length - 1;
      this.updateText();
    }
  };
  Player.prototype.jumpTo = function (i) {
    this.reset();
    for (var k = 0; k < i; k++) { this.history.push(clone(this.state)); this.state = applyStep(this.state, this.d.steps[k]); this.idx = k; }
    this.cam = this.camTarget();
    this.history.push(clone(this.state));
    this.setStep(i, 0.6);
  };
  Player.prototype.updateText = function () {
    var s = S(), c = document.getElementById("count"), x = document.getElementById("txt");
    if (!c) return;
    if (this.idx < 0) {
      c.textContent = this.d.meter + " · " + this.d.groups.join("+");
      x.textContent = this.playing ? s.ready : "▶ " + s.play;
      return;
    }
    var st = this.d.steps[this.idx];
    c.textContent = s.step + " " + (this.idx + 1) + " / " + this.d.steps.length + " · " + (st.f === "L" ? s.leftFull : s.rightFull);
    x.textContent = st[store.lang];
  };
  Player.prototype.frame = function () {
    if (this.playing) {
      var now = actx.currentTime, tick = this.tickAt(now);
      var bt = Math.floor(tick), pos = ((bt % this.barTicks) + this.barTicks) % this.barTicks;
      for (var i = 0; i < this.cells.length; i++) this.cells[i].classList.toggle("hit", i === pos);
      if (tick < 0) {
        if (this.idx !== -1) { this.idx = -1; }
        var c = document.getElementById("count");
        c.textContent = S().ready + " " + (Math.floor(-tick) + 1);
      } else {
        var cyc = Math.floor(tick / this.cycleTicks), within = tick - cyc * this.cycleTicks;
        var target = 0;
        for (var k = 0; k < this.stepStartTick.length; k++) if (within >= this.stepStartTick[k]) target = k;
        var globalTarget = cyc * this.d.steps.length + target;
        var globalCur = this.cycle * this.d.steps.length + this.idx;
        if (this.idx < 0) globalCur = -1;
        var guard = 0;
        while (globalCur < globalTarget && guard++ < 50) {
          globalCur++;
          var ni = ((globalCur % this.d.steps.length) + this.d.steps.length) % this.d.steps.length;
          if (ni === 0 && globalCur > 0) {
            this.cycle = Math.floor(globalCur / this.d.steps.length);
            store.reps[this.d.id] = (store.reps[this.d.id] || 0) + 1; save();
            var r = document.getElementById("reps"); if (r) r.textContent = fmt(S().reps, { n: store.reps[this.d.id] });
          }
          var sec = this.d.steps[ni].dur * this.tickSec();
          this.setStep(ni, Math.min(sec * 0.6, 0.38));
        }
      }
    }
    this.draw();
  };
  function ease(p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  var FOOT = "M0,-21 C6.5,-21 9,-13 8.5,-5 C8,3 6.5,9 6.5,14 C6.5,19 3,21.5 0,21.5 C-3.5,21.5 -6.5,19 -6.5,14 C-6.5,8 -8.5,1 -8.5,-7 C-8.5,-15 -5.5,-21 0,-21Z";
  Player.prototype.draw = function () {
    var s = S(), now = performance.now() / 1000;
    var p = Math.min(1, Math.max(0, (now - this.anim.start) / this.anim.dur)), e = ease(p);
    var self = this;
    function lerpFoot(k) {
      var a = self.prevState[k], b = self.state[k];
      if (self.anim.foot !== k) return { x: b.x, y: b.y, lift: b.lift, z: b.lift ? 1 : 0 };
      var arc = Math.sin(Math.PI * e) * (Math.abs(b.x - a.x) + Math.abs(b.y - a.y) > 0.05 ? 0.55 : 0.2);
      var za = a.lift ? 1 : 0, zb = b.lift ? 1 : 0;
      return { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, lift: b.lift, z: Math.max(za + (zb - za) * e, arc) };
    }
    var face = this.prevState.face + (this.state.face - this.prevState.face) * e;
    this.cam += (this.camTarget() - this.cam) * 0.07;
    var U = 92, CX = 180, CY = this.state.circ ? 128 : 150;
    var oy = this.state.circ ? R0 : 0;
    function X(x) { return CX + (x - self.cam) * U; }
    function Y(y) { return CY + (y + oy) * U; }
    var out = "";
    // δάπεδο
    var off = ((-this.cam * U) % 41 + 41) % 41;
    for (var gx = -41; gx < 400; gx += 41) for (var gy = 14; gy < 250; gy += 41)
      out += '<circle cx="' + (gx + off).toFixed(1) + '" cy="' + gy + '" r="1.6" fill="#E6DCCB"/>';
    if (this.state.circ) {
      out += '<circle cx="' + X(0) + '" cy="' + Y(-R0) + '" r="' + R0 * U + '" fill="none" stroke="#E0A43B" stroke-width="2" stroke-dasharray="4 7"/>';
    } else {
      out += '<line x1="0" x2="360" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="#E0A43B" stroke-width="2" stroke-dasharray="4 7"/>';
      out += '<g fill="#9A6A12" font-size="12" font-weight="600"><text x="346" y="' + (Y(0) + 26) + '" text-anchor="end">' + s.direction + ' →</text>' +
        '<text x="180" y="22" text-anchor="middle">↑ ' + s.center + "</text></g>";
    }
    // προηγούμενη θέση του ποδιού που κινείται (φάντασμα)
    if (this.anim.foot && this.idx >= 0) {
      var k0 = this.anim.foot, a0 = this.prevState[k0], b0 = this.state[k0];
      if (Math.abs(a0.x - b0.x) + Math.abs(a0.y - b0.y) > 0.05) {
        out += '<g transform="translate(' + X(a0.x).toFixed(1) + "," + Y(a0.y).toFixed(1) + ") rotate(" + this.prevState.face.toFixed(1) + ') scale(1.3)"><path d="' + FOOT + '" transform="scale(' + (k0 === "R" ? -1 : 1) + ',1)" fill="none" stroke="' + (k0 === "L" ? "#1F2A5A" : "#C8553D") + '" stroke-width="1.4" stroke-dasharray="3 3" opacity=".55"/></g>';
        var mx = (X(a0.x) + X(b0.x)) / 2, my = (Y(a0.y) + Y(b0.y)) / 2 - 18;
        out += '<path d="M' + X(a0.x).toFixed(1) + " " + Y(a0.y).toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + X(b0.x).toFixed(1) + " " + Y(b0.y).toFixed(1) + '" fill="none" stroke="#E0A43B" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 5" opacity="' + (1 - e * 0.6).toFixed(2) + '"/>';
      }
    }
    // πόδια
    ["L", "R"].forEach(function (k) {
      var f = lerpFoot(k), x = X(f.x), y = Y(f.y), active = self.idx >= 0 && self.d.steps[self.idx].f === k;
      var col = k === "L" ? "#1F2A5A" : "#C8553D", lift = f.z * 14;
      out += '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 4).toFixed(1) + '" rx="' + (11 - f.z * 3) + '" ry="' + (6 - f.z * 2) + '" fill="#1B1B22" opacity="' + (0.12 - f.z * 0.05) + '"/>';
      out += '<g transform="translate(' + x.toFixed(1) + "," + (y - lift).toFixed(1) + ") rotate(" + face.toFixed(1) + ") scale(" + (1.3 + f.z * 0.15) + ')">';
      if (active) out += '<path d="' + FOOT + '" transform="scale(1.32)" fill="' + col + '" opacity=".16"/>';
      out += '<path d="' + FOOT + '" transform="scale(' + (k === "R" ? -1 : 1) + ',1)" fill="' + col + '"' + (f.lift ? ' fill-opacity=".78"' : "") + ' stroke="#FFFBF4" stroke-width="2"/>';
      out += '<text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFBF4" transform="rotate(' + (-face).toFixed(1) + ')">' + (k === "L" ? s.left : s.right) + "</text></g>";
    });
    this.svg.innerHTML = out;
  };
  Player.prototype.destroy = function () {
    this.pause();
    cancelAnimationFrame(this.raf);
    document.removeEventListener("visibilitychange", this.onVis);
  };

  window.__pause = function () { if (player) player.pause(); };
  route();
})();
