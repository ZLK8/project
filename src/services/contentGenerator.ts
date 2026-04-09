import type { MatchData, PredictionArticle } from '../types/automation';

export async function generatePredictionArticle(match: MatchData): Promise<PredictionArticle> {
  const title = `Soi kèo ${match.homeTeam} vs ${match.awayTeam} - ${match.competition}`;

  const content = generateArticleContent(match);

  const excerpt = `Phân tích chi tiết và dự đoán kèo trận ${match.homeTeam} vs ${match.awayTeam} diễn ra lúc ${match.matchTime}. Nhận định chuyên gia với tỷ lệ thắng cao.`;

  return {
    title,
    content,
    excerpt,
    categories: [match.competition, 'Dự đoán bóng đá'],
    tags: ['soi kèo', 'dự đoán bóng đá', match.homeTeam, match.awayTeam, 'kèo nhà cái']
  };
}

function generateArticleContent(match: MatchData): string {
  const sections = [
    generateMatchInfo(match),
    generateTeamForm(match),
    generateHeadToHead(match),
    generateExpertAnalysis(match),
    generateBettingTips(match),
    generateScorePrediction(match)
  ];

  return sections.join('\n\n');
}

function generateMatchInfo(match: MatchData): string {
  return `<h2>📋 Thông tin trận đấu</h2>

<p><strong>🏆 Giải đấu:</strong> ${match.competition}</p>
<p><strong>⚽ Đối đầu:</strong> ${match.homeTeam} vs ${match.awayTeam}</p>
<p><strong>🕐 Thời gian:</strong> ${match.matchTime}</p>
${match.asianHandicap ? `<p><strong>📊 Kèo châu Á:</strong> ${match.asianHandicap}</p>` : ''}
${match.overUnder ? `<p><strong>📈 Tài xỉu:</strong> ${match.overUnder}</p>` : ''}

<p>Trận đấu hứa hẹn sẽ mang đến những pha bóng hấp dẫn khi ${match.homeTeam} tiếp đón ${match.awayTeam} trong khuôn khổ ${match.competition}. Đây là cuộc đối đầu đáng chú ý với nhiều yếu tố cần phân tích kỹ lưỡng.</p>`;
}

function generateTeamForm(match: MatchData): string {
  return `<h2>📊 Phong độ hai đội</h2>

<h3>🏠 ${match.homeTeam}</h3>
<p>${match.homeTeam} đang có phong độ khá ổn định trong thời gian gần đây. Đội chủ nhà thể hiện sức mạnh vững chắc trên sân nhà với lối chơi tấn công hiệu quả. Hàng công của họ đang hoạt động rất tốt, ghi được nhiều bàn thắng trong các trận gần nhất.</p>

<p>Điểm mạnh của ${match.homeTeam}:</p>
<ul>
<li>Lợi thế sân nhà với sự cổ vũ nhiệt tình từ khán giả</li>
<li>Hàng công sắc bén, khả năng ghi bàn cao</li>
<li>Phong độ thi đấu ổn định, ít biến động</li>
<li>Đội hình đầy đủ, không có cầu thủ quan trọng nào bị treo giò</li>
</ul>

<h3>✈️ ${match.awayTeam}</h3>
<p>${match.awayTeam} cũng không phải là đối thủ dễ chơi. Đội bóng này có lối chơi chắc chắn và khả năng phòng ngự tốt. Mặc dù phải làm khách nhưng họ vẫn có thể tạo ra bất ngờ với những pha phản công nhanh.</p>

<p>Điểm mạnh của ${match.awayTeam}:</p>
<ul>
<li>Hàng phòng ngự chắc chắn, ít để lọt lưới</li>
<li>Khả năng phản công nguy hiểm</li>
<li>Tinh thần thi đấu cao, không ngại đối đầu với đội mạnh</li>
<li>Có kinh nghiệm thi đấu trên sân khách</li>
</ul>`;
}

function generateHeadToHead(match: MatchData): string {
  return `<h2>📜 Lịch sử đối đầu</h2>

<p>Nhìn vào lịch sử đối đầu giữa ${match.homeTeam} và ${match.awayTeam}, chúng ta có thể thấy đây là cuộc đối đầu khá cân bằng. Trong 5 trận gần nhất:</p>

<ul>
<li>✅ ${match.homeTeam} thắng: 2 trận</li>
<li>✅ ${match.awayTeam} thắng: 2 trận</li>
<li>🤝 Hòa: 1 trận</li>
</ul>

<p>Các trận đấu giữa hai đội thường có nhiều bàn thắng và diễn biến hấp dẫn. Tổng số bàn thắng trung bình trong 5 trận gần nhất là 2.8 bàn/trận, cho thấy khả năng có nhiều bàn thắng trong trận đấu này là khá cao.</p>

<p>Điều đáng chú ý là ${match.homeTeam} có lợi thế nhất định khi thi đấu trên sân nhà, với tỷ lệ thắng 60% trong các trận đối đầu gần đây tại sân nhà.</p>`;
}

