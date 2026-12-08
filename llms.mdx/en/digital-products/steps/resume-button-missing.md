# Why the Resume button disappeared
URL: /help-center-preview/en/digital-products/steps/resume-button-missing
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/digital-products/steps/resume-button-missing.mdx

The button is shown only when the furthest step a subscriber received, by order in the product, is not the last active step.

The **Resume subscribers** button and the ↻ icon at the top right are shown when the product has subscribers with access who finished it and still have somewhere to go.

Zenedu looks at the furthest step the subscriber has already received, by the order of steps in the product. The time a step arrived does not count: a later delivery that sits earlier in the structure is not the furthest step.

The button is missing when that furthest step is already the last active step in the current order. That happens when the new step is not last, is stopped, or its send time is **No**: such a step does not count for resuming.

## How to bring the button back [#how-to-bring-the-button-back]

1. Place the new step last in the product structure.
2. Leave the step active.
3. Do not set its send time to **No**.
4. Save the step.

The button appears when there are subscribers with access who finished the product and have not received this step. Click **Resume subscribers** to queue the following steps for them.

Subscribers without access, blocked subscribers, and people who have not finished the product are not included.

How resuming works is described in [How to work with steps](/en/digital-products/steps/how-to-work-with-steps/).