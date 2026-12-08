# Как подключить Whitepay
URL: /help-center-preview/ru/sales/payment-method/how-to-connect-whitepay
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/ru/sales/payment-method/how-to-connect-whitepay.mdx

> **Интеграция Whitepay и Zenedu доступна для ФЛП и юридических лиц**
>
> Если вы физ.лицо, вы также можете создать мерчант, но будет отсутствовать возможность API интеграции.

## Как создать мерчант [#h_16f88b6d24]

Чтобы создать мерчант Whitepay, вам нужно:

1. Перейти [по ссылке для регистрации](https://crm.whitepay.com/register?lead_id=ae1aaae7-b9de-42ee-843c-9d8cf1b3f633)

2. Заполнить форму регистрации

![](</help-center-preview/_next/static/media/40bcec063953468f217288bd.2mlrylma8rj4k.webp>)

3. На почту будет отправлено письмо для подтверждения регистрации

![](</help-center-preview/_next/static/media/70cecbfcdcaa743f183c2db4.1mrx8q8-e2qb8.webp>)

4. Войдите под созданным логином и паролем

![](</help-center-preview/_next/static/media/b3a91196a19e5f77cb1c6bfd.1e1_kb3c93byh.webp>)

5. Вы увидите свой демо кабинет

![](</help-center-preview/_next/static/media/e8e3610751fbba57e55f760f.3v3fzzw5zop4c.webp>)

6. С вами свяжется сотрудник саппорта Whitepay и добавит в отдельный чат для онбординга

7. В зависимости от формы и страны регистрации компании вам будет отправлена анкета KYB/KYC для украинского ФЛП, или ООО, которую нужно заполнить, а также подготовить перечень необходимых документов, указанных в конце анкеты

9. После успешной регистрации и подачи всех документов (юр. отдел Whitepay рассматривает заявки до 5-ти рабочих дней) происходит подписание лицензионного соглашения на крипто эквайринг, и активируется рабочий кабинет

---

## **Как подключить Whitepay к Zenedu** [#h_8c673ad1a3]

> Для получения API ключа вам нужно подключить 2FA (двухфакторную аутентификацию) в разделе «Настройки» → «Безопасность». Для этого можете использовать приложение Google Authenticator

Чтобы подключить Whitepay к Zenedu, вам необходимо:

1. Откройте «Настройки → Проект → Способы оплаты» и нажмите «Добавить».

![Раздел «Способы оплаты» и кнопка «Добавить»](</help-center-preview/_next/static/media/eaaa93ddb7072a703b8e75b7.3b4kfid6jn95w.jpg>)

2. Выберите «Автоматическая оплата», затем «Whitepay».

![Список платёжных систем](</help-center-preview/_next/static/media/41b809a6e35f4e43d25a4c4c.1n-_lhqotzu6d.jpg>)

3. Укажите название. Оставьте форму открытой, пока получаете данные для полей «Ключ API», Slug и «Webhook Токен».

![Форма подключения Whitepay в Zenedu](</help-center-preview/_next/static/media/6d5041eb3d7627fd3a6eb650.2c82xttvr0n-i.jpg>)

Чтобы получить API-ключ, перейдите в ваш личный кабинет Whitepay и выбрать **Settings** - **Tokens** и сгенерировать API-ключ:

![](</help-center-preview/_next/static/media/0eb304857d5aefed42199c8e.1i66t_pduk3j3.webp>)

После у вас появится окно с API-ключом

![](</help-center-preview/_next/static/media/75dacec2e266af86bacba468.02gul8akqpmq7.webp>)

Полученный API-ключ нужно вставить в поле **Ключ API**

Получить Slug вы можете в разделе «**Платежные страницы**» в Whitepay

![](</help-center-preview/_next/static/media/588fbf0a75f7b4029db224a2.27yq-8uyw5cmf.webp>)

Slug нужно указать в поле **Slug** в Zenedu

Получить Webhook token вы можете в разделе «**Платежные страницы**» - «**Webhooks**» в Whitepay

Скопируйте адрес из поля Webhook URL в форме Whitepay на стороне Zenedu.

После скопированный Webhook URL нужно вставить в Whitepay в разделе «**Платежные страницы**» - «**Webhooks**»

![](</help-center-preview/_next/static/media/42724e1edd2de146d44771c6.1b45zlwq0bwpw.webp>)

После вы получите уведомление с **Webhook token**

![](</help-center-preview/_next/static/media/d3364bf29dbc1eecfd8c2d61.39qlwhh0v1-vz.png>)

Также обязательно активируйте все доступы и нажмите «Сохранить»

![](</help-center-preview/_next/static/media/432798dd47832dafe4b88361.2gf2l1ef7zxpv.webp>)

Вставьте полученный токен в поле «Webhook Токен» в Zenedu и нажмите «Добавить».