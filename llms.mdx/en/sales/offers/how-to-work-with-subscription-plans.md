# How to work with subscription plans
URL: /help-center-preview/en/sales/offers/how-to-work-with-subscription-plans
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/offers/how-to-work-with-subscription-plans.mdx

Create subscription plans, set up paid trials and payment recovery, and manage cancellations, subscription prices, and next payment dates.

Subscription plans let you accept recurring payments and automatically renew access to products, channels, and groups. You set the price and subscription period, and Zenedu charges the subscriber at renewal.

If a scheduled payment fails, Zenedu helps recover it by retrying the charge according to a schedule and notifying the subscriber. These settings apply to all plans within a bot and are located under **Subscriptions → Revenue recovery**.

## How to create a subscription plan [#h_16891f7bd1]

1. Open the bot, go to **Sales → Offers**, and click **Create offer**.
2. Enter a name for the plan.
3. Add the product, channel, or group you want to grant access to. Select the relevant item from the list in the window that opens.
4. Select **Subscription** as the payment type.
5. Set the price, currency, and subscription period.
6. Select a payment method.
7. To offer the first period at a special price, set up a paid trial as described below.
8. Click **Create**.
9. Open the plan's **Links** and copy the payment link. Add it to your bot or channel, or send it to potential customers.

![Creating a subscription plan](</help-center-preview/_next/static/media/e1c97cfd8b95a30df8a12769.0t4-8vt-9bh-a.jpg>)

![Subscription plan payment links](</help-center-preview/_next/static/media/4274c15a64b04560e2654883.2ga7ao01v8eq4.jpg>)

### Which payment methods support subscriptions [#h_6857ceb93d]

Subscriptions work with the following automatic payment methods: **WayForPay, Stripe, plata by mono, and LiqPay**.

Some payment providers require you to enable recurring payments or tokenization for your merchant account:

