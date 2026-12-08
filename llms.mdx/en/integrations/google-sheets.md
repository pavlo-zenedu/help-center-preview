# Google Sheets
URL: /help-center-preview/en/integrations/google-sheets
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/integrations/google-sheets.mdx

Connect Google Sheets to send data such as new orders or subscriber details to a spreadsheet through automations.

---

## How to Connect Google Sheets [#h_29ae88db91]

### 1. Creating a Spreadsheet [#h_e621c3bbd6]

Before getting started, you need to create a spreadsheet in Google Sheets and configure access to it for the integration.

To do this:

1. Open the **[Google Sheets](https://sheets.google.com/)** website and sign in to your Google account.

2. Click "**Blank spreadsheet**" to create a new spreadsheet.

![](</help-center-preview/_next/static/media/910f845f633262af9a6620f1.3nej_pbujfezz.png>)

3. Specify the spreadsheet name, sheet name, and configure the column structure for future data by assigning names to the required number of columns. In the example shown in the screenshot below, we will create 3 columns:

![](</help-center-preview/_next/static/media/529e699aff2b0ce3641976e6.18h129k5p8s50.png>)

### 2. Connecting a Spreadsheet [#h_504ac410bf]

1. Open **Settings → Bot → Integrations**.

2. In the **Google Sheets** row, click **Connect**. If you’ve already connected a Google account, click **Select spreadsheets**.

![Google Sheets and Select spreadsheets in bot integrations](</help-center-preview/_next/static/media/cb442891244288fbc653db7.167ceyor1ztz4.jpg>)

3. Sign in to the Google account that can access your spreadsheet and follow the prompts to grant access.

4. Back in Zenedu, click **Select spreadsheets**. Choose the spreadsheet in Google’s picker and confirm.

5. Check that the spreadsheet appears in the Google Sheets row.

- If you want to disconnect a spreadsheet, click the cross icon to the right of its name.
- If you want to disconnect your Google account, click the icon to the right of the "**Select spreadsheets**" button.

There is **no limit** on the number of connected spreadsheets.

---

## How to transfer data to the spreadsheet [#h_7cce9b4fc5]

Create an automation to choose when Zenedu sends data. This example adds a row when a subscriber starts a funnel.

1. Go to the Marketing → Automations section and click the "**Create automation**" button.

2. In the **When** field, specify the event you need. For example, "**Funnel started**", and also specify the name of the required funnel.

3. In **Then**, select **Add row to Google Sheets**.

The "**Update row in Google Sheets**" option can be selected if you need to update data in existing rows of a previously connected spreadsheet.

Rows in spreadsheets that **were not** populated through Automations **cannot be** updated.

*Example:* You manually entered values into several rows.  
*Result:* The system will ignore these records and will not update them.

4. Choose a **Spreadsheet** and **Worksheet**. Under **Mapping**, Zenedu shows the column names from the first row of that worksheet.

![Spreadsheet, Worksheet, and Mapping in the automation form](</help-center-preview/_next/static/media/5c92552a5b7ee5a0054f9a9.3mwtpqqxy-by7.jpg>)

5. Choose the value Zenedu should write to each column.

6. Click **Save**. Zenedu writes the selected values to the spreadsheet whenever the automation runs.