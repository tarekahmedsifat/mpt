
import { motion } from "motion/react";

export default function Mission() {
  return (
    <section id="about" className="py-10 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center bg-white rounded-[40px] p-8 md:p-16 shadow-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-primary font-bold uppercase tracking-widest mb-4">Our Mission</div>
            <h2 className="lg:text-4xl md:text-3xl sm:2xl mb-6">Let’s Build a Moral Society Together!</h2>
            <p className="text-gray-600 mb-8 leading-relaxed text-justify">
              <span className="font-semibold text-secondary">Moral Parenting</span> is a spiritual family where some upstanding members of our society lends their hands to those children who, despite all obstacles, show their precocious talent and indomitable will.
              Through scholarships, proper guidance, and parental care, we nurture these children to become self-reliant, ethical, and responsible individuals.
              With the help of our local campus guardians and our custom-made digital system, we ensure that our operations are as efficient as possible and that both our moral children and our moral parents are always informed of the latest updates and changes while ensuring transparency and accountability at every level.
              We at moral parenting aim to be a unique kind of philanthropy, not bound by mere pity. We aim to create a familial and social bond between both moral parent and child. This family now has over 2500 member all over the world.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">10</div>
                <div className="text-[10px] uppercase font-bold text-gray-400">Years of Impact</div>
              </div>
              <div className="text-center border-x border-gray-100">
                <div className="text-3xl font-bold text-secondary">10+</div>
                <div className="text-[10px] uppercase font-bold text-gray-400">Projects Done</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">1600+</div>
                <div className="text-[10px] uppercase font-bold text-gray-400">People Helped</div>
              </div>
            </div>

            <button className="bg-secondary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all">
              Learn More
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://picsum.photos/seed/humanity-mission/800/800"
              alt="Mission"
              className="rounded-[32px] shadow-2xl w-full aspect-square object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">98%</div>
                <div className="text-sm font-bold">Success Rate in <br />Scholarships</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}