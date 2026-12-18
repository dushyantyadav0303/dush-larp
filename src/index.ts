import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";


const receiver = new VercelReceiver();


config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
receiver,
deferInitialization: true,
});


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
    if (!("user" in event) || !event.user) return;

    await say(`:dice-roll: Rolling a dice....`);
    const number = Math.floor(Math.random() * 6) + 1;
    await say(`<@${event.user}>! rolled ${number}!`);
})


export default { fetch: receiver.fetch };