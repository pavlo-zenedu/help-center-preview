# How to connect Google Analytics to Zenedu
URL: /help-center-preview/en/integrations/how-to-connect-google-analytics-to-zenedu
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/integrations/how-to-connect-google-analytics-to-zenedu.mdx

Google Analytics is a platform for collecting data from websites and apps and creating reports with information useful for your business.  
  
By following a few simple steps you will be able to collect the data you need about the users who visit your Zenedu lending page.

---

## 1. Create a Google Analytics 4 property [#h_2068c2cf9d]

Before you get started, you will need to create an Analytics account.

To do this, you will need to:

1. Open the [https://analytics.google.com/](https://analytics.google.com/) page and click **"Start measuring":**

![](</help-center-preview/_next/static/media/74061d4e88f4f523d224e439.0c5lrqre9t9qz.png>)

2. Enter your account name and click "**Next**":

![](</help-center-preview/_next/static/media/5f2f6e08d6de7a075aee2e2f.1d6juoszyp73y.png>)

3. Specify the name of your resource, time zone and currency:

![](</help-center-preview/_next/static/media/cf21be5cfad33a120995d6e8.2316v_hj79lu9.png>)

4. Enter information about your company:

![](</help-center-preview/_next/static/media/faf9ca7b0963e7b83a23e2d0.212cxh4m7sk3_.png>)

5. Specify your business goals and click "**Next**":

![](</help-center-preview/_next/static/media/39d75c3898802c1e55ca9906.3s-ke5oko2y2q.png>)

6. Accept the terms of use for Google Analytics:

![](</help-center-preview/_next/static/media/dd16e1176c32a568a4a087a9.32l9sv9qp0p6i.png>)

7. Choose **Web** to create a data stream for your Zenedu pages.

![](</help-center-preview/_next/static/media/15642d0297d4fdd4dfe17302.1_-lfw33-urrl.png>)

8. In the URL input box, specify app.zenedu.io and click **"Create Stream"**:

![](</help-center-preview/_next/static/media/15642d0297d4fdd4dfe17302.1_-lfw33-urrl.png>)

In your web stream details, copy the **Measurement ID** that starts with **G-**. See [Google’s guide to finding the Measurement ID](https://support.google.com/analytics/answer/9311124?hl=en).

## **2. Connecting Google Analytics to Zenedu** [#h_4d4df9c6b2]

Open **Settings → Bot → Integrations**.

Paste the Measurement ID into **Google Analytics** and click **Save**.

![Google Analytics field in bot integrations](</help-center-preview/_next/static/media/5bbf99cbb5da0c89f3c4426.25jlqi2jkzkd-.jpg>)

Open the Zenedu page you’re tracking and check for the visit in Google Analytics under **Realtime**.