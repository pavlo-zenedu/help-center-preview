# Как подключить plata by mono
URL: /help-center-preview/ru/sales/payment-method/how-to-connect-plata-by-mono
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/ru/sales/payment-method/how-to-connect-plata-by-mono.mdx

Чтобы подключить платежи от Monobank необходимо:   
​  
1. Зайдите на [сайт Monobank](https://monobank.ua/plata-by-mono) и подайте заявку на подключение эквайринга.

![](</help-center-preview/_next/static/media/63143dfa5cb29a9373846925.2pld6a0b5lmh9.webp>)

2. После подтверждения авторизуйтесь через мобильное приложение:   
​

![](</help-center-preview/_next/static/media/76f2460d077eca563992089f.3jup7ppeq-ix8.png>)

3. Нажмите **"Интернет"** в разделе **"Эквайринг"**:

![ViewImage](</help-center-preview/_next/static/media/f64e0492342e17a128e96d35.1fnk-tehar10y.png>)

4. Нажмите **"Управление эквайрингом":**

![ViewImage](</help-center-preview/_next/static/media/d8b1ed331c02555fcdf6a407.0pl9qnzxw1ie3.png>)

5. Сгенерируйте токен и скопируйте его:

![ViewImage](</help-center-preview/_next/static/media/b6b58541e3bcf9c3564c55d6.41klfu42hen--.png>)

6. Откройте «Настройки → Проект → Способы оплаты» и нажмите «Добавить».

![Раздел «Способы оплаты» и кнопка «Добавить»](</help-center-preview/_next/static/media/eaaa93ddb7072a703b8e75b7.3b4kfid6jn95w.jpg>)

7. Выберите «Автоматическая оплата», затем «plata by mono».

![Список платёжных систем](</help-center-preview/_next/static/media/41b809a6e35f4e43d25a4c4c.1n-_lhqotzu6d.jpg>)

8. Укажите название и вставьте сгенерированный токен в поле API Token. Нажмите «Добавить».

![Форма подключения plata by mono в Zenedu](</help-center-preview/_next/static/media/d050b7aa19c0f449259dfe68.075xy3snmo529.jpg>)

---

**Как активировать прием платежей по подписке**

Если вы планируете принимать платежи по подписке через plata by mono – вам нужно подключить к вашему мерчанту функцию работы с токенами для приема рекуррентных платежей.

Для активации нужно обратиться в службу поддержки монобанка с финансового номера телефона на который зарегистрирован ваш мерчант, c просьбой подключить функцию токенизации (рекурентых платежей).

Услуга подключается в течение 48 часов после обращения.

> Если вы не активируете прием платежей по подписке на стороне plata by mono — клиент сможет оплатить тариф только первый раз (например, на 1 месяц). После окончания этого периода последующие платежи списываться не будут, а доступы к продуктам, каналам или группам в Zenedu закроются.