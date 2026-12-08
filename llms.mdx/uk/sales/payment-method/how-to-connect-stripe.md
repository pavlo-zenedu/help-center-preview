# Як підключити Stripe
URL: /help-center-preview/uk/sales/payment-method/how-to-connect-stripe
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/uk/sales/payment-method/how-to-connect-stripe.mdx

> Stripe нині недоступний для використання в Україні. Просимо вас врахувати цю інформацію та використовувати платіжні системи, які підходять для вашого регіону.

---

## **Активуйте платежі у Stripe** [#h_a05a5de62e]

1. [Увійдіть до свого облікового запису в Stripe](https://dashboard.stripe.com/login) і натисніть «Activate payments»:

![](</help-center-preview/_next/static/media/6972c4e5c0549f5164f588ca.05d8nb_xsrs5y.png>)

2. Заповніть інформацію про ваш бізнес та вкажіть платіжні реквізити:

![](</help-center-preview/_next/static/media/c1b8d9552d63ae22ee35421c.43d71necpl07-.png>)

3. Вимкніть тестовий режим:

![](</help-center-preview/_next/static/media/d8358aa8f50c6ca8b479bb6d.3e32n9mp736kz.png>)

4. Перейдіть до розділу «Developers» на головній сторінці сайту:

![](</help-center-preview/_next/static/media/6b2f72f26c33bc129563de89.3ybf_mlgmpe22.png>)

5. Виберіть «Api Keys»:

![](</help-center-preview/_next/static/media/e1a4ef7c412adfad683054b5.16om2pizh7v1h.png>)

6. У розділі **Standard keys** скопіюйте **Secret key** з робочого режиму. Він починається з `sk_live_`.

У Stripe також можна створити ключ з обмеженими правами (**restricted key**). Він починається з `rk_live_` і дає лише ті права, які ви виберете. [Докладніше про типи ключів Stripe](https://docs.stripe.com/keys#key-types).

![](</help-center-preview/_next/static/media/f8694f2a2bf25c22a813fc20.0taznl72ugnu7.png>)

---

## **Підключіть Stripe до Zenedu** [#h_5dac62495c]

1. Відкрийте «Налаштування → Проєкт → Способи оплати» й натисніть «Додати».

![Список способів оплати та кнопка «Додати»](</help-center-preview/_next/static/media/ca2fa241bec972aa6f7b4af2.3_-smhm7c6-q4.jpg>)

2. Виберіть «Автоматична оплата», а потім «Stripe».

![Список платіжних систем](</help-center-preview/_next/static/media/a9e51d9e8990efd28ddc1890.41ehvs4pclzhj.jpg>)

3. Вкажіть назву й вставте ключ зі Stripe у поле Secret Key. Натисніть «Додати».

![Форма підключення Stripe в Zenedu](</help-center-preview/_next/static/media/48f7ad91a91e881ee356d76d.1a27pxblg-6gh.jpg>)

Також є можливість вказати наступне:

- Автоматичний розрахунок податків — мінімальні адресні дані для розрахунку, податок додається до ціни.

- Запит повної платіжної адреси — повна адреса покупця, включаючи місто, вулицю та будинок.

- Можна вмикати незалежно один від одного.

- Отримані адресні дані зберігаються в замовленні.