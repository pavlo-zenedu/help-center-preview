# Как подключить Stripe
URL: /help-center-preview/ru/sales/payment-method/how-to-connect-stripe
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/ru/sales/payment-method/how-to-connect-stripe.mdx

> Stripe в настоящее время недоступен для использования в Украине. Просим вас учесть эту информацию и использовать платежные системы, которые подходят для вашего региона.

---

## Активируйте платежи в Stripe [#h_98c8d0e0a9]

1. [Войдите в свой аккаунт в Stripe](https://dashboard.stripe.com/login) и нажмите **«Activate payments»:**  
​

![](</help-center-preview/_next/static/media/6972c4e5c0549f5164f588ca.05d8nb_xsrs5y.png>)

2. Заполните информацию про ваш бизнес и укажите платежные реквизиты:

![](</help-center-preview/_next/static/media/c1b8d9552d63ae22ee35421c.43d71necpl07-.png>)

3. Выключите тестовый режим:  
​

![](</help-center-preview/_next/static/media/d8358aa8f50c6ca8b479bb6d.3e32n9mp736kz.png>)

​

4. Перейдите в раздел «Developers» на главной странице сайта:

![](</help-center-preview/_next/static/media/6b2f72f26c33bc129563de89.3ybf_mlgmpe22.png>)

​

5. Выберите «Api Keys»:

![](</help-center-preview/_next/static/media/e1a4ef7c412adfad683054b5.16om2pizh7v1h.png>)

​

6. В разделе **Standard keys** скопируйте **Secret key** из рабочего режима. Он начинается с `sk_live_`.  
​

В Stripe также можно создать ключ с ограниченными правами (**restricted key**). Он начинается с `rk_live_` и даёт только те права, которые вы выберете. [Подробнее о типах ключей Stripe](https://docs.stripe.com/keys#key-types).

![](</help-center-preview/_next/static/media/f8694f2a2bf25c22a813fc20.0taznl72ugnu7.png>)

​

## **Подключите Stripe к Zenedu** [#h_d287e15fd2]

---

1. Откройте «Настройки → Проект → Способы оплаты» и нажмите «Добавить».

![Раздел «Способы оплаты» и кнопка «Добавить»](</help-center-preview/_next/static/media/eaaa93ddb7072a703b8e75b7.3b4kfid6jn95w.jpg>)

​

2. Выберите «Автоматическая оплата», затем «Stripe».

![Список платёжных систем](</help-center-preview/_next/static/media/41b809a6e35f4e43d25a4c4c.1n-_lhqotzu6d.jpg>)

3. Укажите название и вставьте ключ из Stripe в поле Secret Key. Нажмите «Добавить».

![Форма подключения Stripe в Zenedu](</help-center-preview/_next/static/media/62ea63e59b5a2081c425b2f2.30s11n8tiz9a6.jpg>)

Также есть возможность настроить:

- Автоматический расчёт налогов — минимальные адресные данные для расчёта, налог добавляется к цене.

- Запрос полного платёжного адреса — полный адрес покупателя, включая город, улицу и дом.

- Можно включать независимо друг от друга.

- Полученные адресные данные сохраняются в заказе.