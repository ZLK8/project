import { Crown, Check, TrendingUp } from 'lucide-react';

export default function VIPSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-yellow-500 via-yellow-600 to-yellow-700">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Crown className="w-16 h-16 text-white mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              NHÓM VIP SOI KÈO CHUẨN 90%
            </h2>
            <p className="text-yellow-100 text-xl">
              Tham gia nhóm VIP để nhận kèo chất lượng cao mỗi ngày
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Quyền lợi thành viên VIP</h3>

                <div className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Kèo chọn lọc từ chuyên gia</div>
                    <div className="text-gray-600 text-sm">Phân tích sâu từ đội ngũ chuyên nghiệp</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Tỷ lệ thắng cao 85-90%</div>
                    <div className="text-gray-600 text-sm">Được kiểm chứng qua thời gian</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Cập nhật liên tục</div>
                    <div className="text-gray-600 text-sm">Trước giờ bóng lăn 2-3 tiếng</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Hỗ trợ 24/7</div>
                    <div className="text-gray-600 text-sm">Luôn sẵn sàng giải đáp thắc mắc</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-300">
                <div className="text-center mb-6">
                  <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-3" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">KÈO MIỄN PHÍ HÔM NAY</h4>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="bg-white rounded-lg p-4 border-l-4 border-green-600">
                    <div className="font-semibold text-gray-900 mb-1">Brazil vs Argentina</div>
                    <div className="text-green-700 font-bold">Brazil -0.5</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border-l-4 border-blue-600">
                    <div className="font-semibold text-gray-900 mb-1">France vs Germany</div>
                    <div className="text-blue-700 font-bold">France -0.25</div>
                  </div>
                </div>

                <div className="bg-yellow-100 rounded-lg p-4 border-2 border-yellow-400">
                  <div className="text-center">
                    <div className="text-sm text-gray-700 mb-2">Lợi nhuận thành viên VIP</div>
                    <div className="text-3xl font-bold text-yellow-700">100-300%</div>
                    <div className="text-sm text-gray-600">mỗi tháng</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-xl">
                THAM GIA TELEGRAM NGAY
              </button>

              <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 px-10 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-xl">
                NHẬN KÈO VIP HÔM NAY
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
