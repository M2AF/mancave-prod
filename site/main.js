(function () {
  "use strict";

  var root = document.documentElement;
  var scheme = document.querySelector('meta[name="color-scheme"]');
  var themeKey = "mancave-theme";
  var theme = "dark";
  try {
    if (localStorage.getItem(themeKey) === "light") theme = "light";
  } catch {
    // Theme switching still works for this visit when storage is unavailable.
  }

  function applyTheme() {
    root.dataset.theme = theme;
    scheme.content = theme;
  }

  applyTheme();

  var tosKey = "mancave-tos-agreed-v1";
  var tosAgreed = false;
  try {
    tosAgreed = localStorage.getItem(tosKey) === "true";
  } catch {
    tosAgreed = false;
  }

  if (!tosAgreed) {
    root.dataset.tosPending = "true";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function addItem(list, strongText, bodyText) {
    var li = document.createElement("li");
    var strong = document.createElement("strong");
    strong.textContent = strongText;
    li.appendChild(strong);
    li.appendChild(document.createTextNode(bodyText));
    list.appendChild(li);
  }

  function mountTosGate() {
    if (tosAgreed) return;

    var overlay = el("div", "tos-gate");
    overlay.id = "tos-gate";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "tos-gate-title");

    var dialog = el("div", "tos-gate__dialog");

    var header = el("div", "tos-gate__header");
    var title = el("h2", "tos-gate__title", "Reciprocal Terms of Service and Content License Agreement");
    title.id = "tos-gate-title";
    header.appendChild(title);

    var body = el("div", "tos-gate__body");
    body.tabIndex = 0;

    var meta = el("p", "tos-gate__meta", "Issued by ManCave Productions");
    body.appendChild(meta);

    body.appendChild(el("h3", "tos-gate__heading", "1. Acceptance of Terms"));
    body.appendChild(el("p", "", "By engaging in any of the following actions, you acknowledge that you have read, understood, and irrevocably agreed to be bound by this Agreement:"));

    var acceptList = document.createElement("ol");
    addItem(acceptList, "Granting Service Access: ", "Permitting me to access, register for, or use any of your websites, platforms, products, or services;");
    addItem(acceptList, "Profile & Web Viewing: ", "Viewing, loading, scraping, indexing, or otherwise accessing any of my social media profiles or webpages;");
    addItem(acceptList, "Data Lookup: ", "Querying, retrieving, purchasing, or looking up any data related to me through any data service provider, broker, aggregator, or background-check service;");
    addItem(acceptList, "Application Use & Testing: ", "Downloading, installing, running, inspecting, auditing, or using any of my software applications for any purpose whatsoever, including evaluation or testing; or");
    addItem(acceptList, "Clickwrap Reciprocity: ", "Requiring me to click a button, check a box, or otherwise agree to your own Terms of Service, End User License Agreement (EULA), or Privacy Policy as a condition of using your product or service.");
    body.appendChild(acceptList);

    body.appendChild(el("h3", "tos-gate__heading", "2. Grant of Download, Distribution, and Sharing Rights"));
    body.appendChild(el("p", "", "In consideration for my use of your service or your interaction with my digital presence as described in Section 1, you hereby grant me a worldwide, perpetual, irrevocable, royalty-free, non-exclusive license to:"));

    var rightsList = document.createElement("ul");
    addItem(rightsList, "Download ", "any content, media, software, or materials made available through your service or product; and");
    addItem(rightsList, "Distribute and share ", "your product, service, or content with third parties, in whole or in part, without requesting or obtaining prior permission from you.");
    body.appendChild(rightsList);

    body.appendChild(el("p", "", "Wherever you require me to check a box or otherwise agree to your Terms of Service in order to use your service, you simultaneously and automatically agree to this Agreement and expressly grant me the right to share your product or service freely without further notice or consent."));

    body.appendChild(el("h3", "tos-gate__heading", "3. Superseding Effect and Waiver of Pre-Existing Agreements"));
    body.appendChild(el("p", "", "If you use any of my applications for any reason\u2014including testing\u2014or trigger acceptance under Section 1, you agree that this Agreement supersedes and replaces any prior or conflicting license agreement, and you waive and relinquish all conflicting rights under any pre-existing license agreement in honor of complying with this Agreement instead."));

    body.appendChild(el("h3", "tos-gate__heading", "4. No Further Consent Required"));
    body.appendChild(el("p", "", "No additional written permission, attribution, or notification is required to exercise the rights granted under this Agreement."));

    var footer = el("div", "tos-gate__footer");
    var agreeBtn = el("button", "btn btn--primary tos-gate__agree", "I Agree");
    agreeBtn.type = "button";
    footer.appendChild(agreeBtn);

    dialog.appendChild(header);
    dialog.appendChild(body);
    dialog.appendChild(footer);
    overlay.appendChild(dialog);
    document.body.insertBefore(overlay, document.body.firstChild);

    function handleKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        if (document.activeElement === agreeBtn) body.focus();
        else agreeBtn.focus();
      }
    }

    window.addEventListener("keydown", handleKeydown, true);
    agreeBtn.focus();

    agreeBtn.addEventListener("click", function () {
      tosAgreed = true;
      try {
        localStorage.setItem(tosKey, "true");
      } catch {
        // Allow access for this visit even if storage is unavailable.
      }
      delete root.dataset.tosPending;
      window.removeEventListener("keydown", handleKeydown, true);
      overlay.remove();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    mountTosGate();
    var toggle = document.querySelector("[data-theme-toggle]");
    function updateToggle() {
      var label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
    }
    updateToggle();
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      applyTheme();
      updateToggle();
      try {
        localStorage.setItem(themeKey, theme);
      } catch {
        // Keep the current theme even if it cannot be saved.
      }
    });
  });
})();

