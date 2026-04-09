import { useEffect, useState } from 'react';
import { supabase, type Match } from '../lib/supabase';
import { Calendar, Clock, Trophy } from 'lucide-react';

export default function MatchSchedule() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  async function fetchMatches() {
    try {
      const { data, error } = await supabase
        .from('matches')
        .select('*')
        .order('match_date', { ascending: true });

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

  function formatMatchDate(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  }

  if (loading) {
    return (
      <section id="schedule" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Calendar className="w-8 h-8 text-green-600" />
              <h2 className="text-4xl font-bold text-gray-900">LỊCH THI ĐẤU HÔM NAY</h2>
            </div>
          </div>
          <div className="max-w-5xl mx-auto space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-3 w-1/3"></div>
                <div className="h-8 bg-gray-200 rounded mb-3 w-2/3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="schedule" className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Calendar className="w-8 h-8 text-green-600" />
            <h2 className="text-4xl font-bold text-gray-900">LỊCH THI ĐẤU HÔM NAY</h2>
          </div>
          <p className="text-gray-600 text-lg">Cập nhật đầy đủ lịch thi đấu và dự đoán</p>
        </div>

        <div className="max-w-5xl mx-auto space-y-4">
          {matches.map((match, index) => (
            <div
              key={match.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-green-600 animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {match.competition}
                    </span>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      <span className="font-semibold">{formatMatchTime(match.match_date)}</span>
                      <span className="mx-2">•</span>
                      <span>{formatMatchDate(match.match_date)}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-3">
                    <div className="text-xl font-bold text-gray-900">
                      {match.home_team} <span className="text-green-600">vs</span> {match.away_team}
                    </div>
                    {match.is_featured && (
                      <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold flex items-center">
                        <Trophy className="w-3 h-3 mr-1" />
                        HOT
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    {match.asian_handicap && (
                      <div className="flex items-center">
                        <span className="text-gray-600 mr-2">Kèo châu Á:</span>
                        <span className="font-bold text-green-700">{match.asian_handicap}</span>
                      </div>
                    )}
                    {match.over_under && (
                      <div className="flex items-center">
                        <span className="text-gray-600 mr-2">Tài xỉu:</span>
                        <span className="font-bold text-blue-700">{match.over_under}</span>
                      </div>
                    )}
                    {match.predicted_score && (
                      <div className="flex items-center">
                        <span className="text-gray-600 mr-2">Dự đoán:</span>
                        <span className="font-bold text-yellow-700">{match.predicted_score}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 md:mt-0 md:ml-6">
                  <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-md whitespace-nowrap">
                    Xem chi tiết
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {matches.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Chưa có trận đấu nào được lên lịch</p>
          </div>
        )}
      </div>
    </section>
  );
}
