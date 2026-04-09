import { Trophy, Send, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Trophy className="w-8 h-8 text-yellow-500" />
              <span className="text-2xl font-bold">Soi Kèo Pro</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Dự đoán bóng đá chính xác, tỷ lệ thắng cao, được hàng ngàn người chơi tin tưởng.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-white transition-colors">
                  Trang chủ
                </a>
              </li>
              <li>
                <a href="#predictions" className="text-gray-400 hover:text-white transition-colors">
                  Dự đoán
                </a>
              </li>
              <li>
                <a href="#schedule" className="text-gray-400 hover:text-white transition-colors">
                  Lịch thi đấu
                </a>
              </li>
              <li>
                <a href="#performance" className="text-gray-400 hover:text-white transition-colors">
                  Thành tích
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Giải đấu</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">World Cup</li>
              <li className="text-gray-400">Premier League</li>
              <li className="text-gray-400">Champions League</li>
              <li className="text-gray-400">La Liga</li>
              <li className="text-gray-400">Serie A</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400">
                <Send className="w-5 h-5 text-blue-400" />
                <span>Telegram: @soikeopro</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="w-5 h-5 text-green-400" />
                <span>support@soikeopro.com</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span>Hotline: 1900 xxxx</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; 2026 Soi Kèo Pro. Bản quyền thuộc về chúng tôi.
            </p>

            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Điều khoản sử dụng
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Chính sách bảo mật
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Liên hệ
              </a>
            </div>
          </div>

          <div className="mt-6 text-center text-gray-500 text-xs">
            <p>Cảnh báo: Cá cược có thể gây nghiện. Chơi có trách nhiệm. Người chơi phải từ 18 tuổi trở lên.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
