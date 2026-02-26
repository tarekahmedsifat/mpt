import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, Briefcase, Heart, Star, Globe, Shield, User } from "lucide-react";

export default function Projects() {

    const categories = [
        { name: "Upcoming events", icon: Star },
        { name: "Ongoing events", icon: Globe },
        { name: "Completed events", icon: Shield }
    ];

    const membersData = [
        {
            id: 1,
            title: "পবিত্র রমজান উপলক্ষে মোরাল প্যারেন্টিং পরিবারের নিম্নোক্ত আয়োজনে আপনাকে অংশগ্রহণের আমন্ত্রণ!",
            description: "পবিত্র কুরআনের অর্থ জেনে সেই অনুযায়ী জীবন গঠনে মোরাল চিলড্রেনদের উৎসাহিত করতে এই প্রগ্রাম চালু করা হয়েছে। গত বছরের মত এবারও বিভিন্ন বিশ্ববিদ্যালয়ের আগ্রহী মোরাল চাইল্ডদের জন্য ৫০-৬০ টি (অর্থ সহ উন্নতমানের) কুরআন শরীফ কিনে পাঠানো হচ্ছে। তারা গ্রুপ করে ভাগ করে বিভিন্ন অংশ পড়বে; সুরা ভিত্তিক আলোচনা করবে এবং তা “একসাথে ইফতার” বা অন্য সময়ে অনলাইন-অফলাইনে নিজেদের মধ্যে আলোচনা করবে। ফাইনালী একদিন সকলে মিলে অনলাইনে একটি প্রতিযোগীতার আয়োজন করা হবে এবং জয়ীদের পুরস্কৃত করা হবে- এই আয়োজনে আপনি পবিত্র কুরাআন শরীফ কিনে দিতে পারেন।",
            date: "March 15, 2026",
            time: "18:00 - 22:00",
            location: "Dhaka University, Dhaka",
            category: "Upcoming events",
            image_url: "https://picsum.photos/id/70/3011/2000"
        },
        {
            id: 2,
            title: "Community Health Workshop",
            description: "Providing free health checkups and awareness sessions for local communities.",
            date: "April 05, 2026",
            time: "09:00 - 15:00",
            location: "Community Center, Dhaka",
            category: "Ongoing events",
            image_url: "https://picsum.photos/seed/event2/800/600"
        },
        {
            id: 3,
            title: "Youth Leadership Summit",
            description: "Empowering the next generation of leaders through mentorship and skill-building.",
            date: "May 20, 2026",
            time: "10:00 - 17:00",
            location: "Innovation Hub, London",
            category: "Ongoing events",
            image_url: "https://picsum.photos/seed/event3/800/600"
        },
    ];

    const [activeCategory, setActiveCategory] = useState("Upcoming events");
    const [selectedMember, setSelectedMember] = useState(null);

    const filteredMembers = membersData.filter(
        (m) => m.category === activeCategory
    );

    return (
        <div className="px-10 pt-6 pb-10 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary font-bold text-xs uppercase tracking-[0.2em] mb-8"
                    >
                        <Users className="w-4 h-4" />
                        Our Global Impact
                    </motion.div>

                    <h1 className="lg:text-4xl md:text-3xl sm:text-2xl font-serif italic mb-4 tracking-tight">
                        Some Hope for Change
                    </h1>

                    <p className="text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Witness the tangible results of your generosity. From individual triumphs to community transformations, every story is a testament to what we can achieve together.
                    </p>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-10">
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                            <button
                                key={cat.name}
                                onClick={() => setActiveCategory(cat.name)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all ${activeCategory === cat.name
                                        ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                                        : "bg-white text-gray-500 hover:bg-gray-50 border border-gray-100"
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                {cat.name}
                            </button>
                        );
                    })}
                </div>

                {/* Members Grid */}
                <div id="events" className="mb-10">
                    <div className="grid md:grid-cols-3 gap-8">
                        {filteredMembers.map((event, idx) => (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-[32px] overflow-hidden shadow-xl border border-gray-100 group hover:shadow-2xl transition-all duration-500"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={event.image_url}
                                        alt={event.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-secondary">
                                        {event.category}
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">{event.date}</div>
                                    <h3 className="text-xl mb-3 group-hover:text-primary transition-colors">{event.title}</h3>
                                    <p className="text-gray-500 text-sm mb-6 line-clamp-2">{event.description}</p>
                                    <p className="text-gray-400 text-xs mb-6">{event.location}</p>
                                    <button className="w-full py-3 rounded-xl border-2 border-gray-100 font-bold hover:bg-primary hover:border-primary hover:text-white transition-all">
                                        Register Now
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Modal */}
                <AnimatePresence>
                    {selectedMember && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedMember(null)}
                                className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm"
                            />

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                className="relative bg-white rounded-[40px] shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row"
                            >
                                <button
                                    onClick={() => setSelectedMember(null)}
                                    className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all md:text-gray-400 md:bg-gray-100 md:hover:bg-gray-200"
                                >
                                    <User className="w-5 h-5 rotate-45" />
                                </button>

                                <div className="md:w-1/2 aspect-square md:aspect-auto">
                                    <img
                                        src={selectedMember.image}
                                        alt={selectedMember.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="md:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
                                    <div className="mb-8">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 rounded-full text-secondary font-bold text-[10px] uppercase tracking-widest mb-4">
                                            {selectedMember.category}
                                        </div>
                                        <h2 className="text-4xl sm:text-5xl font-serif italic text-gray-900 mb-2">
                                            {selectedMember.name}
                                        </h2>
                                        <p className="text-lg text-primary font-bold">
                                            {selectedMember.role}
                                        </p>
                                    </div>

                                    <p className="text-gray-600 leading-relaxed">
                                        {selectedMember.bio}
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}