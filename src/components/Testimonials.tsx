import { useEffect, useState } from 'react';
import { supabase, type Testimonial } from '../lib/supabase';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  async function fetchTestimonials() {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(6);

      if (error) throw error;
      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return null;
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">ĐÁNH GIÁ TỪ NGƯỜI CHƠI</h2>
          <p className="text-gray-600 text-lg">Hơn 1000+ thành viên hài lòng</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-green-200"
            >
              <Quote className="w-10 h-10 text-green-600 mb-4" />

              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">
                "{testimonial.comment}"
              </p>

              <div className="flex items-center space-x-3 pt-4 border-t border-green-300">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.user_name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.user_name}</div>
                  <div className="text-sm text-gray-600">Thành viên VIP</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-block bg-yellow-100 border-2 border-yellow-400 rounded-lg px-8 py-4">
            <p className="text-gray-800 font-semibold text-lg">
              Bạn muốn trở thành người tiếp theo chia sẻ thành công?
            </p>
            <button className="mt-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105 shadow-md">
              Tham gia ngay hôm nay
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
