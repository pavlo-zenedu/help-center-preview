/* Loads the new home page layout (home-ui.css + home-ui.js). It only acts on the /ru/, /uk/ and /en/ home pages. */
(function () {
  if (document.getElementById("kb-home-ui-css")) return;
  var v = "3";
  var css = document.createElement("link");
  css.id = "kb-home-ui-css";
  css.rel = "stylesheet";
  css.href = "/help-center-preview/assets/home-ui.css?v=" + v;
  document.head.appendChild(css);
  var js = document.createElement("script");
  js.src = "/help-center-preview/assets/home-ui.js?v=" + v;
  js.async = true;
  document.head.appendChild(js);
})();
(function () {
  var SUPPORT_URL = "https://t.me/zenedusupportbot";
  function lang() {
    var m = location.pathname.match(/\/(ru|uk|en)(\/|$)/);
    return m ? m[1] : "ru";
  }
  function labels() {
    return (window.KB_GUIDE_LABELS || {})[lang()];
  }
  function setText(el, value) {
    if (!el || el.textContent.trim() === value) return;
    var done = false;
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue.trim()) {
        var lead = (n.nodeValue.match(/^\s*/) || [""])[0];
        n.nodeValue = lead + value;
        done = true;
      }
    }
    if (!done) el.textContent = value;
  }
  function apply() {
    var L = labels();
    if (!L) return;
    document.querySelectorAll("#home-guides").forEach(function (el) { setText(el, L.section); });
    if (/\/guides\/?$/.test(location.pathname)) {
      document.querySelectorAll("h1").forEach(function (el) { setText(el, L.section); });
      document.querySelectorAll(".kb-path-current").forEach(function (el) { setText(el, L.section); });
    }
    document.querySelectorAll('a[href$="/guides/"]').forEach(function (a) {
      if (a.closest(".kb-all-guides")) return;
      setText(a, L.section);
    });
    document.querySelectorAll("[data-kb-group]").forEach(function (el) {
      L.groups.forEach(function (g) {
        if (el.getAttribute("data-kb-group") === g.id) setText(el, g.title);
      });
    });
    groupCollection(L);
    placeCatalog(L);
    placeSupport(L);
    placeFeatures(L);
    orderSidebar(L);
  }
  function groupCollection(L) {
    if (!/\/guides\/?$/.test(location.pathname)) return;
    var box = document.querySelector(".kb-collection");
    if (!box) return;
    var links = Array.prototype.slice.call(box.querySelectorAll("a"));
    if (!links.length) return;
    var sig = L.groups.map(function (g) { return g.id + ":" + g.title; }).join("|");
    if (box.getAttribute("data-kb-grouped") === sig) return;
    var frag = document.createDocumentFragment();
    L.groups.forEach(function (g) {
      var h = document.createElement("h2");
      h.className = "kb-guide-group";
      h.setAttribute("data-kb-group", g.id);
      h.textContent = g.title;
      frag.appendChild(h);
      g.slugs.forEach(function (slug) {
        var end = "/" + lang() + "/guides/" + slug + "/";
        var a = links.find(function (el) { return (el.getAttribute("href") || "").endsWith(end); });
        if (a) frag.appendChild(a);
      });
    });
    box.textContent = "";
    box.appendChild(frag);
    box.setAttribute("data-kb-grouped", sig);
  }
  function placeCatalog(L) {
    var search = document.querySelector('[data-kb-search="hero"]');
    if (!search) return;
    var parent = search.parentElement;
    if (parent && parent.querySelector(".kb-catalog-link")) {
      parent.classList.add("kb-home-find");
      return;
    }
    var row = document.createElement("div");
    row.className = "kb-home-find";
    search.parentElement.insertBefore(row, search);
    row.appendChild(search);
    var a = document.createElement("a");
    a.className = "kb-catalog-link";
    a.href = "/help-center-preview/" + lang() + "/functions/";
    a.textContent = L.catalog;
    row.appendChild(a);
  }
  function placeSupport(L) {
    document.querySelectorAll('.kb-shortcuts a[href*="/help/"]').forEach(function (card) {
      card.classList.add("kb-task-card-help");
      if (card.parentElement.querySelector(".kb-support-btn")) return;
      var b = document.createElement("a");
      b.className = "kb-support-btn";
      b.href = SUPPORT_URL;
      b.target = "_blank";
      b.rel = "noreferrer noopener";
      b.textContent = L.support;
      card.insertAdjacentElement("afterend", b);
    });
  }
  function placeFeatures(L) {
    document.querySelectorAll('#nd-sidebar a[href*="/zenedu-overview/"]').forEach(function (a) {
      var block = a.closest("[data-closed],[data-open]") || a;
      var prev = block.previousElementSibling;
      if (prev && prev.textContent.trim() === L.features) return;
      var p = document.createElement("p");
      p.className = "kb-nav-features";
      p.textContent = L.features;
      block.parentElement.insertBefore(p, block);
    });
  }
  function orderSidebar(L) {
    var sample = document.querySelector('#nd-sidebar a[href*="/guides/"][href*="-"]');
    // pick a known article link
    var known = document.querySelector('#nd-sidebar a[href$="/guides/first-course/"]');
    if (!known) return;
    var box = known.parentElement;
    var anchors = Array.prototype.filter.call(box.children, function (el) { return el.tagName === "A"; });
    if (anchors.length < 2) return;
    var slugs = [];
    L.groups.forEach(function (g) { slugs = slugs.concat(g.slugs); });
    var sig = slugs.join(",");
    if (box.getAttribute("data-kb-order") === sig) return;
    slugs.forEach(function (slug) {
      var end = "/" + lang() + "/guides/" + slug + "/";
      var a = Array.prototype.find.call(anchors, function (el) {
        return (el.getAttribute("href") || "").endsWith(end);
      });
      if (a) box.appendChild(a);
    });
    box.setAttribute("data-kb-order", sig);
  }
  var queued = false;
  var applying = false;
  function schedule() {
    if (queued || applying) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      applying = true;
      try { apply(); } catch (e) {}
      applying = false;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule);
  else schedule();
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
})();
