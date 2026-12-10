# How to create a broadcast
URL: /help-center-preview/en/broadcasts/how-to-create-a-broadcast

How to send a broadcast to subscribers of your Telegram bot.

A broadcast is one message you send to subscribers yourself. It is also called a one-off send.

## Before you start

Broadcasts are on the **Basic** and **Pro** plans and during the trial. The trial lasts 14 days and matches **Pro**. There is no free plan: when the trial ends, the account must be paid or the section is unavailable and the bots stop. More: [Zenedu plans and pricing](/en/zenedu-overview/zenedu-plans-and-pricing/).

The owner and an administrator always have access. An employee needs the permission shown as **«Доступ к разделу «Рассылки»»**. How to grant it: [How to add an employee](/en/settings/how-to-add-an-employee/).

You need a connected bot: [How to create and add a bot in Zenedu](/en/bots/how-to-create-and-add-a-bot-in-zenedu/). You need at least one active subscriber. If there are no recipients, you cannot send: **Choose at least one recipient**.

If you stop the bot, cancel scheduled broadcasts first.

## Step 1. Content

1. Open **Marketing** → **Broadcasts**.
2. Click **New broadcast**. The **New broadcast** wizard opens on the **Content** step. In an empty list the button is **Create broadcast**.
3. Fill in **Name**. It is required and at most 255 characters. Subscribers do not see it.
4. Fill in **Text** or add an attachment. You need at least one of the two.
5. Click **Save and continue**. The broadcast is saved with the status **Draft**.

**Text** is up to 4096 characters. If it is the caption of an attachment, the limit is 1024 characters. You can use bold, italic, strikethrough, underline, a quote, a spoiler, code, a code block, and a link. Variables: {{full_name}}, {{first_name}}, {{last_name}}.

**Attachments** are not uploaded from your computer in the cabinet. Click **Add** in **Attachments**: the bot opens in Telegram, and you send the file to it from the same account you used to sign in to Zenedu. To replace the file, click **Replace**. Types: photo, video, file, audio, voice, video message, GIF, sticker. The interface shows two hints together: **To add an attachment to step — click the «Add» button, open the Telegram app for your computer and send the content directly to the bot.** and **Only one file type can be uploaded in a single step.** Send several files of the same type as one album: a new send replaces the previous one. **Attached to text** and **Hide with spoiler** are off by default.

Buttons can be a link, an action, a payment, the app, or a partner button. The partner button is on **Pro** and during the trial. An action can send text, run a command, add to an offer, add to a funnel, remove from a funnel, add tags, remove tags, or delete the message. A button name is at most 250 characters. A link is at most 250 characters and only https:// or tg://. A link can be tracked, sent directly (clicks are not counted), or protected from copying. Buttons need message text. Color: **Default**, **Blue**, **Green**, **Red**. Each button is its own row. A payment button is left out of the message if the offer is turned off or expired. If an album is sent together with the text, the buttons are not saved.

In **Settings**, **Content protection** is off by default. If you turn it on, subscribers cannot copy, save, or forward the content. The hint is **Subscribers will not be able to copy, save or forward content from the broadcast**. **Preview links** is on by default and shows the link card. The hint is **Whether to show link preview**.

If you leave with unsaved edits, **You have unsaved changes** opens: **If you leave without saving, all edits will be lost.** Buttons: **Leave without saving** and **Stay**. What is already saved stays in the draft. A draft is not saved without a name, without both text and an attachment, with buttons that have no text, or with text over the limit. Messages: **Add text or remove buttons — without text, a subscriber can't get them.** and **Maximum length is … characters (you have …)**.

## Step 2. Recipients

1. On the **Recipients** step, check the heading **Choose recipients**.
2. Keep all active subscribers or open **Filters** and narrow the list.
3. Click **Save and continue**.

By default the message goes to every active subscriber of this bot. It does not go to people who blocked or stopped the bot, or to people you blocked. Several filters apply together: a subscriber must match every one. The counter says **N subscribers will receive broadcast**. You cannot pick people with checkboxes. Give them a tag and filter by it: [How to do mass actions with subscribers](/en/audience/how-to-do-mass-actions-with-subscribers/). For one person, write in the chat: [How to send a message to a specific subscriber](/en/chats/how-to-send-a-message-to-a-specific-subscriber/).

The recipient list is calculated again at send time. For a scheduled broadcast the number can change.

Filters: **Type**, **Last activity**, **Tag**, **Product**, **Status in the product**, **Product access**, **Channels & groups**, **Status in the channel or group**, **Funnel**, **Status in the funnel**, **Step received**, **Step not received**, **Step expect**, **Offer**, **Subscription**, **Subscription status**, **Assignment received**, **Assignment approved**. There are no filters for language, the date someone subscribed to the bot, UTM, or custom fields.

## Step 3. Send

1. On the **Send** step, open **Send time**.
2. Click **Send now** or **Schedule**. To wait, click **Save and exit**.

