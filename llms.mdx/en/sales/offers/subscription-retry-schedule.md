# Subscription payment retries
URL: /help-center-preview/en/sales/offers/subscription-retry-schedule
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/offers/subscription-retry-schedule.mdx

How Zenedu chooses the days of retry attempts after a scheduled subscription charge fails.

If a scheduled subscription charge fails, Zenedu can try it again. The schedule is shared by every plan in the bot and is set under **Subscriptions → Revenue recovery**. See [How to work with subscription plans](/en/sales/offers/how-to-work-with-subscription-plans/) for where to open the settings.

The first scheduled charge is not one of the retries. While retries are in progress, the subscription is **Past due** and access to the product, channel, or group stays open. As soon as a payment succeeds, the subscription renews and the remaining retries are canceled. If every retry fails, the subscription is canceled and access ends.

You can turn retries off. Then a failed scheduled charge cancels the subscription immediately.

## Standard schedule [#standard-schedule]

On the standard schedule, the recovery window is one third of the subscription period, and never longer than 10 days. Zenedu uses the whole-number part. A 30-day subscription has a 10-day window. A 7-day subscription has a 2-day window. A period shorter than 3 days has no window and no retries.

Inside the window Zenedu makes up to 5 attempts, and no more than one per day. The last attempt falls on the last day of the window. A shorter window means fewer attempts: a 2-day window has two.

## Custom schedule on Pro [#custom-schedule-on-pro]

On **Pro** you can set your own schedule: 1 to 10 attempts and a window of 3 to 30 days. Attempts still run no more than once a day.

If the window you choose is at least as long as the subscription period, Zenedu shortens it so the attempts finish before the next scheduled charge.

On **Basic** the standard schedule applies, even if a custom schedule was saved earlier.