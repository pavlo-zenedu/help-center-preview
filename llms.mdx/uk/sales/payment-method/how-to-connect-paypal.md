# Як підключити PayPal
URL: /help-center-preview/uk/sales/payment-method/how-to-connect-paypal
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/uk/sales/payment-method/how-to-connect-paypal.mdx

> PayPal Business нині недоступний для використання в Україні. Просимо вас врахувати цю інформацію та використовувати платіжні системи, які підходять для вашого регіону.

## Створіть акаунт в PayPal​ [#h_d1fed57c22]

1. Увійдіть до свого [облікового запису PayPal](https://developer.paypal.com/dashboard/) і перейдіть на сторінку розробника PayPal у розділі **Dashboard**:  
​  
​

![](</help-center-preview/_next/static/media/acfae7822f8815895ac1de4e.06qg53-k6sw4n.webp>)

2. Перемкніть режим Sandbox в Live:  
​  
​

![](</help-center-preview/_next/static/media/312a1feabe44017a84e78086.1hklw8-w56jxt.png>)

3. Перейдіть у вкладку Apps &amp; credentials і натисніть **«Create App»**:

![](</help-center-preview/_next/static/media/5e0eff584905e76560dc017c.17w1za6j9re9p.webp>)

4. Додайте назву програми та натисніть **«Create App»**

![](</help-center-preview/_next/static/media/e963f7d3d49be768804c3152.20c0agaegwv4j.webp>)

5. Після створення ви побачите ключі доступу для інтеграції з іншими системами, ці ключі потрібно додати до Zenedu.

![](</help-center-preview/_next/static/media/6385f075297e5659cb595a6a.3expwgtymzbf8.webp>)

---

## **Підключіть PayPal до Zenedu** [#h_3aec43a713]

1. Відкрийте «Налаштування → Проєкт → Способи оплати» й натисніть «Додати».

![Список способів оплати та кнопка «Додати»](</help-center-preview/_next/static/media/ca2fa241bec972aa6f7b4af2.3_-smhm7c6-q4.jpg>)

2. Виберіть «Автоматична оплата», а потім «PayPal».

![Список платіжних систем](</help-center-preview/_next/static/media/a9e51d9e8990efd28ddc1890.41ehvs4pclzhj.jpg>)

3. Вкажіть назву способу оплати. Скопіюйте з PayPal значення Client ID та Client Secret і вставте їх в однойменні поля.

![Форма підключення PayPal в Zenedu](</help-center-preview/_next/static/media/2252c9f229f9bbc20e22eeec.3yor48gw6trfg.jpg>)

4. Скопіюйте адресу з поля Webhook URL і поверніться до кабінету розробника PayPal.

---

## Створіть Webhook у PayPal [#h_ce5821df74]

1. На сторінці розробника опустіться вниз і знайдіть розділ Sandbox Webhooks, натисніть кнопку «Add Webhook»:

![](</help-center-preview/_next/static/media/bb2c5eaed4132107d564a82d.2a7szy66d63np.webp>)

2. Вставте адресу Webhook, скопійовану з налаштувань платежів Zenedu та поставте галочку біля пункту **«All events»**:

![](</help-center-preview/_next/static/media/fc01e616189b37c71a6bd5e8.1abr9snyows8g.webp>)

3. Натисніть зберегти.

4. Скопіюйте Webhook ID:

![](</help-center-preview/_next/static/media/200a7340004eed85820197b1.2399al85dgd7s.webp>)

5. Вставте Webhook ID в однойменне поле в Zenedu й натисніть «Додати».