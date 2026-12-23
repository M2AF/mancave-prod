// Interactive parts of the design language page. The page reads in full without this file.
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var $ = function (selector) { return document.querySelector(selector); };
  var all = function (selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); };

  all("[data-needs-js]").forEach(function (node) { node.hidden = false; });

  /* Contents: folded on small screens, and marks the section being read. */
  var toc = $(".toc");
  var wide = window.matchMedia("(min-width: 1024px)");
  function fitToc() { toc.open = wide.matches; }
  fitToc();
  wide.addEventListener("change", fitToc);
  toc.addEventListener("click", function (event) {
    if (event.target.closest("a") && !wide.matches) toc.open = false;
  });
  var tocLinks = all(".toc a");
  var sections = tocLinks.map(function (link) { return document.getElementById(link.hash.slice(1)); });
  var queued = false;
  function markSection() {
    queued = false;
    var current = -1;
    sections.forEach(function (section, index) {
      if (section.getBoundingClientRect().top < window.innerHeight * .35) current = index;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    tocLinks.forEach(function (link, index) {
      if (index === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(markSection);
  }, { passive: true });
  markSection();

  /* One interface, nine sets of values. Sample wording only. */
  var samples = {
    "mancave": ["Docs", ["Design", "Guides"], "Search the docs", "Color", "Remember my theme", "Open", "Copy link"],
    "chainlens": ["Scan a wallet", ["NFTs", "Tokens", "Activity"], "Public address", "Paste an address", "Hide spam", "Scan", "Clear"],
    "magic-money": ["Send", ["Tokens", "Collectibles"], "Recipient", "Address or name", "Privacy Mode", "Review", "Cancel"],
    "afterglow": ["Generate", ["Layers", "Rules", "Canvas"], "Collection name", "Untitled collection", "Use rarity weights", "Generate", "Preview"],
    "arcade": ["Join a room", ["DUO", "Poker", "Pool"], "Room code", "Four letters", "Play with bots", "Join", "Create a room"],
    "nexus": ["Your library", ["Installed", "Owned", "Web"], "Search games", "Game title", "Open on startup", "Play", "Details"],
    "nebula": ["New chat", ["Fast", "Smart"], "Message", "Ask about this project", "Ask before running commands", "Send", "Add files"],
    "margin": ["E-Books", ["Library", "Reading"], "Find a book", "Title or author", "Follow the voice", "Open", "Import"],
    "pluto": ["Magic Guard", ["This site", "Everywhere"], "Address", "Search or type an address", "Block ads and trackers", "Reload", "Not now"]
  };
  var kit = $("[data-kit]");
  var showIn = $("#show-in");
  var facts = all("[data-facts]");

  function pressable(tabs) {
    tabs.addEventListener("click", function (event) {
      var tab = event.target.closest("button");
      if (!tab) return;
      Array.prototype.forEach.call(tabs.children, function (other) {
        other.setAttribute("aria-pressed", String(other === tab));
      });
    });
  }
  function fillKit(id) {
    var sample = samples[id];
    kit.querySelector(".kit__title").textContent = sample[0];
    var tabs = kit.querySelector(".kit__tabs");
    tabs.textContent = "";
    sample[1].forEach(function (name, index) {
      var tab = document.createElement("button");
      tab.type = "button";
      tab.className = "kit__tab";
      tab.textContent = name;
      tab.setAttribute("aria-pressed", String(index === 0));
      tabs.append(tab);
    });
    kit.querySelector(".kit__field span").textContent = sample[2];
    kit.querySelector(".kit__field input").placeholder = sample[3];
    kit.querySelector(".kit__row span").textContent = sample[4];
    var buttons = kit.querySelectorAll(".kit-btn");
    buttons[0].textContent = sample[5];
    buttons[1].textContent = sample[6];
  }
  function wear(id) {
    all("[data-follows-skin]").forEach(function (node) { node.dataset.skin = id; });
    facts.forEach(function (node) { node.hidden = node.dataset.facts !== id; });
    fillKit(id);
    showIn.value = id;
    $('input[name="skin"][value="' + id + '"]').checked = true;
  }
  all(".kit__tabs").forEach(pressable);
  all('input[name="skin"]').forEach(function (input) {
    input.addEventListener("change", function () { wear(input.value); });
  });
  showIn.addEventListener("change", function () { wear(showIn.value); });
  // Firefox restores form state on reload, so start from whatever is selected.
  wear($('input[name="skin"]:checked').value);

  /* Theme builder: the derivation Magic Money uses for custom themes
     (src/renderer/lib/theme-tokens.ts and color.ts). Keep the numbers in step. */
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function parse(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); }); }
  function toHex(rgb) {
    return "#" + rgb.map(function (n) { return clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0"); }).join("");
  }
  function toHsl(rgb) {
    var c = rgb.map(function (n) { return n / 255; });
    var max = Math.max.apply(null, c), min = Math.min.apply(null, c), d = max - min, l = (max + min) / 2, h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === c[0]) h = ((c[1] - c[2]) / d) % 6;
      else if (max === c[1]) h = (c[2] - c[0]) / d + 2;
      else h = (c[0] - c[1]) / d + 4;
    }
    return [((h * 60) % 360 + 360) % 360, clamp(s * 100, 0, 100), l * 100];
  }
  function fromHsl(hsl) {
    var s = hsl[1] / 100, l = clamp(hsl[2], 0, 100) / 100, a = s * Math.min(l, 1 - l);
    return [0, 8, 4].map(function (n) {
      var k = (n + hsl[0] / 30) % 12;
      return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
    });
  }
  function shift(rgb, by) { var c = toHsl(rgb); return fromHsl([c[0], c[1], c[2] + by]); }
  function atLightness(rgb, l, cap) { var c = toHsl(rgb); return fromHsl([c[0], Math.min(c[1], cap || 100), l]); }
  function mix(a, b, t) { return a.map(function (n, i) { return n + (b[i] - n) * t; }); }
  function luminance(rgb) {
    return rgb.reduce(function (sum, n, i) {
      var v = clamp(n, 0, 255) / 255;
      return sum + (v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)) * [.2126, .7152, .0722][i];
    }, 0);
  }
  function contrast(a, b) {
    var x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
  }
  function derive(bg, accent, text) {
    var dark = luminance(bg) <= .35, l = toHsl(bg)[2];
    var white = [255, 255, 255], black = [0, 0, 0];
    return {
      "Ground": bg,
      "Raised": shift(bg, dark ? 2.7 : -5.3),
      "Surface": dark ? shift(bg, 8.7) : atLightness(bg, l >= 97 ? 100 : l + 4),
      "Accent": accent,
      "Accent, hover": shift(accent, dark ? 8 : 6),
      "Accent as text": dark ? atLightness(accent, 80, 95) : atLightness(accent, 30),
      "Label on accent": contrast(accent, white) >= contrast(accent, black) ? white : black,
      "Text": text,
      "Secondary text": mix(mix(text, bg, .38), accent, .18),
      "Border": mix(bg, accent, dark ? .12 : .3)
    };
  }

  var inputs = { bg: $("#theme-bg"), accent: $("#theme-accent"), text: $("#theme-text") };
  var preset = $("#theme-preset");
  var stage = $("[data-builder]");
  var list = $("[data-derived]");
  var verdict = $("[data-verdict]");
  var SVG = "http://www.w3.org/2000/svg";

  function build() {
    var tokens = derive(parse(inputs.bg.value), parse(inputs.accent.value), parse(inputs.text.value));
    Object.keys(inputs).forEach(function (key) {
      $('output[for="theme-' + key + '"]').textContent = inputs[key].value;
    });
    var map = {
      "--ground": "Ground", "--surface": "Surface", "--raised": "Raised", "--accent": "Accent", "--accent-fill": "Accent",
      "--on": "Label on accent", "--accent-text": "Accent as text", "--text": "Text", "--dim": "Secondary text", "--line": "Border"
    };
    Object.keys(map).forEach(function (name) { stage.style.setProperty(name, toHex(tokens[map[name]])); });
    stage.style.setProperty("--selected", toHex(mix(tokens.Surface, tokens.Accent, .18)));

    list.textContent = "";
    Object.keys(tokens).forEach(function (name) {
      var item = document.createElement("li");
      var swatch = document.createElementNS(SVG, "svg");
      var rect = document.createElementNS(SVG, "rect");
      rect.setAttribute("width", "100%");
      rect.setAttribute("height", "100%");
      rect.setAttribute("fill", toHex(tokens[name]));
      swatch.setAttribute("aria-hidden", "true");
      swatch.append(rect);
      var code = document.createElement("code");
      code.textContent = toHex(tokens[name]);
      item.append(swatch, name, code);
      list.append(item);
    });
    var ratio = contrast(tokens.Text, tokens.Ground);
    verdict.textContent = "Text on ground is " + (Math.floor(ratio * 100) / 100).toFixed(2) + ":1. " +
      (ratio >= 4.5 ? "That passes the 4.5:1 minimum." : "That is below the 4.5:1 minimum, so choose a stronger text color.");
  }
  Object.keys(inputs).forEach(function (key) {
    inputs[key].addEventListener("input", function () { preset.value = ""; build(); });
  });
  preset.addEventListener("change", function () {
    if (!preset.value) return;
    var colors = preset.value.split(" ");
    inputs.bg.value = colors[0];
    inputs.accent.value = colors[1];
    inputs.text.value = colors[2];
    build();
  });
  build();

  /* Motion samples */
  $("[data-play-motion]").addEventListener("click", function () { $(".motion").toggleAttribute("data-moved"); });

  /* Copy the token block */
  var copy = $("[data-copy]");
  var copied = $("[data-copy-status]");
  copy.addEventListener("click", function () {
    var source = $("#token-source");
    function done(message) { copied.textContent = message; }
    function fallback() {
      var range = document.createRange();
      range.selectNodeContents(source);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      done("Tokens selected. Press Ctrl+C to copy.");
    }
    if (!navigator.clipboard) { fallback(); return; }
    navigator.clipboard.writeText(source.textContent).then(function () { done("Tokens copied"); }, fallback);
  });
});
