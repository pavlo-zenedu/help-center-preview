# How to work with steps
URL: /help-center-preview/en/digital-products/steps/how-to-work-with-steps
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/digital-products/steps/how-to-work-with-steps.mdx

## **What are steps** [#h_ce62d8b2a9]

Steps are small pieces of content that you want to share with other people. This can be text, images, GIFs, [videos](/en/digital-products/lessons/how-to-add-a-video-to-a-lesson/), audio, files, stickers, voice or video messages.

---

### Step types [#h_995fb57d65]

In a «In the bot» product, we have 6 step types: message, lesson, task, survey, test, and question. In a «In the portal» product, there is only one step type — lesson.  
​

![](</help-center-preview/_next/static/media/ac8788bcb7cffe6dcbd2a47a.2dqy9r98-t3w7.webp>)

Thanks to different types, you can more easily separate content by meaning and more flexibly customize [product navigation](/en/digital-products/how-to-create-a-bot-menu-for-an-in-the-bot-product/) or [auto-delete steps](/en/digital-products/steps/how-to-turn-on-auto-delete-steps/).

---

### **How steps are sent** [#h_f89d5be548]

The steps are sent sequentially, one after the other:

![](</help-center-preview/_next/static/media/e956694bd51291f22476953d.2x-_skx2l1ztr.webp>)

When a subscriber is added to the product, the first step is planned for him. After receiving the first step, it is immediately planned to send the second. After the third. This happens until the subscriber reaches the last step and completes the product:

> **But if your product is a «In the portal», there are no sends; you only manage access to each lesson in the menu with all lessons.**

![](</help-center-preview/_next/static/media/461467fea1301c4650ce6aae.0gyirns44i5q0.webp>)

How long this path will be depends on the time of sending each individual step.  
​  
An exception is steps with a send time of "No". Subscribers will only be able to receive this step if you add it to the menu or submit it manually.

![](</help-center-preview/_next/static/media/f572b1e8c10bbcdc5f78a986.0stjp6s8mnl09.webp>)

---

### **Step stats** [#h_c03dc9e02c]

In a «In the bot» product, each step has statistics from three indicators:

​**Received** — the number of subscribers who received the step   
​**Waiting** — the number of subscribers who are waiting to receive the step; in other words, the step is already planned for them, but not sent yet  
​**Completion Rate** — the percentage of subscribers of the total who received a step.

![](</help-center-preview/_next/static/media/224364c71d6e71614a858545.0139refvs3dkr.webp>)

If you click on any of the first two indicators, you will see a list of subscribers who have received or are waiting for the current step:

![](</help-center-preview/_next/static/media/2a7272da93308f56c8028b74.2r9iiuk8m8apa.gif>)

In a «In the portal» product, we have 4 metrics:

- Started — the number of subscribers who gained access to the product
- Active — the number of subscribers who opened at least one lesson in the product in the last 30 days
- Completion Rate — the average percentage of lessons completed by subscribers
- Finished — the number of subscribers who completed the lessons

![](</help-center-preview/_next/static/media/68b2971f9a49c3070ad5c953.2l2lbyq5btjur.png>)

---

### **Features of working with steps** for a «In the bot» product [#h_4a8a50c25c]

Consider common situations when working with steps for a «In the bot» product:

### **Change content within a step** [#h_fbc255c24e]

If you change the content inside a step:

- Subscribers who did not receive the step will receive its updated version on schedule

Subscribers who received a step will be able to find only its previous version in the chat with the bot

### **Change the send time of a step** [#h_3135e2e00d]

If you change the step send time:

- Subscribers who did not expect the step will receive it according to the new schedule
- Subscribers who expected the step will receive it:  
  — instantly if, according to the new schedule, they should have already received a step  
  — after the time remaining before sending, if according to the new schedule they should not have received a step  
  ​  
  Example: the step send time is in 2 hours. The subscriber has been waiting for the step for 1 hour already:

![](</help-center-preview/_next/static/media/f56b0a105b31e74755c0d46d.0nzf1pmvrazm0.webp>)

If we change the send time to:   
​  
— After 30 minutes — the subscriber will receive the step instantly   
— After 2.5 hours — the subscriber will receive a step in 1.5 hours

**Changing the step order**

If you change the step order, subscribers will still receive the current scheduled step and immediately after that, they will be scheduled to send the next step.  
​  
If subscribers have already received the next step before, they will be scheduled to send the next step that has not yet been sent to them.  
​  
Example: a subscriber has received the "Lesson 2" step and has been waiting for "Lesson 3" for 10 minutes:

![](</help-center-preview/_next/static/media/e39ca59d5ec8168e98b7864b.28dun37_d8i1h.webp>)

If at this moment you decide to put "Lesson 3" before Step "Lesson 1" — the subscriber will receive Lesson 1 in the remaining 10 minutes:

![](</help-center-preview/_next/static/media/b3aa723c2fb74cb1b1dc329d.2r9emj9lgosxv.gif>)

After another 10 minutes, “Lesson 4” will go to him and all the next steps according to the schedule. He will skip steps "Lesson 1" and "Lesson 2" since he has already received them before:

![](</help-center-preview/_next/static/media/d392232093002fa8c3211d74.2jj3cwwuwb2o4.webp>)

Important: we do not recommend changing the order of steps if subscribers received or expect them — this will spoil the statistics.

**Adding a new step**

If you add a new step, all subscribers who complete the product will receive it according to the schedule.   
​  
If you want subscribers who have already completed the product to receive a new step, resume subscribers. You have several ways to quickly resume subscribers who have already completed the product:

1. Window when saving a step

When you add a new step and click "Save" — a pop-up window appears:

- if you select **Save only** — the step will be saved, but subscribers who have completed it will not receive it;
- if you select **Save and resume** — all those who have completed will immediately start receiving new steps according to the schedule.

![](</help-center-preview/_next/static/media/5de91758bb46c29efc4284f8.1omuxcqvhpcbq.png>)

2. Hint above the content

If you selected "Save only", a reminder will appear at the top of the page: "Some subscribers have completed the product and is no longer receiving new steps." There is also a **Resume subscribers** button available.

![](</help-center-preview/_next/static/media/7259790c4751ba0c58ea3ab4.3wmtphp4_1ppu.webp>)

3. Button in the upper right corner

If you closed the hint, you can still resume subscribers — in the upper right corner an ↻ icon is displayed. Click it to resume subscribers at any time. This button remains active as long as there are subscribers that can be resumed.

![](</help-center-preview/_next/static/media/9cae319c945d005dd04683f8.3_0sra_mzzi_v.png>)

After the resumption, subscribers will continue to receive new steps as scheduled.

> If the next step is scheduled with **After** or **On the exact day**, it will be planned not from the previous step, but from the moment the subscriber is resumed in the funnel or product.

Example: you have added only 5 out of 10 lessons to the product, because the rest of the content is not ready yet. Half of the subscribers have already watched these 5 lessons and completed the product.

When you add the 6th lesson, these subscribers will not receive it automatically. But after clicking on the “Renew subscribers” button, they will be sent a new step in 30 minutes:

**Deleting a step**  
​  
If you delete a step that subscribers did not expect, it will disappear without consequences, no one else will receive it in the future:

![](</help-center-preview/_next/static/media/0c59909c19c64e299dd39e5a.2q59f492zlgun.webp>)

If you delete a step that subscribers were waiting for, immediately after the deletion, they will be scheduled to send the next step:

![](</help-center-preview/_next/static/media/1822517feef555bb46dbc3f8.3bb8wry_1wqoc.webp>)