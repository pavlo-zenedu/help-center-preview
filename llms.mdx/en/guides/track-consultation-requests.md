# How to track consultation requests
URL: /help-center-preview/en/guides/track-consultation-requests

Add one shared request tag and a separate tag for each button.

Imagine the “Book a consultation” button can be pressed after a live session and after a lesson. A shared tag, “Consultation request”, puts everyone on one list. Tags such as “Consultation — after the session” and “Consultation — after the lesson” show which button they used.

## Set tags on the buttons

1. Decide when a request counts as received. In this example, that is the moment they press the button. If the button opens a questionnaire, add the shared tag when the request is confirmed.
2. Open the first button of type **Action**. Under **Actions**, choose **Add tags** and set the shared tag “Consultation request” plus a source tag, for example “Consultation — after the session”.
3. Save the button and the step. Repeat for the other buttons. Keep the shared tag the same, and give each message its own source tag.

For a button that opens a website, choose type **Link**, mode **Track clicks**, and add tags in **Tags on click**. That tag marks the click. If the site has a form, the click alone does not confirm that the form was submitted. For Telegram links, the interface recommends **Open directly**, and tags are not applied in that mode. [More about tags on buttons](/en/digital-products/steps/adding-tags-through-buttons/)

## Find the requests and check the sources

Open **Audience → Subscribers** and filter by the tag “Consultation request”. The source tag is on the subscriber’s profile. To list requests from one button, add that button’s tag to the filter.

Press the buttons in different messages from two test accounts. Both should get the shared tag, and each should get its own source tag. Tags reflect clicks made after you set them up. If someone presses several buttons, their profile can have several source tags.
