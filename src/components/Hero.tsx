import { TrendingUp, Send } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-700 via-green-600 to-green-800 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight animate-fade-in">
            DỰ ĐOÁN WORLD CUP<br />
            CHÍNH XÁC MỖI NGÀY
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Soi kèo chuẩn – Tỷ lệ thắng cao – Cập nhật liên tục
          </p>

          <p className="text-lg mb-10 text-green-50">
            Nhận kèo miễn phí mỗi ngày từ chuyên gia giàu kinh nghiệm
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center space-x-2">
              <TrendingUp className="w-6 h-6" />
              <span>NHẬN KÈO HÔM NAY</span>
            </button>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center space-x-2">
              <Send className="w-6 h-6" />
              <span>THAM GIA TELEGRAM VIP</span>
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-4xl font-bold text-yellow-400 mb-2">85%</div>
              <div className="text-sm text-green-100">Tỷ lệ thắng 7 ngày</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-4xl font-bold text-yellow-400 mb-2">1000+</div>
              <div className="text-sm text-green-100">Thành viên VIP</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-4xl font-bold text-yellow-400 mb-2">+125%</div>
              <div className="text-sm text-green-100">Lợi nhuận trung bình</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
