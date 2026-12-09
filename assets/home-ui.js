/* New home page layout for /ru/, /uk/ and /en/.
   Loaded by guides-ui.js on every page; acts only on the home pages.
   It does not remove anything React renders: it hides old blocks with CSS (home-ui.css)
   and adds its own blocks next to them, so client-side navigation keeps working. */
(function () {
  if (window.__kbHomeV2) return;
  window.__kbHomeV2 = true;

  var SUPPORT_URL = "https://t.me/zenedusupportbot";
  var EXPERTS_URL = "https://zenedu.notion.site/Zenedu-Experts-1f041263415647c0853c30bdbdbf0ec8?pvs=74";
  var COMMUNITY_URL = "https://t.me/zeneducommunity";
  var SIGNUP_URL = "https://app.zenedu.io/login";

  // popular: [label shown on the chip, query sent to the site search]
  var T = {
    ru: {
      popularLabel: "Часто ищут:",
      popular: [
        ["Выдать доступ ученику", "доступ ученику"],
        ["Подключить оплату", "оплата"],
        ["Создать бота", "бот"],
        ["Настроить рассылку", "рассылка"]
      ],
      allGuides: "Все инструкции",
      help: "Нужна помощь?",
      student: "Я ученик",
      studentText: "Вход, первый урок, доступ после оплаты и управление подпиской.",
      studentLinks: [
        ["Нет доступа после оплаты", "students/paid-but-no-access/"],
        ["Отменить подписку", "students/how-to-cancel-subscription/"]
      ],
      problem: "Решить проблему",
      problemText: "Проверьте доступ, оплату и доставку сообщений по шагам. Не помогло — напишите нам.",
      support: "Написать в поддержку",
      expert: "Найти эксперта",
      expertText: "Специалист для запуска или настройки проекта",
      community: "Спросить сообщество",
      communityText: "Авторы Zenedu в Telegram",
      ctaText: "Ещё не пользуетесь Zenedu?",
      cta: "Попробовать бесплатно"
    },
    uk: {
      popularLabel: "Часто шукають:",
      popular: [
        ["Надати доступ учню", "доступ учню"],
        ["Підключити оплату", "оплата"],
        ["Створити бота", "бот"],
        ["Налаштувати розсилку", "розсилка"]
      ],
      allGuides: "Усі інструкції",
      help: "Потрібна допомога?",
      student: "Я учень",
      studentText: "Вхід, перший урок, доступ після оплати й керування підпискою.",
      studentLinks: [
        ["Немає доступу після оплати", "students/paid-but-no-access/"],
        ["Скасувати підписку", "students/how-to-cancel-subscription/"]
      ],
      problem: "Розв’язати проблему",
      problemText: "Перевірте доступ, оплату й доставку повідомлень покроково. Не допомогло — напишіть нам.",
      support: "Написати в підтримку",
      expert: "Знайти експерта",
      expertText: "Фахівець для запуску чи налаштування проєкту",
      community: "Запитати у спільноті",
      communityText: "Автори Zenedu в Telegram",
      ctaText: "Ще не користуєтеся Zenedu?",
      cta: "Спробувати безплатно"
    },
    en: {
      popularLabel: "Popular:",
      popular: [
        ["Grant student access", "student access"],
        ["Accept payments", "payment"],
        ["Create a bot", "bot"],
        ["Send a broadcast", "broadcast"]
      ],
      allGuides: "All guides",
      help: "Need help?",
      student: "I'm a student",
      studentText: "Sign in, open a lesson, get access after payment, or manage a subscription.",
      studentLinks: [
        ["No access after payment", "students/paid-but-no-access/"],
        ["Cancel a subscription", "students/how-to-cancel-subscription/"]
      ],
      problem: "Troubleshooting",
      problemText: "Check access, payments, and message delivery step by step. Still stuck? Write to us.",
      support: "Contact support",
      expert: "Find an expert",
      expertText: "A specialist to help launch or set up your project",
      community: "Ask the community",
      communityText: "Zenedu creators in Telegram",
      ctaText: "Not using Zenedu yet?",
      cta: "Try it for free"
    }
  };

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

  // Returns "ru" | "uk" | "en" on a home page, otherwise null.
  function homeLang() {
    var m = location.pathname.match(/\/help-center-preview\/(ru|uk|en)\/?$/);
    return m ? m[1] : null;
  }
  function isMac() {
    return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  }
  function el(html, lang) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    var node = t.content.firstChild;
    node.setAttribute("data-kbv2", lang);
    return node;
  }

  function popularHTML(L) {
    var chips = L.popular.map(function (p) {
      return '<button type="button" class="kbv2-chip" data-kbv2-query="' + p[1] + '">' + p[0] + "</button>";
    }).join("");
    return '<div class="kbv2-popular"><span>' + L.popularLabel + "</span>" + chips + "</div>";
  }

  function helpHTML(L, base) {
    var a = icon(I.arrow, 16);
    var quick = L.studentLinks.map(function (item) {
      return '<a class="kbv2-chip" href="' + base + item[1] + '">' + item[0] + "</a>";
    }).join("");
    return (
      '<section class="kbv2-help" aria-labelledby="kbv2-help-title">' +
        '<h2 id="kbv2-help-title">' + L.help + "</h2>" +
        '<div class="kbv2-help-grid">' +
          '<div class="kbv2-card">' +
            '<a class="kbv2-row" href="' + base + 'students/">' +
              '<span class="kbv2-ic">' + icon(I.cap) + "</span>" +
              "<span><strong>" + L.student + '</strong><span class="kbv2-desc">' + L.studentText + "</span></span>" +
            "</a>" +
            '<span class="kbv2-arrow">' + a + "</span>" +
            '<div class="kbv2-actions">' + quick + "</div>" +
          "</div>" +
          '<div class="kbv2-card">' +
            '<a class="kbv2-row" href="' + base + 'help/">' +
              '<span class="kbv2-ic">' + icon(I.buoy) + "</span>" +
              "<span><strong>" + L.problem + '</strong><span class="kbv2-desc">' + L.problemText + "</span></span>" +
            "</a>" +
            '<span class="kbv2-arrow">' + a + "</span>" +
            '<div class="kbv2-actions">' +
              '<a class="kbv2-btn" href="' + SUPPORT_URL + '" target="_blank" rel="noreferrer noopener">' + icon(I.send, 16) + L.support + "</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="kbv2-community">' +
          '<a class="kbv2-mini" href="' + EXPERTS_URL + '" target="_blank" rel="noreferrer noopener">' + icon(I.expert, 16) +
            "<span><strong>" + L.expert + '</strong><span class="kbv2-desc">' + L.expertText + "</span></span>" +
            '<span class="kbv2-arrow">' + a + "</span></a>" +
          '<a class="kbv2-mini" href="' + COMMUNITY_URL + '" target="_blank" rel="noreferrer noopener">' + icon(I.msgs, 16) +
            "<span><strong>" + L.community + '</strong><span class="kbv2-desc">' + L.communityText + "</span></span>" +
            '<span class="kbv2-arrow">' + a + "</span></a>" +
        "</div>" +
      "</section>"
    );
  }

  function ctaHTML(L) {
    return '<div class="kbv2-cta">' + L.ctaText + ' <a href="' + SIGNUP_URL + '">' + L.cta + " " + icon(I.arrow, 14) + "</a></div>";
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
    var lang = homeLang();
    var home = document.querySelector(".kb-help-home");
    if (!home || !lang) return;
    var L = T[lang];
    var base = "/help-center-preview/" + lang + "/";
    home.classList.add("kb-home-v2");

    // After a language switch React may keep the same page: drop blocks added for another language.
    home.querySelectorAll("[data-kbv2]").forEach(function (n) {
      if (n.getAttribute("data-kbv2") !== lang) n.remove();
    });

    var search = home.querySelector('[data-kb-search="hero"]');
    if (search && !search.querySelector(".kbv2-kbd")) {
      search.appendChild(el('<kbd class="kbv2-kbd">' + (isMac() ? "⌘K" : "Ctrl K") + "</kbd>", lang));
    }

    var find = home.querySelector(".kb-home-find");
    if (find && !home.querySelector(".kbv2-popular")) {
      find.insertAdjacentElement("afterend", el(popularHTML(L), lang));
    }

    var section = home.querySelector('section[aria-labelledby="home-guides"]');
    var heading = section && section.querySelector("#home-guides");
    if (heading && !section.querySelector(".kbv2-all")) {
      // .kb-all-guides keeps guides-ui.js from renaming this link
      heading.insertAdjacentElement(
        "afterend",
        el('<span class="kb-all-guides kbv2-all"><a href="' + base + 'guides/">' + L.allGuides + " " + icon(I.arrow, 14) + "</a></span>", lang)
      );
    }

    var shortcuts = home.querySelector(".kb-shortcuts");
    if (shortcuts && !home.querySelector(".kbv2-help")) {
      shortcuts.insertAdjacentElement("afterend", el(helpHTML(L, base), lang));
    }

    var cta = home.querySelector(".kb-home-cta");
    if (cta && !home.querySelector(".kbv2-cta")) {
      cta.insertAdjacentElement("afterend", el(ctaHTML(L), lang));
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
