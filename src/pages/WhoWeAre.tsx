import { useRef } from 'react';
import { Heart, Users, Lightbulb, TrendingUp } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const journeySteps = [
    {
        icon: Heart,
        title: 'Connection',
        description: 'A Moral Parent commits to supporting a Moral Child, creating a bond that transcends financial assistance.',
    },
    {
        icon: Users,
        title: 'Relationship',
        description: 'Regular communication builds trust, understanding, and a genuine family-like connection.',
    },
    {
        icon: Lightbulb,
        title: 'Education',
        description: 'Financial support enables uninterrupted learning, while guidance nurtures personal growth.',
    },
    {
        icon: TrendingUp,
        title: 'Transformation',
        description: 'Lives are changed as education opens doors to opportunities and brighter futures.',
    },
];

export function WhoWeAre() {
    const ref = useRef<HTMLDivElement>(null);
    const isVisible = useScrollAnimation(ref);

    return (
        <section id="what-why" className="bg-gray-100 overflow-hidden">
            <div className="py-4 inset-0 opacity-10">
                {/* <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-400 rounded-full blur-3xl"></div> */}
                {/* <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div> */}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-5xl font-bold bg-secondary bg-clip-text text-transparent mb-6">
                        What & Why
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Moral Parenting redefines the relationship between benefactor and beneficiary.
                        We believe in creating lasting bonds that nurture growth, inspire hope, and
                        transform lives through education and genuine human connection.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    <div
                        className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                            }`}
                    >
                        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl">
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                                What is Moral Parenting?
                            </h3>
                            {/* <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                Moral Parenting is more than a scholarship program. It is a commitment to building
                a family based on moral values, where <span className="text-orange-500 font-semibold">Moral Parents</span> provide
                not just financial support, but also guidance, care, and emotional support to their <span className="text-teal-500 font-semibold">Moral Children</span>.
              </p> */}
                            {/* <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                This relationship mirrors the love and responsibility of biological family ties,
                creating a global network of support that transcends geographical and cultural boundaries.
              </p> */}
                            <p>
                                <span className="text-orange-500 font-semibold">Moral Parenting</span> is a spiritual family that supports talented children who face financial hardship, lack of guidance, or difficult circumstances such as orphanhood or disability. It operates as a close-knit family with Moral Parents providing scholarships, Campus Guardians mentoring and supervising the children, and Moral Children growing academically, morally, and socially. All activities are managed transparently through MPSoft, ensuring accountability and personal communication, while programs like educational courses, self-reliance projects, free medical services, and the 100 Book Reading Festival foster holistic development.
                            </p>
                        </div>
                    </div>
                    <div
                        className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                            }`}
                    >
                        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl">
                            <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-6">
                                Why Moral Parenting?
                            </h3>
                            {/* <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                Traditional charity often creates a one-way relationship. Moral Parenting builds
                a two-way bond where both parties grow together. The Moral Parent gains the joy
                of making a tangible difference, while the Moral Child receives not just financial
                aid, but also mentorship and belonging.
              </p> */}
                            {/* <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                This approach ensures sustainable impact, as students feel valued, supported,
                and motivated to excel in their studies and life.
              </p> */}
                            <p>
                                <span className="text-teal-500 font-semibold">Moral Parenting</span> exists to help talented children achieve their potential despite financial and social barriers. Rather than simple charity, it focuses on raising morally upright, self-reliant individuals who can positively impact their communities. By nurturing children with guidance, education, and personal care, the family creates a generation capable of leadership and social responsibility, ultimately contributing to the vision of a “moral society” where empowered individuals support others and inspire collective growth.
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                This approach ensures sustainable impact, as students feel valued, supported,
                                and motivated to excel in their studies and life.
                            </p>
                        </div>
                    </div>
                </div>


            </div>
            <div className="mt-10 bg-gray-200 px-8 py-10">
                <div className="text-center mb-10">
                    <h2 className="pb-5 lg:text-5xl text-4xl font-bold bg-[#01497ca3] bg-clip-text text-transparent">
                        The Moral Support Journey
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Moral Parenting redefines the relationship between benefactor and beneficiary.
                        We believe in creating lasting bonds that nurture growth, inspire hope, and
                        transform lives through education and genuine human connection.
                    </p>
                </div>
                <div className="relative">
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-[#01497c59] transform -translate-y-1/2"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {journeySteps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div
                                    key={step.title}
                                    className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                        }`}
                                    style={{ transitionDelay: `${index * 200 + 500}ms` }}
                                >
                                    <div className="relative">
                                        <div className=" bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                                            <div className="flex justify-center mb-4">
                                                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-teal-500 rounded-full flex items-center justify-center relative z-10">
                                                    <Icon className="w-8 h-8 text-white" />
                                                </div>
                                            </div>
                                            <h4 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-3">
                                                {step.title}
                                            </h4>
                                            <p className="text-gray-600 dark:text-gray-400 text-center leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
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
