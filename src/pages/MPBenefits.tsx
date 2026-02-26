import React from 'react';
import {
    Search,
    Heart,
    ShieldCheck,
    PenTool,
    BarChart3,
    MessageSquare,
    Sparkles,
    LayoutDashboard,
    Mail
} from 'lucide-react';

export default function MPBenefits() {
    const benefits = [
        {
            title: "Parental Care",
            desc: "We provide proper parental care to your moral child on your behalf, covering study and all life aspects.",
            icon: ShieldCheck,
            color: "text-blue-600",
            bgColor: "bg-blue-50"
        },
        {
            title: "Hand Written Letters",
            desc: "Receive scanned copies of hand-written letters from your child every two months, reflecting their gratitude.",
            icon: PenTool,
            color: "text-indigo-600",
            bgColor: "bg-indigo-50"
        },
        {
            title: "Progress Reports",
            desc: "Get detailed progress reports and examination result cards from campus guardians every session.",
            icon: BarChart3,
            color: "text-sky-600",
            bgColor: "bg-sky-50"
        },
        {
            title: "Correspondence",
            desc: "Maintain regular contact via letters, phone, or visits to build a cordial relationship with your child.",
            icon: MessageSquare,
            color: "text-cyan-600",
            bgColor: "bg-cyan-50"
        },
        {
            title: "Future Rewards",
            desc: "Build a spiritual relationship and a 'trusty of love' that serves as a great asset for the future.",
            icon: Sparkles,
            color: "text-violet-600",
            bgColor: "bg-violet-50"
        },
        {
            title: "Sponsorship Webpage",
            desc: "Access MPSoft to view progress notes, health updates, photos, and manage your payment status.",
            icon: LayoutDashboard,
            color: "text-blue-700",
            bgColor: "bg-blue-100/50"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-10">
                {/* Hero Section */}
                <section className="mb-10">
                    <div className="max-w-4xl">
                        <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight text-slate-900 leading-[1.1]">
                            Benefit For <br />
                            <span className="text-[#0096c7]">Moral Parent</span>
                        </h1>
                        <p className="text-slate-500 mb-6 leading-relaxed max-w-2xl">
                            Moral Parenting is a humanitarian work; a divine feeling of caring for a child of nature. Join us in this spiritual journey of unconditional love and responsibility.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="cursor-pointer px-8 py-4 font-bold bg-secondary text-white rounded-2xl transition-all hover:bg-[#2382c2] hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-slate-200">
                                Become a Parent
                            </button>
                            <button className="cursor-pointer px-8 py-4 font-bold bg-white text-secondary border-2 border-blue-50 rounded-2xl transition-all hover:bg-blue-50 shadow-sm">
                                Our Impact
                            </button>
                        </div>
                    </div>
                </section>

                {/* Benefits Grid */}
                <section className="mb-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((benefit, i) => (
                            <div
                                key={i}
                                className="p-10 bg-white border border-slate-100 rounded-[32px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                            >
                                {/* Icon + Title in one row */}
                                <div className="flex items-center gap-4 mb-6">
                                    <span className="bg-secondary text-white w-11 h-11 flex items-center justify-center rounded-2xl transition-transform group-hover:scale-110 duration-300">
                                        <benefit.icon size={22} />
                                    </span>
                                    <h3 className="text-2xl font-black text-slate-800">
                                        {benefit.title}
                                    </h3>
                                </div>
                                {/* Description */}
                                <p className="text-slate-500 leading-relaxed text-lg">
                                    {benefit.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Philosophy Section */}
                <section>
                    <div className="p-12 md:p-20 bg-gradient-to-br from-[#3498db] to-[#0072bdcc] text-white rounded-[48px] shadow-2xl relative overflow-hidden">
                        <div className="absolute -bottom-20 -right-20 p-12 opacity-10">
                            <Sparkles size={400} />
                        </div>
                        <div className="relative z-10 max-w-3xl">
                            <h2 className="text-4xl md:text-5xl font-black mb-3 leading-tight">
                                Trusty of Love is Forever
                            </h2>
                            <p className="lg:text-xl text-blue-50 mb-12 leading-relaxed">
                                We believe that providing cordial support to a needy child helps them become well-established. This spiritual relationship is a great asset; while we may not need money, the trusty of love is eternal.
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                                <div>
                                    <div className="lg:text-4xl text-2xl font-black mb-1">MPSoft</div>
                                    <div className="text-sm uppercase tracking-widest text-blue-200">Portal Access</div>
                                </div>
                                <div>
                                    <div className="lg:text-4xl text-2xl font-black mb-1">2 Months</div>
                                    <div className="text-sm uppercase tracking-widest text-blue-200">Update Cycle</div>
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <div className="lg:text-4xl text-2xl font-black mb-1">100%</div>
                                    <div className="text-sm uppercase tracking-widest text-blue-200">Spiritual Return</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
