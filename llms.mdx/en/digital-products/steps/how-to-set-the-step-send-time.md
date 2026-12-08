# How to set the step send time
URL: /help-center-preview/en/digital-products/steps/how-to-set-the-step-send-time
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/digital-products/steps/how-to-set-the-step-send-time.mdx

> **This article is relevant for you if your product is a «In the bot»**.
>
> If your product is a «In the portal», then this article is not relevant for you. Learn more about the differences between products [here](/en/digital-products/which-product-type-to-choose-in-the-portal-or-in-the-bot/).

---

## What's inside [#h_93381c57e5]

- How to set up send time
- Step sending time types

---

## How to set the step send time [#h_43fca698f6]

1. Click on the time to send the desired step:

![](</help-center-preview/_next/static/media/e66e3eb50ce81347c8af1dcf.3ak5mvhh5rsk8.webp>)

2. Select and set the send time:

![](</help-center-preview/_next/static/media/8c7215b4de046745d4b10891.3ssvayygfyi9b.webp>)

3. Click "Save". The new schedule also applies to subscribers already waiting for the step. If the new send time has already passed, the step may be sent immediately.

![](</help-center-preview/_next/static/media/d1645815ff1c0af8600b46a9.0skqo6-wd8les.webp>)

---

## Step sending time types [#h_ede873e7ce]

## ​**Immediately** [#h_5920cb252b]

The step will send instantly after the previous step / adding a subscriber to the product:

![](</help-center-preview/_next/static/media/93a5579ce76c428c0a0bee2d.1olj04_dl5xq5.webp>)

## **In** [#h_fc04835d22]

The step will send the selected amount of time after the previous step / adding a subscriber to the product:

![](</help-center-preview/_next/static/media/2407fa021421c7e2ad26ea93.0fhyn7milvf1g.webp>)

The "Limit by time and days of the week" setting makes it possible to send a step only at certain time intervals and days of the week. Convenient if you do not want the subscriber to receive steps at night or on weekends:

![](</help-center-preview/_next/static/media/6430188eeb2fe28905e28ceb.2_hqc-2btbzw1.webp>)

## ​**On the exact date** [#h_fee43cdea6]

The step will be sent at the selected date and time:

![](</help-center-preview/_next/static/media/edecb966c1b864a0672e817e.0r09d_pyr26fl.webp>)

If the date is in the past, the step will be sent to subscribers instantly. But you can also choose the "Skip step" setting so that subscribers get the next step instead.

## **On the exact day**​ [#h_e5d3130042]

The step will go on the exact day after the previous step / adding a subscriber to the product:

![](</help-center-preview/_next/static/media/e6e2d1a999d6dafad15614cf.139v5osn-ro-m.webp>)

**The following options are available:**  
​

- **Same day** — the step will be sent on the same day at the selected time.

If the subscriber gets one step after the selected time, it will be sent to him the next day.

![](</help-center-preview/_next/static/media/acf56ac22dd61c7ca4199554.1hep_i-3dcasj.webp>)

- **Next day** — the step will be sent the next day at the selected time.

![](</help-center-preview/_next/static/media/e829fb16b018305840a94487.44g8ukep5ewl_.webp>)

- **On Day N** — the step will go to a specific day at the selected time.

  ![](</help-center-preview/_next/static/media/2b519aece486f0d51c2aa647.1c5ynxopewsxg.webp>)

The "Limit by days of the week" setting allows you to send a step only on certain days of the week.

![](</help-center-preview/_next/static/media/1a2da483bd6b092bd0a90220.10jc8dmlkd3cg.webp>)

## **After action** [#h_d105999a93]

The step will be sent if one of the following conditions is met:

- After accepting the task in the previous step:

![](</help-center-preview/_next/static/media/abf0d4e96e2fb6df8e1c8134.3h34-x0y_elr3.webp>)

For this, the previous step must be a "Assignment":

![](</help-center-preview/_next/static/media/5963a003013677e26e4c8ac7.1shk788-rn-2y.webp>)

- After the subscriber clicks the button in the previous step:

![](</help-center-preview/_next/static/media/a46d3416cbd2c6fd28544686.31sky9oe10pwt.webp>)

In the settings of the button from the previous step, the action **Send next step** should be selected:

![](</help-center-preview/_next/static/media/d2fbecc6e24b6c209c9e5af9.2enl4t_ojovmv.webp>)

If Zenedu asks you to choose an action in the previous step and the button is already set to **Send next step**, check the step’s status and sending time. For **After action**, Zenedu looks for the previous active step and skips steps with sending time set to **No**.

For example, if the welcome message should go out when someone starts the product, set that step to **Immediately** and save it. Then set the next step, such as a video lesson, to **After action** and save. You can keep the button you’ve already set up.

If the welcome message is meant to be sent manually or from the bot menu, keep its sending time set to **No**. Before changing the timing in an active product, check whether subscribers are already waiting for the affected steps.

## **No** [#h_d40a7576ec]

Zenedu won’t send this step on a schedule. You can add it to the menu, send it manually, or send it when a subscriber clicks a button.

In the button settings, choose **Send any step** and select the step you want to send. See [How to add buttons to a step](/en/digital-products/steps/how-to-add-buttons-to-a-step/).

![](</help-center-preview/_next/static/media/33dfaa0fbc99311bc2ac6fd3.407xidqspegx2.webp>)

This step is excluded from course progress. If a subscriber receives it manually or through the menu, they will still be counted among the step’s recipients on the product page.