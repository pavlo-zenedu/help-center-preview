# How to send Zoom invitations
URL: /help-center-preview/en/guides/zoom-invitations-after-renewal

Add a member to the invitation funnel after renewal and stop invitations when access closes.

Set up two rules. The first adds a member to the invitation series after a successful renewal. The second stops future messages when access to the club channel or group closes. For the check, use the access end date and the renewal payment. The “Customer” mark shows neither.

## Prepare the invitations and the entry

1. Check that the [club offer](/en/sales/offers/how-to-work-with-subscription-plans/) grants access to the channel or group. If the club has both, use the resource whose access period decides who may join the meetings.
2. Create a funnel called “Zoom — club meetings”. Add steps with the date, time, and meeting link. Schedule them for the club’s calendar. Leave “start when the bot starts” off.
3. [Create an automation](/en/automations/how-to-set-up-automations/). In **When**, choose **Subscription renewed** and the club offer. In **Then**, choose **Add to funnel → Zoom — club meetings**. Save the rule and check that it is active.

**Subscription renewed** runs on a successful renewal. Extending access manually by a number of days does not fire it. To invite people after the first purchase as well, set up a separate entry. If different months need different series, split them. Before you start the series again, check which old invitations could be sent once more.

## Leave the funnel when access closes

1. Create a second automation. In **When**, choose the event that runs when access to the channel or group closed: manually, because a subscription was cancelled, or through the API. Select the club resource.
2. In **Then**, choose **Remove from funnel → Zoom — club meetings**. Save the rule and check that it is active.

Tie the exit to access closing. Someone who cancelled future charges can still be inside a paid period. If a charge fails, check the access end date first as well.

## Check current members

In **Subscriptions**, select the club offer. Compare the renewal payment and the access end date. If the funnel is already running, review its current members and remove people whose access has closed. A new rule handles events after you turn it on.

If one resource is granted by several offers or by hand, check what happens when one period ends and another access is still active. Removing someone from the funnel stops future invitations. Control access to links that were already sent separately in Zoom.
