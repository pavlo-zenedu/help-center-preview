# A step is not arriving: what to check
URL: /help-center-preview/en/digital-products/steps/step-not-arriving
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/digital-products/steps/step-not-arriving.mdx

Check the preview, the bot and product status, the send condition, and the attachments.

If a step does not arrive for one subscriber or for everyone, go through these checks in order.

## Send yourself a preview [#send-yourself-a-preview]

In the step editor, open **Preview**. The bot sends you the same message the subscriber should receive.

If the preview does not arrive, shorten the text: Telegram does not send a message that is too long. Then upload the attachments again: remove the file from the step and add it once more.

[How to add and edit a step](/en/digital-products/steps/how-to-add-and-edit-a-step/)

## Check the bot, the product, and the step [#check-the-bot-the-product-and-the-step]

The bot must be running in Zenedu. A stopped bot does not send steps. If it stopped because it was connected to another service, see [The bot is connected to another service](/en/bots/bot-connected-to-another-service/).

The product must be activated. In an in-bot product the step status must be active: a stopped step is not sent on schedule.

## Check the send time [#check-the-send-time]

- **Immediately**, **In**, **On the exact day**, and **On the exact date** queue the step on their own.
- **No** — the step is not sent by itself.
- **After action** — the step waits for a button on the previous active step. Steps whose send time is **No** are skipped. If that previous active step has no such button, the next step does not go out.

[How to set the step send time](/en/digital-products/steps/how-to-set-the-step-send-time/)

## Voice message [#voice-message]

If a subscriber has disabled voice messages, Zenedu skips the step that contains one. The subscriber continues through the product, and the team gets a notification.

## The subscriber already finished the product [#the-subscriber-already-finished-the-product]

A new step does not arrive for people who already reached the end of the product. Resume those subscribers. If you are testing the product yourself and have already finished it, turn on **Restart product** for the link and open it again.

[Why the Resume button disappeared](/en/digital-products/steps/resume-button-missing/)

[A repeat purchase and the student’s access](/en/sales/orders/repeat-purchase-and-access/)