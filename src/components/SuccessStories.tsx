import { ArrowRight, Globe, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from "react";

export default function SuccessStories() {

  const [visibleStories, setVisibleStories] = useState(3);
  const [selectedStory, setSelectedStory] = useState(null);

  const stories = [
    {
      id: 1,
      title: "Dreams woven in father's rickshaw, fulfillment in BCS",
      content:
        "I was born in a remote village in Gaibandha district. River erosion taught our family the pain of losing everything in an instant. After our grandparents' land was lost to the river, we took refuge in another place, where poverty was a daily reality.",
      image_url: "https://picsum.photos/seed/story1/800/600",
      author: "Admin",
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      title: "BCS! Father's dream fulfilled, but that father couldn't see it",
      content:
        "My life story began in a dilapidated hut, where poverty was a daily companion. My father was a daily laborer; but he had a dream of reaching the sky in his eyes.",
      image_url: "https://picsum.photos/seed/story2/800/600",
      author: "Volunteer Team",
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      title: "A dream born in the Garo Hills",
      content:
        "At the foothills of the Garo Hills, life means daily struggle. Poverty is constant, educational opportunities limited, and dreams feel distant.",
      image_url: "https://picsum.photos/seed/story3/800/600",
      author: "Volunteer Team",
      created_at: new Date().toISOString(),
    },
    {
      id: 4,
      title: "Education changed everything",
      content:
        "Through scholarship support, I was able to continue my education and transform my family's future forever.",
      image_url: "https://picsum.photos/seed/story4/800/600",
      author: "Admin",
      created_at: new Date().toISOString(),
    },
  ];

  /* ESC key + scroll lock */
  useEffect(() => {

    if (!selectedStory) return;

    document.body.style.overflow = "hidden";

    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedStory(null);
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEsc);
    };

  }, [selectedStory]);

  return (
    <div className="pt-16 pb-1 bg-gray-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-20 text-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-6"
          >
            <Globe className="w-4 h-4" />
            Our Global Impact
          </motion.div>

          <h1 className="text-3xl md:text-5xl mb-4 mb-6">
            Stories of Hope & Change
          </h1>

          <p className="text-lg sm:text-xl text-gray-500 max-w-3xl mx-auto">
            Real stories from real people.
          </p>

        </div>

        {/* Stories Grid */}
        <div className="mb-24">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">

            <AnimatePresence mode="popLayout">

              {stories.slice(0, visibleStories).map((story) => (

                <motion.div
                  key={story.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-[40px] p-4 shadow-lg border border-gray-50 group"
                >

                  {/* Image */}
                  <div className="relative h-56 sm:h-64 rounded-[32px] overflow-hidden mb-6">

                    <img
                      src={story.image_url}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-6">

                      <button
                        onClick={() => setSelectedStory(story)}
                        className="bg-white px-5 py-2 rounded-full font-bold text-sm hover:bg-primary hover:text-white transition"
                      >
                        Read Full Story
                      </button>

                    </div>

                  </div>

                  {/* Content */}
                  <div className="px-4 pb-4">

                    <div className="text-xs uppercase font-bold text-primary mb-2">
                      Impact Story
                    </div>

                    <h3 className="text-xl mb-3">
                      {story.title}
                    </h3>

                    <p className="text-gray-500 text-sm mb-6 line-clamp-3">
                      {story.content}
                    </p>

                    <button
                      onClick={() => setSelectedStory(story)}
                      className="text-secondary font-bold text-sm flex items-center gap-2 hover:gap-3 transition"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </button>

                  </div>

                </motion.div>

              ))}

            </AnimatePresence>

          </div>

          {/* See More */}
          {visibleStories < stories.length && (

            <div className="text-center">

              <button
                onClick={() => setVisibleStories(prev => prev + 3)}
                className="bg-white border px-10 py-4 rounded-2xl font-bold hover:border-primary hover:text-primary transition shadow-sm"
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

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStory(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative bg-white rounded-[32px] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row"
            >

              {/* Close */}
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              <div className="md:w-1/2 h-64 md:h-auto">

                <img
                  src={selectedStory.image_url}
                  alt={selectedStory.title}
                  className="w-full h-full object-cover"
                />

              </div>

              {/* Content */}
              <div className="md:w-1/2 p-6 md:p-10 overflow-y-auto">

                <div className="text-primary font-bold text-xs uppercase mb-3">
                  Success Story
                </div>

                <h2 className="text-2xl md:text-4xl mb-4">
                  {selectedStory.title}
                </h2>

                <p className="text-gray-600 leading-relaxed mb-8">
                  {selectedStory.content}
                </p>

                <div className="border-t pt-6 flex justify-between items-center">

                  <div>
                    <div className="text-xs text-gray-400">
                      Published By
                    </div>

                    <div className="font-bold">
                      {selectedStory.author}
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedStory(null)}
                    className="bg-gray-900 text-white px-6 py-2 rounded-xl hover:bg-primary transition"
                  >
                    Close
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