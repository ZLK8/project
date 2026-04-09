import { ExternalLink, Gift, Zap, Shield } from 'lucide-react';

export default function BookmakerRecommendations() {
  const bookmakers = [
    {
      name: 'Fun88',
      bonus: 'Thưởng đăng ký 100%',
      features: ['Rút tiền nhanh 5 phút', 'Hỗ trợ 24/7', 'Tỷ lệ cược cao'],
      color: 'from-blue-600 to-blue-700',
    },
    {
      name: 'W88',
      bonus: 'Thưởng nạp đầu 150%',
      features: ['Giao diện thân thiện', 'Bảo mật cao', 'Nhiều hình thức cược'],
      color: 'from-red-600 to-red-700',
    },
    {
      name: 'M88',
      bonus: 'Hoàn trả thua 10%',
      features: ['Uy tín lâu năm', 'Tốc độ xử lý nhanh', 'Kèo cược đa dạng'],
      color: 'from-green-600 to-green-700',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            TOP NHÀ CÁI UY TÍN NHẤT 2026
          </h2>
          <p className="text-gray-600 text-lg">Được đội ngũ chuyên gia kiểm chứng và đánh giá cao</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bookmakers.map((bookmaker, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${bookmaker.color} text-white p-6 text-center`}>
                <div className="text-3xl font-bold mb-2">{bookmaker.name}</div>
                <div className="flex items-center justify-center space-x-2 text-yellow-300">
                  <Gift className="w-5 h-5" />
                  <span className="font-semibold">{bookmaker.bonus}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-3 mb-6">
                  {bookmaker.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      {featureIndex === 0 && <Zap className="w-5 h-5 text-yellow-500 flex-shrink-0" />}
                      {featureIndex === 1 && <Shield className="w-5 h-5 text-blue-500 flex-shrink-0" />}
                      {featureIndex === 2 && <ExternalLink className="w-5 h-5 text-green-500 flex-shrink-0" />}
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full bg-gradient-to-r ${bookmaker.color} hover:opacity-90 text-white py-3 rounded-lg font-bold transition-all transform hover:scale-105 shadow-md flex items-center justify-center space-x-2`}>
                  <span>ĐĂNG KÝ NGAY</span>
                  <ExternalLink className="w-5 h-5" />
                </button>

                <div className="mt-4 text-center">
                  <span className="text-xs text-gray-500">
                    Người chơi mới • 18+ • Chơi có trách nhiệm
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-3xl mx-auto bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6">
          <div className="text-center">
            <Shield className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Lưu ý quan trọng</h3>
            <p className="text-gray-700">
              Hãy chơi có trách nhiệm và chỉ đặt cược với số tiền bạn có thể chấp nhận mất.
              Cá cược nên được xem như giải trí, không phải cách kiếm tiền chính.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
