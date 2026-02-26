import { HandHeart, Heart, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from 'react';


export default function Hero() {
  const heroImages = [
    "https://picsum.photos/seed/humanity-hero-1/1920/1080",
    "https://picsum.photos/seed/humanity-hero-2/1920/1080",
    "https://picsum.photos/seed/humanity-hero-3/1920/1080"
  ];
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  return (
    <div>
      <section className="relative h-[calc(100vh-80px)] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image Carousel */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence initial={false}>
            <motion.img
              key={currentHeroIndex}
              src={heroImages[currentHeroIndex]}
              alt="Volunteers"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent z-10"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-6xl md:text-8xl mb-4 leading-tight">
              HELPING <br />
              <span className="text-secondary">HUMANITY</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 font-medium">
              {/* Together, We Can Change the World. Join our community of moral parents and volunteers. */}
              Welcome to Moral Parenting – committed to building a moral society!
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <button className="bg-accent hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center gap-2">
                Donate Now <Heart className="w-5 h-5" />
              </button>
              <button className="bg-secondary hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg">
                Learn More
              </button>
            </div>
            <div className="flex items-center gap-8 border-t border-gray-200 pt-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="text-primary w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">600+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Moral Parent</div>
                </div>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <HandHeart className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">$3.2M</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Raised</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}