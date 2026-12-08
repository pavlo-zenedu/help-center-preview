# Как интегрировать Zenedu с другими сервисами через Zapier
URL: /help-center-preview/ru/integrations/how-to-integrate-zenedu-with-zapier-apps
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/ru/integrations/how-to-integrate-zenedu-with-zapier-apps.mdx

Zapier помогает связать Zenedu с другими сервисами без программирования.

Например, вы сможете отправлять данные о новых подписчиках Zenedu прямо в Google Sheets или о новых заказах в любую популярную CRM.

---

## Как интегрировать Zapier с Zenedu [#h_05fe9230c5]

**Шаг 1. Подготовьтесь к интеграции**

Перед интеграцией убедитесь, что на вашем аккаунте есть хотя бы один подписчик или заказ в зависимости от связи, которую вы хотите создать с помощью Zenedu и Zapier.

Это позволит Zapier получить образцы данных с вашего аккаунта для проверки соединения.

**Шаг 2. Создайте и настройте Zap**

Zenedu может отправлять исходящие сигналы каждый раз, когда у вас появляется новый подписчик, новый заказ или меняется статус заказа.

Zapier слушает эти сигналы и, в свою очередь, создает или обновляет данные в других сервисах.

- Авторизуйтесь на сайте Zapier и нажмите **Create Zap**
- В открывшемся окне **Trigger** выберите (найдите через поиск) Zenedu:

  ![](</help-center-preview/_next/static/media/39aed9ffecde86d3c85a3c63.17ucbco3o_ygj.webp>)
- Выберите нужное событие (**Event)**

  - Выберите **New Subscriber**, чтобы получать данные нового подписчика
  - Выберите **New Order**, чтобы получать данные нового заказа
  - Выберите **New Order Status**, чтобы получать данные об обновлении статуса заказа
  - Выберите **New Subscriber Contacts,** чтобы получать данные о новом подписчике после запроса контактных данных (email, номер телефона)

![](</help-center-preview/_next/static/media/2c4ebe0f8c55211fa5fea883.1g8dzvmmu5-1m.webp>)

​

**Шаг 3. Подключите аккаунт Zenedu к Zapier**  
​

После выбора триггера вам необходимо подключиться к своему аккаунту Zenedu.

При первом подключении Zapier попросит API-ключ Zenedu.

- В Zenedu откройте «Настройки → Проект → API и вебхуки» и скопируйте API-ключ.
- В окне создания Zap-а перейдите в раздел Account и нажмите Sign In. В открывшемся окне введите ранее скопированный API ключ.

  ![](</help-center-preview/_next/static/media/addd74874980d8b65205fae3.1lqu9vrviw9-b.webp>)

  ![](</help-center-preview/_next/static/media/f935439496b5d2c7dc69142a.3x1u5rz48ybeh.webp>)

**Шаг 4. Выберите и протестируйте бота**

Следующим шагом необходимо выбрать бота из выпадающего списка, с данными которого вы будете работать в дальнейшем. После перейдите к тесту, чтобы убедиться, что все настроено корректно:

![](</help-center-preview/_next/static/media/6912f277ecf0d95f4bf746b2.1u8cvx32utq4y.webp>)

Теперь вы можете подключить любое другое приложение Zapier 🙌🏻  
​  
​

---

### Пример создания интеграции **Zenedu x Google Sheets** [#h_d2fb2ac6d4]

Чтобы создать интеграцию с Google Sheets**,** откройте Zapier и создайте новый Zap :   
​  
​

![](</help-center-preview/_next/static/media/189ad74aad7d228a5991e361.1p40l3nk5u9a9.png>)

Далее выберите тригер:   
​  
​

![](</help-center-preview/_next/static/media/f261790be8cf539b95c2b0ea.35pj0q58tmp2j.png>)

В открывшемся окне выберите Zenedu или же найдите Zenedu через поиск:   
​  
​  
​

![](</help-center-preview/_next/static/media/ce0ff332dea4ab6ac3a6b7b3.3abj3j4hmo91d.png>)

Для этой интеграции выберите событие New Order. Оно запускает Zap при создании нового заказа.

![](</help-center-preview/_next/static/media/29fe7423bb6a38f24b0a261a.3ey6c2mbo8vsm.png>)

Выберите ваш Zenedu аккаунт и нажмите "Продолжить" :

![](</help-center-preview/_next/static/media/b91d3cd2422c2a9d4aabf91e.2a6c0kmk799d6.png>)

Укажите с каким ботом будет происходить интеграция:   
​  
​

![](</help-center-preview/_next/static/media/4fb8e80f13fcf333b2390e91.2-w3wc6jf_o1h.png>)

Убедитесь в том, что тригер работает корректно:   
​  
​

![](</help-center-preview/_next/static/media/d352dfd675d59d08a80523c8.0ufakku6pbfup.png>)

Если все настроено правильно — вы увидите следующий результат:   
​  
Проверьте правильность данных и нажмите "Продолжить"  
​

![](</help-center-preview/_next/static/media/5f6833f1e55e74b117c48e02.23mayhl3azcqq.png>)

**Важно!   
Перед тем как продолжить настройку интеграции — создайте гугл таблицу с необходимыми полями:**   
​  
​

![](</help-center-preview/_next/static/media/66bd36a6906dafc1576c685c.3hpqdsuhrmvjg.png>)

После успешных результатов теста, приступайте к настройке самой интеграции.   
Zapier автоматически откроет настройки интеграции после нажатия кнопки **"Continue with selected record"**

В открывшемся окне выберите Google Sheets.

![](</help-center-preview/_next/static/media/21badeccdcbeb16bf6803d37.00p-mtz-oql5j.png>)

После, выберите "**Create Spreadsheet Row":**  
​  
​  
​

![](</help-center-preview/_next/static/media/ad65a9b58ab2847e68b51d9a.1do1azxlb-rrq.png>)

Авторизируйтесь в вашем гугл-аккаунте:   
​  
​

![](</help-center-preview/_next/static/media/7c4fac472ee6bce06acf7d8e.0rid91luh0v1a.png>)

После этого, в указаных полях выберите ваш гугл-диск, название таблицы и название листа в таблице, которую вы создали.   
​  
В выпадающих списках, выберите значения, которые будут заполнять таблицу:   
​  
​

![](</help-center-preview/_next/static/media/6174806f26d820b78d5c18d4.0zaajnc_67q8z.png>)

После того, как заполните все поля, нажмите **"Продолжить"**:

![](</help-center-preview/_next/static/media/124c50afdea3f828ecb83c68.25h-_-k_1l0qq.png>)

Обязательно протестируйте интеграцию:   
​  
​

![](</help-center-preview/_next/static/media/be098ce8f7e6f953bdc7b6f8.2wlrufad86lo1.png>)

В результате успешного теста данные автоматически заполнят таблицу:  
​  
​

![](</help-center-preview/_next/static/media/f81c2e82ec3e6937beb8f1b7.0pqek-h7qrhrk.png>)

Когда тест пройдёт, опубликуйте Zap в Zapier. После этого новые заказы будут добавляться в таблицу.

---

На PRO тарифе через Zapier вы можете настроить такие действия в Zenedu:

- Добавить подписчика в воронку
- Выдать подписчику доступ в тариф
- Присвоить теги подписчикам