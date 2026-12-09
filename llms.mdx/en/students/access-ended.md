# What to do if your access ended: how to renew or come back
URL: /help-center-preview/en/students/access-ended

Access does not always close in the same way. That decides whether the course stays open and whether you need to pay again.

## Before you start

Payment messages arrive in the Telegram bot, including for a course in the app. The author sets the language.

To see your subscription: if the bot has a command menu, choose **/subscriptions** (**Subscriptions**). If there is no menu, open **Profile** → **Subscriptions** in the app, or write to the author.

## What happens to access

You or the author cancelled the subscription. Access stays until the end of the paid period.

A charge failed and retries are running. Access stays. If you cancel the subscription while the payment is overdue, access closes immediately.

Every attempt failed. The subscription is cancelled and access closes. You receive **🚫 Subscription cancelled**.

A one-time offer’s period ended. Access closes.

You paid again. Access opens, and what you already completed is kept. In a bot course, interrupted steps do not continue by themselves: write to the author and ask them to resume you in the product. If the author turned on product restart, paying again starts the course from the beginning.

## A charge did not go through

1. The bot writes **⚠️ Payment failed** and the date of the next attempt. You still have access.
2. Top up the same card before that date, or press **Pay with another card**. The button exists only for WayForPay, Stripe, and plata by mono.
3. If every attempt fails, subscribe again.

More detail: [What to do if a charge failed](/en/students/failed-charge-and-receipt/).

## How to come back after cancellation

There is no resume button. Subscribe again from the author’s link, a payment button in the bot, or the store in the app.

If the paid period has not ended yet, you can subscribe again, but the money is taken immediately and the new period starts today. Leftover days are not added. While the subscription is active, the bot writes **You already have active subscription**.

You are removed from a closed channel or group. After a new payment the bot sends an invitation.

## A trial

It is paid: for example a week for a small amount, then the regular price. The offer message looks like “First 7 days: … / Then: …”.

At the end the regular price is charged. If it is not, it follows the failed-charge path. To avoid paying further, cancel the subscription before the trial ends. Access stays until the trial ends.

A trial is given once per offer. The next time, the price is the regular one. If a repeat trial is still paid from the offer’s web page, a refund is started and the bot writes **You’ve already used your trial and can’t activate it again.**

## A one-time offer

Pay again.

Access for N days: the remainder is added to the new period. Access until a date: days are not added. If the date has passed, payment will not open access. Write to the author first.

You paid for a yearly or one-time offer instead of a monthly one. You cannot change the offer or refund yourself. Write to the author. If it is a subscription, cancel it so later charges do not run. Buying the right offer does not cancel the wrong one: both subscriptions will be charged.

## What you will see

In the bot, opening materials from the menu shows **No access**. The author can change that text. Buttons in old messages stop working. The messages stay in the chat. If the author turned on content deletion, the text becomes **Access to content is restricted**, and renewing does not restore the old messages.

In the app the product stays in the list and moves down, but lessons do not open.

To renew: if a reminder arrived, press **Renew access**. That reminder is off by default. If it is not there, open the author’s payment link or the store in the app, if the author published it. Telegram Stars are not shown as a payment method in the app.

In the bot, open **/subscriptions**. Under **Active subscriptions:** press the offer. An active subscription shows **Price** and **Renewal date**. A cancelled or overdue one shows **Expiry date**.

## Limits

The author can turn off retry charges: then the subscription is cancelled after the first failure. The reminder before a charge is sent 3 days ahead by default. It is not sent for periods of 3 days or less.

Only the author can extend access without payment, move a charge date, or refund money.

[How to cancel a subscription](/en/students/how-to-cancel-subscription/).

## Still stuck? Write to the course author

Write to the course author, not to Zenedu support. Include the offer name and what you see: an end date or an error message.

In the bot, send **/paysupport**. The bot replies **Ask your question**.

In the app, open **Profile** → **Support**. By default the bot opens with **Hey! What can we do for you?**. The author can change that text or replace it with their own link.
