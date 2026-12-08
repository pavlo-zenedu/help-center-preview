# Как подключить PayPal
URL: /help-center-preview/ru/sales/payment-method/how-to-connect-paypal
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/ru/sales/payment-method/how-to-connect-paypal.mdx

> PayPal Business в настоящее время недоступен для использования в Украине. Просим вас учесть эту информацию и использовать платежные системы подходящие для вашего региона.

### **Cоздайте приложение в PayPal** [#h_42f856e569]

1. Войдите в свой [аккаунт PayPal](https://developer.paypal.com/dashboard/) и перейдите на страницу разработчика PayPal в разделе Dashboard:  
​

![](</help-center-preview/_next/static/media/acfae7822f8815895ac1de4e.06qg53-k6sw4n.webp>)

2. Переключите режим Sandbox в Live.  
​

![](</help-center-preview/_next/static/media/312a1feabe44017a84e78086.1hklw8-w56jxt.png>)

3. Перейдите во вкладку **«**Apps &amp; credentials**»** и нажмите **«Create App»**:  
​

![](</help-center-preview/_next/static/media/5e0eff584905e76560dc017c.17w1za6j9re9p.webp>)

4. Добавьте название приложения и нажмите **«Create App»**:  
​  
​

![](</help-center-preview/_next/static/media/e963f7d3d49be768804c3152.20c0agaegwv4j.webp>)

5. После создания вы увидите ключи доступа для интеграции с другими системами, эти ключи нужно добавить в Zenedu:  
​

![](</help-center-preview/_next/static/media/6385f075297e5659cb595a6a.3expwgtymzbf8.webp>)

---

## **Подключите PayPal к Zenedu** [#h_c976997f16]

1. Откройте «Настройки → Проект → Способы оплаты» и нажмите «Добавить».

![Раздел «Способы оплаты» и кнопка «Добавить»](</help-center-preview/_next/static/media/eaaa93ddb7072a703b8e75b7.3b4kfid6jn95w.jpg>)

2. Выберите «Автоматическая оплата», затем «PayPal».

![Список платёжных систем](</help-center-preview/_next/static/media/41b809a6e35f4e43d25a4c4c.1n-_lhqotzu6d.jpg>)

3. Укажите название способа оплаты и заполните поля Client ID и Client Secret данными из PayPal.

![Форма подключения PayPal в Zenedu](</help-center-preview/_next/static/media/d55bae1a9e06e4f068f69e18.2o0d7k99ter51.jpg>)

4. Скопируйте адрес из поля Webhook URL и вернитесь в кабинет разработчика PayPal.

---

## **Создайте Webhook в PayPal** [#h_7b0638c3d5]

1. На странице разработчика опуститесь вниз и найдите раздел Sandbox Webhooks, нажмите на кнопку **«Add Webhook»:**  
​

![](</help-center-preview/_next/static/media/bb2c5eaed4132107d564a82d.2a7szy66d63np.webp>)

2. Вставьте адрес Webhook, скопированный из настроек платежей Zenedu и поставьте галочку возле пункта **«All events»:**  
​

![](</help-center-preview/_next/static/media/fc01e616189b37c71a6bd5e8.1abr9snyows8g.webp>)

3. Нажмите сохранить.  
​

4. Скопируйте Webhook ID:  
​

![](</help-center-preview/_next/static/media/200a7340004eed85820197b1.2399al85dgd7s.webp>)

5. Вставьте Webhook ID в одноимённое поле в Zenedu и нажмите «Добавить».