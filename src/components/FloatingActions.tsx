import { useState } from 'react';
import { Send, TrendingUp, X } from 'lucide-react';

export default function FloatingActions() {
  const [showUrgency, setShowUrgency] = useState(true);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
        <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center space-x-3 group">
          <Send className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-bold">
            Telegram VIP
          </span>
        </button>

        <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center space-x-3 group">
          <TrendingUp className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-bold">
            Nhận kèo miễn phí
          </span>
        </button>
      </div>

      {showUrgency && (
        <div className="fixed bottom-6 left-6 z-50 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-4 rounded-xl shadow-2xl max-w-sm animate-pulse">
          <button
            onClick={() => setShowUrgency(false)}
            className="absolute top-2 right-2 text-white hover:text-gray-200"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-3 rounded-full">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-lg mb-1">Kèo sẽ đóng sau 30 phút</div>
              <div className="text-sm text-red-100">Nhanh tay tham gia để không bỏ lỡ</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
