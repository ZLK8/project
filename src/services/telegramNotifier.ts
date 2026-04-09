import type { TelegramConfig, MatchData } from '../types/automation';

export async function sendTelegramNotification(
  match: MatchData,
  articleUrl: string,
  config: TelegramConfig
): Promise<{ success: boolean; error?: string }> {
  try {
    const message = formatTelegramMessage(match, articleUrl);

    const response = await fetch(
      `https://api.telegram.org/bot${config.botToken}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chat_id: config.chatId,
          text: message,
          parse_mode: 'HTML',
          disable_web_page_preview: false
        })
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Telegram API error: ${error}`);
    }

    return { success: true };
  } catch (error) {
    console.error('Error sending Telegram notification:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

function formatTelegramMessage(match: MatchData, articleUrl: string): string {
  let message = `🔥 <b>KÈO MỚI - ${match.competition}</b>\n\n`;

  message += `⚽ <b>${match.homeTeam}</b> vs <b>${match.awayTeam}</b>\n`;
  message += `🕐 Thời gian: ${match.matchTime}\n\n`;

  if (match.asianHandicap) {
    message += `📊 Kèo châu Á: <b>${match.asianHandicap}</b>\n`;
  }

  if (match.overUnder) {
    message += `📈 Tài xỉu: <b>${match.overUnder}</b>\n`;
  }

  if (match.predictedScore) {
    message += `🎯 Dự đoán: <b>${match.predictedScore}</b>\n`;
  }

  message += `\n👉 <a href="${articleUrl}">Xem phân tích chi tiết tại đây</a>\n\n`;

  message += `💰 <b>Tỷ lệ thắng cao - Nhận định chuyên gia</b>\n`;
  message += `⭐ Tham gia nhóm VIP để nhận thêm nhiều kèo chất lượng!`;

  return message;
}

export async function sendBulkNotifications(
  matches: Array<{ match: MatchData; articleUrl: string }>,
  config: TelegramConfig
): Promise<{ success: number; failed: number }> {
  let success = 0;
  let failed = 0;

  for (const { match, articleUrl } of matches) {
    const result = await sendTelegramNotification(match, articleUrl, config);

    if (result.success) {
      success++;
    } else {
      failed++;
    }

    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return { success, failed };
}

export async function testTelegramConnection(
  config: TelegramConfig
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${config.botToken}/getMe`
    );

    if (!response.ok) {
      throw new Error('Invalid bot token');
    }

    const data = await response.json();

    if (!data.ok) {
      throw new Error('Bot authentication failed');
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Connection failed'
    };
  }
}

export async function sendTestMessage(
  config: TelegramConfig
): Promise<{ success: boolean; error?: string }> {
  const testMatch: MatchData = {
    homeTeam: 'Brazil',
    awayTeam: 'Argentina',
    matchTime: '02:00',
    competition: 'World Cup',
    asianHandicap: 'Brazil -0.5',
    overUnder: '2.5',
    predictedScore: '2-1'
  };

  return sendTelegramNotification(
    testMatch,
    'https://yourdomain.com/test-article',
    config
  );
}
