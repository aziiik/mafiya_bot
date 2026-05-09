const { Bot, InlineKeyboard, GrammyError, HttpError } = require("grammy");
const GameManager = require("./gameManager");

const BOT_TOKEN = "8743710419:AAEk3cgrKl0RtAzOzIAYlHo9l97jYAeq--w";

const bot = new Bot(BOT_TOKEN);
const gameManager = new GameManager(bot);

bot.command("start", async (ctx) => {
  const args = ctx.match;
  if (args && args.startsWith("join_")) {
    const gameId = args.replace("join_", "");
    await gameManager.handleJoin(ctx, gameId);
  } else {
    await ctx.reply(
      "🎭 *Mafia O'yiniga Xush Kelibsiz!*\n\n" +
      "Yangi o'yin yaratish uchun /newgame buyrug'ini yuboring.\n\n" +
      "📖 *Qoidalar:*\n" +
      "• Mafiya - tunda odamlarni o'ldiradi\n" +
      "• Doktor - tunda bitta odamni davolaydi\n" +
      "• Detektiv - tunda bitta odamning rolini biladi\n" +
      "• Xalq - kunduz ovoz beradi\n\n" +
      "Mafiya xalqdan ko'p bo'lsa — mafiya yutadi!\n" +
      "Barcha mafiyalar chiqarilsa — xalq yutadi!",
      { parse_mode: "Markdown" }
    );
  }
});

bot.command("newgame", async (ctx) => {
  await gameManager.createGame(ctx);
});

bot.command("status", async (ctx) => {
  await gameManager.showStatus(ctx);
});

bot.command("help", async (ctx) => {
  await ctx.reply(
    "🎭 *Mafia Bot - Yordam*\n\n" +
    "*/newgame* — Yangi o'yin yaratish\n" +
    "*/status* — O'yin holatini ko'rish",
    { parse_mode: "Markdown" }
  );
});

bot.on("callback_query", async (ctx) => {
  await gameManager.handleCallback(ctx);
});

bot.catch((err) => {
  const ctx = err.ctx;
  console.error(`Error while handling update ${ctx.update.update_id}:`);
  const e = err.error;
  if (e instanceof GrammyError) {
    console.error("Error in request:", e.description);
  } else if (e instanceof HttpError) {
    console.error("Could not contact Telegram:", e);
  } else {
    console.error("Unknown error:", e);
  }
});

bot.start({
  onStart: (botInfo) => {
    gameManager.botUsername = botInfo.username;
    console.log(`🎭 Mafia Bot @${botInfo.username} ishga tushdi!`);
  },
});