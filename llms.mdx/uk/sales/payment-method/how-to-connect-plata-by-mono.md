# Як підключити plata by mono
URL: /help-center-preview/uk/sales/payment-method/how-to-connect-plata-by-mono
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/uk/sales/payment-method/how-to-connect-plata-by-mono.mdx

Щоб підключити платежі від plata by mono необхідно:   
​  
1. Зайти на [сайт Monobank](https://monobank.ua/plata-by-mono) та подати заявку на підключення еквайрингу:

![](</help-center-preview/_next/static/media/63143dfa5cb29a9373846925.2pld6a0b5lmh9.webp>)

2. Після підтвердження авторизуйтесь через мобільний додаток:  
​

![](</help-center-preview/_next/static/media/76f2460d077eca563992089f.3jup7ppeq-ix8.png>)

3. Натисніть **«Інтернет»** у розділі **«Еквайринг»**:

![ViewImage](</help-center-preview/_next/static/media/f64e0492342e17a128e96d35.1fnk-tehar10y.png>)

4. Натисніть **«Управління еквайрингом»:**

![ViewImage](</help-center-preview/_next/static/media/d8b1ed331c02555fcdf6a407.0pl9qnzxw1ie3.png>)

5. Згенеруйте токен та скопіюйте його:

![ViewImage](</help-center-preview/_next/static/media/b6b58541e3bcf9c3564c55d6.41klfu42hen--.png>)

6. Відкрийте «Налаштування → Проєкт → Способи оплати» й натисніть «Додати».

![Список способів оплати та кнопка «Додати»](</help-center-preview/_next/static/media/ca2fa241bec972aa6f7b4af2.3_-smhm7c6-q4.jpg>)

7. Виберіть «Автоматична оплата», а потім «plata by mono».

![Список платіжних систем](</help-center-preview/_next/static/media/a9e51d9e8990efd28ddc1890.41ehvs4pclzhj.jpg>)

8. Вкажіть назву й вставте згенерований токен у поле API Token. Натисніть «Додати».

![Форма підключення plata by mono в Zenedu](</help-center-preview/_next/static/media/52e3ec02532dce3fc11958d8.2ax5t5bb8imgo.jpg>)

​

---

**Як активувати прийом платежів за підпискою**

Якщо ви плануєте приймати платежі за підпискою через plata by mono - вам потрібно підключити до вашого мерчанта функцію роботи з токенами для прийому рекурентних платежів.

Для активації потрібно звернутися в службу підтримки монобанку з фінансового номера телефону, на який зареєстрований ваш мерчант, з проханням підключити функцію токенізації (рекурентних платежів).

Послуга підключається протягом 48 годин після звернення.

> Якщо ви не активуєте приймання платежів за підпискою на стороні plata by mono — клієнт зможе оплатити тариф тільки перший раз (наприклад, на 1 місяць). Після закінчення цього періоду наступні платежі списуватися не будуть, а доступи до продуктів, каналів або груп у Zenedu закриються.