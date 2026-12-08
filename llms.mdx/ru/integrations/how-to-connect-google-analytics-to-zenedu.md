# Как подключить Google Analytics
URL: /help-center-preview/ru/integrations/how-to-connect-google-analytics-to-zenedu
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/ru/integrations/how-to-connect-google-analytics-to-zenedu.mdx

Google Аналитика — это платформа для сбора данных с сайтов и приложений и создания отчетов с информацией, полезной для вашего бизнеса.  
​  
Выполнив несколько простых шагов вы сможете собирать нужные вам данные о пользователях, которые посещают ваш Zenedu лендинг.  
​  
​

## Как создать веб-поток Google Analytics [#h_1b54784064]

Перед началом работы вам необходимо создать аккаунт Analytics.   
​  
Для этого необходимо:   
​  
1. Открыть страницу [https://analytics.google.com/](https://analytics.google.com/analytics) и нажать **"Начать отслеживать"**:   
​  
​  
​

![](</help-center-preview/_next/static/media/74061d4e88f4f523d224e439.0c5lrqre9t9qz.png>)

2. Введите название вашей учетной записи и нажмите **"Далее"**:

![](</help-center-preview/_next/static/media/5f2f6e08d6de7a075aee2e2f.1d6juoszyp73y.png>)

3. Укажите название вашего ресурса, часовой пояс и валюту:   
​  
​

![](</help-center-preview/_next/static/media/cf21be5cfad33a120995d6e8.2316v_hj79lu9.png>)

4. Внесите информацию про вашу компанию:   
​  
​

![](</help-center-preview/_next/static/media/faf9ca7b0963e7b83a23e2d0.212cxh4m7sk3_.png>)

5. Укажите цели вашего бизнеса и нажмите **"Далее"**:   
​

![](</help-center-preview/_next/static/media/39d75c3898802c1e55ca9906.3s-ke5oko2y2q.png>)

6. Примите условия использования Google Analytics:   
​

![](</help-center-preview/_next/static/media/dd16e1176c32a568a4a087a9.32l9sv9qp0p6i.png>)

7. Выберите источник данных «Веб».

![](</help-center-preview/_next/static/media/5361732ad9b71b6f56499734.04wcc5yujw24h.png>)

8. Введите адрес лендинга Zenedu и создайте поток. Если лендинг открывается на домене `app.zenedu.io`, укажите этот домен.

![](</help-center-preview/_next/static/media/15642d0297d4fdd4dfe17302.1_-lfw33-urrl.png>)

Откройте сведения о веб-потоке и скопируйте идентификатор измерения. Он начинается с `G-`.

![](</help-center-preview/_next/static/media/363d6226ac3c3a4c9081b89a.2aopisuy-4-nv.png>)

## Как подключить Google Analytics к Zenedu [#h_4dbf1a0961]

1. Откройте «Настройки → Бот → Интеграции».

![Поле Google Analytics в интеграциях бота](</help-center-preview/_next/static/media/6c1fd7a2dbe359d9fd436e39.0rrdwqtymboga.jpg>)

2. Нажмите значок редактирования рядом с «Google Analytics», вставьте идентификатор измерения и сохраните.

3. Откройте лендинг и проверьте появление посещения в отчёте Google Analytics «В режиме реального времени». После первого подключения данные могут появиться с задержкой.