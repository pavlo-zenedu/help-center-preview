# The bot is connected to another service
URL: /help-center-preview/en/bots/bot-connected-to-another-service
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/bots/bot-connected-to-another-service.mdx

Zenedu stops the bot when the Telegram webhook no longer points to Zenedu.

Telegram delivers a bot’s messages to only one address. If the bot is connected to another service, that service takes the webhook. Zenedu then stops the bot, and steps, commands, and replies stop arriving.

The workspace shows an alert: the bot was stopped because it was connected to another service.

## What to do [#what-to-do]

1. Disconnect the bot in the other service so it no longer holds the webhook.
2. In the Zenedu alert, click **Connect the bot**. Zenedu points the webhook back to itself and turns the bot on.

You do not need to change the token for this.

[How to create and add a bot in Zenedu](/en/bots/how-to-create-and-add-a-bot-in-zenedu/)