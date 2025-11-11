import { Button } from '../ui/Button';
import { CheckCircle, ArrowRight } from 'lucide-react';

export function LearningPaths() {
  const paths = [
    {
      title: 'Beginner Path',
      subtitle: 'Perfect for newcomers',
      price: '$199',
      period: '/3 months',
      features: [
        'Trading Fundamentals Course',
        'Market Analysis Basics',
        'Risk Management 101',
        'Paper Trading Access',
        'Community Forum Access',
        'Weekly Live Q&A Sessions',
      ],
      highlighted: false,
    },
    {
      title: 'Professional Path',
      subtitle: 'Most popular choice',
      price: '$399',
      period: '/6 months',
      features: [
        'Everything in Beginner Path',
        'Advanced Technical Analysis',
        'Options Trading Masterclass',
        'Personal Trading Mentor',
        'Real-time Trade Alerts',
        'Private Discord Community',
        'Certification upon completion',
        'Lifetime Course Access',
      ],
      highlighted: true,
    },
    {
      title: 'Elite Trader Path',
      subtitle: 'For serious traders',
      price: '$799',
      period: '/12 months',
      features: [
        'Everything in Professional Path',
        'One-on-one Coaching Sessions',
        'Custom Trading Strategy Development',
        'Advanced Portfolio Management',
        'Algorithmic Trading Basics',
        'Priority Support 24/7',
        'Exclusive Masterclass Access',
        'Annual Trading Summit Ticket',
      ],
      highlighted: false,
    },
  ];

  return (
    <div className="py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="inline-block bg-green-950 border border-green-800 text-green-400 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full mb-4 sm:mb-6 text-sm sm:text-base md:text-lg">
            Learning Paths
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-4 sm:mb-6 text-white px-4">
            Choose Your Path to Success
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-400 max-w-3xl mx-auto px-4">
            Structured learning paths designed to take you from beginner to professional trader.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12 max-w-7xl mx-auto">
          {paths.map((path, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 sm:p-10 md:p-12 ${
                path.highlighted
                  ? 'bg-gradient-to-br from-green-600 to-emerald-600 text-white sm:scale-105 shadow-2xl shadow-green-900/50 border-2 border-green-500'
                  : 'bg-gray-900 border border-gray-800'
              } transition-all duration-300 hover:shadow-xl ${!path.highlighted && 'hover:border-green-800'}`}
            >
              {path.highlighted && (
                <div className="inline-block bg-black/30 backdrop-blur text-white px-4 sm:px-5 py-1.5 rounded-full text-sm sm:text-base md:text-lg mb-4 sm:mb-6">
                  Most Popular
                </div>
              )}
              
              <h3 className={`text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4 ${path.highlighted ? 'text-white' : 'text-white'}`}>
                {path.title}
              </h3>
              <p className={`text-base sm:text-lg md:text-xl mb-6 sm:mb-8 ${path.highlighted ? 'text-green-100' : 'text-gray-400'}`}>
                {path.subtitle}
              </p>

              <div className="mb-8 sm:mb-10">
                <span className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl ${path.highlighted ? 'text-white' : 'text-white'}`}>{path.price}</span>
                <span className={`text-lg sm:text-xl md:text-2xl ${path.highlighted ? 'text-green-100' : 'text-gray-400'}`}>
                  {path.period}
                </span>
              </div>

              <Button
                className={`w-full mb-8 sm:mb-10 ${
                  path.highlighted
                    ? 'bg-black text-green-400 hover:bg-gray-900'
                    : 'bg-green-600 text-black hover:bg-green-700'
                }`}
                size="lg"
              >
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>

              <div className="space-y-4 sm:space-y-5 md:space-y-6">
                {path.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3 sm:gap-4">
                    <CheckCircle
                      className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 flex-shrink-0 mt-1 ${
                        path.highlighted ? 'text-green-200' : 'text-green-500'
                      }`}
                    />
                    <span className={`text-sm sm:text-base md:text-lg lg:text-xl ${path.highlighted ? 'text-green-50' : 'text-gray-300'} leading-relaxed`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-10 md:mt-12 px-4">
          <p className="text-sm sm:text-base text-gray-400">
            Not sure which path is right for you?{' '}
            <a href="#" className="text-green-500 hover:underline">
              Take our quiz
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

