# How to remind people about a survey
URL: /help-center-preview/en/guides/survey-reminders

Resend the invitation after a live session, or remind people who have not answered a question.

After a live session, some subscribers miss the “Take the survey” button, and others open a question and postpone the answer. In the first case, resend the invitation to that group. In the second, set a reminder on the question.

## Resend the invitation to people who have not started

1. Open the funnel or **In the bot** product that holds the survey. For example, “Survey invitation” is followed by “Question 1”. Set the question to **After action**, and set the “Take the survey” button to **Action → Send the next step**. The subscriber then gets the question only after they press the button.
2. Next to the invitation, open **⋮ → Send**. That sends the same message and button again.
3. Add two filters at once: **Received the step → Survey invitation** and **Did not receive the step → Question 1**. Point both at the same funnel or product. Check the recipient list, then send the step. A filter with empty parameters is silently ignored, and the step goes to everyone.

This selection is people who have not been sent the first question yet. For people who already received it, use the answer reminder.

## Remind people who received a question and did not answer

1. [Create an automation](/en/automations/how-to-set-up-automations/). In **When**, choose **No reply within a set time**, then select the product or funnel and the question. Set an interval, for example 2 hours. The timer starts when the question is sent.
2. In **Then**, choose **Send a message**. For example, “A reminder about the short survey after the session. Go back to the question above and send your answer.” Save the rule and check that it is active.

To remind people about several questions, create a separate rule for each. Turn the rules on before you send the questions, so the timer starts.

## Check three cases

- The subscriber got the invitation and missed the button. They should be in the resend selection.
- The subscriber got the question and answered in time. The automatic reminder should not arrive.
- The subscriber got the question and left it unanswered. The reminder should arrive after the interval you set.
