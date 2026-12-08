# How to work with offers
URL: /help-center-preview/en/sales/offers/how-to-work-with-offers
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/offers/how-to-work-with-offers.mdx

An offer defines what buyers get, what they pay, and how long they have access to the products, channels, or groups you include.

## Why you need an offer [#h_b991436de5]

- **Payment and subscription control** — with subscription offers you can accept recurring payments, set up paid trials, auto-renewals, and time-based restrictions.
- **Analytics and filtering** — orders and subscriptions can be filtered by offer, payment type, and status.
- **Access management** — an offer allows you to grant access to a product either automatically after payment or for free using special access links.

---

## How to create and configure an offer [#h_efcecf0cba]

**1. Creating an Offer**

1. Open **Sales → Offers** and click **Create offer**.
2. Enter a name and add the products, channels, or groups the buyer will receive.
3. Under **Payment**, choose the payment type and method, and set a price.
4. Click **Create**.

![Offer creation form and Payment section](</help-center-preview/_next/static/media/c6d6370a47fd52ef9f4a0e3.0ffr5bdmm520q.jpg>)

---

## 2. Link to Payment or Access [#h_ad42023e32]

Open the offer’s **Actions** menu and select **Links**. Under **Payment links**, you’ll find **Payment in the bot** and **Payment page**. If your payment method supports it, you’ll also see **Direct payment**. Use **Tagged links** to track where buyers come from.

![Payment links and Tagged links for an offer](</help-center-preview/_next/static/media/9b962253ad1fe5be517bcc5.3odvn-bfyp2r1.jpg>)

To grant access without a payment, open **Access links** and click **Create link**.

![Access links on the offer](</help-center-preview/_next/static/media/18d63a73525d132b9d3c308.38adg4fmr2vnq.jpg>)

---

## 3. Offer design [#h_cb0458470e]

You can customize the appearance of the offer link in the **“Design”** section by adding an image and text. This creates a landing page from Zenedu. How to set up landing pages is [described here](/en/sales/offers/how-to-work-with-landings/).

![](</help-center-preview/_next/static/media/f90475c6d01172a4a92c8141.31x1xekjfas4-.png>)

---

## 4. Offer settings [#h_1743aced16]

You can configure product restrictions, notifications, payment reminders (nudges), automations, and contact collection.

![](</help-center-preview/_next/static/media/eb728faadfd1490231396c8a.20_vibl96b1xa.png>)

### Products restrictions [#h_3f41621129]

Offers allow you to control which products (courses, groups, channels) a subscriber gets access to, and for how long:

- **Unlimited** — lifetime access.
- **For N days** — access for a specific number of days after subscription.
- **Until the exact date** — access closes on a set day.
- **No access** — access is blocked immediately (used for special cases).

**Remind about access expiration** (located in *Access time to products, channels and groups*) – allows you to automatically notify a subscriber a few days before their offer expires. You can customize the message text, the number of days before the reminder is sent, the renewal button, and the offer to which the user will be redirected.

If you turn on **Delete content from bot after access is closed**, messages stay in the chat. Zenedu replaces their text and supported attachments with placeholders. Voice messages, video notes, polls, and quizzes stay as they are.

### Notifications [#h_4792cec66c]

- **Message after payment in bot** — automatically sent in Telegram after successful payment (can include welcome, instructions, or links).
- **Email after payment on the landing page** — sent if the user pays via landing. Contains similar info (can be customized).

  ![](</help-center-preview/_next/static/media/3ea7256c962c24f226b5e0e3.0eh61q2g9im77.png>)

### Payment recovery (Pro) [#h_0e3f9b53a3]

The function helps to bring the user back if they started but did not complete the payment.

- **Bot payment reminder** – when enabled, the system sends a reminder in Telegram.
- **Email payment reminder** – if an email is provided, the user is sent a reminder email.

  ![](</help-center-preview/_next/static/media/fc01027ac5fc7721e5807dd8.1_94_hcarrt7j.png>)

### Contacts [#h_d4907d6817]

- **Contact request in the bot** — If enabled, the bot will ask the user for an email or phone number, for example.
- **Contact request on landing page** — defines which details to collect before payment (e.g., email required).

---

For automation settings, we recommend reviewing [this article](/en/automations/how-to-set-up-automations/).