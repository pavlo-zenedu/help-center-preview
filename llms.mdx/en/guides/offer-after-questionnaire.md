# How to send an offer after a questionnaire
URL: /help-center-preview/en/guides/offer-after-questionnaire

Start a separate funnel after the last answer and send the payment button a day later.

Suppose you run consultations and first ask the client to fill in a questionnaire. To send the offer one day **after the last answer**, start a separate funnel from that answer. A delay on the question step itself can start counting when the question is sent, not when the person replies.

## Prepare the questionnaire and the offer

1. In **Marketing → Funnels**, open the questionnaire. The last required question should be its own step that accepts an answer. A [Question](/en/digital-products/quiz-and-survey/how-to-create-question/) step works. If people should go through the questions in order, set each later question to **After action**.
2. Create a funnel called “Offer after the questionnaire”. Add a **Message** as the first step and a **Payment** button for the right offer. For example, “Pay for the consultation”.
3. Set the first step’s [send time](/en/digital-products/steps/how-to-set-the-step-send-time/) to **In → 24 hours**. Leave hour and weekday limits off if it should go out exactly one day later. Activate the step and the funnel. For this funnel, use only the reply trigger you set up below.

## Connect the last answer to the offer

1. [Create an automation](/en/automations/how-to-set-up-automations/). In **When**, choose **Reply received**, then select the questionnaire funnel and its last question.
2. In **Then**, choose **Add to funnel → Offer after the questionnaire**. Save the rule and check that it is active.
3. If the questionnaire already has a step with the same offer, turn off its automatic send so the client gets the message once.

## Check both cases

Reach the last question from a test account and skip the answer. The offer funnel should stay unstarted. Then send an answer the bot accepts. The subscriber should appear in the new funnel, and the message should be queued.

To check delivery immediately, use a test copy with a short delay. Open the button in the message and confirm the offer name. You can skip the payment itself for this check.
