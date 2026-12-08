# Як підключити Whitepay
URL: /help-center-preview/uk/sales/payment-method/how-to-connect-whitepay
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/uk/sales/payment-method/how-to-connect-whitepay.mdx

> **Інтеграція Whitepay та Zenedu доступна для ФОП та юридичних осіб**
>
> Якщо ви фіз.особа, ви також можете створити мерчант, але буде відсутня можливість API інтеграції.

## Як створити мерчант [#h_0af75c149c]

Щоб створити мерчант Whitepay, вам потрібно:

1. Перейти за [посиланням](https://crm.whitepay.com/register?lead_id=ae1aaae7-b9de-42ee-843c-9d8cf1b3f633) для реєстрації

2. Заповнити форму реєстрації

![](</help-center-preview/_next/static/media/c31bc234f562eac729d31420.1mfo8mfa1fsee.webp>)

3. На пошту буде надіслано лист для підтвердження реєстрації

![](</help-center-preview/_next/static/media/ea0536fa5fa30b797b1202e7.0ifbf40gyta-3.png>)

4. Увійдіть за створеним логіном та паролем

![](</help-center-preview/_next/static/media/a021b481ea96636b7ad5dcf3.0jcujphte7t90.png>)

5. Ви побачите свій демо кабінет

![](</help-center-preview/_next/static/media/dd88420f9c394ca05b3f1fa6.24d8p3db1s-xv.webp>)

6. З вами зв'яжеться співробітник сапорту Whitepay та додасть в окремий чат для онбордингу

7. В залежності від форми та країни реєстрації компанії вам буде надіслана анкета KYB/KYC для українського ФОП, або ТОВ, яку треба заповнити, а також підготувати перелік необхідних документів, зазначених у кінці анкети

8. Після успішної реєстрації та подачі усіх документів (юр. відділ Whitepay розглядає заявки до 5-ти робочих днів) відбувається підписання ліцензійної угоди на крипто еквайрінг, та активується робочий кабінет

---

## **Як підключити Whitepay до Zenedu** [#h_c01b6c1ed3]

> Для отримання API ключа вам потрібно підключити 2FA (двофакторну аутентифікацію) в розділі «Налаштування» **→** «Безпека». Для цього можете використати додаток Google Authenticator

Щоб підключити Whitepay до Zenedu, вам необхідно:

1. Відкрийте «Налаштування → Проєкт → Способи оплати» й натисніть «Додати».

![Список способів оплати та кнопка «Додати»](</help-center-preview/_next/static/media/ca2fa241bec972aa6f7b4af2.3_-smhm7c6-q4.jpg>)

2. Виберіть «Автоматична оплата», а потім «Whitepay».

![Список платіжних систем](</help-center-preview/_next/static/media/a9e51d9e8990efd28ddc1890.41ehvs4pclzhj.jpg>)

3. Вкажіть назву. Залиште форму відкритою, поки отримуєте дані для полів «Ключ API», Slug і «Webhook Токен».

![Форма підключення Whitepay в Zenedu](</help-center-preview/_next/static/media/16f02b290e3b139cbd85cbff.2hc9gupy8hc8f.jpg>)

Щоб отримати, API-ключ, перейдіть у ваш особистий кабінет Whitepay і оберіть **Settings – Tokens** та згенеруйте API-ключ:

![](</help-center-preview/_next/static/media/c39dc71b7454df5183c72bfc.0nbfh7c-8uusw.webp>)

Після у вас з'явиться вiкно з API-ключем

![](</help-center-preview/_next/static/media/0d038933548e828571acf2d3.0soj910x7za5n.png>)

Не закривайте цю сторінку, ці дані нам потрібно буде ввести на платформі.

Отриманий API-ключ вставте у відповідному полі у Zenedu

Отримати Slug ви можете в розділі «**Платіжні сторінки**»

![](</help-center-preview/_next/static/media/588fbf0a75f7b4029db224a2.27yq-8uyw5cmf.webp>)

Slug потрібно вставити у відповідному полі у Zenedu

Отримати Webhook token ви можете в розділі «**Платіжні сторінки**» – «**Webhooks**» у Whitepay

![](</help-center-preview/_next/static/media/f366aafaeb80acada9f76189.17fyqnykr1ic1.webp>)

У формі Whitepay в Zenedu скопіюйте адресу з поля Webhook URL.

Після скопійований Webhook URL потрібно вставити в Whitepay у розділі «**Платіжні сторінки**» - «**Webhooks**»

![](</help-center-preview/_next/static/media/077aac69be0a479845bd7330.1z78t221pcu3i.webp>)

Після ви отримаєте повідомлення з **Webhook token**

![](</help-center-preview/_next/static/media/97dee04f55696cd7672e2388.3d7v5z6oj8hs5.webp>)

Також обов'язково активуйте всі доступи і натисніть «Зберегти»

![](</help-center-preview/_next/static/media/28860257bfef91ae49c90257.0jnh4r4e9fc3_.webp>)

Вставте отриманий токен у поле «Webhook Токен» у Zenedu й натисніть «Додати».