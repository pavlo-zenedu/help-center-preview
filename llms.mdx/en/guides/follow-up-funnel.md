# How to follow up with people who didn't buy
URL: /help-center-preview/en/guides/follow-up-funnel

Choose when the next message series starts and connect it to the main funnel.

In the main funnel you introduce subscribers to the club. After that you can show reviews, answer common questions, and invite them to join. [Create a separate funnel](/en/funnels/how-to-work-with-funnels/) for that series, for example “Club follow-up”. Send a review immediately, the answers a day later, and an offer with a **Payment** button a day after that. Leave “start when the bot starts” off.

## Start the follow-up after a specific message

Use this when the follow-up should start right after the “About the club” message, even if the main series still has steps left.

1. [Create an automation](/en/automations/how-to-set-up-automations/). In **When**, choose **Step sent**, then select the main funnel and the “About the club” step.
2. In **Then**, choose **Add to funnel → Club follow-up**. Save the rule and check that it is active.

The follow-up starts when that message is sent. The other steps in the main funnel keep their schedule.

You cannot add a subscriber to the same funnel that sent the step. That would loop.

## Start the follow-up after the whole series

In **Club follow-up**, open **Start**, choose **After the funnel is completed**, and select the main funnel. Save. Zenedu waits for the last automatic step. Steps set to **No** do not delay completion by themselves.

On Pro, if the follow-up should start only for some subscribers, use an automation. In **When**, choose **Funnel completed**. In **Then**, choose **Add to funnel**. In **If**, set a condition, such as a tag. For one handoff, keep only one start method on.

If the project leaves Pro, a rule that has a condition stops running.

## Check when the handoff happens

Go through the main funnel from a test Telegram account. Note which step starts the follow-up, and check that its first message does not collide with another broadcast. If “About the club” is the last automatic step, both methods land at almost the same time. If you add another step later, completion waits for that step too.

A new rule picks up events after you turn it on. People who already received the chosen message, or already finished the funnel, are not moved retroactively.
