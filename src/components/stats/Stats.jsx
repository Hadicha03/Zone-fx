import { TrendingUp, Users, Award, BookOpen } from 'lucide-react';

export function Stats() {
  const stats = [
    {
      icon: Users,
      value: '50,000+',
      label: 'Active Students',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
    {
      icon: BookOpen,
      value: '200+',
      label: 'Expert Courses',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
    {
      icon: Award,
      value: '98%',
      label: 'Success Rate',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
    {
      icon: TrendingUp,
      value: '$2.5M+',
      label: 'Student Earnings',
      color: 'text-green-400',
      bgColor: 'bg-green-950',
    },
  ];

  return (
    <div className="py-16 bg-gray-950 border-y border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${stat.bgColor} border border-green-800 mb-4`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-3xl md:text-4xl mb-2 text-white">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

