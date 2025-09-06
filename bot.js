const { Telegraf } = require('telegraf');
require('dotenv').config();

const bot = new Telegraf(process.env.TELEGRAM_TOKEN);

function escapeMarkdown(text) {
    return text.replace(/[_*[\]()~`>#+=|{}.!-]/g, '\\$&');
}

function formatMessage(text, options = {}) {
    const { bold = false, italic = false, code = false } = options;
    let formatted = escapeMarkdown(text);
    
    if (bold) formatted = `*${formatted}*`;
    if (italic) formatted = `_${formatted}_`;
    if (code) formatted = `\`${formatted}\``;
    
    return formatted;
}

bot.start((ctx) => {
    console.log(`User ${ctx.from.first_name} (${ctx.from.username}) started the bot`);
    const welcomeMessage = `🤖 *¡Hola\\!* Soy un bot que registra mensajes\\.

📝 Envíame cualquier mensaje y lo registraré en la consola del servidor\\.

_Usa_ /help _para más información\\._`;
    
    ctx.reply(welcomeMessage, { parse_mode: 'MarkdownV2' });
});

bot.help((ctx) => {
    const helpMessage = `📋 *Ayuda \\- Bot de Registro*

🔹 *Funciones:*
• Registra mensajes de texto
• Registra metadatos de fotos
• Registra información de documentos

🔹 *Comandos:*
• /start \\- Mensaje de bienvenida
• /help \\- Esta ayuda

💡 _Simplemente envía cualquier contenido y será registrado\\._`;
    
    ctx.reply(helpMessage, { parse_mode: 'MarkdownV2' });
});

bot.on('text', async (ctx) => {
    const message = ctx.message;
    const user = message.from;
    const text = message.text;

    const userName = user.first_name + (user.last_name ? ` ${user.last_name}` : '');
    const userHandle = user.username ? `@${user.username}` : 'Sin username';
    
    console.log('=== NUEVO MENSAJE ===');
    console.log(`Usuario: ${userName} (${userHandle})`);
    console.log(`ID: ${user.id}`);
    console.log(`Fecha: ${new Date().toLocaleString()}`);
    console.log(`Mensaje: ${text}`);
    console.log('=====================');
    
    const successMessage = `✅ *Mensaje registrado*

📤 _Tu mensaje ha sido guardado correctamente en el servidor\\._`;
    
    ctx.reply(successMessage, { parse_mode: 'MarkdownV2' });
});

bot.on('photo', async (ctx) => {
    const message = ctx.message;
    const user = message.from;
    const caption = message.caption || 'Sin descripción';

    const userName = user.first_name + (user.last_name ? ` ${user.last_name}` : '');
    const userHandle = user.username ? `@${user.username}` : 'Sin username';
    
    console.log('=== NUEVA FOTO ===');
    console.log(`Usuario: ${userName} (${userHandle})`);
    console.log(`ID: ${user.id}`);
    console.log(`Fecha: ${new Date().toLocaleString()}`);
    console.log(`Descripción: ${caption}`);
    console.log('==================');
    
    const photoMessage = `📷 *Foto registrada*

✅ _Se ha registrado que enviaste una imagen\\._
📝 _Descripción guardada en el servidor\\._`;
    
    ctx.reply(photoMessage, { parse_mode: 'MarkdownV2' });
});

bot.on('document', async (ctx) => {
    const message = ctx.message;
    const user = message.from;
    const document = message.document;
    const caption = message.caption || 'Sin descripción';

    const userName = user.first_name + (user.last_name ? ` ${user.last_name}` : '');
    const userHandle = user.username ? `@${user.username}` : 'Sin username';
    
    console.log('=== NUEVO DOCUMENTO ===');
    console.log(`Usuario: ${userName} (${userHandle})`);
    console.log(`ID: ${user.id}`);
    console.log(`Fecha: ${new Date().toLocaleString()}`);
    console.log(`Archivo: ${document.file_name}`);
    console.log(`Tamaño: ${(document.file_size / 1024).toFixed(2)} KB`);
    console.log(`Descripción: ${caption}`);
    console.log('=======================');
    
    const docMessage = `📄 *Documento registrado*

✅ _Se ha registrado que enviaste un archivo\\._
📊 _Información del archivo guardada en el servidor\\._`;
    
    ctx.reply(docMessage, { parse_mode: 'MarkdownV2' });
});

bot.catch((err, ctx) => {
    console.error('Bot error:', err);
    const errorMessage = `❌ *Error*

🔧 _Ocurrió un error inesperado\\. Por favor, inténtalo de nuevo\\._`;
    
    ctx.reply(errorMessage, { parse_mode: 'MarkdownV2' });
});

async function startBot() {
    try {
        await bot.launch();
        console.log('🚀 Bot started successfully!');
        console.log('📝 Bot is running and logging messages to console');
    } catch (error) {
        console.error('Failed to start bot:', error);
    }
}

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

if (require.main === module) {
    startBot();
}

module.exports = { bot, startBot };