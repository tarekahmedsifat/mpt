import React from 'react';
import {
    Users,
    Heart,
    ShieldCheck,
    PenTool,
    BarChart3,
    MessageSquare,
    Sparkles,
    LayoutDashboard,
    Mail,
    GraduationCap,
    CalendarCheck,
    Banknote,
    UserCheck,
    FileSignature,
    BookOpen,
    HandHeart,
    Scale,
    AlertCircle
} from 'lucide-react';

export default function TargetStudents() {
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

    const criteria = [
        {
            label: "Academic Excellence",
            desc: "At least CGPA 4.50 (out of 5.00) in PSC/JSC/SSC/HSC or studying in a public university.",
            icon: GraduationCap
        },
        {
            label: "Regular Attendance",
            desc: "The student should be a regular student with class attendance of at least 80%.",
            icon: CalendarCheck
        },
        {
            label: "Financial Need",
            desc: "Family income below poverty line (Tk 150 or USD 2 per day).",
            icon: Banknote
        },
        {
            label: "Moral Selection",
            desc: "The student should be chosen by a Moral Parent for sponsorship.",
            icon: UserCheck
        },
        {
            label: "Formal Agreement",
            desc: "Agreement with 4 key points of the Commitment form by student and guardian.",
            icon: FileSignature
        }
    ];

    const commitments = [
        { text: "Use the scholarship only for study purpose.", icon: BookOpen },
        { text: "In future, the student would be the Moral Parent of (at least) two students.", icon: Users },
        { text: "Always try to contribute for the welfare of the society and mankind.", icon: HandHeart },
        { text: "Must not involve in any unlawful activity (Terrorism, Militancy, Drug etc).", icon: Scale }
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 pt-10 pb-5">
                {/* Hero Section */}
                <section className="mb-15">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h1 className="lg:text-7xl text-6xl font-black mb-8 tracking-tight text-slate-900 leading-[1.1]">
                                Target
                                <span className="text-secondary"> Students</span>
                            </h1>
                            <p className="text-slate-500 mb-12 leading-relaxed">
                                In Bangladesh, more than 35% of children live below the poverty line. We focus on saving the lives of meritorious students who excel despite extreme financial hardship and endless effort.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button className="cursor-pointer px-8 py-4 font-bold bg-primary text-white rounded-2xl transition-all hover:bg-[#e16609] hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-slate-200">
                                    Become a Parent
                                </button>
                                <button className="cursor-pointer px-8 py-4 font-bold bg-white text-secondary border-2 border-blue-100 rounded-2xl transition-all hover:bg-blue-50 shadow-sm">
                                    Our Impact
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-blue-100 rounded-[48px] rotate-2 -z-10" />
                            <img
                                src="https://cdn.pixabay.com/photo/2015/11/30/17/05/guatemala-1070741_1280.jpg"
                                alt="Moral Child"
                                className="w-full h-auto rounded-[40px] shadow-2xl object-cover"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                    </div>
                </section>

                {/* Target Students Section */}
                <section className="mb-10">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                        {criteria.map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                    <item.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-slate-800">{item.label}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}

                        {/* Commitment Card */}
                        <div className="lg:col-span-1 bg-secondary p-8 rounded-3xl text-white shadow-xl shadow-blue-200 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div>
                                <h3 className="text-2xl font-bold mb-4">The Commitment</h3>
                                <p className="text-blue-100 text-sm mb-6">Students and guardians must agree to these 4 pillars of responsibility.</p>
                            </div>
                            <div className="space-y-4">
                                {commitments.map((c, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="mt-1 bg-white/20 p-1 rounded">
                                            <c.icon size={14} />
                                        </div>
                                        <span className="text-xs font-medium leading-tight">{c.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl flex items-center gap-4 max-w-2xl mx-auto">
                        <AlertCircle className="text-amber-500 shrink-0" size={24} />
                        <p className="text-sm text-amber-800 font-medium italic">
                            "If any one of the above points is violated, the scholarship will be cancelled immediately."
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}
