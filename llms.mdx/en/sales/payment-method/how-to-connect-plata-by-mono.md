# How to connect plata by mono
URL: /help-center-preview/en/sales/payment-method/how-to-connect-plata-by-mono
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/payment-method/how-to-connect-plata-by-mono.mdx

To connect payments from Monopay you need:   
  
1. Go to [Monobank's website](https://monobank.ua/plata-by-mono) and apply for acquiring:

![](</help-center-preview/_next/static/media/ea73c3648392845b105d5b9.3-7rp81xusv_q.png>)

2. After confirmation, authorize through the mobile application:

![](</help-center-preview/_next/static/media/76f2460d077eca563992089f.3jup7ppeq-ix8.png>)

3. Click **"Internet"** under **"Acquiring"**:

![ViewImage](</help-center-preview/_next/static/media/f64e0492342e17a128e96d35.1fnk-tehar10y.png>)

4. Click **"Acquiring Management":**

![ViewImage](</help-center-preview/_next/static/media/d8b1ed331c02555fcdf6a407.0pl9qnzxw1ie3.png>)

5. Generate the token and copy it:

![ViewImage](</help-center-preview/_next/static/media/b6b58541e3bcf9c3564c55d6.41klfu42hen--.png>)

6. Open **Settings → Workspace → Payment methods** and click **Add**.

![Payment methods and the Add button](</help-center-preview/_next/static/media/8a6cfdbe95aaf77b321e736.2imd2abjmnr7g.jpg>)

7. Choose **Automatic payment**, then select **plata by mono**.

![Available payment systems in Zenedu](</help-center-preview/_next/static/media/879c63561cbae466c71b82e.3a041e0c8a0t1.jpg>)

8. Give the method a name and paste your generated token into **API Token**. Click **Add**.

![plata by mono setup form in Zenedu](</help-center-preview/_next/static/media/fd2e25914bdcd941b1afecc.21c88qia79ej8.jpg>)

---

**How to activate acceptance of subscription payments**

If you plan to accept subscription payments via plata by mono, you need to activate the tokenization function of your Merchant to accept recurring payments.

To activate it, you need to contact the mono bank support service from the financial phone number to which your Merchant is registered, with a request to activate the tokenization function (recurring payments).

The service will be activated within 48 hours after the request.

If you do not activate subscription payment acceptance on the plata by mono side — the customer will only be able to pay the tariff for the first time (e.g. for 1 month). After the end of this period, subsequent payments will not be charged and access to products, channels or groups in Zenedu will be closed.