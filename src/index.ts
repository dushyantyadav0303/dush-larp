import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome to the dush<@${event.user}>!`);
    }

    });

app.message("pat", async ({ say }) => {
    await say("pat pat pat :pet-yayayaya: ");
});

app.message("pet me", async ({ say }) => {
    await say("pat pat pat :pet-yayayaya: ");
});

app.message("roll a dice", async ({ event, say }) => {
    await say(`:dice-roll: Rolling a dice....`);
    const number = Math.floor(Math.random() * 6) + 1;
    await say(`<@${event.user}>! rolled ${number}!`);
});


    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
