# Як інтегрувати Zenedu з іншими сервісами через Zapier
URL: /help-center-preview/uk/integrations/how-to-integrate-zenedu-with-zapier-apps
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/uk/integrations/how-to-integrate-zenedu-with-zapier-apps.mdx

Zapier пов’язує Zenedu з іншими сервісами. Наприклад, можна додавати нові замовлення в таблицю або передавати дані підписників у CRM.

---

## Як інтегрувати Zapier із Zenedu [#h_b1a1e2277a]

**Крок 1. Підготуйтеся до інтеграції**

Перед інтеграцією переконайтеся, що на вашому акаунті є хоча б один підписник або замовлення, залежно від зв'язку, який ви хочете створити за допомогою Zenedu і Zapier.

Це дасть змогу Zapier отримати зразки даних з вашого акаунту для перевірки з'єднання.

**Крок 2. Створіть та налаштуйте Zap**

Zenedu може відправляти вихідні сигнали щоразу, коли у вас з'являється новий підписник, нове замовлення або змінюється статус замовлення.

Zapier слухає ці сигнали та, в свою чергу, створює або оновлює дані в інших сервісах.

- Авторизуйтесь на сайті Zapier і натисніть Create Zap
- У вікні Trigger виберіть (знайдіть через пошук) Zenedu:

![](</help-center-preview/_next/static/media/39aed9ffecde86d3c85a3c63.17ucbco3o_ygj.webp>)

- Оберіть потрібну подію **(Event)**

- Оберіть **New Subscriber**, щоб отримувати дані нового передплатника

- Оберіть **New Order**, щоб отримувати дані нового замовлення

- Оберіть **New Order Status**, щоб отримувати дані про оновлення статусу замовлення

Виберіть New Subscriber Contacts, якщо потрібні дані підписника після того, як він додав свої контакти.

![](</help-center-preview/_next/static/media/2c4ebe0f8c55211fa5fea883.1g8dzvmmu5-1m.webp>)

**Крок 3. Підключіть акаунт Zenedu до Zapier**

Після вибору тригера вам необхідно під'єднатися до свого акаунту Zenedu.

Для підключення знадобиться API-токен проєкту Zenedu.

У Zenedu відкрийте «Налаштування → Проєкт → API та вебхуки» й скопіюйте API-токен.

![Розділ «API та вебхуки» в налаштуваннях проєкту](</help-center-preview/_next/static/media/d9311f80c00afb3fe646b8bd.057xmi7meb_fu.jpg>)

У Zapier у розділі Account натисніть Sign In і вставте скопійований токен у вікні підключення Zenedu.

![](</help-center-preview/_next/static/media/addd74874980d8b65205fae3.1lqu9vrviw9-b.webp>)

![](</help-center-preview/_next/static/media/f935439496b5d2c7dc69142a.3x1u5rz48ybeh.webp>)

**Крок 4. Оберіть і протестуйте бота**

Наступним кроком необхідно вибрати бота з випадаючого списку, з даними якого ви працюватимете надалі. Після перейдіть до тесту, щоб переконатися, що все налаштовано коректно:

![](</help-center-preview/_next/static/media/6912f277ecf0d95f4bf746b2.1u8cvx32utq4y.webp>)

Тепер ви можете підключити будь-який інший застосунок Zapier 🙌🏻

---

### Приклад інтеграції Zenedu x Google Sheets [#h_5ebde6ede0]

​  
Щоб створити інтеграцію з Google Sheets, відкрийте Zapier і створіть новий Zap :

![](</help-center-preview/_next/static/media/189ad74aad7d228a5991e361.1p40l3nk5u9a9.png>)

Далі виберіть тригер:  
​  
​

![](</help-center-preview/_next/static/media/f261790be8cf539b95c2b0ea.35pj0q58tmp2j.png>)

У вікні, що відкрилося, виберіть Zenedu або ж знайдіть Zenedu через пошук:   
​  
​  
​

