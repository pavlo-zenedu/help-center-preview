# Как подключить WayForPay
URL: /help-center-preview/ru/sales/payment-method/how-to-connect-wayforpay
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/ru/sales/payment-method/how-to-connect-wayforpay.mdx

Чтобы подключить [WayForPa](https://m.wayforpay.com/en/account/site/login)y к Zenedu, вам необходимо:   
​

1. Перейти в ваш личный кабинет WFP и выбрать **"Shop Settings":**

![](</help-center-preview/_next/static/media/024c723873b5159d9850d71b.2qqwmplkvgc4f.png>)

2. Выбрать магазин, который хотите подключить к Zenedu:  
​

![](</help-center-preview/_next/static/media/37ef810241c5a7708d638815.3e9t8olwm_1mn.png>)

3. Найти блок **"Merchant Details":**  
​  
​

![](</help-center-preview/_next/static/media/c501d7b0f75a067a840c49df.40ue--de0o7a-.png>)

## Не закрывайте эту страницу, эти данные нам нужно будет ввести на платформе. [#h_80a65061e1]

4. Откройте «Настройки → Проект → Способы оплаты» и нажмите «Добавить».

![Раздел «Способы оплаты» и кнопка «Добавить»](</help-center-preview/_next/static/media/eaaa93ddb7072a703b8e75b7.3b4kfid6jn95w.jpg>)

5. Выберите «Автоматическая оплата», затем «WayForPay».

![Список платёжных систем](</help-center-preview/_next/static/media/41b809a6e35f4e43d25a4c4c.1n-_lhqotzu6d.jpg>)

6. Укажите название и заполните поля Domain, Merchant login и Merchant Secret Key. Нажмите «Добавить».

![Форма подключения WayForPay в Zenedu](</help-center-preview/_next/static/media/d4382da4fcd49930ddad37db.0tz_vwme69eyj.jpg>)

В поле **Domain** укажите URL вашего сайта, в полях **Merchant login** и

**Merchant Secret Key** укажите данные из блока Merchant Details.  
​  
​  
​

## Готово. Теперь вы можете принимать платежи через WayForPay. [#h_a062e57c1e]

---

> Если вы планируете принимать платежи по подписке, то для корректной работы этой функции, к вашему мерчанту нужно подключить функцию работы с токенами для рекуррентных платежей.
>
> Для этого необходимо обратиться в службу поддержки WayForPay на электронный адрес [sales@wayforpay.com](mailto:sales@wayforpay.com) и отправить им сообщение со следующим содержанием:
>
> "Добрый день! Просьба подключить работу с токенами для мерчанта \*название мерчанта\* с целью пользования рекуррентными платежами на платформе zenedu.io."