import { useRef } from 'react';
import { Shield, Heart, Eye, Users, Lightbulb, Scale } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const principles = [
  {
    icon: Heart,
    title: 'Foundation of Love',
    description: 'Moral Parenting is built on genuine care and compassion, creating bonds that mirror family relationships.',
  },
  {
    icon: Eye,
    title: 'Transparency First',
    description: 'Complete visibility in fund allocation and student progress. Trust through openness.',
  },
  {
    icon: Users,
    title: 'Two-Way Relationship',
    description: 'Both Moral Parents and Children benefit from mutual growth, learning, and connection.',
  },
  {
    icon: Lightbulb,
    title: 'Education as Empowerment',
    description: 'We believe education is the most powerful tool for breaking cycles of poverty.',
  },
  {
    icon: Scale,
    title: 'Equal Opportunity',
    description: 'Every deserving student, regardless of background, deserves access to quality education.',
  },
  {
    icon: Shield,
    title: 'Long-term Commitment',
    description: 'Sustainable support that continues throughout the student\'s educational journey.',
  },
];

export function Constitution() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(ref);

  return (
    <section className="py-10 bg-[#bde0fe36] dark:bg-gray-900 relative overflow-hidden">
      {/* <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
      </div> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold bg-secondary bg-clip-text text-transparent mb-4">
            Our Constitution
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            The core principles guiding Moral Parenting
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 via-amber-400 to-teal-400 transform -translate-x-1/2"></div>

          <div className="space-y-12">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative transform transition-all duration-700 ${
                    isVisible ? 'translate-x-0 opacity-100' : `${isEven ? '-translate-x-10' : 'translate-x-10'} opacity-0`
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className={`flex flex-col lg:flex-row items-center gap-8 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                    <div className="flex-1 w-full">
                      <div className={`bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                          Article {index + 1}: {principle.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                          {principle.description}
                        </p>
                      </div>
                    </div>

                    <div className="relative flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-teal-500 rounded-full blur-lg opacity-50 animate-pulse-slow"></div>
                      <div className="relative w-16 h-16 bg-gradient-to-br from-orange-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    <div className="flex-1 w-full lg:block hidden"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
