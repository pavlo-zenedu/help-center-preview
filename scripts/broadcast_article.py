"""Text of «Как создать рассылку» in ru, uk and en, written to the zenedu-kb skill.

Blocks:
  ("p", inline)                 paragraph
  ("h2", text)                  section heading (goes to the table of contents)
  ("steps", [(title, [blocks])]) Fumadocs Steps; each step opens with an unnumbered h3
  ("img", key)                  screenshot from IMAGES
  ("ul", [inline, ...])         list
Inline text uses **bold** and [text](href) only.
"""

M = "/help-center-preview/_next/static/media/"

IMAGES = {
    "ru": {
        "menu": ("Раздел «Рассылки» в меню «Маркетинг»", M + "f8b98042bc090f62e530ad09.3te6sm5n70_8e.png", 247, 322),
        "content": ("Шаг «Контент»: название, текст, вложения и кнопки", M + "d14ac121b6482396062eb598.1j8mwic-e1hc3.png", 1535, 731),
        "recipients": ("Шаг «Получатели»: счётчик и фильтры", M + "c4a35c018271ed5fb97b1993.33dm10-0lg8hb.png", 1558, 499),
        "send": ("Шаг «Отправка»: отправить сейчас или запланировать", M + "758c23be9a42d62c2ce730c3.1arzm4bady_l6.png", 1557, 291),
        "list": ("Список рассылок: статус, доставлено и кликнули", M + "29375a8dc0ec6d46cd97ad65.2-77utgwg97nq.png", 1563, 406),
    },
    "uk": {
        "menu": ("Кнопка «Створити розсилку» в порожньому списку", M + "430227b07c1e8346379a01fa.02_85w4lo9as9.png", 1567, 801),
        "content": ("Крок «Контент»: назва, текст, вкладення і кнопки", M + "edeab683d05374d00be14703.0rd6ce0fp-snq.png", 1549, 735),
        "recipients": ("Крок «Отримувачі»: лічильник і фільтри", M + "112d6855a9c633de7a8cd74f.457idtda8mgkb.png", 1567, 808),
        "send": ("Крок «Надсилання»: надіслати зараз або запланувати", M + "33bfc82d249aa8efe960ab31.10w6_lrozwh5w.png", 1557, 403),
        "list": ("Список розсилок: статус, доставлено і клікнули", M + "480f1f830cf862577ebef860.3asxy8nxkpigu.png", 1568, 412),
    },
    "en": {
        "menu": ("Broadcasts in the Marketing menu", M + "7be7441b2f83aaa721217ada.2w66cqa4znb-3.png", 247, 333),
        "content": ("Content step: name, text, attachments, and buttons", M + "f71167336097dbab2ae7dbe8.01xnpjo6w9rxy.png", 1540, 735),
        "recipients": ("Recipients step: the counter and filters", M + "b8e54d78d7d9eed5747757e1.1y_z_1tuokt2z.png", 1551, 460),
        "send": ("Send step: send now or schedule", M + "559319f7cf8af3059185b31a.30aa56iywe_hx.png", 1555, 304),
        "list": ("Broadcast list: status, delivered, and clicked", M + "9faae36dc483201c1fa8ae3e.02vuxnf47j9z7.png", 1572, 398),
    },
}

SUPPORT = "https://t.me/zenedusupportbot"

