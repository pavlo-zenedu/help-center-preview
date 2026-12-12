/* New home page layout for /ru/, /uk/ and /en/.
   Loaded by guides-ui.js on every page; acts only on the home pages.
   It does not remove anything React renders: it hides old blocks with CSS (home-ui.css)
   and adds its own blocks next to them, so client-side navigation keeps working. */
(function () {
  if (window.__kbHomeV2) return;
  window.__kbHomeV2 = true;

  var SUPPORT_URL = "https://t.me/zenedusupportbot";
  var COMMUNITY_URL = "https://t.me/zeneducommunity";

  // popular: [label shown on the chip, article it opens]
  var T = {
    ru: {
      popularLabel: "Часто ищут:",
      popular: [
        ["Выдать доступ ученику", "sales/offers/access-links/"],
        ["Подключить оплату", "sales/payment-method/article-16800448/"],
        ["Создать бота", "bots/how-to-create-and-add-a-bot-in-zenedu/"],
        ["Создать рассылку", "broadcasts/how-to-create-a-broadcast/"]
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
      community: "Хотите спросить других авторов?",
      communityLink: "Сообщество Zenedu в Telegram",
      title: "Чем можем помочь?",
      sections: "Разделы"
    },
    uk: {
      popularLabel: "Часто шукають:",
      popular: [
        ["Надати доступ учню", "sales/offers/access-links/"],
        ["Підключити оплату", "sales/payment-method/article-16800448/"],
        ["Створити бота", "bots/how-to-create-and-add-a-bot-in-zenedu/"],
        ["Створити розсилку", "broadcasts/how-to-create-a-broadcast/"]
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
      community: "Хочете запитати інших авторів?",
      communityLink: "Спільнота Zenedu в Telegram",
      title: "Чим можемо допомогти?",
      sections: "Розділи"
    },
    en: {
      popularLabel: "Popular:",
      popular: [
        ["Grant student access", "sales/offers/access-links/"],
        ["Accept payments", "sales/payment-method/article-16800448/"],
        ["Create a bot", "bots/how-to-create-and-add-a-bot-in-zenedu/"],
        ["Send a broadcast", "broadcasts/how-to-create-a-broadcast/"]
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
      community: "Want to ask other creators?",
      communityLink: "Zenedu community in Telegram",
      title: "How can we help?",
      sections: "Sections"
    }
  };

  // Sections for the phone grid: [folder, name, description]. Icons are the sidebar icons (Lucide, ISC).
  var SECTIONS = {
    ru: [
      ["zenedu-overview", "О Zenedu", "Как устроена база и чем Zenedu отличается от других платформ."],
      ["get-started", "Начало работы", "Запустите курс или платный канал и доведите ученика до первого урока."],
      ["bots", "Боты", "Подключите Telegram-бота и выдайте его студенту как личный кабинет."],
      ["mini-app", "Приложение", "Приложение внутри Telegram, где ученик открывает уроки и продукты."],
      ["digital-products", "Цифровые продукты", "Уроки, шаги, задания и настройки продукта в кабинете или в боте."],
      ["chanels-groups", "Каналы и группы", "Закрытые каналы и группы Telegram: подключение, приглашения и срок доступа."],
      ["funnels", "Воронки", "Путь от первого касания до покупки: лендинги, шаги и контакты."],
      ["broadcasts", "Рассылки", "Сообщения выбранной аудитории: анонсы, допродажи и напоминания."],
      ["affiliates", "Партнёрка", "Партнёрская программа: запуск, ссылки и начисления."],
      ["automations", "Автоматизации", "Сценарии, которые сами отправляют сообщения и открывают доступ."],
      ["sales", "Продажи", "Оплата, заказы, офферы и доступ, который открывается после покупки."],
      ["zenedu-web", "Zenedu Web", "Веб-платформа для учеников, которые заходят не из Telegram."],
      ["audience", "Аудитория", "Профили подписчиков, сегменты и данные вашей аудитории."],
      ["chats", "Чаты", "Переписка с подписчиками прямо из кабинета Zenedu."],
      ["integrations", "Интеграции", "Аналитика, таблицы, вебхуки и другие внешние сервисы."],
      ["settings", "Настройки", "Команда, уведомления и параметры аккаунта."]
    ],
    uk: [
      ["zenedu-overview", "Про Zenedu", "Як влаштована база і чим Zenedu відрізняється від інших платформ."],
      ["get-started", "Початок роботи", "Запустіть курс або платний канал і доведіть учня до першого уроку."],
      ["bots", "Боти", "Підключіть Telegram-бота і видайте його студенту як особистий кабінет."],
      ["mini-app", "Додаток", "Застосунок у Telegram, де учень відкриває уроки та продукти."],
      ["digital-products", "Цифрові продукти", "Уроки, кроки, завдання й налаштування продукту в кабінеті або в боті."],
      ["chanels-groups", "Канали і групи", "Закриті канали й групи Telegram: підключення, запрошення і строк доступу."],
      ["funnels", "Воронки", "Шлях від першого дотику до покупки: лендінги, кроки й контакти."],
      ["broadcasts", "Розсилки", "Повідомлення обраній аудиторії: анонси, допродажі й нагадування."],
      ["affiliates", "Партнерка", "Партнерська програма: запуск, посилання й нарахування."],
      ["automations", "Автоматизації", "Сценарії, які самі надсилають повідомлення й відкривають доступ."],
      ["sales", "Продажі", "Оплата, замовлення, офери й доступ, що відкривається після покупки."],
      ["zenedu-web", "Zenedu Web", "Вебплатформа для учнів, які заходять не з Telegram."],
      ["audience", "Аудиторія", "Профілі підписників, сегменти й дані вашої аудиторії."],
      ["chats", "Чати", "Листування з підписниками просто з кабінету Zenedu."],
      ["integrations", "Інтеграції", "Аналітика, таблиці, вебхуки та інші зовнішні сервіси."],
      ["settings", "Налаштування", "Команда, сповіщення й параметри акаунта."]
    ],
    en: [
      ["zenedu-overview", "Zenedu overview", "How the help center is organized and what Zenedu is for."],
      ["get-started", "Get started", "Launch a course or paid channel and get a student to the first lesson."],
      ["bots", "Bots", "Connect a Telegram bot and give each student a personal cabinet."],
      ["mini-app", "Mini App", "The Telegram app where a student opens lessons and products."],
      ["digital-products", "Digital products", "Lessons, steps, assignments, and product settings in the cabinet or bot."],
      ["chanels-groups", "Channels & groups", "Private Telegram channels and groups: connecting, invites, and access time."],
      ["funnels", "Funnels", "The path from the first visit to a purchase: landings, steps, and contacts."],
      ["broadcasts", "Broadcasts", "Messages to a chosen audience: announcements, offers, and reminders."],
      ["affiliates", "Affiliates", "The partner program: launch, links, and payouts."],
      ["automations", "Automations", "Scenarios that send messages and open access on their own."],
      ["sales", "Sales", "Payments, orders, offers, and the access that opens after a purchase."],
      ["zenedu-web", "Zenedu Web", "The web platform for students who are not coming from Telegram."],
      ["audience", "Audience", "Subscriber profiles, segments, and the data you have on your audience."],
      ["chats", "Chats", "Conversations with subscribers from the Zenedu cabinet."],
      ["integrations", "Integrations", "Analytics, spreadsheets, webhooks, and other outside services."],
      ["settings", "Settings", "Team, notifications, and account settings."]
    ]
  };
  var SECTION_ICONS = {
    "zenedu-overview": "<path d=\"M12 5v16\"></path><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"></path>",
    "get-started": "<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"></path><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\"></path><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\"></path><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\"></path>",
    "bots": "<path d=\"M12 8V4H8\"></path><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"></rect><path d=\"M2 14h2\"></path><path d=\"M20 14h2\"></path><path d=\"M15 13v2\"></path><path d=\"M9 13v2\"></path>",
    "mini-app": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"></rect><path d=\"M12 18h.01\"></path>",
    "digital-products": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"></path><path d=\"M12 22V12\"></path><polyline points=\"3.29 7 12 12 20.71 7\"></polyline><path d=\"m7.5 4.27 9 5.15\"></path>",
    "chanels-groups": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"></path><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle>",
    "funnels": "<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\"></path>",
    "broadcasts": "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\"></path><path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\"></path><path d=\"M8 6v8\"></path>",
    "affiliates": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"></path><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"></path><path d=\"m21 3 1 11h-2\"></path><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"></path><path d=\"M3 4h8\"></path>",
    "automations": "<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"></rect><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"></path><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"></rect>",
    "sales": "<path d=\"M12 3v18\"></path><path d=\"M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6\"></path>",
    "zenedu-web": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"></path><path d=\"M2 12h20\"></path>",
    "audience": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"></path><circle cx=\"12\" cy=\"7\" r=\"4\"></circle>",
    "chats": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"></path>",
    "integrations": "<path d=\"M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2\"></path><path d=\"m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06\"></path><path d=\"m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8\"></path>",
    "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>"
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

  function popularHTML(L, base) {
    var chips = L.popular.map(function (p) {
      return '<a class="kbv2-chip" href="' + base + p[1] + '">' + p[0] + "</a>";
    }).join("");
    return '<div class="kbv2-popular"><span>' + L.popularLabel + "</span>" + chips + "</div>";
  }

  // Shown on phones only (home-ui.css): there the sidebar is hidden behind the menu button.
  function sectionsHTML(L, lang, base) {
    var cards = SECTIONS[lang].map(function (s) {
      return (
        '<a class="kbv2-section" href="' + base + s[0] + '/">' +
          '<span class="kbv2-ic">' + icon(SECTION_ICONS[s[0]]) + "</span>" +
          "<span><strong>" + s[1] + '</strong><span class="kbv2-desc">' + s[2] + "</span></span>" +
        "</a>"
      );
    }).join("");
    return '<section class="kbv2-sections" aria-labelledby="kbv2-sections-title"><h2 id="kbv2-sections-title">' + L.sections + "</h2>" +
      '<div class="kbv2-section-grid">' + cards + "</div></section>";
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
        '<p class="kbv2-community">' + L.community + ' <a href="' + COMMUNITY_URL + '" target="_blank" rel="noreferrer noopener">' + L.communityLink + "</a></p>" +
      "</section>"
    );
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

    // The old h1 repeats the site name from the header; home-ui.css hides it and this one takes its place.
    var h1 = home.querySelector(".kb-home-intro h1");
    if (h1 && !home.querySelector(".kbv2-title")) {
      h1.insertAdjacentElement("afterend", el('<h1 class="kbv2-title">' + L.title + "</h1>", lang));
    }

    var search = home.querySelector('[data-kb-search="hero"]');
    if (search && !search.querySelector(".kbv2-kbd")) {
      search.appendChild(el('<kbd class="kbv2-kbd">' + (isMac() ? "⌘K" : "Ctrl K") + "</kbd>", lang));
    }

    var find = home.querySelector(".kb-home-find");
    if (find && !home.querySelector(".kbv2-popular")) {
      find.insertAdjacentElement("afterend", el(popularHTML(L, base), lang));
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
    if (section && !home.querySelector(".kbv2-sections")) {
      section.insertAdjacentElement("afterend", el(sectionsHTML(L, lang, base), lang));
    }

    var shortcuts = home.querySelector(".kb-shortcuts");
    if (shortcuts && !home.querySelector(".kbv2-help")) {
      shortcuts.insertAdjacentElement("afterend", el(helpHTML(L, base), lang));
    }
  }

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
