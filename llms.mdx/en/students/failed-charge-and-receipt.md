# What to do if a charge failed, how to change the card, and how to get a receipt
URL: /help-center-preview/en/students/failed-charge-and-receipt

How to change the card or get a receipt if a charge failed.

You cannot change the card in advance. **Pay with another card** appears only when an automatic charge failed and retries are still running. Zenedu does not send receipts. You have no payment history in the bot or in the app.

## Before you start

**Subscriptions** in the bot menu works when the bot’s command menu is on. If there is no menu, open **Profile** → **Subscriptions** in the app, or write to the author. Typing **/subscriptions** yourself does not get a reply when the author has published the app.

## If a charge failed

Not enough money and a technical failure are handled the same way.

1. The bot sends **⚠️ Payment failed** with the date of the next attempt and the button **Pay with another card**. If it fails again, the text is **⚠️ Payment failed again**.
2. While retries are running, access stays.
3. Top up the same card and wait for the next attempt. Or press **Pay with another card** and pay now. The subscription renews from the original charge date, and the remaining attempts are cancelled. The new card becomes the subscription card if the payment system sent its details. Otherwise the old card stays.
4. If every attempt fails, you receive **🚫 Subscription cancelled** and access closes. Subscribe again from the author’s link.

The other-card button exists for WayForPay, Stripe, and plata by mono. LiqPay does not have it: you can only top up the card and wait, or cancel the subscription and subscribe again. If the subscription is overdue, cancelling closes access immediately.

On the usual schedule a monthly subscription has 5 attempts: on days 2, 4, 6, 8, and 10. A weekly one has two: on day 1 and day 2. If the period is shorter than 3 days, there are no retries. The author can turn retries off: then the subscription is cancelled after the first failure. On Pro they can set their own schedule and texts.

If a payment is stuck on review, you receive **❓ Checking payment**. The status is checked again within about an hour.

For an overdue subscription, **Expiry date** is the end of the paid period, not the next attempt. The attempt date is in the failed-charge notification.

## How to change the card while the subscription is active

Cancel the subscription and subscribe again with the new card. After cancellation, access stays until the end of the paid period. Pay for the new subscription closer to the end of that period: the money is taken immediately, the new period starts on the payment day, and leftover days are not added. The price is the offer’s current price. The old price and discount are not carried over. A trial is not given again in the bot.

While the subscription is active, the bot may write **You already have active subscription**.

## How to view the subscription

In the bot, open the menu and choose **/subscriptions** (**Subscriptions**). In **Active subscriptions:** press the offer name. You see **Price** and a date: **Renewal date** for an active one, **Expiry date** for a cancelled or overdue one. Buttons: **Pay with another card** (only when overdue), **🚫 Cancel subscription**, **← Back**.

In the app, open **Profile** → **Subscriptions**. You can view subscriptions and cancel one you do not need. You cannot change the card or pay a debt in the app: go back to the bot chat and press the button in the notification.

If there is no notification, write to the author.

## A receipt

**✅ Subscription renewed** is a notification, not a receipt. The payment system or the bank may send a receipt. Check your email, Spam, and your bank statement. If there is no receipt, write to the author: they look at payments in their payment system.

The next charge date is on the subscription. By default, 3 days ahead you receive **⏰ Your subscription renews in …**. The author can turn it off.

## Limits

Only the author can change the charge date or amount. While the bot is stopped, there are no charges, and retries that fell in that time are dropped. Texts use the bot’s language.

[What to do if your access ended](/en/students/access-ended/). [How to cancel a subscription](/en/students/how-to-cancel-subscription/).

## Still stuck? Write to the course author

Write to the course author, not to Zenedu support. Include the date, the amount, and a bank statement if you have no receipt.

In the bot, send **/paysupport**. The bot replies **Ask your question**.

In the app, open **Profile** → **Support**. By default the bot opens with **Hey! What can we do for you?**. The author can change that text or replace it with their own link.
