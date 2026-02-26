import React, { useState } from 'react';
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Globe, X } from 'lucide-react';

export default function ImpactPage() {
  const [visibleStories, setVisibleStories] = useState(3);
  const [selectedStory, setSelectedStory] = useState(null);

  const events = [
    {
      id: 1,
      title: "Global Charity Gala 2026",
      description: "An evening of inspiration and fundraising for our upcoming education initiatives.",
      date: "March 15, 2026",
      time: "18:00 - 22:00",
      location: "Grand Plaza, New York",
      category: "Fundraiser",
      image_url: "https://picsum.photos/seed/event1/800/600"
    },
    {
      id: 2,
      title: "Community Health Workshop",
      description: "Providing free health checkups and awareness sessions for local communities.",
      date: "April 05, 2026",
      time: "09:00 - 15:00",
      location: "Community Center, Dhaka",
      category: "Health",
      image_url: "https://picsum.photos/seed/event2/800/600"
    },
    {
      id: 3,
      title: "Youth Leadership Summit",
      description: "Empowering the next generation of leaders through mentorship and skill-building.",
      date: "May 20, 2026",
      time: "10:00 - 17:00",
      location: "Innovation Hub, London",
      category: "Education",
      image_url: "https://picsum.photos/seed/event3/800/600"
    }
  ];

  const stories = [
    {
      id: 1,
      title: "Rahim's Journey to Engineering",
      content: "From a small village to a top engineering college, Rahim's story is one of pure resilience.",
      fullContent: "Rahim grew up in a remote village with limited access to electricity. Despite the challenges, he studied under kerosene lamps and topped his district. With our 'Moral Parenting' scholarship, he is now a second-year student at a premier engineering institute, dreaming of bringing sustainable energy to his village.",
      image_url: "https://picsum.photos/seed/story_rahim/800/600",
      author: "Admin",
      created_at: "2024-01-10"
    },
    {
      id: 2,
      title: "Clean Water for Sundarbans",
      content: "How a single solar-powered well changed the lives of 500 families.",
      fullContent: "The Sundarbans region faced severe drinking water crises due to salinity. Our team installed a state-of-the-art solar-powered desalination plant. Today, over 500 families have access to safe, clean drinking water, significantly reducing water-borne diseases in the area.",
      image_url: "https://picsum.photos/seed/story_water/800/600",
      author: "Project Lead",
      created_at: "2024-02-15"
    },
    {
      id: 3,
      title: "The Sewing Circle Success",
      content: "Empowering 50 women through vocational training and micro-grants.",
      fullContent: "Our vocational training center in the outskirts of the city has successfully trained 50 women in advanced tailoring. With the micro-grants provided, they have started a cooperative that now supplies uniforms to local schools, ensuring financial independence for their families.",
      image_url: "https://picsum.photos/seed/story_sewing/800/600",
      author: "Community Manager",
      created_at: "2024-03-01"
    },
    {
      id: 4,
      title: "Rebuilding After the Cyclone",
      content: "A story of community strength and rapid response in the face of disaster.",
      fullContent: "When Cyclone Amphan hit, thousands lost their homes. Our rapid response team was on the ground within 24 hours. Over the next six months, we helped rebuild 120 homes using disaster-resilient materials, ensuring families are safer for future seasons.",
      image_url: "https://picsum.photos/seed/story_cyclone/800/600",
      author: "Relief Coordinator",
      created_at: "2024-04-20"
    },
    {
      id: 5,
      title: "Digital Literacy for Elders",
      content: "Bridging the generational gap through technology and patience.",
      fullContent: "Our 'Silver Surfers' program has helped over 100 senior citizens learn how to use smartphones and computers. This initiative has helped them stay connected with their families abroad and access essential online services independently.",
      image_url: "https://picsum.photos/seed/story_digital/800/600",
      author: "Volunteer Coordinator",
      created_at: "2024-05-12"
    },
    {
      id: 6,
      title: "The Green School Initiative",
      content: "Transforming urban schools into eco-friendly learning spaces.",
      fullContent: "We've partnered with 10 urban schools to install rooftop gardens and rainwater harvesting systems. Students are now actively involved in urban farming, learning about sustainability while improving their school environment.",
      image_url: "https://picsum.photos/seed/story_green/800/600",
      author: "Eco Lead",
      created_at: "2024-06-05"
    }
  ];

  return (
    <div className="pt-16 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-20 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-6"
          >
            <Globe className="w-4 h-4" /> Our Global Impact
          </motion.div>
          <h1 className="text-5xl md:text-7xl mb-6">Stories of Hope & Change</h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            Witness the tangible results of your generosity. From individual triumphs to community transformations, every story is a testament to what we can achieve together.
          </p>
        </div>

        {/* Upcoming Events Section */}
        <div id="events" className="mb-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-serif italic">Upcoming Events</h2>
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

        {/* Success Stories Section */}
        <div id="stories" className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Success Stories</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Real stories from real people. These are the lives you've helped transform.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <AnimatePresence mode="popLayout">
              {stories.slice(0, visibleStories).map((story, idx) => (
                <motion.div 
                  key={story.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-[40px] p-4 shadow-lg border border-gray-50 group"
                >
                  <div className="relative h-64 rounded-[32px] overflow-hidden mb-6">
                    <img 
                      src={story.image_url} 
                      alt={story.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                      <button 
                        onClick={() => setSelectedStory(story)}
                        className="bg-white text-gray-900 px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-primary hover:text-white transition-all"
                      >
                        Read Full Story
                      </button>
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <div className="text-[10px] uppercase font-bold text-primary tracking-widest mb-2">Impact Story</div>
                    <h3 className="text-2xl mb-3">{story.title}</h3>
                    <p className="text-gray-500 text-sm mb-6 line-clamp-3">{story.content}</p>
                    <button 
                      onClick={() => setSelectedStory(story)}
                      className="text-secondary font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                    >
                      Learn More <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {visibleStories < stories.length && (
            <div className="text-center">
              <button 
                onClick={() => setVisibleStories(prev => prev + 3)}
                className="bg-white border-2 border-gray-100 px-12 py-4 rounded-2xl font-bold text-lg hover:border-primary hover:text-primary transition-all shadow-sm"
              >
                See More Stories
              </button>
            </div>
          )}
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