# Zenedu MCP
URL: /help-center-preview/en/integrations/zenedu-mcp
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/integrations/zenedu-mcp.mdx

**MCP (Model Context Protocol)** lets you connect an AI agent to Zenedu and work with your project through chat. Describe a task in plain language, and the agent retrieves the data it needs and performs available actions: creating courses and funnels, helping with subscribers, sales, broadcasts, and automations.

---

## What you can do through MCP [#mcp-capabilities]

Through MCP, the agent retrieves Zenedu data and performs available actions in your project. These are the main areas of work:

|  |  |
| --- | --- |
| Category | What you can do |
| **Bots and settings** | Connect existing Telegram bots, activate or stop them. Change their name within Zenedu, language, direct-subscription restrictions, and away messages. Configure page and buyer-email design, legal documents, and analytics integration parameters. |
| **Mini app, web app, and shop** | Configure branding, menus, support, and onboarding screens. Change the web subdomain and the selection and order of shop offers. Review drafts, publish app and shop changes, or take their public versions offline. |
| **Courses and lessons** | Create and duplicate courses, add modules and lessons, edit content and order, access settings, opening times, and notifications. Activate and stop courses. Organize courses, funnels, channels, and groups into folders. |
| **Funnels and bot commands** | Create and duplicate funnels, configure steps, buttons, send times, the start funnel, and bot commands. Create entry links with limits, tags, and contact collection. Convert a funnel into a paid product. |
| **Files, images, and video** | Add covers, attachments, lesson materials, links, and video. Use uploaded Telegram files or arrange new uploads. The AI service or the user transfers the file, depending on the client’s capabilities. |
| **Subscribers and access** | Find subscribers and view or update contact details, notes, tags, and custom fields. Grant or revoke access, change access periods, open lessons and steps, and manage progress through courses and funnels. Block or unblock subscribers. |
| **Channels and groups** | Work with channels and groups managed by the bot: add them to Zenedu, link them to offers, configure invitations, and activate or stop access provisioning. Check members’ access and remove an individual subscriber from a channel or group. |
| **Offers, coupons, and links** | Create, duplicate, edit, and deactivate offers; change prices, currency, included products, and subscription terms. Configure coupons and free-access links. Change public page addresses and Telegram links. |
| **Orders and subscriptions** | View orders, statuses, amounts, payment methods, and recurring subscriptions. Analyze available sales and unpaid-order data. Inspect connected payment systems and change their order on the payment page. |
| **Revenue recovery** | Configure payment retries, failed-payment notifications, and reminders before renewal. View revenue recovery metrics. |
| **Broadcasts** | Create, duplicate, and edit broadcasts, add attachments and buttons, and select recipients using filters. Save a draft, send immediately or schedule delivery, and cancel a scheduled broadcast. |
| **Chats** | Find and read conversations, reply to subscribers, send files, and edit or delete the team’s messages. Mark chats as read, and open or close them. |
| **Homework, polls, and quizzes** | Create and edit the corresponding steps and view poll and quiz answers and results. Read homework submissions and attachments, send feedback, and approve submissions. |
| **Automations and webhooks** | View available events, actions, and conditions; create and edit rules, and activate or stop them. Configure event delivery to external services, check webhook deliveries, and send tests. |
| **Affiliate program** | On Pro, configure the program, commissions, accrual terms, and affiliate links. View partners, referred customers, sales, and commission accruals. |

Capabilities depend on your permissions, Zenedu plan, and AI service.

The agent can also retrieve information about your profile, account, and team. This information is available to view; changes to it are made in the dashboard.

Orders and recurring subscriptions are available to view and analyze. Revoking product access does not cancel a subscription or refund a payment. Connecting payment systems and making affiliate payouts are handled separately.

## Before connecting [#mcp-before-connecting]

You need a Zenedu account and an AI service that supports remote MCP servers and OAuth. The MCP server is included in your Zenedu plan. The AI service is billed under its own terms. MCP does not expand your plan’s capabilities: Pro features still require Pro when used through an agent.

