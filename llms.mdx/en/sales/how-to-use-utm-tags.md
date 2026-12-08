# How to use UTM-tags
URL: /help-center-preview/en/sales/how-to-use-utm-tags
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/sales/how-to-use-utm-tags.mdx

UTM tags are URL parameters that tell you which source or campaign brought someone to your link.

---

## How to use UTM-tags [#h_79138c1e3d]

You can use UTM tags for analytics on the platform, do subscriber segmentation or export.

To see the tags Zenedu saved, go to **Audience → Subscribers** and open a subscriber’s profile. Look for **UTM tags** on the main profile tab.

---

## How UTM tags work [#h_6a92b90127]

1. **Adding tags to URLs:** You add UTM parameters to a URL using a special format.
2. **Data transfer:** When you navigate to the bot [from a product landing page or funnel](/en/sales/offers/how-to-work-with-landings/) with UTM tags, the data is automatically transferred to the contact card.
3. **Data analysis:** You can do segmentation by tags, create individual segments and export information about them.

---

## The structure of UTM tags [#h_2c8547b4fb]

UTM tags consist of five basic parameters that are appended to the URL in the following format:

`https://www.example.com?utm_source=source&utm_medium=medium&utm_campaign=campaign&utm_term=term&utm_content=content`

1. **utm\_source (Traffic source)**

   - Description: Identifies a traffic source, such as a search engine or social network
   - Examples of values: google, facebook, newsletter
2. **utm\_medium (Traffic type)**

   - Description: Indicates the type of traffic or advertising channel.
   - Examples of values: cpc, email, social
3. **utm\_campaign (Campaign name)**

   - Description: Name of the advertising campaign or promotion.
   - Examples of values: summer\_sale, holiday\_promo
4. **utm\_term (Key word)** (optionally)

   - Description: Tracking keywords in paid search campaigns.
   - Examples of values: running\_shoes, organic\_coffee
5. **utm\_content (Table of Contents)** (optionally)

   - Description: Difference between versions of an ad or content.
   - Examples of values: banner\_ad, text\_link

---

## Create a tagged link in Zenedu [#h_ea180c5217]

Open **Sales → Offers** and select **Links** from the offer’s menu. On the **Payment links** tab, find **Tagged links** and click **Create**.

![Tagged links on the Payment links tab](</help-center-preview/_next/static/media/9b962253ad1fe5be517bcc5.3odvn-bfyp2r1.jpg>)

Name the link, fill in the UTM fields you need, and click **Create link**.

![UTM fields in the new tagged link form](</help-center-preview/_next/static/media/191e0895435ecca419a67b8.33lbcshg7hm_q.jpg>)

## Add UTM tags manually [#h_2f2d2ec6e4]

You can also add UTM parameters to a landing page URL for a product or funnel.

Example, *`https://app.zenedu.io/l/6fjA9pbHFUNEhQF1?utm_source=facebook&utm_medium=target`*, where the tag parameters - facebook and target will be written to the contact card on the platform in the corresponding fields