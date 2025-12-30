import { Client, GatewayIntentBits } from "discord.js";
import "dotenv/config";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TWITTER_REGEX = /(https?:\/\/)?(www\.)?(x|twitter)\.com\/\S+/gi;

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  const matches = message.content.match(TWITTER_REGEX);
  if (!matches) return;

  // Convert each link
  const convertedLinks = matches.map(link =>
    link.replace(/(x|twitter)\.com/i, "vxtwitter.com")
  );

  // Avoid reposting if already vxtwitter
  if (convertedLinks.every(l => l.includes("vxtwitter.com"))) return;

  await message.reply(
    convertedLinks.join("\n")
  );
});

client.login(process.env.DISCORD_TOKEN);
