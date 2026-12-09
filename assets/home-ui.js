/* New home page layout (RU only).
   Loaded by guides-ui.js on every page; acts only on /ru/.
   It does not remove anything React renders: it hides old blocks with CSS (home-ui.css)
   and adds its own blocks next to them, so client-side navigation keeps working. */
(function () {
  if (window.__kbHomeV2) return;
  window.__kbHomeV2 = true;

  var BASE = "/help-center-preview/ru/";
  var SUPPORT_URL = "https://t.me/zenedusupportbot";
  var EXPERTS_URL = "https://zenedu.notion.site/Zenedu-Experts-1f041263415647c0853c30bdbdbf0ec8?pvs=74";
  var COMMUNITY_URL = "https://t.me/zeneducommunity";
  var SIGNUP_URL = "https://app.zenedu.io/login";

  // label shown on the chip -> query sent to the site search
  var POPULAR = [
    ["Выдать доступ ученику", "доступ ученику"],
    ["Подключить оплату", "оплата"],
    ["Создать бота", "бот"],
    ["Настроить рассылку", "рассылка"]
  ];

  // Lucide icons (ISC)
  function icon(body, size) {
    var s = size || 18;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }
  var I = {
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    cap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    buoy: '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    expert: '<path d="M2 21a8 8 0 0 1 13.292-6"/><circle cx="10" cy="8" r="5"/><path d="m16 19 2 2 4-4"/>',
    msgs: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>'
  };

  function isHome() {
    return /\/help-center-preview\/ru\/?$/.test(location.pathname);
  }
  function isMac() {
    return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  }
  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }

  function popularHTML() {
    var chips = POPULAR.map(function (p) {
      return '<button type="button" class="kbv2-chip" data-kbv2-query="' + p[1] + '">' + p[0] + "</button>";
    }).join("");
    return '<div class="kbv2-popular"><span>Часто ищут:</span>' + chips + "</div>";
  }

  function helpHTML() {
    var a = icon(I.arrow, 16);
    return (
      '<section class="kbv2-help" aria-labelledby="kbv2-help-title">' +
        '<h2 id="kbv2-help-title">Нужна помощь?</h2>' +
        '<div class="kbv2-help-grid">' +
          '<div class="kbv2-card">' +
            '<a class="kbv2-row" href="' + BASE + 'students/">' +
              '<span class="kbv2-ic">' + icon(I.cap) + "</span>" +
              '<span><strong>Я ученик</strong><span class="kbv2-desc">Вход, первый урок, доступ после оплаты и управление подпиской.</span></span>' +
            "</a>" +
            '<span class="kbv2-arrow">' + a + "</span>" +
            '<div class="kbv2-actions">' +
              '<a class="kbv2-chip" href="' + BASE + 'students/">Не могу войти</a>' +
              '<a class="kbv2-chip" href="' + BASE + 'students/">Нет доступа после оплаты</a>' +
              '<a class="kbv2-chip" href="' + BASE + 'students/">Отменить подписку</a>' +
            "</div>" +
          "</div>" +
          '<div class="kbv2-card">' +
            '<a class="kbv2-row" href="' + BASE + 'help/">' +
              '<span class="kbv2-ic">' + icon(I.buoy) + "</span>" +
              '<span><strong>Решить проблему</strong><span class="kbv2-desc">Проверьте доступ, оплату и доставку сообщений по шагам. Не помогло — напишите нам.</span></span>' +
            "</a>" +
            '<span class="kbv2-arrow">' + a + "</span>" +
            '<div class="kbv2-actions">' +
              '<a class="kbv2-btn" href="' + SUPPORT_URL + '" target="_blank" rel="noreferrer noopener">' + icon(I.send, 16) + "Написать в поддержку</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="kbv2-community">' +
          '<a class="kbv2-mini" href="' + EXPERTS_URL + '" target="_blank" rel="noreferrer noopener">' + icon(I.expert, 16) +
            '<span><strong>Найти эксперта</strong><span class="kbv2-desc">Специалист для запуска или настройки проекта</span></span>' +
            '<span class="kbv2-arrow">' + a + "</span></a>" +
          '<a class="kbv2-mini" href="' + COMMUNITY_URL + '" target="_blank" rel="noreferrer noopener">' + icon(I.msgs, 16) +
            '<span><strong>Спросить сообщество</strong><span class="kbv2-desc">Авторы Zenedu в Telegram</span></span>' +
            '<span class="kbv2-arrow">' + a + "</span></a>" +
        "</div>" +
      "</section>"
    );
  }

  function ctaHTML() {
    return '<div class="kbv2-cta">Ещё не пользуетесь Zenedu? <a href="' + SIGNUP_URL + '">Попробовать бесплатно ' + icon(I.arrow, 14) + "</a></div>";
  }

  // Opens the site search (Fumadocs dialog) and types the query into it.
  function openSearch(query) {
    var btn = document.querySelector('[data-kb-search="hero"]');
    if (!btn) return;
    btn.click();
    var tries = 0;
    (function fill() {
      var input = document.querySelector('[role="dialog"] input');
      if (!input) {
        if (++tries < 40) setTimeout(fill, 50);
        return;
      }
      var setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      setter.call(input, query);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
    })();
  }

  function apply() {
    var home = document.querySelector(".kb-help-home");
    if (!home || !isHome()) return;
    home.classList.add("kb-home-v2");

    var search = home.querySelector('[data-kb-search="hero"]');
    if (search && !search.querySelector(".kbv2-kbd")) {
      search.appendChild(el('<kbd class="kbv2-kbd">' + (isMac() ? "⌘K" : "Ctrl K") + "</kbd>"));
    }

    var find = home.querySelector(".kb-home-find");
    if (find && !home.querySelector(".kbv2-popular")) {
      find.insertAdjacentElement("afterend", el(popularHTML()));
    }

    var section = home.querySelector('section[aria-labelledby="home-guides"]');
    var heading = section && section.querySelector("#home-guides");
    if (heading && !section.querySelector(".kbv2-all")) {
      // .kb-all-guides keeps guides-ui.js from renaming this link
      heading.insertAdjacentElement(
        "afterend",
        el('<span class="kb-all-guides kbv2-all"><a href="' + BASE + 'guides/">Все инструкции ' + icon(I.arrow, 14) + "</a></span>")
      );
    }

    var shortcuts = home.querySelector(".kb-shortcuts");
    if (shortcuts && !home.querySelector(".kbv2-help")) {
      shortcuts.insertAdjacentElement("afterend", el(helpHTML()));
    }

    var cta = home.querySelector(".kb-home-cta");
    if (cta && !home.querySelector(".kbv2-cta")) {
      cta.insertAdjacentElement("afterend", el(ctaHTML()));
    }
  }

  document.addEventListener("click", function (e) {
    var chip = e.target.closest && e.target.closest("[data-kbv2-query]");
    if (!chip) return;
    e.preventDefault();
    openSearch(chip.getAttribute("data-kbv2-query"));
  });

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      try { apply(); } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule);
  else schedule();
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
})();
