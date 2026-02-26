import React from 'react';
import {
    Search,
    FileText,
    Share2,
    CreditCard,
    Send,
    Eye,
    Heart
} from 'lucide-react';

export default function WorkingProcedure() {
    const workingProcedure = [
        {
            title: "Student Identification",
            desc: "We collect the information of meritorious students of poor families from different educational institutes.",
            icon: Search
        },
        {
            title: "Story Sharing",
            desc: "We share the real story of their life on our website and invite for scholarship support.",
            icon: FileText
        },
        {
            title: "Social Outreach",
            desc: "We share student information via social media to collect scholarships from people locally and abroad.",
            icon: Share2
        },
        {
            title: "Fund Collection",
            desc: "We collect scholarship money in 1-2 yearly installments from generous donors.",
            icon: CreditCard
        },
        {
            title: "Distribution",
            desc: "We distribute scholarships every two months and send account updates to the providers.",
            icon: Send
        },
        {
            title: "Monitoring",
            desc: "Local campus guardians monitor students and provide progress reports to the Moral Parents.",
            icon: Eye
        },
        {
            title: "Bond Strengthening",
            desc: "We take steps to strengthen the bond between Moral Parent and Child, motivating them to grow as Moral Humans.",
            icon: Heart
        }
    ];

    return (
        <div className="min-h-screen bg-[#0072bd12] text-gray-900 ">
            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* Hero Section */}
                <section className="mb-20">
                    <div className="max-w-3xl">
                        <h1 className="text-6xl font-bold mb-6 tracking-tight">
                            Our Working <br /> <span className="text-primary">Procedure</span>
                        </h1>
                        <p className="text-gray-500 mb-10 leading-relaxed">
                            We empower meritorious students from underprivileged backgrounds through a transparent and systematic scholarship process.
                        </p>
                        <div className="flex gap-4">
                            <button className="cursor-pointer px-6 py-3 font-medium bg-secondary text-white rounded-xl transition-all hover:bg-black/90">
                                Join as a Moral Parent
                            </button>
                            <button className="cursor-pointer px-6 py-3 font-medium bg-gray-100 text-[#006494] rounded-xl transition-all hover:bg-gray-200">
                                View Student Stories
                            </button>
                        </div>
                    </div>
                </section>

                {/* Working Procedure Grid */}
                <section className="mb-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {workingProcedure.map((step, i) => (
                            <div
                                key={i}
                                className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all group"
                            >
                                <div className="w-12 h-12 flex bg-[#006494d9] text-white items-center justify-center mb-6 rounded-2xl group-hover:bg-secondary group-hover:text-white transition-colors">
                                    <step.icon size={24} />
                                </div>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">STEP 0{i + 1}</span>
                                    <h3 className="text-xl font-bold">
                                        {step.title}
                                    </h3>
                                </div>
                                <p className="opacity-60 leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Impact Section */}
                <section className="mb-10">
                    <div className="p-12 bg-[#065a82e6] text-white rounded-[40px] shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-10">
                            <Heart size={300} />
                        </div>
                        <div className="relative z-10 max-w-2xl">
                            <h2 className="text-4xl font-bold mb-6">
                                Strengthening the Bond
                            </h2>
                            <p className="lg:text-xl text-white/60 mb-10 leading-relaxed">
                                Beside financial support, we take necessary steps to strengthen the bondage between Moral Parent and Moral Child, motivating children to grow up as Moral Humans.
                            </p>
                            <div className="flex items-center gap-8">
                                <div>
                                    <div className="text-3xl font-bold">500+</div>
                                    <div className="text-sm uppercase tracking-widest opacity-40">Students</div>
                                </div>
                                <div className="w-px h-12 bg-white/20" />
                                <div>
                                    <div className="text-3xl font-bold">100%</div>
                                    <div className="text-sm uppercase tracking-widest opacity-40">Transparency</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