> - **[WayForPay](/en/sales/payment-method/how-to-connect-wayforpay/)** — contact support at [sales@wayforpay.com](mailto:sales@wayforpay.com). You can use this message: “Hello! Please enable token support for merchant [merchant name] so we can accept recurring payments on the zenedu.io platform.”
> - **[plata by mono](/en/sales/payment-method/how-to-connect-plata-by-mono/)** — contact monobank support using the financial phone number registered to your merchant account and ask them to enable tokenization for recurring payments.
> - **[LiqPay](/en/sales/payment-method/how-to-connect-liqpay/)** — follow [LiqPay's subscription instructions](https://www.liqpay.ua/doc/api/internet_acquiring/subscription) and contact support through your account or official support channels to activate recurring payments for your merchant account.

## How to set up a paid trial [#h_c5a5397210]

A paid trial is the first subscription period with its own price and duration. For example, you can offer one week of access for $1, then renew the subscription at the regular price.

When creating the plan:

1. Enable **Paid trial** below the plan price.
2. Set the trial price and duration.
3. Finish creating the plan.

![Paid trial settings](</help-center-preview/_next/static/media/42562a2c2e28783baa9599eb.0x_7txz14e9rr.jpg>)

## How to set up revenue recovery [#h_be608ecedb]

If a scheduled payment fails, for example because the card has insufficient funds, Zenedu can retry the charge and offer the subscriber the option to pay with another card.

Open **Subscriptions → Revenue recovery**. This tab contains payment retries, subscriber notifications, metrics, and the monthly report.

These settings apply to all plans within the bot. You no longer need to configure recovery separately for each plan.

![Revenue recovery settings](</help-center-preview/_next/static/media/095d2b3a39dbe98627ae8d5d.38_fjtj83yovx.jpg>)

### Payment retries [#h_970b767e29]

1. In the **Payment retries** group, open **Schedule**.
2. Enable **Retry failed payments** to retry charges automatically.
3. Choose a schedule:

   - **Standard** — the recovery window is one third of the subscription period, and never longer than 10 days, with up to 5 attempts inside it. A shorter subscription gets a shorter window and fewer attempts. See [Subscription payment retries](/en/sales/offers/subscription-retry-schedule/).
   - **Custom** — available on **Pro**. Choose between 1 and 10 retries and a recovery period of 3 to 30 days. Retries run no more than once a day. For shorter subscriptions, the recovery period is also shortened.
4. Save your settings.

While retries are in progress, the subscription has the **Past due** status, and access to the product, channel, or group remains available.

For example, with a monthly subscription on the Standard schedule, Zenedu can make up to five more attempts to collect the same renewal payment. The first scheduled attempt is separate. Once the payment goes through, the subscription renews and the remaining retries stop. If every retry fails, the subscription is canceled and access ends.

![Payment retry schedule](</help-center-preview/_next/static/media/6447d821a9ca5f7addda0fbe.3jluomn1rjtl3.jpg>)

### Renewal charges while the bot is stopped [#h_0deef74476]

While a bot is stopped in Zenedu, Zenedu does not run new scheduled renewal charges for that bot.

If a renewal retry is due while the bot is stopped, Zenedu skips it. Restarting the bot does not reschedule the missed retry. If it was the last retry and the subscription has already expired, Zenedu cancels the subscription.

### Notifications before the next payment [#h_0eb6df9b8f]

In the **Payment notifications** group, open **Before the next payment**. You can enable or disable reminders and choose how many days before the payment to send them.

A reminder helps subscribers check that their card has sufficient funds in advance. It is not sent if the subscription period is equal to or shorter than the reminder's lead time.

On **Pro**, you can add up to three reminders and customize their text. **Basic** includes one reminder.

![Notifications before the next payment](</help-center-preview/_next/static/media/bdbd37917fc4669e8a5e1d69.1zc256nxp5bzd.jpg>)

### Failed payment notifications [#h_37fa07e617]

Open **When a payment fails**. You can configure notifications separately for three situations:

- **Scheduled payment failed** — retries are still ahead.
- **Retry failed** — more retries remain.
- **Payment could not be recovered** — all retries have ended, and the subscription has been canceled.

Notifications about failed scheduled payments and failed retries include a **Pay with another card** button. Subscribers can pay immediately with another card without waiting for the next retry. After a successful payment, the subscription continues.

On **Pro**, you can customize the notification text and the button text.

If you disable the “Payment could not be recovered” notification, the subscriber will still receive the standard subscription cancellation message.

![Failed payment notifications](</help-center-preview/_next/static/media/c00274ec219e21bcac60cf1d.1drzjr0185xlr.jpg>)

### How to view recovery results [#h_3898b752f6]

Select a period at the top of the tab to view these metrics:

- **Zenedu recovered** — the total amount of scheduled payments successfully recovered.
- **Recovery rate** — the share of failed payments successfully recovered.
- **Failed payments** — the total amount of scheduled payments that failed on the first attempt.
- **Failure rate** — the share of all scheduled payments that failed on the first attempt.

The **Zenedu recovered** metric is also available on the dashboard.

### Monthly report [#h_5eaa166285]

In the **Recovered revenue report** group, enable **Send monthly**. On the first day of each month, the owner receives a report in the Zenedu bot showing how many payments and how much money were recovered in the previous month.

### If your bot already had active subscriptions [#h_ca8aaa5820]

Payment retry and notification settings have been transferred automatically from individual plans to the bot level. Check them under **Subscriptions → Revenue recovery** and make sure they suit all your plans.

For three months after the transfer, a notice with a link to the new settings is shown on the offers page.

## Managing subscriptions in a subscriber's profile [#h_4ccee6c79f]

You can view and manage subscriptions directly in the subscriber's profile:

1. Open **Subscribers**.
2. Find the subscriber and open their profile.
3. Open the **Subscriptions** tab.

The tab shows the plan name, payment amount, status, and subscription dates.

To cancel a subscription, click **⋮** to its right and select **Cancel**.

Cancellation stops future charges. The subscriber keeps access until the end of the paid period.

In **Subscribers → Filters**, **Subscription status** applies to the plan you select. For example, if someone cancels Plan A and keeps paying for Plan B for the same product, they still match the canceled status for Plan A. If you need a list of people who still have paid access and have no future charges, contact support with the product name and the plans that give access to it.

## Managing a subscription through the bot menu [#h_dc4de5c136]

After you create a subscription plan, the **/subscriptions** command is added to the bot menu automatically. You can change the command description in the bot menu settings.

While the bot is running in Zenedu, the command disappears on its own once there are no active subscription plans and no student subscriptions whose period has not ended yet.

Subscribers can select this command in Telegram to view:

- the product they are subscribed to;
- the subscription price and period;
- the next payment date.

They can also cancel their subscription here if they no longer want it to renew. Access remains available until the end of the paid period.

## Filtering orders [#h_cf5da434bd]

Under **Orders**, you can view one-time payments and subscription payments separately:

1. Open the orders list.
2. Click **Filters**.
3. Select the payment type.

The list will show only orders matching the selected payment type. Subscription is a payment type, not an order status.

![Filtering orders by payment type](</help-center-preview/_next/static/media/c568d3436314e0b433c53969.1yqs4_dswqo30.jpg>)

## How to change the subscription price or next payment date [#h_c5d53fe180]

You can change the subscription amount or the next charge date for an individual customer:

1. Open **Subscriptions** and find the subscription.
2. Click **⋮** to its right and select the action to change the price or the next payment date.
3. Enter the new value and click **Save**.