# How to open a club intake
URL: /help-center-preview/en/guides/monthly-club-prelaunch

Give the bonus right after payment, and open the club for the right intake on the start date.

If you sell places ahead of time, give the buyer a welcome, the start date, and a bonus lesson in a product called “Pre-start”. Keep the main content separate. On the start date, the month tag shows who should get access to the club.

## Prepare Pre-start and the early-bird offer

1. Create or open the “Pre-start” product in the **In the bot** format. Add a welcome and a bonus lesson. Activate the product and the steps you need. To send the welcome when someone is added to the product, set the first step to **Immediately**.
2. Include “Pre-start” in the early-bird offer. Leave the main club product for a separate grant on the start date. Check that the bonus lasts as long as you promised.
3. Create a tag for the **start** month. If people pay in January and start in February, use “Club — February”. When several intakes are on sale at once, create a separate early-bird offer for each month.

## Tag the new intake

In **Automations**, choose **Order paid** and select the early-bird offer. The **Add tag** action should apply that month’s tag.

If you run one intake at a time and also want to mark people you added manually, you can choose **Product started → Pre-start**. For repeat purchases, use the paid-offer event for that intake. A new payment on its own may not start “Pre-start” again.

Before the next intake, create a new rule. If you keep the same offer and the previous intake is closed, you can change the tag on the existing rule. Keep the old tags on subscribers. For people who paid before the rule was on, add the tag manually after you check the orders.

## Update the welcome for new members

If only the text changes, edit the existing steps. People who already received the message keep the old version in Telegram. People still waiting for the step get the new text. If two intakes run at the same time and need different welcomes, do not change the shared step in the middle of an intake.

When you add a new step, choose **Save only** if people with the status “Finished” should not get it. If the bonus lesson should stay available to previous intakes, leave its step active and keep its content. The step in “Pre-start” is the same for every intake: the product is **In the bot**.

## Grant access on the start date

1. In **Audience → Subscribers**, filter by the month tag and compare the list with payments. Someone may have subscribed to the bot long before they bought, so use the intake tag and the payment record.
2. Select the members. In [mass actions](/en/audience/how-to-do-mass-actions-with-subscribers/), choose **Add to product** and select the main club product and the offer. That action does not ask for an access period: the period comes from the offer or the product. If the product has its own limited access time, that one wins. To set a period on its own, use the mass action **Change product access time**. This grant does not create an order. Before you confirm, check the product and the number of people.
3. Check access and the end date on a few profiles from the new intake. Separately, check that someone from the previous intake stayed out of the selection.
4. [Create a broadcast](/en/broadcasts/how-to-create-a-broadcast/) about the start and select recipients by the same tag. Send or schedule it after access is granted.
