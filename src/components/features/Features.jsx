import { Monitor, Users, TrendingUp, Shield, Clock, Award } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Monitor,
      title: 'Live Trading Sessions',
      description: 'Watch expert traders in action with real-time market analysis and trade execution.',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Join a thriving community of traders sharing strategies and supporting each other.',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
    {
      icon: TrendingUp,
      title: 'Practice Simulator',
      description: 'Test your strategies with our advanced paper trading simulator before risking real money.',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Master the art of protecting your capital with proven risk management techniques.',
      color: 'text-red-400',
      bgColor: 'bg-red-950',
    },
    {
      icon: Clock,
      title: 'Learn at Your Pace',
      description: 'Access all course materials 24/7 and learn on your own schedule.',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
    {
      icon: Award,
      title: 'Certification',
      description: 'Earn recognized certifications upon completion of each course level.',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
  ];

  return (
    <div id="features" className="py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="inline-block bg-green-950 border border-green-800 text-green-400 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full mb-4 sm:mb-6 text-sm sm:text-base md:text-lg">
            Why Choose Us
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-4 sm:mb-6 text-white px-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-400 max-w-3xl mx-auto px-4">
            Our comprehensive platform provides all the tools and resources you need to become a successful trader.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 p-8 sm:p-10 md:p-12 rounded-2xl hover:border-green-800 hover:shadow-xl hover:shadow-green-900/20 transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-xl ${feature.bgColor} border border-opacity-50 ${feature.color === 'text-green-400' ? 'border-green-800' : 'border-red-800'} mb-6 sm:mb-8`}>
                  <Icon className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 ${feature.color}`} />
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4 text-white">{feature.title}</h3>
                <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

