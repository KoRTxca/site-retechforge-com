(function () {
  var cfg = window.NX_PRELAUNCH || { launchAt: null, paypalBusiness: "paypal@kortx.ca", currency: "CAD", minAmount: 1, maxAmount: 1000000 };
  var arts = {
    crest: "./prelaunch/media/crest.png",
    circuit: "./prelaunch/media/circuit.png",
    "round-table": "./prelaunch/media/round-table.png",
    skyline: "./prelaunch/media/skyline.png"
  };
  var boxes = Array.prototype.slice.call(document.querySelectorAll('input[name="products[]"]'));
  var form = document.getElementById("signup-form");
  var error = document.getElementById("form-error");

  var themePick = document.getElementById("theme-pick");
  if (themePick && window.TCTheme) {
    Object.keys(TCTheme.PRESETS).forEach(function (id) {
      var opt = document.createElement("option");
      opt.value = id;
      opt.textContent = TCTheme.PRESETS[id].name;
      themePick.appendChild(opt);
    });
    themePick.value = "matrix";
    themePick.addEventListener("change", function () {
      TCTheme.preset(themePick.value, true);
    });
  }

  var shell = document.querySelector(".shell");
  if (shell) shell.setAttribute("aria-hidden", "true");
  var matrixLock = true;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function savedTheme() {
    try {
      var raw = localStorage.getItem("tc.theme.v1");
      if (!raw || !window.TCTheme) return null;
      return TCTheme.sanitize(JSON.parse(raw));
    } catch (e) {
      return null;
    }
  }

  function mergeTheme() {
    matrixLock = false;
    document.body.classList.add("merged");
    var boot = document.getElementById("boot");
    if (boot) boot.hidden = true;
    if (shell) shell.removeAttribute("aria-hidden");
    var chosen = savedTheme();
    if (chosen && window.TCTheme) {
      TCTheme.set(chosen, false);
      if (themePick && chosen.preset && TCTheme.PRESETS[chosen.preset]) themePick.value = chosen.preset;
    } else if (window.TCTheme) {
      var themeId = document.body.getAttribute("data-default-theme") || "blend";
      TCTheme.preset(themeId, false);
      if (themePick) themePick.value = themeId;
    }
    var title = document.getElementById("arrival-title");
    if (title) title.focus();
  }

  function runBoot() {
    var log = document.getElementById("boot-log");
    var themeId = document.body.getAttribute("data-default-theme") || "blend";
    var siteName = document.body.getAttribute("data-site-name") || "KoRT";
    var hostName = document.body.getAttribute("data-site-host") || "";
    var presetName = (window.TCTheme && TCTheme.PRESETS[themeId] && TCTheme.PRESETS[themeId].name) || themeId;
    if (window.TCTheme) TCTheme.preset("matrix", false);
    var lines = [
      "KoRTos",
      "matrix link",
      hostName,
      siteName,
      "theme  " + presetName,
      "standing by"
    ];
    var enter = document.getElementById("boot-enter");
    var done = false;
    var holdMs = 10000;
    function finish() {
      if (done) return;
      done = true;
      mergeTheme();
    }
    if (enter) {
      enter.addEventListener("click", finish);
      enter.focus();
    }
    document.addEventListener("keydown", function (event) {
      if (done) return;
      if (event.key === "Enter" || event.key === "Escape") finish();
    });
    if (!log) {
      finish();
      return;
    }
    var text = lines.join("\n");
    if (reduced) {
      log.textContent = text;
      setTimeout(finish, holdMs);
      return;
    }
    var index = 0;
    function type() {
      if (done) return;
      log.textContent = text.slice(0, index);
      index += 1;
      if (index <= text.length) setTimeout(type, 32);
      else setTimeout(finish, holdMs);
    }
    type();
  }
  runBoot();

  function pad(n) {
    n = Math.floor(Math.abs(n));
    return (n < 10 ? "0" : "") + n;
  }

  function paintClock() {
    var note = document.getElementById("clock-note");
    var target = cfg.launchAt ? new Date(cfg.launchAt) : null;
    var days = document.getElementById("c-days");
    var hours = document.getElementById("c-hours");
    var mins = document.getElementById("c-mins");
    var secs = document.getElementById("c-secs");
    if (!target || isNaN(target.getTime())) {
      days.textContent = "--";
      hours.textContent = "--";
      mins.textContent = "--";
      secs.textContent = "--";
      if (note) {
        note.textContent = "Launch date to be determined. You can reserve a place now.";
      }
      return;
    }
    var delta = target.getTime() - Date.now();
    if (delta <= 0) {
      days.textContent = "00";
      hours.textContent = "00";
      mins.textContent = "00";
      secs.textContent = "00";
      if (note) {
        note.textContent = "The locked instant has passed. This website stays as it is until the sites are opened.";
      }
      return;
    }
    var total = Math.floor(delta / 1000);
    days.textContent = String(Math.floor(total / 86400));
    hours.textContent = pad((total % 86400) / 3600);
    mins.textContent = pad((total % 3600) / 60);
    secs.textContent = pad(total % 60);
    if (note) {
      note.textContent = "Public launch clock. Counting down to " + target.toISOString() + ".";
    }
  }
  paintClock();
  setInterval(paintClock, 1000);

  function meter() {
    var n = boxes.filter(function (box) { return box.checked; }).length;
    var label = document.getElementById("meter-label");
    var bar = document.getElementById("meter-bar");
    if (label) label.textContent = n + " of " + boxes.length + " reserved";
    if (bar) bar.style.width = (boxes.length ? (100 * n / boxes.length) : 0) + "%";
  }
  boxes.forEach(function (box) {
    box.addEventListener("change", meter);
  });
  meter();

  var checkAll = document.getElementById("check-all");
  var clearAll = document.getElementById("clear-all");
  if (checkAll) {
    checkAll.addEventListener("click", function () {
      boxes.forEach(function (box) { box.checked = true; });
      meter();
    });
  }
  if (clearAll) {
    clearAll.addEventListener("click", function () {
      boxes.forEach(function (box) { box.checked = false; });
      meter();
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-select-line]"), function (btn) {
    btn.addEventListener("click", function () {
      var line = btn.getAttribute("data-select-line");
      Array.prototype.forEach.call(document.querySelectorAll('.product[data-line="' + line + '"] input'), function (box) {
        box.checked = true;
      });
      meter();
    });
  });

  var beat = 1;
  var nextBeat = document.getElementById("next-beat");
  function showBeat(n) {
    beat = n;
    var art = document.getElementById("together-art");
    Array.prototype.forEach.call(document.querySelectorAll(".beat"), function (el) {
      var on = el.getAttribute("data-beat") === String(n);
      el.classList.toggle("on", on);
      if (on && art) {
        var key = el.getAttribute("data-art");
        if (arts[key]) art.src = arts[key];
      }
    });
  }
  if (nextBeat) {
    nextBeat.addEventListener("click", function () {
      showBeat(beat >= 5 ? 1 : beat + 1);
    });
  }

  function rain() {
    var canvas = document.getElementById("rain");
    if (!canvas || reduced) return;
    var ctx = canvas.getContext("2d");
    var cols = [];
    var glyphs = "アイウエオカキクケコｻｼｽｾｿ0123456789ABCDEF";
    function cssHex(name, fallback) {
      if (matrixLock && name === "--accent") return "#39ff14";
      if (matrixLock && name === "--bg") return "#020c02";
      var value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;
    }
    function hexFade(hex, alpha) {
      var n = parseInt(hex.slice(1), 16);
      return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + alpha + ")";
    }
    function size() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      var count = Math.floor(canvas.width / 16);
      cols = [];
      for (var i = 0; i < count; i++) cols.push(Math.random() * canvas.height);
    }
    size();
    window.addEventListener("resize", size);
    function frame() {
      var bg = cssHex("--bg", "#020c02");
      var ink = cssHex("--accent", "#39ff14");
      ctx.fillStyle = hexFade(bg, matrixLock ? 0.18 : 0.28);
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ink;
      ctx.font = "14px JetBrains Mono, monospace";
      cols.forEach(function (y, i) {
        var ch = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
        var x = i * 16;
        ctx.fillText(ch, x, y);
        cols[i] = y > canvas.height && Math.random() > 0.975 ? 0 : y + 16;
      });
      requestAnimationFrame(frame);
    }
    frame();
  }
  rain();

  var video = document.getElementById("reel");
  if (video) {
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
  }

  function syncAmount() {
    var picked = form.querySelector('input[name="intent"]:checked');
    var field = document.getElementById("amount-field");
    if (field) field.hidden = !picked || picked.value !== "paid";
  }
  Array.prototype.forEach.call(form.querySelectorAll('input[name="intent"]'), function (radio) {
    radio.addEventListener("change", syncAmount);
  });
  syncAmount();

  function showError(text) {
    error.textContent = text || "";
  }

  form.addEventListener("submit", function (event) {
    if (!window.fetch) return;
    event.preventDefault();
    showError("");
    var data = new FormData(form);
    var intent = data.get("intent");
    var amount = parseFloat(data.get("amount") || "");
    var picked = data.getAll("products[]").length;
    var feedback = (data.get("feedback") || "").trim();
    var note = (data.get("involve_note") || "").trim();
    var involved = data.getAll("involve[]").length;
    if (!data.get("name") || String(data.get("name")).trim().length < 2) {
      showError("Enter your name.");
      return;
    }
    if (!data.get("email") || String(data.get("email")).indexOf("@") < 1) {
      showError("Enter a real email address.");
      return;
    }
    if (!picked && !feedback && !note && !involved) {
      showError("Check a product, or write what you want us to hear.");
      return;
    }
    if (intent === "paid" && (!isFinite(amount) || amount < cfg.minAmount || amount > cfg.maxAmount)) {
      showError("Enter a price from " + cfg.minAmount + " to " + cfg.maxAmount + " CAD.");
      return;
    }
    var button = document.getElementById("submit-seat");
    button.disabled = true;
    fetch(form.action, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: data
    }).then(function (res) {
      if (res.status === 404 || res.status === 405) {
        return { ok: false, body: { ok: false, error: "Live form submissions are routed via email on this mirror — please email support@kortx.ca with your details and we will follow up directly." } };
      }
      return res.json().then(function (body) {
        return { ok: res.ok, body: body };
      });
    }).then(function (result) {
      button.disabled = false;
      if (!result.ok || !result.body.ok) {
        showError((result.body && (result.body.error || result.body.message)) || "The desk could not save that.");
        return;
      }
      if (result.body.paypal) {
        var slot = document.getElementById("paypal-slot");
        var pay = document.createElement("form");
        pay.action = "https://www.paypal.com/cgi-bin/webscr";
        pay.method = "post";
        Object.keys(result.body.paypal).forEach(function (key) {
          var input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = result.body.paypal[key];
          pay.appendChild(input);
        });
        var go = document.createElement("button");
        go.className = "btn primary";
        go.type = "submit";
        go.textContent = "Pay " + result.body.paypal.amount + " CAD with PayPal";
        pay.appendChild(go);
        var me = document.createElement("p");
        me.className = "fine";
        me.innerHTML = "Reference <strong></strong>. If PayPal does not open, use <a href=\"https://paypal.me/kortxca\" rel=\"noopener\">paypal.me/kortxca</a> and put the reference in the note.";
        me.querySelector("strong").textContent = result.body.ref;
        slot.innerHTML = "";
        slot.appendChild(me);
        slot.appendChild(pay);
        showError("");
        var saved = document.createElement("p");
        saved.textContent = result.body.message;
        slot.insertBefore(saved, slot.firstChild);
        return;
      }
      location.href = "/prelaunch/thanks.html?ref=" + encodeURIComponent(result.body.ref);
    }).catch(function () {
      button.disabled = false;
      showError("The desk did not answer. You can send the form again, or write to support@kortx.ca.");
    });
  });

})();
