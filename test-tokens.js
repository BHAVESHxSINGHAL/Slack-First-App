require('dotenv').config();
const { WebClient } = require('@slack/web-api');

async function testTokens() {
  console.log("Testing SLACK_BOT_TOKEN...");
  const botClient = new WebClient(process.env.SLACK_BOT_TOKEN);
  try {
    const authTest = await botClient.auth.test();
    console.log("✅ Bot Token is valid. Bot name:", authTest.user, "- Team:", authTest.team);
  } catch (error) {
    console.error("❌ Bot Token failed:");
    if (error.data) console.error(error.data);
    else console.error(error);
  }

  console.log("\nTesting SLACK_APP_TOKEN...");
  // App token is used for apps.connections.open (Socket Mode)
  const appClient = new WebClient(process.env.SLACK_APP_TOKEN);
  try {
    const openRes = await appClient.apps.connections.open();
    console.log("✅ App Token is valid. WSS URL retrieved successfully.");
  } catch (error) {
    console.error("❌ App Token failed:");
    if (error.data) console.error(error.data);
    else console.error(error);
  }
}

testTokens();
