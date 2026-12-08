# How to create your digital product
URL: /help-center-preview/en/get-started/how-to-create-your-digital-product
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/get-started/how-to-create-your-digital-product.mdx

**Zenedu** is perfect for creators, course authors, and entrepreneurs who want to quickly and conveniently launch their digital product in a bot and control content monetization.

In this guide, you’ll learn how to launch your course, lecture, or marathon in just a few steps.

### Step 1: Create and **add a bot to the platform** [#h_ab3a48a32e]

**If you don’t have a bot yet:**

1. Open [@BotFather](https://t.me/BotFather) in Telegram and tap **Open**, then — **Create a New Bot**.
2. Enter a name and a username ending in **bot** (for example: `zenedu_bot`). Optionally, add a description and photo.
3. Tap **Create Bot** and copy the token — paste it into the **[“Bots”](https://app.zenedu.io/bots)** [section on Zenedu](https://app.zenedu.io/bots).

**If your bot is already created:**

1. Open [@BotFather](https://t.me/BotFather) in Telegram, tap **Open**, then select your bot.
2. Copy the token — paste it into the **[“Bots”](https://app.zenedu.io/bots)** [section on Zenedu](https://app.zenedu.io/bots).

![](</help-center-preview/_next/static/media/365e3f16ba672db612f681bf.1pnm_df0195ij.webp>)

If you face any difficulties, use the detailed guide “**[How to create and add a bot to Zenedu](/ru/bots/how-to-create-and-add-a-bot-in-zenedu/)**”.

### Step 2: Create your product [#h_69fb1e440e]

- Go to your bot on the platform, open the “Products” section and click **“Create Product”**.
- You’ll be asked to create a pricing plan for the new product to which users will be added. You can later edit it and connect payment methods.

### Step 3: Fill your product with content [#h_825b3c5535]

Each step is a separate unit of information that your subscribers or students will see.

Available step types:

- **Messages** — use for greetings, announcements, and broadcasts.
- **Lessons** — add text, materials, and videos.
- **Assignments** — describe homework with manual or automatic checking.
- **Question** — ask users questions to get feedback or understand their interests. Answers are saved in the subscriber’s card and can help assess satisfaction or select the next course.
- **Quiz** — test knowledge with multiple-choice questions. Show explanations for incorrect answers.
- Survey — conduct surveys among the audience.

Steps can be duplicated and edited.

Here are a few examples of how a lesson might look:

![](</help-center-preview/_next/static/media/624468b95cfb410c36188a6b.0fo9ye4xptt1x.webp>)

If your digital product is a paid lecture or material, it’s enough to create two steps: a **welcome message** and a **lesson with content or recording**.

For a full course or marathon, use all step types and configure the conditions for progressing to the next step.

More details: **[How to work with Steps](/ru/digital-products/steps/)**

### Step 4: Set up content delivery schedule [#h_0566e6eedb]

You can choose how your digital product content is delivered by setting up step delivery time.

**Synchronous course**

- Lessons are sent to everyone at the same time
- Set the sending time: **“On a specific date”**

  ![](</help-center-preview/_next/static/media/93a96211e1159ad00b6e7fdc.3yjkag7t7etb6.webp>)

**Asynchronous course**

- Start on any day chosen by the subscriber

![](</help-center-preview/_next/static/media/902b1aa34097b121454b8e8f.3jrh2h8guy76v.webp>)

- Available delivery types:

  – **“In”** — after a specific time

  ![](</help-center-preview/_next/static/media/7fa27d85c6212755e9ca4a2e.1_loe2z5_qqw8.webp>)

  – **“On the exact day”** — fixed date

  ![](</help-center-preview/_next/static/media/258c2583d36dd2c2ace74c1f.3iu6y3-9wjk2d.webp>)

  – **“After action”** — after completing a task or clicking a button. For the "after click" case — add a button with the action **“Send next step”**

  ![](</help-center-preview/_next/static/media/21d992e1e72ce9386dbf2cc5.13r88573_dcbn.png>)

**Open course**

- The subscriber chooses the lesson order
- All lessons are available immediately, delivery time: **No**

  ![](</help-center-preview/_next/static/media/c33c52ad7ce29733834d74c8.3f_lg85xfkcpo.webp>)

**If you are launching a marathon, the most convenient option is an asynchronous course with delivery “After” or “After action”,** where you set the required user action in the previous step (e.g. submit homework or click a button).

For convenience, you can group steps into modules by similar content. **Added modules will appear in the bot menu.**

### Step 5: Set up the Product Menu [#h_347c4df1e5]

In the “Product” section, open the “Menu” tab. Here you can add commands for a specific product or set a universal menu to be shown in all products. Here’s how command setup looks:

![](</help-center-preview/_next/static/media/7bb4df5570331b2c7fba62b3.27c5wzs05k5m-.webp>)

- You can add a store, schedule, knowledge base. We recommend adding module commands and a support contact button for courses.
- After activation, a **“Menu”** button will appear in the bot

More details in this [section about bot menu.](/ru/digital-products/how-to-create-a-bot-menu-for-an-in-the-bot-product/)

### Step 6: Enable content protection [#h_4476105734]

You can protect content, links in the product, and the bot itself from copying.

**When product protection is enabled, subscribers cannot:**

- save images, videos, or files
- forward materials
- copy text
- take screenshots or screen recordings

This is one of the most reliable protection methods: sharing a messenger account is harder than sharing platform login details.

### How to enable lesson content protection: [#h_e91086b891]

1. **Go to Product Settings**
2. Enable the toggle **“Content Protection” in Advanced Settings on the page.**

### How to enable link copy protection: [#h_23942d5847]

1. Go to **link button settings** in a specific step
2. Enable **“Protect from copying”**
3. Click **“Done.”** Links can no longer be copied. **Your links are now protected from copying:**

   ![](</help-center-preview/_next/static/media/7b9d009d83d8152aa9c082d3.3z-dit4kjyq7b.webp>)

### How to enable automatic content deletion [#h_c5351d22e4]

Content is deleted from the bot after access expires (e.g. after 14 days). The user will see a message about it.

Deletion applies at the tariff and product step level.

**Video messages and voice notes are not deleted** — this is a Telegram limitation.

The feature is **enabled by default** when creating a tariff but can be disabled in **tariff settings**. More details in the **[Tariff Settings section.](/ru/sales/offers/)**

### How to restrict bot subscription [#h_84845cefe8]

You can further protect your content by preventing unwanted subscriptions to your bot from Telegram search. Here's how:

- Go to your bot settings on the platform.
- Enable **“Restrict direct subscription”**.

  ![](</help-center-preview/_next/static/media/9665f768790f451c4aead5a2.0327ztl7thh6k.png>)

### Step 7: Configure and activate your product [#h_54cd5d4ddb]

We recommend doing the following:

- Go to the “Product Settings” section and enable the “Lesson titles” option. This automatically adds each lesson’s title to the message text.
- Set the “Access time” parameter for the course if your product includes limited access depending on the selected plan.

To activate the product, click the “Activate” button at the top right of the product page. Then click “Get link” and use it to test your product. If you need to test it again, enable **Restart product** and use the link again.

### Step 8: Grant access to clients and set up content monetization [#h_506734f71e]

On Zenedu, you can choose one of two access options for your product:

1. **Free access.** Choose this if users should get content for free or have paid elsewhere — e.g. on your landing page or via another channel. Just send them the product link, and they’ll access it without additional payment in the bot.
2. **Paid access through the bot or Zenedu mini-landing page.** [You can set up payment in the “Plans” section](/ru/sales/how-to-accept-payments-in-zenedu/). After following the link, subscribers will pay first and then get access to the course. You won’t need to manually check who paid — all data will be shown automatically in the “Payments” section on the platform.

You can share a link to the bot or to a Zenedu mini-landing page that outlines the benefits of your digital product.

How to create a mini-landing — [read in this material](/en/sales/offers/how-to-work-with-landings/).

### Our recommendations for managing a digital product [#h_2beb41d79f]

To conclude, we’ve compiled key tips to help you manage your products more effectively:

- **Create the bot on behalf of the project owner.** We recommend that the bot is created from the account of the project owner — this way, access rights to the bot and project will remain with them. If necessary, you can add team members in the “Project Settings” section and [configure their access rights.](/en/settings/how-to-add-an-employee/)
- **Use funnels for warming up and marketing in the bot.** If you want to build a full-fledged sales funnel directly in Telegram, use Funnels on the Zenedu platform. This will allow you to maintain audience interest, publish announcements of new products, and plan free webinars and marathons. Read more about funnels in [this article.](/en/funnels/how-to-work-with-funnels/)
- **Separate access by pricing plans using different products.** If you offer multiple pricing tiers with different access levels (for example, “Standard” — access to only one module, and “Business” — access to the entire course), it’s best to create separate products on the platform for each tier. That is, one product is intended for “Standard” students with corresponding content, and another — for “Business” students.