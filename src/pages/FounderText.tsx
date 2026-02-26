import { motion } from "motion/react";
import { Quote, ArrowRight, Instagram, Linkedin, Twitter } from "lucide-react";

export default function FounderText() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98],
      },
    },
  };

  return (
    <div className="min-h-screen selection:bg-brand-clay/30 pb-10">
      <main className="pt-10 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start"
        >
          {/* Left Column: Image & Meta */}
          <motion.div variants={itemVariants} className="lg:col-span-5 space-y-12">
            <div className="relative aspect-[3/3] overflow-hidden rounded-[35px] shadow-2xl shadow-brand-olive/10">
              <img
                src="https://cdn.pixabay.com/photo/2016/01/21/14/26/sigmund-freud-1153858_1280.jpg"
                alt="Founder Portrait"
                className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-olive/5 mix-blend-multiply pointer-events-none" />
            </div>
            
            <div className="space-y-6 pl-4 border-l border-brand-olive/20">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-brand-olive/60 mb-1">Founder & Creative Director</p>
                <h3 className="text-2xl ">Dr. Md. Mahbubar Rahman</h3>
              </div>
              <p className="text-sm text-brand-ink/70 leading-relaxed max-w-xs">
                Dedicated to the pursuit of quiet luxury and intentional living. 
                Based in the rolling hills of Tuscany, crafting stories through form.
              </p>
              <div className="flex gap-4 pt-2">
                <a href="#" className="p-2 rounded-full border border-brand-olive/20 hover:bg-brand-olive hover:text-brand-cream transition-all duration-300">
                  <Instagram size={16} />
                </a>
                <a href="#" className="p-2 rounded-full border border-brand-olive/20 hover:bg-brand-olive hover:text-brand-cream transition-all duration-300">
                  <Linkedin size={16} />
                </a>
                <a href="#" className="p-2 rounded-full border border-brand-olive/20 hover:bg-brand-olive hover:text-brand-cream transition-all duration-300">
                  <Twitter size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: The Message */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-16">
            <header className="space-y-4">
              <span className="inline-block px-4 py-1 bg-[#01497cba] text-white rounded-full border border-brand-olive/30 text-[10px] uppercase tracking-[0.3em] font-bold text-brand-olive">
                A Personal Note
              </span>
              <h1 className="lg:text-5xl md:text-4xl text-3xl  leading-[0.9] tracking-tight text-balance">
                Crafting a <span className="italic text-secondary">legacy</span> of intention.
              </h1>
            </header>

            <div className="-mt-5 relative">
              <Quote className="absolute -top-4 -left-8 text-brand-clay/20 w-24 h-24 -z-10 text-gray-200 opacity-100 transition-opacity duration-500" />
              {/* className="w-12 h-12 text-gray-50 opacity-100 transition-opacity duration-500" */}
              <div className="space-y-4  leading-relaxed text-brand-ink/90">
                <p>
                  In 2008, when I was doing my PhD in Japan, we bought milk tea from vending machine by 100 yen (around Tk. 80). One day, I thought, if I could save one day tea bill, I could pay one month tuition fee of a student in Bangladesh. I was born is a rural place; I observed the struggle of the poor people to fulfill their fundamental needs. I saw many meritorious students dropped out from education due to poverty. From then, every month after getting the scholarship, I sent some money to my mother to provide scholarship to some students around my village home. I continued this procedure for 7 years.
                </p>
                <p>
                  During this time, I faced two challenges. First, my contribution was very few compared to the necessity. It was painful for me to say NO to a brilliant student whose education life is going to be end due to poverty; but it was beyond my capacity. Second, the parents of most of these children were not only poor but also illiterate; they couldn’t provide proper guidance to their children. I realized, money and proper parenting both are equally important to build up the life of these kinds of children.
                </p>
                <p>
                  From this realization, the concept of ‘Moral Parenting’ came in my mind. I believe there are many great hearted people in our society who wants to take part in humanitarian activity but couldn’t manage time for guidance. It is also troublesome to find the proper students. Let us work together! We’ll share the information of some meritorious students of poor families with you; you are cordially requested to support one or more students by providing scholarship. We’ll distribute your scholarship to your student (Moral Child). We also assign a campus gardian (teacher or local social worker) for monitoring the student closely and inform you the progress in regular basis.
                </p>
                <p>
                  By the way, money is involved with this activity; the question of transparency comes naturally. I assure you, the account management will be 100% transparent; not a single paisa is expended without your consent.
                </p>
                <p>
                  Dear friends, hundreds of brilliant students are dropping from education every year only for poverty. Let’s extend our moral hand to (at least) one of them, and help them to grow up. Let’s establish a life-long spiritual bondage with invincible meritorious students by supporting them in their struggle against dream-killing poverty!
                </p>
                <p>
                    If you have same feeling, please share the concept of Moral Parenting in your social media. Your little effort may save the education life of a needy but brilliant student.
                </p>
                <p className="font-semibold italic">Thank you very much!</p>
              </div>
            </div>

            <div className=" space-y-12">
              <div className="flex items-center gap-6">
                <div className="h-px flex-1 bg-brand-olive/20" />
                <div className=" italic text-2xl font-bold">Dr. Md. Mahbubar Rahman</div>
                <div className="h-px flex-1 bg-brand-olive/20" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="group p-8 bg-white/50 border border-brand-olive/10 rounded-3xl cursor-pointer transition-colors hover:bg-white"
                >
                  <p className="text-xs uppercase tracking-widest font-bold text-brand-olive/60 mb-4">Read Our Story</p>
                  <h4 className="text-xl  mb-4">The Heritage of Aethel</h4>
                  <div className="flex items-center gap-2 text-brand-clay group-hover:gap-4 transition-all">
                    <span className="text-sm font-semibold uppercase tracking-widest">Explore</span>
                    <ArrowRight size={16} />
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 10 }}
                  className="group p-8 bg-white/50 border border-brand-olive/10 rounded-3xl cursor-pointer transition-colors hover:bg-white"
                >
                  <p className="text-xs uppercase tracking-widest font-bold text-brand-olive/60 mb-4">Our Commitment</p>
                  <h4 className="text-xl  mb-4">Sustainability & Ethics</h4>
                  <div className="flex items-center gap-2 text-brand-clay group-hover:gap-4 transition-all">
                    <span className="text-sm font-semibold uppercase tracking-widest">Learn More</span>
                    <ArrowRight size={16} />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
