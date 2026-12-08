# How to connect Stripe
URL: /help-center-preview/en/sales/payment-method/how-to-connect-stripe
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/payment-method/how-to-connect-stripe.mdx

Stripe is currently not available for use in Ukraine. Please consider this information and use payment systems that are appropriate for your region.

---

## **Activate payments in Stripe** [#h_ea5c507e95]

1. [Log in to your Stripe account](https://dashboard.stripe.com/login) and click **Activate payments**:

![](</help-center-preview/_next/static/media/6972c4e5c0549f5164f588ca.05d8nb_xsrs5y.png>)

2. Fill in information about your business and provide payment details:

![](</help-center-preview/_next/static/media/c1b8d9552d63ae22ee35421c.43d71necpl07-.png>)

3. Turn off test mode:

![](</help-center-preview/_next/static/media/d8358aa8f50c6ca8b479bb6d.3e32n9mp736kz.png>)

4. Go to the **Developers** section on the main page of the site:

![](</help-center-preview/_next/static/media/6b2f72f26c33bc129563de89.3ybf_mlgmpe22.png>)

5. Select API Keys:

![](</help-center-preview/_next/static/media/e1a4ef7c412adfad683054b5.16om2pizh7v1h.png>)

6. Under **Standard keys**, copy the **Secret key** from live mode. It starts with `sk_live_`.

Stripe also lets you create a **restricted key** that starts with `rk_live_`. A restricted key grants only the permissions you select. [See Stripe’s key types](https://docs.stripe.com/keys#key-types).

![](</help-center-preview/_next/static/media/f8694f2a2bf25c22a813fc20.0taznl72ugnu7.png>)

---

## **Connect Stripe to Zenedu** [#h_121a193279]

1. Open **Settings → Workspace → Payment methods** and click **Add**.

![Payment methods and the Add button](</help-center-preview/_next/static/media/8a6cfdbe95aaf77b321e736.2imd2abjmnr7g.jpg>)

2. Choose **Automatic payment**, then select **Stripe**.

![Available payment systems in Zenedu](</help-center-preview/_next/static/media/879c63561cbae466c71b82e.3a041e0c8a0t1.jpg>)

3. Give the method a name and paste your Stripe key into **Secret Key**. Click **Add**.

![Stripe setup form in Zenedu](</help-center-preview/_next/static/media/f95eaf2c9152002b227c287.0vsnza3wva_z9.jpg>)

**Also you can set:**

- Automatic tax calculation—minimum address information required for calculation; tax is added to the price.

- Request for full billing address—the customer’s full address, including city, street, and house number.

- These options can be enabled independently of one another.

- The address information received is saved in the order.