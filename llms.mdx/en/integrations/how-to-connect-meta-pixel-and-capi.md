# How to connect Meta Pixel and CAPI
URL: /help-center-preview/en/integrations/how-to-connect-meta-pixel-and-capi
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/integrations/how-to-connect-meta-pixel-and-capi.mdx

Meta Pixel allows you to track the actions of visitors to your landing pages. Tracked conversions will be displayed in Meta Events Manager, helping you analyze the effectiveness of your funnels and fine-tune your advertising campaigns.

**And if you want to see in-depth statistics for each subscriber** (which specific ad creative they bought on the Zenedu mini-landing page or added to the bot), **you can also connect the Facebook Conversion API to our service.**

🛠️ [How to install and customize Meta Pixel](https://www.facebook.com/business/help/952192354843755?id=1205376682832142)

## 1. How to connect Meta Pixel to Zenedu [#h_bd3c50e052]

1. Open **Settings → Bot → Integrations**.
2. Paste the pixel ID into **Meta Pixel** and click **Save**.

![Meta Pixel field in bot integrations](</help-center-preview/_next/static/media/1d42726ce9df41ab1c8f4e9.1zn0uqwcspxg1.jpg>)

## 2. How Meta Pixel works in Zenedu [#h_b54563cafa]

Once you connect Meta Pixel to Zenedu, we will automatically start sending events to Meta Events Manager:

- Page View — landing page view
- Purchase — the browser event sent when the buyer reaches the thank-you page

If you connect Meta Conversion API, you will be able to track more events.

You can also set up a custom conversion for visits to the thank-you page. The URL looks like this: `https://app.zenedu.io/l/1234567890/result`, where `“result”` is the static part of the link that you need to specify when configuring custom conversions.

### 3. Connect Meta Conversions API to Zenedu [#h_6c77e90128]

1. Go to Events Manager and select the pixel you previously connected to Zenedu
2. Select “Settings”, scroll down the page, and find the CAPI settings

   ![](</help-center-preview/_next/static/media/0d1e3dcb05a435a62d4402c.3ja9tltd7w3_p.png>)
3. You need to leave the selected item as shown in the screenshot and click the “Generate access Token” button. You will see a code that you need to copy.
4. In **Settings → Bot → Integrations**, paste the token into **Meta Conversions API Token** and click **Save**.

   ![Meta Conversions API Token field in Zenedu](</help-center-preview/_next/static/media/340567fee098c624decf6b3.0qitpr2vhvfok.jpg>)
5. After 30 minutes, test your pixel. For example, make a test payment on the landing page or unsubscribe, and then log into the bot. These events should be transmitted to your Events Manager in Meta.

**Important: all events are broadcast with a 30-minute delay.**

Another important principle: **CAPI records a subscriber’s transition only when their first contact is with a [Zenedu landing page](/en/sales/offers/how-to-work-with-landings/).** If ads direct users straight to the bot, the transitions and conversions will not be tracked.

## **4. How Meta Conversion API works in Zenedu** [#h_74062d28f2]

Once connected, three types of events will be recorded and transmitted to the main events page and to a specific pixel:

![](</help-center-preview/_next/static/media/5d3a75a114a986a0d4bac693.2e4snwm61d30s.png>)

We track three types of events:

- Lead — the subscriber’s first entry into the bot (after previously visiting a Zenedu [landing page](/en/sales/offers/how-to-work-with-landings/)).
- InitiateCheckout — the start of a purchase, an order has been created (but may not yet be paid for) from your Zenedu landing page or bot
- Purchase — a purchase from your Zenedu landing page or bot

**Does Meta receive Purchase when you confirm a payment manually?**

When you confirm a payment manually in Zenedu, the order is marked as paid. Zenedu’s built-in Conversions API does not send a server-side **Purchase** event for that confirmation.

If a buyer transfers money to your bank details, check the receipt and confirm the order in Zenedu. With a connected payment provider such as plata by mono, the provider confirms the payment automatically.

**How to check whether Meta received Purchase**

In Meta Events Manager, select the pixel you connected to Zenedu. In **Overview**, open **Purchase** and check **Connection Method** to see whether Meta received the event from the browser or the server. Use Zenedu to check the order status and access. To see whether Meta attributed the purchase to an ad, check Ads Manager separately.

**How specific ad creatives are tracked:**

1. When setting up an ad campaign in Ads Manager, you set the target URL directly to your mini-landing page in Zenedu.
2. The user clicks on the ad on Facebook/Instagram.
3. When the user clicks, Meta automatically adds the *fbclid* parameter (unique to the click) to the URL.
4. The user is taken to your landing page with *?fbclid=...* (or *&amp;fbclid=...*, if UTM already exists).
5. In your company's analytics dashboard, you can see the conversion performance of specific creatives.