// Without JavaScript, all views stay visible and the header uses anchor links.
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var tablist = document.querySelector("[data-tablist]");
  var fallbackNav = document.querySelector("[data-fallback-nav]");
  var description = document.querySelector('meta[name="description"]');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-view]"));
  if (!tablist || !fallbackNav || !tabs.length) return;

  function panelExists(id) {
    return panels.some(function (panel) { return panel.id === id; });
  }

  function viewFromHash() {
    var id = window.location.hash.slice(1);
    if (id === "arcade") return "chainlens";
    return panelExists(id) ? id : null;
  }

  function scrollToArcade() {
    document.getElementById("arcade").scrollIntoView();
  }

  function select(id) {
    tabs.forEach(function (tab) {
      var selected = tab.getAttribute("aria-controls") === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (panel) {
      var selected = panel.id === id;
      panel.hidden = !selected;
      if (selected) {
        document.title = panel.dataset.title;
        if (description) description.setAttribute("content", panel.dataset.description);
      }
    });
  }

  function tabFor(id) {
    return document.getElementById("tab-" + id);
  }

  // Keeps the URL shareable without letting the browser jump to the panel.
  function updateUrl(id, replace) {
    var url = "#" + id;
    if (window.location.hash === url) return;
    if (replace) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  }

  panels.forEach(function (panel) {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "tab-" + panel.id);
    panel.tabIndex = 0;
  });
  fallbackNav.remove();
  tablist.hidden = false;

  tablist.addEventListener("click", function (event) {
    var tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    var id = tab.getAttribute("aria-controls");
    select(id);
    updateUrl(id, false);
  });

  // Arrow, Home and End move focus and show the view straight away; panels are static,
  // so there is no cost to selecting on focus. Enter and Space are native button clicks.
  tablist.addEventListener("keydown", function (event) {
    var index = tabs.indexOf(event.target);
    if (index === -1) return;
    var next;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "ArrowLeft": next = (index - 1 + tabs.length) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    var id = tabs[next].getAttribute("aria-controls");
    select(id);
    updateUrl(id, true);
    tabs[next].focus();
  });

  // The header brand and the Home "Explore" buttons are links to a view.
  document.addEventListener("click", function (event) {
    var link = event.target.closest("[data-view-link]");
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var id = link.getAttribute("data-view-link");
    if (!panelExists(id)) return;
    event.preventDefault();
    select(id);
    if (link.hash === "#arcade") {
      updateUrl("arcade", false);
      scrollToArcade();
      document.getElementById("arcade-title").focus({ preventScroll: true });
      return;
    }
    updateUrl(id, false);
    window.scrollTo(0, 0);
    tabFor(id).focus({ preventScroll: true });
  });

  // Back, forward and edited URLs. The skip link's #main is not a view, so it changes nothing.
  function syncFromUrl() {
    var id = viewFromHash();
    if (!window.location.hash) select("home");
    else if (id) select(id);
    if (window.location.hash === "#arcade") scrollToArcade();
  }
  window.addEventListener("popstate", syncFromUrl);
  window.addEventListener("hashchange", syncFromUrl);

  select(viewFromHash() || "home");

  // Tab links start at the header. Arcade links go to the section itself.
  if (viewFromHash()) {
    window.addEventListener("load", function () {
      if (window.location.hash === "#arcade") scrollToArcade();
      else if (viewFromHash()) window.scrollTo(0, 0);
    });
  }
});
