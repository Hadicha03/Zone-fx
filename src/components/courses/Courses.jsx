import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Clock, Users, Star, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function Courses() {
  const courses = [
    {
      title: 'Stock Trading Fundamentals',
      description: 'Master the basics of stock market trading with comprehensive lessons on market analysis, chart reading, and trading psychology.',
      image: 'https://images.unsplash.com/photo-1560221328-12fe60f83ab8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9jayUyMG1hcmtldCUyMHRyYWRpbmclMjBjaGFydHN8ZW58MXx8fHwxNzYyNzg1Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      level: 'Beginner',
      duration: '8 weeks',
      students: '12,543',
      rating: '4.9',
      price: '$99',
      category: 'Stocks',
    },
    {
      title: 'Advanced Technical Analysis',
      description: 'Deep dive into advanced chart patterns, indicators, and technical analysis strategies used by professional traders.',
      image: 'https://images.unsplash.com/photo-1723987251277-18fc0a1effd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhbmFseXNpcyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjI4MDE1NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      level: 'Advanced',
      duration: '10 weeks',
      students: '8,921',
      rating: '4.8',
      price: '$149',
      category: 'Technical',
    },
    {
      title: 'Cryptocurrency Trading',
      description: 'Learn to trade Bitcoin, Ethereum, and altcoins. Understand blockchain technology and crypto market dynamics.',
      image: 'https://images.unsplash.com/photo-1668092547528-62bdec358652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGVkdWNhdGlvbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc2MjgwMTU2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      level: 'Intermediate',
      duration: '6 weeks',
      students: '15,234',
      rating: '4.9',
      price: '$129',
      category: 'Crypto',
    },
  ];

  return (
    <div id="courses" className="py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="inline-block bg-green-950 border border-green-800 text-green-400 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full mb-4 sm:mb-6 text-sm sm:text-base md:text-lg">
            Popular Courses
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-4 sm:mb-6 text-white px-4">
            Start Your Trading Journey
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-400 max-w-3xl mx-auto px-4">
            Choose from our most popular courses designed by industry experts with years of trading experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-green-800 hover:shadow-2xl hover:shadow-green-900/20 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden h-48 sm:h-56 md:h-64">
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 sm:top-5 left-4 sm:left-5">
                  <Badge className="bg-gray-900 border border-green-800 text-green-400 text-sm sm:text-base">{course.category}</Badge>
                </div>
                <div className="absolute top-4 sm:top-5 right-4 sm:right-5">
                  <Badge className="bg-green-600 text-black text-sm sm:text-base">{course.level}</Badge>
                </div>
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                <h3 className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4 text-white">{course.title}</h3>
                <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 sm:mb-8 line-clamp-2 sm:line-clamp-none leading-relaxed">{course.description}</p>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-5 mb-6 sm:mb-8 text-sm sm:text-base md:text-lg text-gray-400">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    <span className="hidden sm:inline">{course.students}</span>
                    <span className="sm:hidden">{course.students.split(',')[0]}K+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 fill-green-400 text-green-400" />
                    <span className="text-green-400">{course.rating}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
                  <div>
                    <span className="text-3xl sm:text-4xl md:text-5xl text-white">{course.price}</span>
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700 text-black group/btn w-full sm:w-auto">
                    Enroll Now
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 sm:mt-12 md:mt-16 lg:mt-20">
          <Button variant="outline" size="lg" className="border-green-600 text-green-500 hover:bg-green-950 group w-full sm:w-auto">
            View All Courses
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
}