ARTICLE = {
    "ru": [
        ("p", "Рассылка — это сообщение, которое вы сами отправляете подписчикам бота в Telegram. Так удобно напомнить о старте потока, рассказать о новом курсе или поделиться скидкой."),
        ("p", "Сообщение приходит в личный чат с ботом: не на почту, не в канал и не на веб-платформу. Подготовить рассылку можно за несколько минут, а отправить сразу или в выбранное время."),
        ("steps", [
            ("Откройте раздел «Рассылки»", [
                ("p", "Перейдите в **Маркетинг** → **Рассылки** и нажмите **Создать рассылку**. Раздел доступен на тарифах **Basic** и **Pro** и в пробном периоде."),
                ("p", "Владелец и администратор видят раздел сразу. Сотруднику нужно право **«Доступ к разделу «Рассылки»»**, если его нет — [выдайте право в настройках сотрудника](/ru/settings/how-to-add-an-employee/)."),
                ("img", "menu"),
            ]),
            ("Напишите сообщение", [
                ("p", "На шаге **Контент** заполните **Название** и **Текст**. Текст может быть до 4096 символов, а если к нему прикреплён файл — до 1024."),
                ("p", "Чтобы прикрепить файл, нажмите **Добавить**: откроется бот, отправьте файл ему с того же аккаунта Telegram. Загрузить файл прямо в кабинете нельзя."),
                ("img", "content"),
                ("p", "**Защита контента** по умолчанию выключена, **Предпросмотр ссылок** включён. Нажмите **Сохранить и продолжить**, и рассылка сохранится как **Черновик**."),
            ]),
            ("Выберите получателей", [
                ("p", "По умолчанию сообщение получат все активные подписчики бота, кроме тех, кто его заблокировал. Счётчик сразу показывает, сколько человек получат рассылку."),
                ("p", "Чтобы написать только части аудитории, откройте **Фильтры**. Удобнее всего поставить нужным подписчикам тег и отфильтровать по нему. Выбрать людей по одному нельзя, а одному человеку проще [написать в чат](/ru/chats/how-to-send-a-message-to-a-specific-subscriber/)."),
                ("img", "recipients"),
                ("p", "Рассылке нужен подключённый бот и хотя бы один активный подписчик. Если бота ещё нет, [создайте и добавьте его](/ru/bots/how-to-create-and-add-a-bot-in-zenedu/). Когда получатели выбраны, нажмите **Сохранить и продолжить**."),
            ]),
            ("Отправьте или запланируйте", [
                ("p", "Сначала нажмите **Предпросмотр**: тестовое сообщение придёт вам в Telegram, и вы увидите его так же, как подписчики."),
                ("p", "Затем нажмите **Отправить сейчас**, чтобы поставить рассылку в очередь, или **Запланировать**. Время указывается в часовом поясе проекта."),
                ("img", "send"),
                ("p", "Каждая рассылка уходит один раз, повтора по расписанию нет. Чтобы сообщения уходили сами по сценарию, настройте [автоматизацию](/ru/automations/how-to-set-up-automations/). Не готовы отправлять? Нажмите **Сохранить и выйти**, черновик останется в списке."),
            ]),
        ]),
        ("h2", "Как понять, что рассылка ушла"),
        ("p", "В списке рассылок статус сменится на **Отправлена**, а подписчики увидят сообщение в чате с ботом. В колонке **Доставлено** «6 / 8» означает, что под фильтр подходили 8 человек и Telegram принял 6 сообщений. Это не число прочитавших."),
        ("p", "**Кликнули** показывает процент тех, кто нажал хотя бы одну кнопку. Переходы по ссылке в режиме **Напрямую** сюда не попадают."),
        ("img", "list"),
        ("h2", "Как изменить или отменить рассылку"),
        ("p", "Запланированную рассылку отмените кнопкой **Отменить**: она вернётся в **Черновик**, и ничего не уйдёт. Если собираетесь остановить бота, сначала отмените запланированные рассылки."),
        ("p", "Отправленную рассылку изменить нельзя. Нажмите **Дублировать**, поправьте копию и отправьте её. **Удалить у подписчиков** можно в течение 48 часов с начала отправки, после этого цифры статистики пропадут."),
        ("h2", "Похожие статьи"),
        ("ul", [
            "[Как выполнять массовые действия с подписчиками](/ru/audience/how-to-do-mass-actions-with-subscribers/)",
            "[Как написать сообщение подписчику](/ru/chats/how-to-send-a-message-to-a-specific-subscriber/)",
            "[Как работать с воронками](/ru/funnels/how-to-work-with-funnels/)",
            "[Как настроить автоматизацию](/ru/automations/how-to-set-up-automations/)",
            "[Как добавить сотрудника](/ru/settings/how-to-add-an-employee/)",
        ]),
        ("p", "Не помогло? [Напишите в поддержку](" + SUPPORT + ")."),
    ],
    "uk": [
        ("p", "Розсилка — це повідомлення, яке ви самі надсилаєте підписникам бота в Telegram. Так зручно нагадати про старт потоку, розповісти про новий курс або поділитися знижкою."),
        ("p", "Повідомлення приходить в особистий чат із ботом: не на пошту, не в канал і не на вебплатформу. Підготувати розсилку можна за кілька хвилин, а надіслати одразу або в обраний час."),
        ("steps", [
            ("Відкрийте розділ «Розсилки»", [
                ("p", "Перейдіть у **Маркетинг** → **Розсилки** і натисніть **Нова розсилка**. Якщо список порожній, кнопка називається **Створити розсилку**. Розділ доступний на тарифах **Basic** і **Pro** та в пробному періоді."),
                ("p", "Власник і адміністратор бачать розділ одразу. Співробітнику потрібне право **«Доступ до розділу «Розсилки»»**, якщо його немає — [надайте право в налаштуваннях співробітника](/uk/settings/how-to-add-an-employee/)."),
                ("img", "menu"),
            ]),
            ("Напишіть повідомлення", [
                ("p", "На кроці **Контент** заповніть **Назва** і **Текст**. Текст може бути до 4096 символів, а якщо до нього прикріплено файл — до 1024."),
                ("p", "Щоб прикріпити файл, натисніть **Додати**: відкриється бот, надішліть файл йому з того самого акаунта Telegram. Завантажити файл просто в кабінеті не можна."),
                ("img", "content"),
                ("p", "**Захист контенту** за замовчуванням вимкнений, **Перегляд посилань** увімкнений. Натисніть **Зберегти і продовжити**, і розсилка збережеться як **Чернетка**."),
            ]),
            ("Оберіть отримувачів", [
                ("p", "За замовчуванням повідомлення отримають усі активні підписники бота, крім тих, хто його заблокував. Лічильник одразу показує, скільки людей отримають розсилку."),
                ("p", "Щоб написати лише частині аудиторії, відкрийте **Фільтри**. Найзручніше поставити потрібним підписникам тег і відфільтрувати за ним. Обрати людей по одному не можна, а одній людині простіше [написати в чат](/uk/chats/how-to-send-a-message-to-a-specific-subscriber/)."),
                ("img", "recipients"),
                ("p", "Розсилці потрібен підключений бот і хоча б один активний підписник. Якщо бота ще немає, [створіть і додайте його](/uk/bots/how-to-create-and-add-a-bot-in-zenedu/). Коли отримувачів обрано, натисніть **Зберегти і продовжити**."),
            ]),
            ("Надішліть або заплануйте", [
                ("p", "Спершу натисніть **Перегляд**: тестове повідомлення прийде вам у Telegram, і ви побачите його так само, як підписники."),
                ("p", "Потім натисніть **Надіслати зараз**, щоб поставити розсилку в чергу, або **Запланувати**. Час вказується в часовому поясі проєкту."),
                ("img", "send"),
                ("p", "Кожна розсилка надсилається один раз, повтору за розкладом немає. Щоб повідомлення надходили самі за сценарієм, налаштуйте [автоматизацію](/uk/automations/how-to-set-up-automations/). Ще не готові надсилати? Натисніть **Зберегти і вийти**, чернетка залишиться в списку."),
            ]),
        ]),
        ("h2", "Як зрозуміти, що розсилка пішла"),
        ("p", "У списку розсилок статус зміниться на **Відправлена**, а підписники побачать повідомлення в чаті з ботом. У колонці **Доставлено** «6 / 8» означає, що під фільтр підходили 8 людей і Telegram прийняв 6 повідомлень. Це не кількість тих, хто прочитав."),
        ("p", "**Клікнули** показує відсоток тих, хто натиснув хоча б одну кнопку. Переходи за посиланням у режимі напряму сюди не потрапляють."),
        ("img", "list"),
        ("h2", "Як змінити або скасувати розсилку"),
        ("p", "Заплановану розсилку скасуйте кнопкою **Скасувати**: вона повернеться в **Чернетка**, і нічого не піде. Якщо збираєтеся зупинити бота, спершу скасуйте заплановані розсилки."),
        ("p", "Надіслану розсилку змінити не можна. Натисніть **Дублювати**, виправте копію й надішліть її. **Видалити у підписників** можна протягом 48 годин від початку надсилання, після цього цифри статистики зникнуть."),
        ("h2", "Схожі статті"),
        ("ul", [
            "[Як виконувати масові дії з підписниками](/uk/audience/how-to-do-mass-actions-with-subscribers/)",
            "[Як надіслати повідомлення підписнику](/uk/chats/how-to-send-a-message-to-a-specific-subscriber/)",
            "[Як працювати з воронками](/uk/funnels/how-to-work-with-funnels/)",
            "[Як налаштувати автоматизацію](/uk/automations/how-to-set-up-automations/)",
            "[Як додати співробітника](/uk/settings/how-to-add-an-employee/)",
        ]),
        ("p", "Не допомогло? [Напишіть у підтримку](" + SUPPORT + ")."),
    ],
    "en": [
        ("p", "A broadcast is a message you send yourself to your bot's subscribers in Telegram. Use it to remind students that a new cohort starts, announce a new course, or share a discount."),
        ("p", "The message arrives in the private chat with your bot, not by email, in a channel, or on the web platform. It takes a few minutes to prepare, and you can send it right away or at a time you choose."),
        ("steps", [
            ("Open Broadcasts", [
                ("p", "Go to **Marketing** → **Broadcasts** and click **New broadcast**. If the list is empty, the button is **Create broadcast**. Broadcasts are available on the **Basic** and **Pro** plans and during the trial."),
                ("p", "The owner and administrators see the section right away. An employee needs the **Access to the Broadcasts section** permission. If they don't have it, [grant it in the employee settings](/en/settings/how-to-add-an-employee/)."),
                ("img", "menu"),
            ]),
            ("Write the message", [
                ("p", "On the **Content** step, fill in **Name** and **Text**. Text can be up to 4096 characters, or up to 1024 when a file is attached."),
                ("p", "To attach a file, click **Add**: the bot opens, and you send the file to it from the same Telegram account. You can't upload a file in the cabinet itself."),
                ("img", "content"),
                ("p", "**Content protection** is off by default, and **Preview links** is on. Click **Save and continue**, and the broadcast is saved as a **Draft**."),
            ]),
            ("Choose recipients", [
                ("p", "By default every active subscriber of the bot gets the message, except people who blocked it. The counter shows right away how many people will receive the broadcast."),
                ("p", "To reach only part of your audience, open **Filters**. The easiest way is to tag the subscribers you need and filter by that tag. You can't pick people one by one, and for a single person it's easier to [write to them in the chat](/en/chats/how-to-send-a-message-to-a-specific-subscriber/)."),
                ("img", "recipients"),
                ("p", "A broadcast needs a connected bot and at least one active subscriber. If you don't have a bot yet, [create and add one](/en/bots/how-to-create-and-add-a-bot-in-zenedu/). When the recipients are set, click **Save and continue**."),
            ]),
            ("Send or schedule", [
                ("p", "First click **Preview**: a test message arrives in your Telegram, so you see it the way subscribers will."),
                ("p", "Then click **Send now** to put the broadcast in the queue, or **Schedule**. The time is in the project's time zone."),
                ("img", "send"),
                ("p", "Each broadcast is sent once, and there is no repeat schedule. To send messages automatically in a scenario, set up an [automation](/en/automations/how-to-set-up-automations/). Not ready to send? Click **Save and exit**, and the draft stays in the list."),
            ]),
        ]),
        ("h2", "How to tell it was sent"),
        ("p", "In the broadcast list the status changes to **Sent**, and subscribers see the message in the chat with your bot. In the **Delivered** column, \"6 / 8\" means 8 people matched the filter and Telegram accepted 6 messages. It is not the number of people who read it."),
        ("p", "**Clicked** shows the percentage of people who clicked at least one button. Clicks on a link sent directly are not counted."),
        ("img", "list"),
        ("h2", "How to change or cancel a broadcast"),
        ("p", "Cancel a scheduled broadcast with **Unschedule**: it goes back to **Draft**, and nothing is sent. If you plan to stop the bot, cancel scheduled broadcasts first."),
        ("p", "You can't edit a broadcast after it's sent. Click **Duplicate**, fix the copy, and send it. **Delete from subscribers** is available for 48 hours from the start of sending, after which the statistics are gone."),
        ("h2", "Related articles"),
        ("ul", [
            "[How to do mass actions with subscribers](/en/audience/how-to-do-mass-actions-with-subscribers/)",
            "[How to send a message to a specific subscriber](/en/chats/how-to-send-a-message-to-a-specific-subscriber/)",
            "[How to work with funnels](/en/funnels/how-to-work-with-funnels/)",
            "[How to set up automations](/en/automations/how-to-set-up-automations/)",
            "[How to add an employee](/en/settings/how-to-add-an-employee/)",
        ]),
        ("p", "Still stuck? [Contact support](" + SUPPORT + ")."),
    ],
}
