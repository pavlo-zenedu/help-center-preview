# How to add buttons to a step
URL: /help-center-preview/en/digital-products/steps/how-to-add-buttons-to-a-step
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/digital-products/steps/how-to-add-buttons-to-a-step.mdx

This article applies to **Bot** products. It does not apply to **App** products. Learn more in [Product types in Zenedu](/en/digital-products/which-product-type-to-choose-in-the-portal-or-in-the-bot/).

---

## **What's inside** [#h_6d64718473]

- Button types
- How to add buttons to a step​
- How to choose link behavior

---

## **Button types** [#h_7af0906583]

#### Link [#h_a0bc6b8da1]

After clicking on the button, a link will open:

![](</help-center-preview/_next/static/media/cba751446d43b8cd80ced78e.0cu5jyj3dk9yu.gif>)

**Action**   
​  
After clicking on the button, the selected actions will be performed:  
​  
"Send next step" — the next step will be instantly sent to the subscriber, regardless of the time it was sent   
​**Send any step** — choose which step the subscriber receives when they click the button.  
"Send text" —- a text will be sent to the subscriber  
"Call command" — a command from the menu will be called  
"Add to offer" — the subscriber will receive access through the selected offer   
"Remove from funnel" — the subscriber will be removed from the selected funnel   
"Add tags" — tags will be added to the subscriber   
"Delete tags" — tags will be deleted from the subscriber

You can add several actions to one button at once.

---

### **How to add buttons to a step** [#h_415715e252]

1. Open the step where you want to add buttons:

![](</help-center-preview/_next/static/media/b962f5597a122ba2b9e80369.2658r256o4y_3.webp>)

2. In the "Buttons" block, click "Add":

![](</help-center-preview/_next/static/media/6ce7bdfd3c1204d3ea47bfe1.16qr410hg6hp2.webp>)

3. In the window that opens, enter the name of the button:  
​

![](</help-center-preview/_next/static/media/d4a7a3b51a88fa3cc0c0e937.3hmdl38ww6vgu.png>)

You can choose color if you want:

![](</help-center-preview/_next/static/media/6b0458cdfd200167bbb1a399.1tst3m0-qr2tw.png>)

4. Select the button type:

![](</help-center-preview/_next/static/media/038175a27f80c982ad0fcc61.34uyxjzhg7nw1.png>)

5. For a link button, enter the address and select **Track clicks** or **Open directly** under **Link behavior**. Learn more about these modes below.

![Link behavior](</help-center-preview/_next/static/media/405af45a7c59ac63720bf64c.32nktuv5fx-ul.jpg>)

For an action button, add actions that will be performed after clicking the button:

![](</help-center-preview/_next/static/media/7bd7e64b907af18e5408ec0d.24v28bapeshoq.png>)

6. In the end click Add. Then click **Save** in the step editor.

![](</help-center-preview/_next/static/media/e5f658bb93b10fdc8cb3f32b.21m6jfg4w0r78.png>)

---

### How to choose link behavior [#h_e9e1e8e6a8]

**Track clicks** — the subscriber follows a Zenedu link. We count clicks, apply the selected tags, and run automations configured for the click. This mode is selected by default for new link buttons.

To apply a tag when the subscriber follows the link, select it in **Tags when following the link**. Learn more in [Adding tags through buttons](/en/digital-products/steps/adding-tags-through-buttons/).

![Link button with Track clicks selected and a tag added](</help-center-preview/_next/static/media/405af45a7c59ac63720bf64c.32nktuv5fx-ul.jpg>)

**Open directly** — the subscriber opens the specified address immediately. We recommend this option for links to a Telegram channel, chat, or bot. Clicks are not counted, tags are not applied, and automations triggered by the click do not run.

In direct mode, the tags field is hidden. Tags you have already selected are retained and reappear when you switch back to **Track clicks**.

![Link button with Open directly selected and the tags field hidden](</help-center-preview/_next/static/media/a430b66ff463975e68f4301d.22l5ym92m5qxu.jpg>)