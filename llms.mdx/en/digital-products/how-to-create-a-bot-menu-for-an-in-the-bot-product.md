# How to create a bot menu for an «In the bot» product
URL: /help-center-preview/en/digital-products/how-to-create-a-bot-menu-for-an-in-the-bot-product
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/digital-products/how-to-create-a-bot-menu-for-an-in-the-bot-product.mdx

## Why bot menu is needed [#h_6bf3ef849a]

With bot menu, subscribers can easily find and view content from any product. On one screen, without endless scrolling through the chat.

There is no menu «In the portal» product; the main navigation of the app sections is configured directly within the app. Read about it in the article [here.](/en/mini-app/mini-app-what-it-is-and-how-to-set-it-up/)

![](</help-center-preview/_next/static/media/923ccdc5b488debe04422cff.0207lcfae9vwg.gif>)

The bot menu gives subscribers another way to find steps they can still access.

---

## **How to create bot menu** [#h_d35ee15354]

1. Open **Settings → Bot → Menu**. Under **Commands**, click **Add**.

![Commands in the bot Menu settings](</help-center-preview/_next/static/media/9bee97bc556a8620435a4e7.0kfsfd-lvyyaz.jpg>)

2. Enter the command and description. Under **Action**, select **Open products menu** or **Open funnels menu**. Choose which products or funnels to display.

![Action and product selection in the command form](</help-center-preview/_next/static/media/9adc9f8b2e2e133b387dd32.1x3qawdvjknsl.jpg>)

3. Click **Save**.

---

## **How to set up bot menu** [#h_f465a5d9f7]

Open **Advanced settings** in the command form to configure how subscribers move between products, modules, and steps.

**Product navigation**   
  
To set up product navigation:   
1. If necessary, change the text that will be displayed when choosing a product:

![](</help-center-preview/_next/static/media/7f304a558fa57add77983c3.3ujnbn_ul20u1.png>)

This is what the text looks like in the bot:

![](</help-center-preview/_next/static/media/57cce33ab1a3d6071d66b602.0uzlia-3mxie5.png>)

2. Select the number of products in the row:

![](</help-center-preview/_next/static/media/948bb0351fceff1eb9268da9.20tyly2s9ab2n.png>)

This is how 2 products are displayed in a row:

![](</help-center-preview/_next/static/media/00e47fb56a8948d0f63af9f2.1-mwc3iji_8k3.png>)

3. Select the visibility of products for subscribers:

![](</help-center-preview/_next/static/media/81a74144ad6a2b402d776c38.2dsrt41iowhr8.png>)

The following product visibility options are available:  
  
**All** — the subscriber will have access to all products from the list   
**Available to the subscriber** - only those products to which he has access will be available to the subscriber

If necessary, change the text for subscribers who do not have available products:

![](</help-center-preview/_next/static/media/480521f1922ac67a83206d67.10vgaxsz8ngxm.png>)

## **Module navigation** [#h_c133491d3c]

If modules have been added to the product, selecting this product in the navigation will display a list of modules:

![](</help-center-preview/_next/static/media/539a5b5880b32b515624081.2lbo51wgvhedo.png>)

If there are no modules in the product, then when you select this product in the navigation, a list of steps will be displayed:

![](</help-center-preview/_next/static/media/666287e405687062a04b8aa.0b0sn7zc_uoac.png>)

To set up module navigation:  
  
1. If necessary, change the text that will be displayed when a module is selected:

![](</help-center-preview/_next/static/media/066cbded77a62b30d49f85b1.2ttpb3k1w-_uu.png>)

This is what the text looks like in the bot:

![](</help-center-preview/_next/static/media/95f6898fe7f9c060b080061.1mjgjgqen_usf.png>)

2. Select the number of modules in a row:

![](</help-center-preview/_next/static/media/44ed0b101c645d85ef7ad667.30b2au96senes.png>)

---

**Step navigation**  
  
To set up step navigation:

1. If necessary, change the text that will be displayed when a step is selected:

![](</help-center-preview/_next/static/media/295418a8e560ffe0e9c70f47.1-s47flt7se5n.png>)

This is what the text looks like in the bot:

![](</help-center-preview/_next/static/media/cb47368d369417aa67e2d6a.0phkq7u85y-jg.png>)

2. Select the number of steps in the row:

![](</help-center-preview/_next/static/media/d53ab02bceebd25da065312.3h652z9m8qmu6.png>)

This is how 2 steps in a row are displayed:

![](</help-center-preview/_next/static/media/e0e01bc98ae47b820510fce.296miqujmikq4.png>)

To show subscribers the names of steps they can’t open yet, edit the product menu command in your bot settings. Under **Additional settings**, find the step selection section and enable the option to show unavailable steps.

![](</help-center-preview/_next/static/media/388ac655e877d6c8f2b2041.41tya2zjgp7bf.png>)

3. To enable the subscriber to switch between steps using the buttons, enable the “Show navigation between steps” option:

![](</help-center-preview/_next/static/media/89aa248cd4f66fc0b95f6322.1c0p0gk_f6jem.png>)

**Important:** add text to the step so navigation buttons can appear. Buttons may be missing from steps containing only attachments. A single attachment with “Send with text” enabled can still show buttons. Check how your step looks in the bot.

4. In order for the subscriber to understand which product and module he is in, enable the option “Show breadcrumbs when selecting a section and step”:

![](</help-center-preview/_next/static/media/d5e02a7a62aa0544cacf2ab.446opfbpr19kw.png>)