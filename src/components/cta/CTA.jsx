import { Button } from '../ui/Button';
import { ArrowRight, CheckCircle, Play } from 'lucide-react';

export function CTA() {
  const benefits = [
    'Start learning immediately',
    '30-day money-back guarantee',
    'Lifetime access to all materials',
    'Join exclusive trading community',
  ];

  return (
    <div className="py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-6xl">
        <div className="max-w-5xl mx-auto text-center text-white bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl sm:rounded-3xl p-8 sm:p-12 md:p-16 lg:p-20 border border-green-500">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl mb-6 sm:mb-8 px-2">
            Ready to Transform Your Trading Career?
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-green-100 mb-10 sm:mb-12 md:mb-16 max-w-3xl mx-auto px-2">
            Join our community of students who are building their financial freedom through smart trading education.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-10 sm:mb-12 md:mb-16 max-w-3xl mx-auto text-left">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 sm:gap-4">
                <CheckCircle className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-green-200 flex-shrink-0" />
                <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-green-50">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8">
            <Button
              size="lg"
              className="bg-black text-green-400 hover:bg-gray-900 group w-full sm:w-auto"
            >
              Start Learning Now
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-black text-black hover:bg-black/20 w-full sm:w-auto"
            >
              <Play className="mr-2 w-4 h-4" />
              Schedule a Demo
            </Button>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-green-100 px-2">
            Special offer: Get 20% off your first course with code{' '}
            <span className="bg-black/30 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded border border-green-400/30 inline-block mt-2 sm:mt-0 text-base sm:text-lg md:text-xl">ZONE2025</span>
          </p>
        </div>
      </div>
    </div>
  );
}

