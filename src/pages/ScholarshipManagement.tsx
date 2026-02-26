/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
    Search,
    Heart,
    ShieldCheck,
    Banknote,
    Calendar,
    ArrowRightLeft,
    UserPlus,
    FileUp,
    Gift,
    CheckCircle2,
    Mail,
    Globe,
    ArrowRight,
    Clock,
    Fingerprint,
    Lock
} from 'lucide-react';
import { motion } from 'motion/react';

export default function ScholarshipManagement() {
    const procedures = [
        {
            step: "01",
            title: "Deposit Scholarship",
            desc: "Scholarship is deposited in the bank account of the Moral Parenting Trust yearly or half-yearly by the Moral Parent.",
            icon: Banknote,
            color: "text-emerald-600",
            bgColor: "bg-emerald-50"
        },
        {
            step: "02",
            title: "Distribution Cycle",
            desc: "Scholarships are distributed every two months together to ensure consistent support for the students.",
            icon: Calendar,
            color: "text-teal-600",
            bgColor: "bg-teal-50"
        },
        {
            step: "03",
            title: "Internal Transfer",
            desc: "Funds are sent to the corresponding campus guardian on the last day of the first month of the cycle.",
            icon: ArrowRightLeft,
            color: "text-cyan-600",
            bgColor: "bg-cyan-50"
        },
        {
            step: "04",
            title: "Final Distribution",
            desc: "The campus guardian distributes the scholarship to the Moral Child by the 1st week of the second month.",
            icon: UserPlus,
            color: "text-blue-600",
            bgColor: "bg-blue-50"
        },
        {
            step: "05",
            title: "Acknowledgment",
            desc: "The child writes a letter; a scanned copy is uploaded to MPSoft by the 10th of the second month.",
            icon: FileUp,
            color: "text-indigo-600",
            bgColor: "bg-indigo-50"
        },
        {
            step: "06",
            title: "Extra Support",
            desc: "Beside the scholarship, Moral Parents may send gifts or extra money to their Moral Child if they wish.",
            icon: Gift,
            color: "text-violet-600",
            bgColor: "bg-violet-50"
        }
    ];

    return (
        <div className="bg-[#bde0fe42] min-h-screen text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
            <main>
                {/* Hero Section */}
                <section className="relative pt-10 pb-12 px-6 overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
                        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-200 rounded-full blur-[120px]" />
                        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-200 rounded-full blur-[120px]" />
                    </div>

                    <div className="max-w-5xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-8"
                        >
                            <ShieldCheck size={14} />
                            100% Transparent Account System
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tight leading-[0.9]"
                        >
                            Straight Forward <br />
                            <span className="text-emerald-600 italic font-light">Management.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
                        >
                            Not a single Paisa is expended without the consent of the scholarship provider. Our process is built on absolute trust and verifiable steps.
                        </motion.p>
                    </div>
                </section>

                {/* Procedure Grid */}
                <section id="procedure" className="max-w-7xl mx-auto px-6 pb-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {procedures.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative p-10 bg-white border border-slate-100 rounded-[40px] shadow-sm hover:shadow-2xl hover:shadow-emerald-100/50 transition-all duration-500"
                            >
                                {/* Step number */}
                                <div className="absolute top-5 right-8 text-4xl font-black text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    {item.step}
                                </div>

                                {/* Icon + Title row */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="bg-secondary text-white w-12 h-12 flex items-center justify-center rounded-[18px] shadow-inner transition-transform group-hover:scale-110 duration-500">
                                        <item.icon size={24} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                                        {item.title}
                                    </h3>
                                </div>
                                {/* Description */}
                                <p className="text-slate-500 leading-relaxed font-medium">
                                    {item.desc}
                                </p>
                                {/* Learn more */}
                                <div className="mt-8 pt-8 border-t border-slate-50 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-emerald-600 transition-colors">
                                    Learn More <ArrowRight size={12} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Transparency Feature */}
                <section id="transparency" className="max-w-7xl mx-auto px-6 pb-8">
                    <div className="bg-[#023658] rounded-[60px] p-12 md:p-24 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-600/10 skew-x-12 translate-x-1/4" />

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div>
                                <h2 className="lg:text-5xl md:text-4xl text-3xl md:text-6xl font-black mb-4 leading-[1.1]">
                                    The Transparency <br />
                                    <span className="text-emerald-400">Guarantee.</span>
                                </h2>
                                <p className="lg:text-xl text-slate-400 mb-6 leading-relaxed">
                                    We follow a strict bi-monthly cycle that ensures every dollar reaches the student. From bank deposits to hand-written letters, every step is documented in MPSoft.
                                </p>

                                <div className="space-y-6">
                                    {[
                                        { label: "Audit Ready", icon: CheckCircle2 },
                                        { label: "Parental Consent Required", icon: CheckCircle2 },
                                        { label: "Bi-Monthly Reporting", icon: CheckCircle2 }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4">
                                            <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                                                <item.icon size={14} />
                                            </div>
                                            <span className="font-bold text-sm tracking-wide">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white/5 backdrop-blur-sm p-8 rounded-[32px] border border-white/10">
                                    <div className="lg:text-4xl text-2xl font-black text-emerald-400 mb-2">100%</div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Transparency</div>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm p-8 rounded-[32px] border border-white/10 lg:mt-8">
                                    <div className="lg:text-4xl text-2xl font-black text-emerald-400 mb-2">24/7</div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">MPSoft Access</div>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm p-8 rounded-[32px] border border-white/10">
                                    <div className="lg:text-4xl text-2xl font-black text-emerald-400 mb-2">0%</div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Hidden Fees</div>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm p-8 rounded-[32px] border border-white/10 lg:mt-8">
                                    <div className="lg:text-4xl text-2xl font-black text-emerald-400 mb-2">Bi-M</div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Cycle Basis</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="max-w-3xl mx-auto px-6 pb-10 text-center">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-10">
                        <Heart size={40} fill="currentColor" />
                    </div>
                    <h2 className="text-4xl font-black text-slate-900 mb-6">Ready to make an impact?</h2>
                    <p className="text-lg text-slate-500 mb-12">
                        Join our network of Moral Parents and experience the joy of transparent, direct humanitarian support.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button className="cursor-pointer px-10 py-5 bg-emerald-600 text-white rounded-[24px] font-black text-sm hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-200">
                            START SPONSORSHIP
                        </button>
                        <button className="cursor-pointer px-10 py-5 bg-white text-slate-900 border-2 border-slate-100 rounded-[24px] font-black text-sm hover:bg-slate-50 transition-all">
                            VIEW AUDIT REPORTS
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}