**Send now** puts the broadcast in the queue. It is not delivered in the same second. **Schedule** uses the date and time in the project time zone. The time must be in the future. If it is already past, you see **Select a date and time in the future**. If no time is chosen: **Select sending date and time**. The queue is checked once a minute. On this step the counter says **Sending broadcast to N subscribers**.

Before you send, click **Preview**. It is a test message with the current contents, even unsaved: it arrives in Telegram for you. If you have not started this bot yet, you are opened in it first. Preview does not work when the bot is stopped.

A send usually takes a few minutes. For tens of thousands of subscribers it can take up to half an hour or longer. That is what recent sends showed, not a promised time.

## How to check that it worked

In the list the broadcast has the status **Sent**, and **Delivered** shows a number. Before the send, the **Preview** message arrived in your Telegram.

**Delivered** as "6 / 8" means 8 subscribers matched the filters at send time and Telegram accepted 6 messages. It is not "read". A common reason for the gap is that the subscriber blocked the bot. The bot marks that person inactive, and later broadcasts skip them. The interface does not show a reason for each person.

**Clicked** is the percentage of recipients who clicked at least one button. Repeat clicks are not counted. On hover you see how many people clicked. With no buttons there is no value. Clicking the number opens the list of people who received it or clicked, with dates. There are no other metrics.

## Statuses and the row menu

Statuses: **Draft**, **Scheduled**, **Sending**, **Sent**, **Deleted**. There is no error status. Columns: **Name**, status, **Send time**, **Delivered**, **Clicked**. The list filter: **Drafts**, **Scheduled**, **Sent**.

You can edit only a **Draft**. For a scheduled broadcast, click **Unschedule** in the menu, or **Cancel and edit** inside the card. The status becomes **Draft** and nothing is sent. Then schedule it again. A sent broadcast cannot be changed: click **Duplicate**. The copy is marked as a copy and its status is **Draft**.

Row menu:

- **Draft**: **Preview**, **Edit**, **Duplicate**, **Delete**.
- **Scheduled**: **Preview**, **Duplicate**, **Unschedule**, **Delete**.
- **Sending**: **Preview**, **Duplicate**, **Cancel**.
- **Sent**: **Preview**, **Duplicate**, **Delete from subscribers**. The item is available for 48 hours from the start of sending, and only if someone received the message.
- **Deleted**: **Preview**, **Duplicate**.

**Unschedule** on a scheduled broadcast opens **Unschedule broadcast**. The text is **Broadcast … will be unscheduled.** The button is **Unschedule**.

**Cancel** while the status is **Sending** opens **Cancel broadcast and delete from subscribers**. The text is **Broadcast … will be cancelled and deleted from the subscribers who received it.** The button is **Confirm cancellation**. The status becomes **Deleted**, and the message is removed from people who already received it.

**Delete from subscribers** opens **Delete broadcast from subscribers**. The text is **Broadcast … will be deleted from the subscribers who received it.** The button is **Delete**. The window is 48 hours from the start of sending, then the item disappears. The status becomes **Deleted** and the removal runs in the background. The bot tries to delete the message for everyone who received it and does not check whether it was read. The recipient list is cleared, and the **Delivered** and **Clicked** numbers disappear. You cannot undo the removal. To send again, click **Duplicate**.

In these windows the other button is **Cancel**.

## Limits

A broadcast arrives only as a personal message in the Telegram bot. It is not email, WhatsApp, or VK. It is not posted to channels or groups and it is not shown on the web platform. **Channels & groups** only selects people: the message still arrives in the bot. A web-platform student who blocked the bot does not receive it. A subscriber in Zenedu is a Telegram account in a specific bot. You cannot send to someone without that account.

There is no A/B test and no repeat schedule: one broadcast is one send. You cannot pick recipients one by one.

A broadcast is a one-off message you start. A funnel is a chain of steps each subscriber goes through on their own schedule. An automation is an action on an event. Links sent directly are not included in **Clicked**.

## Related articles

- [How to do mass actions with subscribers](/en/audience/how-to-do-mass-actions-with-subscribers/)
- [How the profile of a subscriber looks like](/en/audience/how-the-profile-of-a-subscriber-looks-like/)
- [How to send a message to a specific subscriber](/en/chats/how-to-send-a-message-to-a-specific-subscriber/)
- [How to set up automations](/en/automations/how-to-set-up-automations/)
- [How to work with funnels](/en/funnels/how-to-work-with-funnels/)
- [What is a funnel in Zenedu](/en/get-started/what-is-a-funnel-in-zenedu/)
- [How to add an employee](/en/settings/how-to-add-an-employee/)
- [Zenedu plans and pricing](/en/zenedu-overview/zenedu-plans-and-pricing/)

## Still stuck? Contact support

Write to [Zenedu support](https://t.me/zenedusupportbot).