The connection gives the agent access to the selected project within your permissions. Create a separate connection for another project. Step-by-step instructions for supported clients are available in the [MCP documentation](https://api.zenedu.io/en/mcp-server). Team members connect using their own accounts and work within the permissions granted to them.

---

## **How to set up** [#h_3159533621]

1. In Zenedu, open **Settings → Account → MCP**.
2. In the **Connections** section, click **Copy prompt** and send the copied prompt to your AI agent. The agent will help set up the connection. If your AI service requires manual setup, open the [setup guide](https://api.zenedu.io/en/mcp-server) and follow the instructions for your service.

   ![Connections and Copy prompt in MCP settings](</help-center-preview/_next/static/media/e641c770d3f483569ccc2ce.3iddse-w_shvp.jpg>)
3. Follow your AI agent’s setup steps and approve adding the MCP server if prompted. The agent or AI service will open the Zenedu sign-in page in your browser. Sign in to your Zenedu account if you are not already signed in.
4. Check the account shown on the page. Under **Choose a project**, select the project you want to connect, then click **Allow access**. The AI agent will be able to work with that project and access its data within your permissions. You do not need to copy an API token for this OAuth connection.

   ![Project selection and access authorization](</help-center-preview/_next/static/media/f4878dd53aa653e024190a2.14b35kqxa7pb_.png>)
5. Return to your AI agent and wait for confirmation that the connection is ready. You can then send one of the prompts below. You can view connections and revoke access in Zenedu under **profile avatar → MCP**.

### Check the connection [#mcp-check-connection]

Send this first request:

```
Show me my bots. Do not change anything yet.
```

The agent should list the bots in the selected project. Tell it which bot to work with next, because further actions in Zenedu are linked to a specific bot.

---

## How to use prompts [#h_947f1009c2]

Before a complex task, ask the agent to show a plan and list the changes. Check the result in Zenedu after the task is completed.

New courses and funnels are created inactive, lessons are hidden, and broadcasts start as drafts. Automations are created active and can start working immediately, so agree on their triggers and actions first.

Additional automation conditions and some events are available on Pro. Before setup, ask the agent to check which features your scenario needs and whether they are available on your plan.

Start with the task you want to solve in Zenedu: build a course, prepare a launch, or analyze sales.

Below are ready-to-use prompts that make it easy to start a conversation with your AI agent. Choose a suitable example, replace the text in square brackets with your data, and send it to the chat.

---

## **Sales** [#h_d88123ac64]

### Send a free guide and offer a course: [#h_4b45160756]

I want a person to send "GUIDE" to the bot and receive my free material [file or link]. The next day, they should receive a helpful tip on the topic, and the day after that — an offer for the course [name]. Write the messages and set up the sequence in Zenedu. Do not send the offer to those who have already purchased the course.

### Make a simple sale via bot [#h_aa7619c663]

Build a short sales sequence in my bot for [product]. First, explain who it is for and what result it delivers, then show the curriculum and offer to purchase. Use information from the product, and ask me if anything is missing. No free lessons or lengthy warm-ups.

### Recommend the right product based on user response [#h_92e615bc02]

In the bot, I want to ask: "What do you need most right now — [Option A] or [Option B]?" For those who choose the first option, offer [Product A]; for the second, offer [Product B]. Prepare a brief explanation of the value and a purchase button for each. Do not offer a product the user already owns.

### Remind about an unpaid order [#h_7854cbd1d0]

**Requires Pro:** this scenario uses an event that triggers when an order remains unpaid for a specified time.

If someone placed an order for [product] but hasn't paid, I want to remind them about payment after 1 hour, and offer assistance the next day. Prepare the automation and copy for both messages. If the order has already been paid, reminders must not be sent.

### Stop selling to those who already bought [#h_90d2b7b455]

After purchasing [product], the customer should stop receiving messages from the sales funnel [name]. Instead, send them a thank-you note and instructions on where to find the purchased materials. Set up this connection.

### Offer the next course upon completion of the first [#h_5ff117f537]

When a student completes course [A], I want to congratulate them the next day and suggest course [B] as the next step. Write the message, explain the connection between the courses, and add a link to purchase. Set up the automation, excluding those who already have access to course [B].

---

## **Products** [#h_a0e29aa6e1]

### Build a mini-course from your materials [#h_c3db252290]

Attach the curriculum, text, or other materials to the message.

Help me build a mini-course in Zenedu from my materials. Outcome for the student: [what they will learn]. Duration: [timeframe]. Suggest the lesson sequence, titles, and brief assignments. Highlight what's missing. Once approved, create the course and list what needs to be added manually.

### Prepare a new version of an existing product [#h_3485e7fd43]

Based on the course [name], I want to prepare [an intensive, next cohort, or expanded edition]. New student outcome: [result]. Key changes: [what changes]. Review the current course and suggest what to keep, remove, or add. Once approved, create the new version. Do not modify the original course or existing student access.

### Check readiness for initial sales [#h_5efdb8d6f0]

Check if the course [name] is ready for sales: materials, pricing, payment, and access provisioning. Highlight what blocks the launch, what can be improved later, and what couldn't be verified. Provide a concise test plan for the buyer journey. Do not change settings.

---

## **Launches and webinars** [#h_46d11e711c]

### Collect pre-registrations for a new course [#h_0c3723165d]

I am preparing the course [topic] and want to collect pre-registrations via the bot. Ask the user what their main challenge is on this topic, and confirm they are on the list. Sales open on [date and time, time zone] — that's when the curriculum and purchase link should be sent. Write the messages and configure the sequence.

### Register attendees for a webinar and offer a product [#h_c74d8ca897]

I am hosting a webinar [title] on [date and time, time zone]. Set up registration via the bot: confirmation, reminders 1 day and 1 hour before, and the stream link before start. After the webinar, offer [product]. Ask me for the stream link and product details if missing.

---

## **Subscriptions and clubs** [#h_2836fe5920]

### Help a club member resolve a failed renewal payment [#h_87d6ae3479]

Check the current Revenue recovery settings for the club [name]. If a member’s renewal payment fails, I want to send a clear message explaining the issue and how to resolve it. If the subscription is still unpaid after a day, send one more reminder. Once payment succeeds, messages must stop. First suggest how to use the built-in settings and avoid duplicate notifications. Prepare the copy and a plan of changes, and indicate which features require Pro. Apply changes after I approve them.

Custom notification text and a flexible payment-retry schedule are available on Pro.

### Invite a member back to the club [#h_69e3050df2]

Three days after access to the club [name] expires, I want to invite the member to return. In the message, share what's coming up in the club next month: [program], and provide an option to re-subscribe. If the person has already returned, do not send the invitation. Prepare the scenario without discounts.

---

## **Analytics** [#h_fdcbb9b210]

### Find growth opportunities in sales [#h_0cbe9aef71]

If you already have sales, providing just the bot name is sufficient for the first query.

Analyze sales for the bot [name] over the last 30 days. If there were no payments, take the latest month with orders and state it. Compare products and pricing tiers: paid orders, total revenue, and refunds. What should be changed in the product, pricing, or description? Suggest up to three ideas supported by figures. If data is limited, indicate what to check first. Do not change settings.

**What you get:** a sales table across offers and ideas to test. You can continue in the same chat: "How do I test the second idea?"

If you do not have sales yet, use the [Check readiness for initial sales](#h_5efdb8d6f0) prompt.

### Compare cohorts and build a student dashboard [#h_c71a03b8f0]

Build a dashboard for the course [name] over [period] in the chat or a file, depending on the AI service’s capabilities. Compare cohorts by student count, activity, and purchases. If lesson completion data is available, add progress and completion rates. To compare learning progress, use equal time elapsed since kickoff. Present tables and charts, and highlight groups that need help. If cohort segmentation is unclear, ask me. Explicitly note metrics without available data.

What you get: a report in the chat or a file with tables and charts based on available course data. The format depends on the AI service’s capabilities. This is not a separate dashboard inside Zenedu. The agent will highlight metrics with missing data.

---

## **Custom scenario** [#h_f24fb1503d]

### Build a template with automations for your goal [#h_4ad51c0d2f]

Describe what should happen with the customer — from the first touchpoint to purchase or renewal.

I want the following outcome: [describe desired customer journey]. Prepare a Zenedu scenario template for it: required funnels, messages, triggers, conditions, and delays. Show what triggers each step and when messages stop. Account for existing buyers and returning users. First show the diagram. Indicate what can be built via MCP and what can be saved for reuse.

What you get: a diagram, message copy, and a setup plan in the chat or a file. Once approved, the agent creates the funnels and rules supported through MCP in your project. This is a scenario made up of several elements; some connections may need to be configured again when you reuse it.

Ask the agent to list which elements can be copied and which connections need to be configured again for another product or bot.

---

## Frequently asked questions [#mcp-faq]

<details>
<summary id="mcp-faq-cost">How much does MCP cost?</summary>

The MCP server is included in your Zenedu plan. The AI service is billed under its own terms. Zenedu plan limits still apply: for example, additional automation conditions are available on Pro.
</details>

<details>
<summary id="mcp-faq-team">Can team members connect their own agents?</summary>

Yes. Each team member connects using their own account and receives access within their permissions in the selected project.
</details>

<details>
<summary id="mcp-faq-tools">What if the tools do not appear after sign-in?</summary>

Refresh the MCP server list in your AI service or start a new session. If an action is still unavailable, check your user permissions, Zenedu plan, and the AI service’s capabilities. If you are asked to sign in again, reauthorize the connection. Client-specific setup instructions are available in the [MCP documentation](https://api.zenedu.io/en/mcp-server).
</details>

<details>
<summary id="mcp-faq-project">How do I switch projects?</summary>

The project is selected when you connect. Revoke the connection in Zenedu under Settings → Account → MCP, then reconnect and choose the correct project. To work with multiple projects, create a separate connection for each.
</details>

<details>
<summary id="mcp-faq-revoke">How do I revoke access?</summary>

In Zenedu, open **Settings → Account → MCP** and revoke the relevant connection. The AI service loses access to the project. Existing funnels, automations, and scheduled broadcasts remain in Zenedu; stop them separately in their respective settings.
</details>

---

[MCP Documentation →](https://api.zenedu.io/en/mcp-server) · [API Documentation →](https://api.zenedu.io/en)