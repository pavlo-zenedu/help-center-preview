# How to start a paid community or Telegram channel
URL: /help-center-preview/en/get-started/how-to-start-a-paid-community-or-telegram-channel
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/get-started/how-to-start-a-paid-community-or-telegram-channel.mdx

The Zenedu platform is perfect for projects where the main source of income is paid access to a community or Telegram channel. In this section, we’ll explain how to step-by-step create a community and set up payment processing.

### Step 1: Create and add a bot to the platform [#h_f19cf82d9d]

**If you don’t have a bot yet:**

1. Open [@BotFather](https://t.me/BotFather) in Telegram and tap **Open**, then — **Create a New Bot**.
2. Enter a name and a username ending in **bot** (for example: `zenedu_bot`). Optionally, add a description and photo.
3. Tap **Create Bot** and copy the token — paste it into the **[“Bots”](https://app.zenedu.io/bots)** [section on Zenedu](https://app.zenedu.io/bots).

**If your bot is already created:**

1. Open [@BotFather](https://t.me/BotFather) in Telegram, tap **Open**, then select your bot.
2. Copy the token — paste it into the **[“Bots”](https://app.zenedu.io/bots)** [section on Zenedu](https://app.zenedu.io/bots).

If you encounter difficulties, refer to the detailed guide **[How to create and add a bot to Zenedu.](/en/bots/how-to-create-and-add-a-bot-in-zenedu/)**

---

### Step 2: Add a group or channel [#h_32a70803d4]

Depending on the format of your community or channel, add it to the platform.

**Important:** To allow the bot to work with channels and groups, you must add it to the community and assign it as an admin.

1. Go to the “Channels and Groups” section on the platform.
2. Click “Add channel or group.”
3. Select the appropriate community type and create a pricing plan through which members will gain access. Choose the “Subscription” type. You will be able to edit it later and connect payment methods.

**Add the bot to the selected group/channel:**

4. Click the bot’s name → “Add to group or channel” → select the desired community → confirm.

![](</help-center-preview/_next/static/media/34fea8454cf615070f2f287d.3mm3xpre1tlxx.webp>)

**Make the bot an administrator:**

- In the group/channel settings, open “Manage” → “Administrators” → “Add administrator.”
- Find the bot, grant all permissions, and click “Save.”

  ![](</help-center-preview/_next/static/media/ae400e4df042c9866648b7bb.3jtcdy0cdjyae.webp>)

Your community or Telegram channel will now be visible on the Zenedu platform.

---

### Step 3: Enable monetization [#h_c865639c11]

Most communities use recurring payments (subscriptions). We’ll show you how to set up a subscription for your community and manage it.

- Go to the **Offers** section and find the pricing plan you previously created for your group or channel.

**Specify:**

- the subscription price;
- the payment currency;
- the subscription period (e.g., 1 month).

  ![](</help-center-preview/_next/static/media/a0cd8413363131ee5481b8f3.0-x9sotohwby-.webp>)

If needed, activate a paid trial — this allows new users to assess the value of your community before subscribing fully.

**You set the following yourself:**

- the trial duration;
- the trial payment amount.

  ![](</help-center-preview/_next/static/media/bb9a2ef78e21e34e4e82c13f.2_f_3r0pk3l3p.webp>)

Connect an automatic subscription payment method: WayForPay, Stripe, plata by mono, Mollie, or LiqPay. Check that recurring payments are enabled for your merchant account with the chosen provider.

---

**[WayForPay](/en/sales/payment-method/how-to-connect-wayforpay/):**

You need to contact WayForPay support at **[sales@wayforpay.com](mailto:sales@wayforpay.com)** and send the following message:

"Hello! Please enable token support for the merchant [merchant name] in order to use recurring payments on the zenedu.io platform."

---

**[plata by mono](/en/sales/payment-method/how-to-connect-plata-by-mono/):**

You need to contact Monobank support from the financial phone number associated with your merchant account and request tokenization (recurring payments) to be enabled. The service will be activated within 48 hours after the request.

---

​[Liqpay](/en/sales/payment-method/how-to-connect-liqpay/):   
1. Follow the instructions from LiqPay.[https://www.liqpay.ua/doc/api/internet\_acquiring/subscription](https://www.liqpay.ua/doc/api/internet_acquiring/subscription)  
2. Contact LiqPay support through your account or official contacts and request to enable recurring payments for your merchant.

---

At any time, you can change the price or conditions of the subscription in the same section.

**If you want to give access to your Telegram channel via a one-time payment**, then choose the “One-time payment” format. In this case, you can connect more payment methods.

After activating the plan, the bot menu will show a command: `/subscriptions`

While the bot is running in Zenedu, the command disappears on its own once there are no active subscription plans and no student subscriptions whose period has not ended yet.

When the user clicks on it, they will see:

- The name of the product they have access to,
- The current price and subscription period,
- The date of the next payment,
- A button to cancel the subscription if they no longer wish to continue it.

  ![](</help-center-preview/_next/static/media/67f09fda62812fb54e6734c2.1h4m3qa153j_3.webp>)

---

### Step 4: Activate and share access to the community or Telegram channel [#h_999bd47450]

- Go to the group or channel. Click the “Activate” button in the upper right corner.
- Then click the “Get link” button. Copy the bot or landing page link and send it to potential clients — they will be able to use it to pay for the offer.

  ![](</help-center-preview/_next/static/media/b2903ddeadc598f9b2a89a84.1yjo8-bpllc-o.png>)

If necessary, you can customize the invitation to the channel. More details [here](/en/chanels-groups/how-to-set-up-an-invite-message-to-a-group-or-channel/)

---

### Community Management Tips [#h_e8c2c63d7f]

**How to change the date of the next payment:**

- Go to the “Payments” &gt; “Subscriptions” section, find the relevant subscription, and click the ⋮ icon on the right.
- From the dropdown, select “Change next payment date,” specify the new date, and save the changes.

  ![](</help-center-preview/_next/static/media/0cbda99e8f0d89cf27733510.0eqdu4vkw3a8p.png>)

  ![](</help-center-preview/_next/static/media/6aa6f72abb105359e8ec0737.0fppbmz35o42h.webp>)

**How to change the subscription price:**

- To update the amount, go to the same “Payments” &gt; “Subscriptions” section, click the ⋮ icon next to the desired subscription, and select “Change subscription price.”
- Enter the new amount and click “Save.”

  ![](</help-center-preview/_next/static/media/93c98c34a6ac679e45cdc38a.14v7o09gpkwr9.webp>)