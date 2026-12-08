# Як підключити LiqPay
URL: /help-center-preview/uk/sales/payment-method/how-to-connect-liqpay
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/uk/sales/payment-method/how-to-connect-liqpay.mdx

## Як підключити [LiqPay](https://www.liqpay.ua/) до Zenedu [#h_e2e1438f6e]

### 1. Отримайте ключі в LiqPay. [#h_bff14053bf]

1. Увійдіть у свій кабінет **LiqPay.**  
   ​
2. Оберіть мерчанта.  
   ​

   ![](</help-center-preview/_next/static/media/0ec5d36ec0a3aec826226840.1can8se9-q6_u.png>)

   ​
3. Скопіюйте дані.  
   ​  
    • Публічний ключ  
    • Приватний ключ  
   ​

![](</help-center-preview/_next/static/media/6089e31bc194db0433faaf12.30x0ifhv4x6h3.png>)

​

---

## 2. Додайте LiqPay у Zenedu [#h_77846dc5ce]

1. Відкрийте «Налаштування → Проєкт → Способи оплати» й натисніть «Додати».

![Список способів оплати та кнопка «Додати»](</help-center-preview/_next/static/media/ca2fa241bec972aa6f7b4af2.3_-smhm7c6-q4.jpg>)

2. Виберіть «Автоматична оплата», а потім «LiqPay».

![Список платіжних систем](</help-center-preview/_next/static/media/a9e51d9e8990efd28ddc1890.41ehvs4pclzhj.jpg>)

3. Вкажіть назву. Вставте публічний ключ у Public Key, а приватний — у Private Key. Натисніть «Додати».

![Форма підключення LiqPay в Zenedu](</help-center-preview/_next/static/media/0244aa5df545cc4b6d005397.318tptmmgqp0d.jpg>)

Активуйте його в усіх тарифах, де ви хочете приймати платежі.  
​

---

## Як підключити оплату тарифів за підпискою [#h_ac468fbbce]

Якщо ви плануєте продавати тарифи за підпискою, потрібно активувати рекурентні платежі в LiqPay.  
​

Що потрібно зробити:  
​  
1. Дійте за інструкцією від LiqPay.  
​[https://www.liqpay.ua/doc/api/internet\_acquiring/subscription](https://www.liqpay.ua/doc/api/internet_acquiring/subscription)  
​  
2. Зверніться до підтримки LiqPay через кабінет або офіційні контакти з проханням активувати рекурентні платежі для вашого мерчанта.  
​  
​

> Якщо рекурентні платежі не активовані:
>
> - Клієнт зможе оплатити підписку лише один раз;
> - Наступні платежі автоматично списані не будуть;
> - Після завершення оплаченого періоду доступ до продуктів, каналів або груп у Zenedu автоматично закриється.