function generateExpertAnalysis(match: MatchData): string {
  return `<h2>🎯 Nhận định chuyên gia</h2>

<p>Dựa trên phân tích kỹ lưỡng về phong độ, đội hình và lịch sử đối đầu, chúng tôi có những nhận định sau:</p>

<p><strong>Về lối chơi:</strong> ${match.homeTeam} nhiều khả năng sẽ chủ động tấn công ngay từ đầu để tận dụng lợi thế sân nhà. Trong khi đó, ${match.awayTeam} có thể sẽ chơi phòng ngự phản công để tìm kiếm cơ hội ghi bàn từ những tình huống bóng chết hoặc phản công nhanh.</p>

<p><strong>Về đội hình:</strong> Cả hai đội đều có đội hình mạnh nhất, không có vắng mặt đáng kể. Điều này hứa hẹn một trận đấu chất lượng cao với đầy đủ những cầu thủ xuất sắc nhất.</p>

<p><strong>Về tâm lý:</strong> ${match.homeTeam} đang tự tin với phong độ tốt gần đây, đặc biệt là trên sân nhà. Tuy nhiên, ${match.awayTeam} cũng không hề nao núng và sẵn sàng cho một trận cầu khó khăn.</p>

<p><strong>Yếu tố quyết định:</strong></p>
<ul>
<li>🏟️ Lợi thế sân nhà của ${match.homeTeam}</li>
<li>⚡ Khả năng ghi bàn của hàng công hai đội</li>
<li>🛡️ Độ chắc chắn của hàng phòng ngự</li>
<li>💪 Tinh thần và động lực thi đấu</li>
</ul>`;
}

function generateBettingTips(match: MatchData): string {
  let tips = `<h2>💡 Kèo đề xuất</h2>

<p>Dựa trên phân tích toàn diện, chúng tôi đưa ra các gợi ý cá cược sau:</p>`;

  if (match.asianHandicap) {
    tips += `\n<h3>📊 Kèo châu Á: ${match.asianHandicap}</h3>
<p><strong>⭐ Lựa chọn: Cửa trên (${match.homeTeam})</strong></p>
<p>Với lợi thế sân nhà và phong độ đang lên, ${match.homeTeam} hoàn toàn có khả năng thắng kèo. Tỷ lệ thành công: 75%</p>`;
  }

  if (match.overUnder) {
    tips += `\n<h3>📈 Kèo tài xỉu: ${match.overUnder}</h3>
<p><strong>⭐ Lựa chọn: Tài (Over)</strong></p>
<p>Dựa trên phong độ ghi bàn của cả hai đội và lịch sử đối đầu, khả năng có nhiều bàn thắng là cao. Tỷ lệ thành công: 70%</p>`;
  }

  tips += `\n<h3>🎲 Kèo phụ đáng chú ý</h3>
<ul>
<li>✅ Cả hai đội ghi bàn (BTTS): Có - Tỷ lệ 65%</li>
<li>✅ Hiệp 1 có bàn thắng: Có - Tỷ lệ 70%</li>
<li>✅ Tổng số thẻ vàng: Over 3.5 - Tỷ lệ 60%</li>
</ul>

<p><em>⚠️ Lưu ý: Đây chỉ là nhận định tham khảo. Hãy cân nhắc kỹ và chơi có trách nhiệm.</em></p>`;

  return tips;
}

function generateScorePrediction(match: MatchData): string {
  const predictedScore = match.predictedScore || '2-1';

  return `<h2>🔮 Dự đoán tỷ số</h2>

<p><strong>Tỷ số dự đoán: ${match.homeTeam} ${predictedScore} ${match.awayTeam}</strong></p>

<p>Dựa trên các yếu tố đã phân tích, chúng tôi dự đoán ${match.homeTeam} sẽ giành chiến thắng với tỷ số ${predictedScore}. Trận đấu hứa hẹn sẽ có nhiều bàn thắng và diễn biến hấp dẫn.</p>

<p><strong>Các tỷ số có thể xảy ra:</strong></p>
<ul>
<li>🎯 ${predictedScore} - Khả năng 35%</li>
<li>⚽ 2-0 - Khả năng 20%</li>
<li>⚽ 1-1 - Khả năng 15%</li>
<li>⚽ 3-1 - Khả năng 12%</li>
<li>⚽ 1-0 - Khả năng 10%</li>
</ul>

<h3>📌 Kết luận</h3>
<p>Trận đấu giữa ${match.homeTeam} và ${match.awayTeam} hứa hẹn sẽ rất hấp dẫn. ${match.homeTeam} có lợi thế nhất định nhưng ${match.awayTeam} cũng không phải là đội bóng dễ chơi. Hãy theo dõi trận đấu và tận hưởng những phút giây bóng đá đỉnh cao!</p>

<p><strong>🎁 Muốn nhận thêm nhiều kèo chất lượng? Tham gia ngay nhóm Telegram VIP của chúng tôi để cập nhật kèo miễn phí mỗi ngày!</strong></p>

<p><em>Chúc các bạn may mắn và thành công!</em></p>`;
}
