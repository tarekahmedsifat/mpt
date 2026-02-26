import React, { useState } from 'react';
import { AnimatePresence, motion } from "motion/react";
import { Globe, X } from 'lucide-react';

export default function OngoingEvent() {
  const [selectedStory, setSelectedStory] = useState(null);

  const events = [
    {
      id: 1,
      title: "পবিত্র রমজান উপলক্ষে মোরাল প্যারেন্টিং পরিবারের নিম্নোক্ত আয়োজনে আপনাকে অংশগ্রহণের আমন্ত্রণ!",
      description: "পবিত্র কুরআনের অর্থ জেনে সেই অনুযায়ী জীবন গঠনে মোরাল চিলড্রেনদের উৎসাহিত করতে এই প্রগ্রাম চালু করা হয়েছে। গত বছরের মত এবারও বিভিন্ন বিশ্ববিদ্যালয়ের আগ্রহী মোরাল চাইল্ডদের জন্য ৫০-৬০ টি (অর্থ সহ উন্নতমানের) কুরআন শরীফ কিনে পাঠানো হচ্ছে। তারা গ্রুপ করে ভাগ করে বিভিন্ন অংশ পড়বে; সুরা ভিত্তিক আলোচনা করবে এবং তা “একসাথে ইফতার” বা অন্য সময়ে অনলাইন-অফলাইনে নিজেদের মধ্যে আলোচনা করবে। ফাইনালী একদিন সকলে মিলে অনলাইনে একটি প্রতিযোগীতার আয়োজন করা হবে এবং জয়ীদের পুরস্কৃত করা হবে- এই আয়োজনে আপনি পবিত্র কুরাআন শরীফ কিনে দিতে পারেন।",
      date: "March 15, 2026",
      time: "18:00 - 22:00",
      location: "Dhaka University, Dhaka",
      category: "Fundraiser",
      image_url: "https://picsum.photos/id/70/3011/2000"
    },
    // {
    //   id: 2,
    //   title: "Community Health Workshop",
    //   description: "Providing free health checkups and awareness sessions for local communities.",
    //   date: "April 05, 2026",
    //   time: "09:00 - 15:00",
    //   location: "Community Center, Dhaka",
    //   category: "Health",
    //   image_url: "https://picsum.photos/seed/event2/800/600"
    // },
    // {
    //   id: 3,
    //   title: "Youth Leadership Summit",
    //   description: "Empowering the next generation of leaders through mentorship and skill-building.",
    //   date: "May 20, 2026",
    //   time: "10:00 - 17:00",
    //   location: "Innovation Hub, London",
    //   category: "Education",
    //   image_url: "https://picsum.photos/seed/event3/800/600"
    // }
  ];


  return (
    <div className="pt-10 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-6"
          >
            <Globe className="w-4 h-4" /> Our Global Impact
          </motion.div>
          <h1 className="lg:text-4xl md:text-3xl sm:text-2xl mb-6">Some Hope for Change</h1>
          <p className="text-gray-500 max-w-3xl mx-auto">
            Witness the tangible results of your generosity. From individual triumphs to community transformations, every story is a testament to what we can achieve together.
          </p>
        </div>

        {/* Upcoming Events Section */}
        <div id="events" className="mb-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl italic text-primary">Upcoming Events</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event, idx) => (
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
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedStory && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStory(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative bg-white rounded-[40px] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedStory(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-white/20 backdrop-blur hover:bg-white/40 rounded-full text-white md:text-gray-900 md:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="md:w-1/2 h-64 md:h-auto relative">
                <img src={selectedStory.image} alt={selectedStory.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
              </div>

              <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
                <div className="hidden md:block mb-8">
                  <div className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">Success Story</div>
                  <h2 className="text-4xl font-serif italic mb-6">{selectedStory.title}</h2>
                </div>
                <div className="prose prose-gray max-w-none">
                  <p className="text-lg text-gray-600 leading-relaxed mb-8 italic border-l-4 border-primary pl-6">
                    "{selectedStory.content}"
                  </p>
                  <div className="text-gray-500 leading-relaxed space-y-4">
                    {selectedStory.fullContent.split('\n').map((para, i) => <p key={i}>{para}</p>)}
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Published By</div>
                    <div className="font-bold text-gray-900">{selectedStory.author}</div>
                  </div>
                  <button 
                    onClick={() => setSelectedStory(null)}
                    className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary transition-all"
                  >
                    Close Story
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}