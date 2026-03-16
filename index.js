const mineflayer = require('mineflayer');
const { bedrock } = require('mineflayer-bedrock');

function createBot() {
    const bot = mineflayer.createBot({
        host: 'Zamakan.aternos.me',
        port: 30136,
        username: 'Zero',
        version: '1.21.1',
        profiles: bedrock
    });

    bot.on('spawn', () => {
        console.log('البوت داخل السيرفر حالياً!');
        // حركة وشات عشوائي
        setInterval(() => {
            bot.chat('.');
            bot.setControlState('jump', true);
            setTimeout(() => bot.setControlState('jump', false), 500);
        }, 60000); 
    });

    bot.on('end', () => setTimeout(createBot, 10000));
    bot.on('error', (err) => console.log(err));
}
createBot();
