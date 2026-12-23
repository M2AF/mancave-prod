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

  document.addEventListener("DOMContentLoaded", function () {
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
