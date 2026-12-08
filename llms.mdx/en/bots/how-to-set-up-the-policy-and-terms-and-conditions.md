# How to set up the policy and terms and conditions
URL: /help-center-preview/en/bots/how-to-set-up-the-policy-and-terms-and-conditions
Source: https://github.com/zeneduhq/help-center/blob/main/content/docs/en/bots/how-to-set-up-the-policy-and-terms-and-conditions.mdx

Due to recent Telegram updates, the /privacy command should now open the Privacy Policy in every bot.

Failure to open the Privacy Policy may result in your bot being suspended or terminated.

---

## Set up a privacy policy [#h_08c3ecb0b3]

Open **Settings → Bot → Terms &amp; Privacy**.

![Privacy Policy and Terms and Conditions in bot settings](</help-center-preview/_next/static/media/a7ce642d3b7597c12a85924.0hzhrrpm5n2hh.jpg>)

Click the current setting next to **Privacy Policy**, such as **Hidden**. Set **Show privacy policy** to **Yes**. Enter the title and text, then click **Save**.

![Privacy Policy form and Save button](</help-center-preview/_next/static/media/b436e94a6d9f3c9399597c8.1j16jm848s5da.jpg>)

The specified text will be automatically displayed on payment pages and in the bot by the /privacy command.

Important! The /privacy command is not displayed in the Menu command list; it must be entered manually.

---

## Terms and Conditions [#h_a5d4292894]

If you accept payment via Telegram Stars, you also need to add Terms and Conditions, which are opened in the bot by the /terms command.

In **Terms &amp; Privacy**, click the current setting next to **Terms and Conditions**. Set **Show terms and conditions** to **Yes**.

Enter your terms and click **Save**.

![Terms and Conditions form and Save button](</help-center-preview/_next/static/media/4ec55105c785fe20daef8aa.03--k9qp90ygn.jpg>)

---

## How it looks in the bot [#h_fe73c0168b]

After enabling and saving the document, test /privacy or /terms in the bot: it should return an Open button. The built-in response requires at least one offer in the bot. If there is no response, also check whether a custom bot command overrides it.

![](</help-center-preview/_next/static/media/3dfe07d7f9f2bd37aa485f7f.2g1z8diy0m3no.png>)

![](</help-center-preview/_next/static/media/30d3c8acf6e69c4ab7b2bd9.3xg-2burdm2wq.png>)