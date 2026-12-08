# Как подключить LiqPay
URL: /help-center-preview/ru/sales/payment-method/how-to-connect-liqpay
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/ru/sales/payment-method/how-to-connect-liqpay.mdx

## Как подключить **[LiqPay](https://www.liqpay.ua/)** к **Zenedu** [#h_913df4c5de]

## **1.** Получите ключи в LiqPay. [#h_97d4cd7f3b]

1. Войдите в свой аккаунт LiqPay.  
   ​
2. Выберите мерчанта.  
   ​

   ![](</help-center-preview/_next/static/media/0ec5d36ec0a3aec826226840.1can8se9-q6_u.png>)

   ​
3. Скопируйте данные.  
   ​  
   • Публичный ключ  
   • Приватный ключ  
   ​

![](</help-center-preview/_next/static/media/6089e31bc194db0433faaf12.30x0ifhv4x6h3.png>)

​

---

## **2.** Добавьте LiqPay в Zenedu [#h_64ed9e8a43]

1. Откройте «Настройки → Проект → Способы оплаты» и нажмите «Добавить».

![Раздел «Способы оплаты» и кнопка «Добавить»](</help-center-preview/_next/static/media/eaaa93ddb7072a703b8e75b7.3b4kfid6jn95w.jpg>)

2. Выберите «Автоматическая оплата», затем «LiqPay».

![Список платёжных систем](</help-center-preview/_next/static/media/41b809a6e35f4e43d25a4c4c.1n-_lhqotzu6d.jpg>)

3. Укажите название. Вставьте публичный ключ в Public Key, а приватный — в Private Key.

![Форма подключения LiqPay в Zenedu](</help-center-preview/_next/static/media/5dc336c78adc80fc92678a21.0r2_9514w4m9-.jpg>)

4. Нажмите «Добавить».

Активируйте его во всех тарифах, где вы хотите принимать платежи.  
​

---

## Как подключить оплату тарифов по подписке [#h_73dc353a38]

Если вы планируете продавать тарифы по подписке, необходимо активировать рекуррентные платежи в LiqPay.  
​

Что нужно сделать:  
​  
1. Действуйте согласно инструкции от LiqPay.  
​[https://www.liqpay.ua/doc/api/internet\_acquiring/subscription](https://www.liqpay.ua/doc/api/internet_acquiring/subscription)  
​  
2. Обратитесь в поддержку LiqPay через кабинет или официальные контакты с просьбой активировать рекуррентные платежи для вашего мерчанта.  
​  
​

> Если рекуррентные платежи не активированы:
>
> - Клиент сможет оплатить подписку только один раз;
> - Последующие платежи автоматически списываться не будут;
> - После окончания оплаченного периода доступ к продуктам, каналам или группам в Zenedu будет автоматически закрыт.