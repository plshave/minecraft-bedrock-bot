const bedrock = require('bedrock-protocol');

const bot = bedrock.createClient({
  host: 'CREATIVEGUYS2026.aternos.me',
  port: 19132,
  username: 'BotMinecraft',
  offline: true
});

bot.on('join', () => {
  console.log('Bot entrou no servidor!');
});

bot.on('disconnect', (reason) => {
  console.log('Bot desconectado:', reason);
});

bot.on('error', (error) => {
  console.log('Erro:', error);
});
