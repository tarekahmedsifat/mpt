import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, Briefcase, Heart, Star, Globe, Shield, User } from "lucide-react";

export default function FamilyPage() {

  const categories = [
    { name: "Trustee", icon: Briefcase },
    { name: "Moral Parents", icon: Heart },
    { name: "Moral Children", icon: Star },
    { name: "Country Advisors", icon: Globe },
    { name: "Campus Guardians", icon: Shield },
  ];

  const membersData = [
    {
      id: 1,
      name: "Dr. Aris Thorne",
      role: "Chief Trustee",
      image: "https://cdn.pixabay.com/photo/2015/07/14/06/09/man-844212_1280.jpg",
      bio: "With over 30 years in global philanthropy, Dr. Thorne leads our strategic vision with a focus on sustainable impact.",
      category: "Trustee",
    },
    {
      id: 2,
      name: "Sarah Al-Fayed",
      role: "Financial Trustee",
      image: "https://cdn.pixabay.com/photo/2019/09/01/10/13/portrait-4444764_1280.jpg",
      bio: "An expert in ethical finance, Sarah ensures every donation is managed with absolute transparency and efficiency.",
      category: "Trustee",
    },
    {
      id: 3,
      name: "James & Elena Vance",
      role: "Lead Moral Parents",
      image: "https://picsum.photos/seed/parent1/400/400",
      bio: "The Vances have mentored over 50 children, providing emotional and educational support.",
      location: "United Kingdom",
      category: "Moral Parents",
    },
    {
      id: 4,
      name: "Amara Okoro",
      role: "Youth Ambassador",
      image: "https://picsum.photos/seed/child1/400/400",
      bio: "Amara is a brilliant student leader advocating for children's rights.",
      location: "Nigeria",
      category: "Moral Children",
    },
  ];

  const [activeCategory, setActiveCategory] = useState("Trustee");
  const [selectedMember, setSelectedMember] = useState(null);

  const filteredMembers = membersData.filter(
    (m) => m.category === activeCategory
  );

  return (
    <div className="px-10 pt-6 pb-10 bg-[#F9F8F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}  
        <div className="mb-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full text-primary font-bold text-xs uppercase tracking-[0.2em] mb-8"
          >
            <Users className="w-4 h-4" />
            Global Family
          </motion.div>

          <h1 className="lg:text-5xl text-4xl font-serif italic mb-4 tracking-tight">
            Humanity Family
          </h1>

          <p className="text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
            Meet the dedicated individuals who form the backbone of our global community.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all ${
                  activeCategory === cat.name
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedMember(member)}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
                  <div className="aspect-square overflow-hidden relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-8">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-serif italic text-gray-900">
                        {member.name}
                      </h3>

                      {member.location && (
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1">
                          <Globe className="w-3 h-3" /> {member.location}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-bold uppercase tracking-widest text-secondary">
                      {member.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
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