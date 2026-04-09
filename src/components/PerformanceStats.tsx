import { useEffect, useState } from 'react';
import { supabase, type PerformanceRecord } from '../lib/supabase';
import { TrendingUp, Award, DollarSign, Target } from 'lucide-react';

export default function PerformanceStats() {
  const [records, setRecords] = useState<PerformanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPerformanceRecords();
  }, []);

  async function fetchPerformanceRecords() {
    try {
      const { data, error } = await supabase
        .from('performance_records')
        .select('*')
        .order('record_date', { ascending: false })
        .limit(7);

      if (error) throw error;
      setRecords(data || []);
    } catch (error) {
      console.error('Error fetching performance records:', error);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }

  const totalWins = records.reduce((sum, record) => sum + record.wins, 0);
  const totalLosses = records.reduce((sum, record) => sum + record.losses, 0);
  const overallWinRate = totalWins + totalLosses > 0
    ? ((totalWins / (totalWins + totalLosses)) * 100).toFixed(1)
    : 0;
  const avgProfitRate = records.length > 0
    ? (records.reduce((sum, record) => sum + Number(record.profit_rate), 0) / records.length).toFixed(1)
    : 0;

  if (loading) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">THÀNH TÍCH 7 NGÀY</h2>
          <p className="text-gray-300 text-lg">Minh chứng cho chất lượng dự đoán</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-center shadow-xl transform hover:scale-105 transition-all duration-300 animate-scale-in">
            <Target className="w-12 h-12 mx-auto mb-3" />
            <div className="text-5xl font-bold mb-2">{totalWins}</div>
            <div className="text-green-100">Kèo thắng</div>
          </div>

          <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-6 text-center shadow-xl transform hover:scale-105 transition-all duration-300 animate-scale-in" style={{ animationDelay: '0.1s' }}>
            <Target className="w-12 h-12 mx-auto mb-3" />
            <div className="text-5xl font-bold mb-2">{totalLosses}</div>
            <div className="text-red-100">Kèo thua</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-center shadow-xl transform hover:scale-105 transition-all duration-300 animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <Award className="w-12 h-12 mx-auto mb-3" />
            <div className="text-5xl font-bold mb-2">{overallWinRate}%</div>
            <div className="text-yellow-100">Tỷ lệ thắng</div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-center shadow-xl transform hover:scale-105 transition-all duration-300 animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <DollarSign className="w-12 h-12 mx-auto mb-3" />
            <div className="text-5xl font-bold mb-2">+{avgProfitRate}%</div>
            <div className="text-blue-100">Lợi nhuận TB</div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold mb-6 text-center">Chi tiết theo ngày</h3>

          <div className="space-y-3">
            {records.map((record, index) => {
              const date = new Date(record.record_date);
              const dateStr = date.toLocaleDateString('vi-VN', {
                day: '2-digit',
                month: '2-digit'
              });

              return (
                <div key={record.id} className="bg-white/5 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-white/10 transition-colors gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center font-bold">
                      {dateStr}
                    </div>
                    <div className="flex space-x-6">
                      <div>
                        <span className="text-green-400 font-bold text-lg">{record.wins}</span>
                        <span className="text-gray-400 ml-1">thắng</span>
                      </div>
                      <div>
                        <span className="text-red-400 font-bold text-lg">{record.losses}</span>
                        <span className="text-gray-400 ml-1">thua</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-yellow-400 font-bold text-lg">{Number(record.win_rate).toFixed(1)}%</div>
                      <div className="text-gray-400 text-sm">Win rate</div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-bold text-lg flex items-center">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        +{Number(record.profit_rate).toFixed(1)}%
                      </div>
                      <div className="text-gray-400 text-sm">Profit</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-10">
          <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 px-10 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-xl">
            THAM GIA NGAY ĐỂ NHẬN KÈO VIP
          </button>
        </div>
      </div>
    </section>
  );
}
