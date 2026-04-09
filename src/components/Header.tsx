import { useState } from 'react';
import { Trophy, X, Menu } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="w-8 h-8" />
            <span className="text-2xl font-bold">Soi Kèo Pro</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-green-200 transition-colors duration-300 font-medium">
              Trang chủ
            </a>
            <a href="#predictions" className="hover:text-green-200 transition-colors duration-300 font-medium">
              Dự đoán
            </a>
            <a href="#schedule" className="hover:text-green-200 transition-colors duration-300 font-medium">
              Lịch thi đấu
            </a>
            <a href="#performance" className="hover:text-green-200 transition-colors duration-300 font-medium">
              Thành tích
            </a>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-6 py-2 rounded-lg font-bold transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
              Đăng ký VIP
            </button>
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-4 animate-slide-up">
            <a
              href="#home"
              className="block hover:text-green-200 transition-colors duration-300 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Trang chủ
            </a>
            <a
              href="#predictions"
              className="block hover:text-green-200 transition-colors duration-300 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dự đoán
            </a>
            <a
              href="#schedule"
              className="block hover:text-green-200 transition-colors duration-300 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Lịch thi đấu
            </a>
            <a
              href="#performance"
              className="block hover:text-green-200 transition-colors duration-300 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Thành tích
            </a>
            <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-green-900 px-6 py-3 rounded-lg font-bold transition-all duration-300 shadow-md">
              Đăng ký VIP
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
