# How to collect customer contacts
URL: /help-center-preview/en/guides/collect-contacts

Send a PDF after signup and stop the sequence for people who buy the course.

## Choose where people share their contact details [#choose-where-people-share-their-contact-details]

Use an additional funnel link to ask for an email and/or a phone number before adding a subscriber. Create the link under Additional links, in the Contact request block. The subscriber joins the funnel only after they share a contact. A landing page helps when you want to explain what the person will receive. For your first run, start with one link, one PDF, and one offer.

A funnel delivers steps in sequence. An automation responds to an event, such as a paid order. Use a [broadcast](/en/broadcasts/how-to-create-a-broadcast/) for a one-off announcement to people already in the bot.

## Send a PDF after signup [#send-a-pdf-after-signup]

[Create a funnel](/en/funnels/how-to-work-with-funnels/) and add an active first step that sends immediately. [Attach the PDF](/en/digital-products/steps/how-to-add-attachments-to-a-step/) and say what the file contains. Activate the funnel and create an [additional link](/en/funnels/how-to-collect-contacts-of-subscribers/).

## Schedule the offer and stop the sequence after a purchase [#schedule-the-offer-and-stop-the-sequence-after-a-purchase]

Add a follow-up step with the course offer. For example, [schedule it](/en/digital-products/steps/how-to-set-the-step-send-time/) for one day after the PDF and insert the [offer payment link](/en/sales/offers/how-to-work-with-offers/).

In [Automations](/en/automations/how-to-set-up-automations/), choose **Order paid** for the specific offer and **Remove from funnel** as the action. If you also want to end the sequence when you grant access manually, choose **Offer paid or granted**. If you have multiple payment methods, verify the event on the path buyers will use.

## Test the subscriber and buyer journeys [#test-the-subscriber-and-buyer-journeys]

1. Open the link with a separate account. Confirm the email appears in the subscriber profile and the PDF opens in Telegram.
2. Wait for the offer and open its link. Use a short delay in your test funnel.
3. In a second test, buy the course before the offer step is sent, such as through the same checkout link outside the funnel. Check that the buyer leaves the funnel and the step stays unsent after the delay.

If a step is missing, [troubleshoot delivery](/en/digital-products/steps/step-not-arriving/).