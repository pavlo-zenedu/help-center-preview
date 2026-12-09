# How to connect AI
URL: /help-center-preview/en/guides/connect-ai

Connect Claude (claude.ai), ChatGPT, Cursor, VS Code, or Windsurf through MCP to create courses and manage your project from a chat.

## Choose your first task [#choose-your-first-task]

- **Create a course.** Share your outline with the AI agent and ask it to build a draft with lessons in Zenedu.
- **Manage your project.** Ask the agent to check which lessons are published and when they open. Use the results to decide which settings to change.

## Connect MCP [#connect-mcp]

Choose an AI service that supports remote MCP servers and OAuth. In Zenedu, go to **Settings → Account → MCP**, click **Copy prompt**, and send it to your AI agent. When the authorization page opens, check the account, select your project, then click **Allow access**. The agent can work in that project within your permissions. OAuth connects only Claude (claude.ai), ChatGPT, Cursor, VS Code, and Windsurf. The agent can create a broadcast and also send it. Deletions, refunds, cancelling subscriptions, and payment systems are not available to the agent. Pro features through MCP return an error without Pro. MCP is unavailable if the project is blocked for non-payment.

If your AI service requires manual setup, follow the [Zenedu MCP setup instructions](/en/integrations/zenedu-mcp/#h_3159533621).

## Check the connection [#check-the-connection]

> Show me the bots you can access. For now, just list them.

Make sure the list includes the bot for your project. Name that bot in your next request so the agent knows where to create the course or check its settings.

## Create a draft and review it in Zenedu [#create-a-draft-and-review-it-in-zenedu]

> In the bot [bot name], create an inactive **In the portal** product called [course name]. Add two hidden lessons from this outline: [outline]. Tell me what you created and where to find it.

Open **Products** for that bot. Check the course name, lesson order, and lesson visibility. When working on an existing course, ask the agent to list the proposed changes first, then verify the settings in Zenedu after it applies them. Agree on recipients, conditions, and actions before creating a broadcast or automation.

[More prompts for working with Zenedu MCP](/en/integrations/zenedu-mcp/#h_947f1009c2).