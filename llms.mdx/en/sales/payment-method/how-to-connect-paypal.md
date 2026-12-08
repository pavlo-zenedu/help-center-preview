# How to connect PayPal
URL: /help-center-preview/en/sales/payment-method/how-to-connect-paypal
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/payment-method/how-to-connect-paypal.mdx

PayPal Business is not currently available for use in Ukraine. Please take into account this information and use payment systems suitable for your region.

## Create an app with PayPal [#h_241582ed87]

1. Log in to your [PayPal account](https://developer.paypal.com/dashboard/) and go to the PayPal Developer page in the Dashboard section:

![](</help-center-preview/_next/static/media/1df0d635e7c5f2cc6ee05ab.1o-l8m36vm99w.png>)

2. Switch the Sandbox mode to Live.

![](</help-center-preview/_next/static/media/312a1feabe44017a84e78086.1hklw8-w56jxt.png>)

3. Go to the "Apps &amp; credentials" tab and click "Create App":

![](</help-center-preview/_next/static/media/4bc388d6cdd5e78e9942c2a.2p9hyc1h3bv7k.png>)

4. Add an app name and click "Create App":

![](</help-center-preview/_next/static/media/ccc35103bde83d2fd43aa01.2c0h1jnflm6ky.png>)

5. After creation, you will see access keys for integration with other systems, these keys need to be added to Zenedu:

![](</help-center-preview/_next/static/media/66c5444c6aff82459d8cdf6.3l38p0jgpgesr.png>)

---

### Connect PayPal to Zenedu [#h_71cb59913d]

1. Open **Settings → Workspace → Payment methods** and click **Add**.

![Payment methods and the Add button](</help-center-preview/_next/static/media/8a6cfdbe95aaf77b321e736.2imd2abjmnr7g.jpg>)

2. Choose **Automatic payment**, then select **PayPal**.

![Available payment systems in Zenedu](</help-center-preview/_next/static/media/879c63561cbae466c71b82e.3a041e0c8a0t1.jpg>)

3. Give the payment method a name. Copy the Client ID and Client Secret from the PayPal app and paste them into the matching fields.

![PayPal setup form in Zenedu](</help-center-preview/_next/static/media/68eb5d2ab98111736ed98e6.3yc-4kacsr2zf.jpg>)

4. Copy the address from **Webhook URL** and return to the PayPal Developer Dashboard.

---

### Create a PayPal Webhook [#h_666a620eae]

1. Open the same live app in PayPal. Under **Live Webhooks**, click **Add Webhook**. See [PayPal’s webhook setup guide](https://developer.paypal.com/api/rest/webhooks/rest/).

2. Paste the Webhook address copied from the Zenedu payment settings and check the box next to "All events":

![](</help-center-preview/_next/static/media/9afeab924e665f40a248078.3oe9wnc5lthaf.png>)

3. Click save.   
4. Copy Webhook ID:

![](</help-center-preview/_next/static/media/7271e160fe860dbf68fdd78.2rdfir872d6ep.png>)

5. Paste the **Webhook ID** into the matching field in Zenedu and click **Add**.