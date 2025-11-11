import { Star, Quote } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Full-Time Trader',
      image: 'https://images.unsplash.com/photo-1573166953836-06864dc70a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWNjZXNzZnVsJTIwYnVzaW5lc3MlMjBwZXJzb258ZW58MXx8fHwxNzYyNjk0NDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: 'TradeMaster Academy completely transformed my trading career. I went from losing money consistently to having a 78% win rate. The mentorship and community support are invaluable.',
      rating: 5,
      profit: '+$125K in 6 months',
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer & Part-Time Trader',
      image: 'https://images.unsplash.com/photo-1573166953836-06864dc70a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWNjZXNzZnVsJTIwYnVzaW5lc3MlMjBwZXJzb258ZW58MXx8fHwxNzYyNjk0NDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: 'The structured learning path made it easy to learn while working full-time. The paper trading simulator helped me practice without risk. Now I confidently trade options alongside my day job.',
      rating: 5,
      profit: '+$45K side income',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Crypto Trader',
      image: 'https://images.unsplash.com/photo-1573166953836-06864dc70a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWNjZXNzZnVsJTIwYnVzaW5lc3MlMjBwZXJzb258ZW58MXx8fHwxNzYyNjk0NDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: 'Best investment I ever made! The crypto trading course gave me a clear edge in the market. The instructors are actual traders, not just teachers. Real strategies that work.',
      rating: 5,
      profit: '+320% portfolio growth',
    },
  ];

  return (
    <div id="testimonials" className="py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="inline-block bg-green-950 border border-green-800 text-green-400 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full mb-4 sm:mb-6 text-sm sm:text-base md:text-lg">
            Success Stories
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-4 sm:mb-6 text-white px-4">
            Real Results from Real Students
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-400 max-w-3xl mx-auto px-4">
            Join thousands of successful traders who transformed their financial future with our courses.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-8 sm:p-10 md:p-12 hover:border-green-800 hover:shadow-xl hover:shadow-green-900/20 transition-all duration-300"
            >
              <Quote className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-green-500 mb-6 sm:mb-8" />
              
              <div className="flex gap-2 mb-6 sm:mb-8">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 fill-green-400 text-green-400" />
                ))}
              </div>

              <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed">{testimonial.content}</p>

              <div className="bg-green-950 border border-green-800 rounded-lg p-4 sm:p-5 mb-6 sm:mb-8">
                <div className="text-green-400 text-sm sm:text-base md:text-lg mb-2">Trading Results</div>
                <div className="text-green-300 text-lg sm:text-xl md:text-2xl lg:text-3xl">{testimonial.profit}</div>
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                <ImageWithFallback
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full object-cover border-2 border-green-800"
                />
                <div>
                  <div className="text-base sm:text-lg md:text-xl text-white">{testimonial.name}</div>
                  <div className="text-sm sm:text-base md:text-lg text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 md:mt-20 lg:mt-24 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl sm:rounded-3xl p-8 sm:p-12 md:p-16 lg:p-20 text-center text-white border border-green-500">
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 px-4">
            Join Our Community of Successful Traders
          </h3>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-green-100 mb-8 sm:mb-12 max-w-3xl mx-auto px-4">
            Start your journey today and become the next success story. Our proven system helps traders achieve financial freedom through professional education.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="bg-black/30 backdrop-blur px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-8 rounded-xl border border-green-400/30">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">$2.5M+</div>
              <div className="text-green-100 text-sm sm:text-base md:text-lg mt-2">Total Student Earnings</div>
            </div>
            <div className="bg-black/30 backdrop-blur px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-8 rounded-xl border border-green-400/30">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">94%</div>
              <div className="text-green-100 text-sm sm:text-base md:text-lg mt-2">Success Rate</div>
            </div>
            <div className="bg-black/30 backdrop-blur px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-8 rounded-xl border border-green-400/30">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">4.9/5</div>
              <div className="text-green-100 text-sm sm:text-base md:text-lg mt-2">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

