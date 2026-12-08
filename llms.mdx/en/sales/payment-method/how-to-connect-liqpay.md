# How to connect LiqPay
URL: /help-center-preview/en/sales/payment-method/how-to-connect-liqpay
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/payment-method/how-to-connect-liqpay.mdx

## **How to connect** [LiqPay](https://www.liqpay.ua/) **to Zenedu** [#h_0946d924c3]

### 1. Get the keys in LiqPay. [#h_a30014b78e]

1. **Log in to your LiqPay account.**
2. **Select a merchant.**

![](</help-center-preview/_next/static/media/0ec5d36ec0a3aec826226840.1can8se9-q6_u.png>)

3. Copy the data

- **Public key**

- **Private key**

![](</help-center-preview/_next/static/media/6089e31bc194db0433faaf12.30x0ifhv4x6h3.png>)

---

## 2. Add LiqPay to Zenedu [#h_22a0039a93]

1. Open **Settings → Workspace → Payment methods** and click **Add**.

![Payment methods and the Add button](</help-center-preview/_next/static/media/8a6cfdbe95aaf77b321e736.2imd2abjmnr7g.jpg>)

2. Choose **Automatic payment**, then select **LiqPay**.

![Available payment systems in Zenedu](</help-center-preview/_next/static/media/879c63561cbae466c71b82e.3a041e0c8a0t1.jpg>)

3. Give the method a name, then paste the public key into **Public Key** and the private key into **Private Key**. Click **Add**.

![LiqPay setup form in Zenedu](</help-center-preview/_next/static/media/13ec2ef5db0db98c50be41b.1imseeqlujfhh.jpg>)

Activate it in all offers where you want to accept payments.

---

## **How to enable subscription offer payments** [#h_c03ab0108c]

If you plan to sell subscription offers, you need to enable recurring payments in LiqPay.

**Steps to follow:**  
  
1. Follow the instructions from LiqPay.[https://www.liqpay.ua/doc/api/internet\_acquiring/subscription](https://www.liqpay.ua/doc/api/internet_acquiring/subscription)  
  
2. Contact LiqPay support through your account or official contacts and request to enable recurring payments for your merchant.

If recurring payments are not enabled:

- The client will be able to pay for the subscription only once;
- Subsequent payments will not be automatically charged;
- After the paid period ends, access to products, channels, or groups in Zenedu will be automatically closed.