import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const exhibition = [
    {
        id: '1',
        title: 'Ephemeral Echoes',
        subtitle: 'A study in light and shadow',
        artist: 'Elena Rossi',
        date: 'Feb 15 - Mar 30, 2026',
        imageUrl: 'https://picsum.photos/seed/art1/800/1000',
        category: 'Photography',
        description: 'Rossi explores the fleeting nature of light in urban landscapes, capturing moments that vanish as quickly as they appear.'
    },
    {
        id: '2',
        title: 'Organic Structures',
        subtitle: 'Nature in abstract form',
        artist: 'Marcus Thorne',
        date: 'Mar 10 - Apr 20, 2026',
        imageUrl: 'https://picsum.photos/seed/art2/800/1000',
        category: 'Sculpture',
        description: 'Thorne uses reclaimed materials to mimic the intricate patterns found in biological organisms, bridging the gap between the synthetic and the natural.'
    },
    {
        id: '3',
        title: 'Chromatic Silence',
        subtitle: 'Minimalist color fields',
        artist: 'Sanae Tanaka',
        date: 'Apr 05 - May 15, 2026',
        imageUrl: 'https://picsum.photos/seed/art3/800/1000',
        category: 'Painting',
        description: 'Tanaka\'s large-scale canvases invite viewers into a meditative space through subtle gradations of a single hue.'
    },
    {
        id: '4',
        title: 'Digital Terrains',
        subtitle: 'Virtual landscapes explored',
        artist: 'Julian Vane',
        date: 'May 20 - Jun 30, 2026',
        imageUrl: 'https://picsum.photos/seed/art4/800/1000',
        category: 'Digital Art',
        description: 'An immersive exhibition featuring generative landscapes that react to the presence of the viewer.'
    },
    {
        id: '5',
        title: 'Urban Geometry',
        subtitle: 'Lines of the city',
        artist: 'David Chen',
        date: 'Jun 15 - Jul 30, 2026',
        imageUrl: 'https://picsum.photos/seed/art5/800/1000',
        category: 'Photography',
        description: 'Chen captures the stark beauty of modern architecture through high-contrast black and white photography.'
    },
    {
        id: '6',
        title: 'Fluid Motion',
        subtitle: 'Sculpting the invisible',
        artist: 'Sarah Miller',
        date: 'Jul 10 - Aug 20, 2026',
        imageUrl: 'https://picsum.photos/seed/art6/800/1000',
        category: 'Sculpture',
        description: 'Miller\'s glass sculptures capture the essence of water in motion, freezing dynamic forms in time.'
    },
    {
        id: '7',
        title: 'Neon Dreams',
        subtitle: 'Retro-futuristic visions',
        artist: 'Alex Rivera',
        date: 'Aug 05 - Sep 15, 2026',
        imageUrl: 'https://picsum.photos/seed/art7/800/1000',
        category: 'Digital Art',
        description: 'Rivera explores the intersection of nostalgia and technology through vibrant, neon-soaked digital paintings.'
    },
    {
        id: '8',
        title: 'Silent Whispers',
        subtitle: 'The art of the unseen',
        artist: 'Yuki Sato',
        date: 'Sep 20 - Oct 30, 2026',
        imageUrl: 'https://picsum.photos/seed/art8/800/1000',
        category: 'Painting',
        description: 'Sato\'s delicate ink wash paintings evoke a sense of quiet contemplation and hidden depth.'
    }
];


const ExhibitionCard = ({ exhibition, index }) => {
    return (
        <div className="h-full">
            <div className="group block h-full bg-white rounded-[2rem] p-5 border border-gallery-ink/5 transition-all duration-500 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-1">
                <div className="relative overflow-hidden aspect-[4/4] rounded-[1.5rem] mb-6 shadow-inner">
                    <motion.img
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 1.5, ease: [0.21, 0.45, 0.32, 0.9] }}
                        src={exhibition.imageUrl}
                        alt={exhibition.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4">
                        <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-[10px] uppercase tracking-[0.2em] rounded-full font-semibold text-gallery-ink shadow-sm">
                            {exhibition.category}
                        </span>
                    </div>
                </div>

                <div className="space-y-4 px-1 pb-2">
                    <div className="flex justify-between items-start gap-4">
                        <h3 className="text-2xl  leading-tight group-hover:text-gallery-accent transition-colors duration-300">
                            {exhibition.title}
                        </h3>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gallery-ink/5">
                        <div className="space-y-0.5">
                            <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">
                                Artist
                            </p>
                            <p className="text-xs font-medium">
                                {exhibition.artist}
                            </p>
                        </div>

                        <div className="text-right space-y-0.5">
                            <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">
                                Date
                            </p>
                            <p className="text-[10px] italic opacity-60">
                                {exhibition.date.split(',')[0]}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default function MPDay() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(exhibition.map(e => e.category)));
    return ['All', ...cats];
  }, []);

  const filteredExhibitions = useMemo(() => {
    if (activeCategory === 'All') return exhibition;
    return exhibition.filter(e => e.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="relative pt-7 pb-10 lg:px-12 px-6 mx-auto overflow-hidden">

      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 -z-10"></div>

      {/* ambient gradient blobs */}
      <div className="absolute top-[-200px] left-[-200px] w-[400px] h-[400px] bg-indigo-300 opacity-30 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[400px] h-[400px] bg-blue-300 opacity-30 blur-3xl rounded-full animate-pulse"></div>

      {/* floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-indigo-400/40 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              y: [null, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <section className="mb-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.21, 0.45, 0.32, 0.9] }}
          className="max-w-3xl"
        >
          <h1 className="text-6xl md:text-8xl leading-[0.9] mb-5">
            Photo <br />
            <span className="italic text-[#01497c]">Exhibitions</span>
          </h1>
          <p className="opacity-70 leading-relaxed font-light">
            Discover the intersection of tradition and innovation. Lumina Gallery presents a seasonal selection of contemporary works from emerging and established artists worldwide.
          </p>
        </motion.div>
      </section>

      {/* Filter UI */}
      <section className="mb-8 relative z-10">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-100 font-bold mr-4">Filter by</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              id={activeCategory == cat ? 'activeFilter' : ''} 
              className="cursor-pointer px-6 py-2 font-semibold rounded-full text-[10px] hover:bg-secondary hover:text-white uppercase tracking-widest transition-all duration-300 border"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Exhibition Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredExhibitions.map((exhibition, index) => (
            <motion.div
              layout
              key={exhibition.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <ExhibitionCard
                exhibition={exhibition}
                index={index}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </div>
  );
}
