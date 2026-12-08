# How to connect Whitepay
URL: /help-center-preview/en/sales/payment-method/how-to-connect-whitepay
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/payment-method/how-to-connect-whitepay.mdx

**Whitepay and Zenedu integration is available for sole proprietors and legal entities**

If you are an individual, you can also create a merchant, but you will not be able to use API integration.

## How to create a merchant [#h_e62a395f48]

To create a Whitepay merchant, you need to:

1. Follow [the registration link](https://crm.whitepay.com/register?lead_id=ae1aaae7-b9de-42ee-843c-9d8cf1b3f633)

2. Fill out the registration form

![](</help-center-preview/_next/static/media/676bcbd9ac6f74563be9fb1.1u9ab-5m3oyl-.png>)

3. An email will be sent to confirm your registration

![](</help-center-preview/_next/static/media/b686c887f0ab1f923d459e9.1mls76-jv96yd.png>)

4. Log in with the created login and password

![](</help-center-preview/_next/static/media/5b2fb1859c027beb3755e32.2oa5d8953skl4.png>)

5. You will see your demo account

![](</help-center-preview/_next/static/media/608873cb43d9f352fea6f6e.3k35sgrikvol_.png>)

6. You will be contacted by a Whitepay support employee and added to a separate onboarding chat

7. Depending on the form and country of registration of the company, you will be sent a KYB/KYC questionnaire for a Ukrainian sole proprietorship or LLC, which you need to fill out, as well as prepare a list of necessary documents specified at the end of the questionnaire

8. After the successful registration and submission of all documents (Whitepay's legal department considers applications up to 5 working days), a crypto acquiring license agreement is signed and the workspace is activated

---

## How to connect Whitepay to Zenedu [#h_5d2cd56c77]

To obtain an API key, you need to enable 2FA (two-factor authentication) in the Settings → Security section. To do this, you can use the Google Authenticator application

To connect Whitepay to Zenedu, you need to:

1. Go to your Whitepay account and select **Settings** – **Tokens** and generate an API key:

   ![](</help-center-preview/_next/static/media/0b43d47598c6c8dd1ee9643.24aeidhtv0g8u.png>)

   After that, you will see a window with the API key

   ![](</help-center-preview/_next/static/media/0d038933548e828571acf2d3.0soj910x7za5n.png>)
2. Do not close this page, we will need to enter this data on the platform.

2. Open **Settings → Workspace → Payment methods** and click **Add**.

![Payment methods and the Add button](</help-center-preview/_next/static/media/8a6cfdbe95aaf77b321e736.2imd2abjmnr7g.jpg>)

3. Choose **Automatic payment**, then select **Whitepay**.

![Available payment systems in Zenedu](</help-center-preview/_next/static/media/879c63561cbae466c71b82e.3a041e0c8a0t1.jpg>)

4. Give the payment method a name. Keep the form open while you get the values for **API key**, **Slug**, and **Webhook Token**.

![Whitepay setup form in Zenedu](</help-center-preview/_next/static/media/1784ccaf0f04ccdf43590d8.0g44xhw7awhua.jpg>)

5. You can get Slug in the section **Payment pages**

![](</help-center-preview/_next/static/media/d885539395a0f3b50d115be.2whhg7l1wg-y1.png>)

6. You can get a Webhook token in the section **Payment pages** - **Webhooks**

Copy the address from **Webhook URL** in the Zenedu form.

After copying the Webhook URL, you need to paste it into Whitepay in the **Payment Pages** - **Webhooks** section

![](</help-center-preview/_next/static/media/f09bfda68b65be403550b25.38f6fi73ong7i.png>)

You will then receive a notification with the **Webhook token**

![](</help-center-preview/_next/static/media/85615156e23e5e67b920300.0for69t-3hesv.png>)

Also be sure to activate all accesses and click Save

![](</help-center-preview/_next/static/media/6427bb636976fb02751d843.3i40keo3ts9h5.png>)

Paste the token into **Webhook Token** in Zenedu and click **Add**.