![](</help-center-preview/_next/static/media/ce0ff332dea4ab6ac3a6b7b3.3abj3j4hmo91d.png>)

У полі Event виберіть New Order, щоб передавати до таблиці кожне нове замовлення.

![](</help-center-preview/_next/static/media/29fe7423bb6a38f24b0a261a.3ey6c2mbo8vsm.png>)

Виберіть ваш Zenedu акаунт і натисніть **"Продовжити"** :

![](</help-center-preview/_next/static/media/b91d3cd2422c2a9d4aabf91e.2a6c0kmk799d6.png>)

Вкажіть з яким ботом відбуватиметься інтеграція:  
​  
​

![](</help-center-preview/_next/static/media/4fb8e80f13fcf333b2390e91.2-w3wc6jf_o1h.png>)

Переконайтеся в тому, що тригер працює коректно:   
​  
​

![](</help-center-preview/_next/static/media/d352dfd675d59d08a80523c8.0ufakku6pbfup.png>)

Якщо все налаштовано правильно - ви побачите такий результат:   
​  
Перевірте правильність даних і натисніть **"Продовжити"**  
​

![](</help-center-preview/_next/static/media/5f6833f1e55e74b117c48e02.23mayhl3azcqq.png>)

**Важливо!   
Перед тим як продовжити налаштування інтеграції - створіть гугл таблицю з необхідними полями:**  
​  
​

![](</help-center-preview/_next/static/media/66bd36a6906dafc1576c685c.3hpqdsuhrmvjg.png>)

Після успішних результатів тесту, приступайте до налаштування самої інтеграції.   
Zapier автоматично відкриє налаштування інтеграції після натискання кнопки **"Continue with selected record"**

У вікні, що відкрилося, виберіть Googlee Sheets:   
​  
​  
​  
​

![](</help-center-preview/_next/static/media/21badeccdcbeb16bf6803d37.00p-mtz-oql5j.png>)

Після, виберіть"**Create Spreadsheet Row":**  
​  
​  
​

![](</help-center-preview/_next/static/media/ad65a9b58ab2847e68b51d9a.1do1azxlb-rrq.png>)

Авторизуйтеся у вашому гугл-акаунті:  
​  
​

![](</help-center-preview/_next/static/media/7c4fac472ee6bce06acf7d8e.0rid91luh0v1a.png>)

Після цього, у зазначених полях виберіть ваш гугл-диск, назву таблиці та назву аркуша в таблиці, яку ви створили.   
​  
У списках, що випадають, виберіть значення, які заповнюватимуть таблицю:   
​  
​

![](</help-center-preview/_next/static/media/6174806f26d820b78d5c18d4.0zaajnc_67q8z.png>)

Після того, як заповните всі поля, натисніть **"Продовжити"**:

![](</help-center-preview/_next/static/media/124c50afdea3f828ecb83c68.25h-_-k_1l0qq.png>)

Обов'язково протестуйте інтеграцію:  
​  
​

![](</help-center-preview/_next/static/media/be098ce8f7e6f953bdc7b6f8.2wlrufad86lo1.png>)

У результаті успішного тесту дані автоматично заповнять таблицю:  
​  
​

![](</help-center-preview/_next/static/media/f81c2e82ec3e6937beb8f1b7.0pqek-h7qrhrk.png>)

Вітаю! Ви налаштували інтеграцію **Zenedu x Google Sheets.**   
Зберігайте Zap, публікуйте його і всі нові замовлення будуть автоматично потрапляти в таблицю!   
​  
Це лише один з можливих варіантів використання Zapier.  
Ви можете отримувати інформацію про нових, передплатників, замовленнях, зміни статусів замовлень і передавати цю інформацію в потрібні вам сервіси.

---

На PRO тарифі через Zapier ви можете налаштувати такі дії в Zenedu:

- Додати підписника у воронку
- Видати підписнику доступ до тарифу
- Присвоїти теги підписникам