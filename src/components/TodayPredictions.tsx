import { useEffect, useState } from 'react';
import { supabase, type Match } from '../lib/supabase';
import { Flame, TrendingUp, Clock } from 'lucide-react';

export default function TodayPredictions() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedMatches();
  }, []);

  async function fetchFeaturedMatches() {
    try {
      const { data, error } = await supabase
        .from('matches')
        .select('*')
        .eq('is_featured', true)
        .order('match_date', { ascending: true })
        .limit(3);

      if (error) throw error;
      setMatches(data || []);
    } catch (error) {
      console.error('Error fetching matches:', error);
      setMatches([]);
    } finally {
      setLoading(false);
    }
  }

  function formatMatchTime(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  }

  if (loading) {
    return (
      <section id="predictions" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Flame className="w-8 h-8 text-orange-500" />
              <h2 className="text-4xl font-bold text-gray-900">KÈO HOT HÔM NAY</h2>
              <Flame className="w-8 h-8 text-orange-500" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-green-100 animate-pulse">
                <div className="bg-gray-300 h-32"></div>
                <div className="p-6 space-y-4">
                  <div className="h-20 bg-gray-200 rounded-lg"></div>
                  <div className="h-20 bg-gray-200 rounded-lg"></div>
                  <div className="h-20 bg-gray-200 rounded-lg"></div>
                  <div className="h-12 bg-gray-200 rounded-lg"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="predictions" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Flame className="w-8 h-8 text-orange-500" />
            <h2 className="text-4xl font-bold text-gray-900">KÈO HOT HÔM NAY</h2>
            <Flame className="w-8 h-8 text-orange-500" />
          </div>
          <p className="text-gray-600 text-lg">Cập nhật mới nhất từ chuyên gia</p>
        </div>

        {matches.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Chưa có kèo nào được cập nhật hôm nay</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {matches.map((match, index) => (
            <div
              key={match.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-2 border-green-100 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
                    {match.competition}
                  </span>
                  <div className="flex items-center space-x-1 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{formatMatchTime(match.match_date)}</span>
                  </div>
                </div>

                <div className="text-center py-4">
                  <div className="text-2xl font-bold mb-2">
                    {match.home_team} vs {match.away_team}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-600">
                  <div className="flex items-start space-x-2">
                    <TrendingUp className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-2">Kèo châu Á:</div>
                      <div className="text-green-700 font-bold text-lg">{match.asian_handicap}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-600">
                  <div className="flex items-start space-x-2">
                    <TrendingUp className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-2">Tài xỉu:</div>
                      <div className="text-blue-700 font-bold text-lg">{match.over_under}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-600">
                  <div className="font-semibold text-gray-900 mb-2">Dự đoán tỷ số:</div>
                  <div className="text-yellow-700 font-bold text-2xl text-center">
                    {match.predicted_score}
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 rounded-lg font-bold transition-all transform hover:scale-105 shadow-md">
                  Xem phân tích chi tiết
                </button>
              </div>
            </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
