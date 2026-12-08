# How to integrate Zenedu with Zapier apps
URL: /help-center-preview/en/integrations/how-to-integrate-zenedu-with-zapier-apps
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/integrations/how-to-integrate-zenedu-with-zapier-apps.mdx

Use Zapier to pass data from Zenedu to another app. For example, you can add new orders to a spreadsheet or send subscriber contacts to a CRM.

---

## How to integrate Zapier with Zenedu [#h_f99f077a81]

**Step 1. Preparing Integration**

Before integration, be sure to have at least one subscriber or order on your account depending on the connection you wish to create with Zenedu and Zapier.

This will enable Zapier to pull sample data from your account to test the connection.

**Step 2. Connect Zenedu to Zapier Apps**

Zenedu can send webhooks whenever you have a new subscriber, a new order, or an order status change.

Zapier listens for these webhooks and in turn creates or updates the data in a third-party system.

- Sign into Zapier and click **Create Zap**
- In the **Trigger** window that opens, select (or find via search) Zenedu:

  ![](</help-center-preview/_next/static/media/5c7643d050b0b370f6e16ad.0ekknfdtboibd.png>)
- Select trigger (**Event)**

  - Choose **New Subscriber** to get user data for new subscriber on your accout
  - Choose **New Order** to get user data on new order on your account
  - Choose **New Order Status** to get data when order status changes
  - Choose **New Subscriber Contacts** to receive new subscriber data after requesting contact information (email, phone number)

![](</help-center-preview/_next/static/media/bc23d1f811195147bad9b89.2eam5syyfcgay.png>)

**Step 3. Connect Zapier to your Zenedu Account**

After selecting your trigger, you'll need to connect to your **Zenedu** account.

To connect Zenedu for the first time, you’ll need your workspace API token.

1. In Zenedu, open **Settings → Workspace → API &amp; Webhooks** and copy the **API Token**.

   ![API & Webhooks in workspace settings](</help-center-preview/_next/static/media/1d9b63b49f57fdeee8a1659.2wo1_hv1q1uxx.jpg>)
2. Click Sign in on Account section.

   ![](</help-center-preview/_next/static/media/f76eefab3f0862a6e56fc01.3m-wzqzz47iap.png>)
3. Paste the token into the Zenedu connection window in Zapier.

**Step 4. Select bot and testing**

The next step is to select a bot from the drop-down list, whose data you will work with in the future, and proceed with testing to make sure things are working:

![](</help-center-preview/_next/static/media/929d0bdc5cfac6cdf5b4fbc.0fvx5tgf3-lrk.png>)

You can now connect another Zapier App to use the data sent from Zenedu!

---

### Integration Example **Zenedu x Google Sheets** [#h_4ae18ecbfa]

To create an integration with Google Sheets**,** open Zapier and create a new Zap :

![](</help-center-preview/_next/static/media/189ad74aad7d228a5991e361.1p40l3nk5u9a9.png>)

Next, select the Trigger:

![](</help-center-preview/_next/static/media/f261790be8cf539b95c2b0ea.35pj0q58tmp2j.png>)

In the window that opens, select Zenedu or search for Zenedu:

![](</help-center-preview/_next/static/media/ce0ff332dea4ab6ac3a6b7b3.3abj3j4hmo91d.png>)

In **Event**, select **New Order** to add each new order to the sheet.

![](</help-center-preview/_next/static/media/29fe7423bb6a38f24b0a261a.3ey6c2mbo8vsm.png>)

Select your Zenedu account and click "Continue" :

![](</help-center-preview/_next/static/media/b91d3cd2422c2a9d4aabf91e.2a6c0kmk799d6.png>)

Specify with which bot the integration will take place:

![](</help-center-preview/_next/static/media/4fb8e80f13fcf333b2390e91.2-w3wc6jf_o1h.png>)

Make sure the trigger is working correctly:

![](</help-center-preview/_next/static/media/d352dfd675d59d08a80523c8.0ufakku6pbfup.png>)

If everything is set up correctly - you will see the following result:   
  
Check the correctness of the data and click "Continue"

![](</help-center-preview/_next/static/media/5f6833f1e55e74b117c48e02.23mayhl3azcqq.png>)

**Important!   
Before you continue customizing the integration - create a google table with the required fields:**

![](</help-center-preview/_next/static/media/66bd36a6906dafc1576c685c.3hpqdsuhrmvjg.png>)

After successful test results, proceed to customizing the integration itself.   
Zapier will automatically open the integration settings after clicking the **"Continue with selected record"** button.

In the window that opens, select Google Sheets:

![](</help-center-preview/_next/static/media/21badeccdcbeb16bf6803d37.00p-mtz-oql5j.png>)

After, select "**Create Spreadsheet Row":**

![](</help-center-preview/_next/static/media/ad65a9b58ab2847e68b51d9a.1do1azxlb-rrq.png>)

Authorize with your google account:

![](</help-center-preview/_next/static/media/7c4fac472ee6bce06acf7d8e.0rid91luh0v1a.png>)

After that, in the fields provided, select your google drive, the name of the table, and the name of the sheet in the table you created.   
  
In the drop-down lists, select the values that will populate the table:

![](</help-center-preview/_next/static/media/6174806f26d820b78d5c18d4.0zaajnc_67q8z.png>)

Once you have filled in all the fields, click **"Continue"**:

![](</help-center-preview/_next/static/media/124c50afdea3f828ecb83c68.25h-_-k_1l0qq.png>)

Be sure to test the integration:

![](</help-center-preview/_next/static/media/be098ce8f7e6f953bdc7b6f8.2wlrufad86lo1.png>)

As a result of a successful test, the data will automatically populate the table:

![](</help-center-preview/_next/static/media/f81c2e82ec3e6937beb8f1b7.0pqek-h7qrhrk.png>)

Congratulations! You have set up the **Zenedu x Google Sheets integration.**   
Save Zap, publish and all new orders will be automatically added to the table!   
  
This is just one of the possible uses of Zapier.  
You can get information about new, subscribers, orders, order status changes and transfer this information to the services you need.

---

On a PRO plan through Zapier, you can set up actions like this in Zenedu:

- Add a subscriber to the funnel
- Give subscribers access to an offer
- Assign tags to subscribers