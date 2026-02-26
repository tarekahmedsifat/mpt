import { motion } from "motion/react";
import {
  Heart,
  Users,
  Mail,
  FileText,
  CheckCircle2,
  Facebook,
  ExternalLink,
  ClipboardCheck,
  Gift,
  CreditCard,
  Info
} from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Choose a Child",
    description: "Browse our updated list of students and select one or more children you wish to support on their educational journey.",
    icon: Users,
    color: "bg-amber-50"
  },
  {
    id: "02",
    title: "Reach Out",
    description: "Send an email to moralparenting@gmail.com or message us via our website or Facebook page to express your interest.",
    icon: Mail,
    color: "bg-emerald-50"
  },
  {
    id: "03",
    title: "Receive Documents",
    description: "Within a week of your consent, we'll send you the following documents: Student Profile, Commitment Form, Gratitude Letter, and Account Info.",
    icon: FileText,
    color: "bg-blue-50"
  },
  {
    id: "04",
    title: "Confirm Support",
    description: "Once the contribution is received, you'll be officially confirmed as the Moral Parent for your chosen student(s).",
    icon: CheckCircle2,
    color: "bg-rose-50"
  }
];

const documents = [
  { name: "Detailed Student Profile", icon: Info },
  { name: "Commitment Form", icon: ClipboardCheck },
  { name: "Gratitude Letter", icon: Gift },
  { name: "Transfer Account Info", icon: CreditCard }
];

export default function HowToBeMP() {
  return (
    <div className="min-h-screen selection:bg-amber-200">

      <main>
        {/* Hero Section */}
        <section className="relative py-10 h-[82vh] flex items-center justify-center overflow-hidden bg-[#bde0fe59]">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#5A5A40_1px,transparent_1px)] [background-size:40px_40px]"></div>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-stone-200 text-stone-600 text-xs font-bold uppercase tracking-[0.2em] mb-8">
                A Journey of Compassion
              </span>
              <h1 className="lg:text-6xl md:text-4xl font-light leading-[1.1] mb-8">
                How to become a <br />
                <span className="italic font-medium text-secondary">Moral Parent?</span>
              </h1>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-600 leading-relaxed mb-12 font-light">
                To become a Moral Parent of an underprivileged student, please follow these simple steps to start changing a life today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="cursor-pointer w-full sm:w-auto px-10 py-4 bg-[#1d3557] text-white rounded-full text-lg font-medium hover:scale-105 transition-transform">
                  Start the Process
                </button>
                <button className="cursor-pointer w-full sm:w-auto px-10 py-4 border border-stone-300 rounded-full text-lg font-medium hover:bg-white transition-colors">
                  View Student List
                </button>
              </div>
            </motion.div>
          </div>

          {/* Decorative Elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-24 -left-24 w-64 h-64 border border-stone-300 rounded-full opacity-50"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -top-24 -right-24 w-96 h-96 border border-stone-300 rounded-full opacity-50"
          />
        </section>

        {/* Steps Section */}
        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group cursor-pointer relative p-8 rounded-3xl border border-stone-300 hover:border-stone-400 hover:shadow-2xl hover:shadow-stone-200/50 transition-all duration-500"
                >
                  <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <step.icon className="w-6 h-6 text-stone-800" />
                  </div>
                  <span className="block serif text-4xl font-bold text-stone-200 mb-4 group-hover:text-stone-300 transition-colors">
                    {step.id}
                  </span>
                  <h3 className="text-xl font-semibold mb-3 text-stone-900">{step.title}</h3>
                  <p className="text-stone-500 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Documents Section */}
        <section className="lg:py-20 pt-16 pb-18 bg-[#023658f5] text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-800/20 skew-x-12 translate-x-1/4" />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <span className="text-secondary text-xs font-bold uppercase tracking-[0.3em] mb-6 block">Step 03 Details</span>
                <h2 className="serif text-5xl md:text-6xl font-light mb-8 leading-tight">
                  What you'll receive <br />
                  <span className="italic text-stone-400">within one week</span>
                </h2>
                <p className="text-stone-400 text-lg mb-12 font-light leading-relaxed">
                  After we receive your primary consent, we prepare a comprehensive package to ensure transparency and build a lasting connection between you and the student.
                </p>
                <div className="space-y-4">
                  {documents.map((doc, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                        <doc.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-medium">{doc.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-[40px] overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-700">
                  <img
                    src="https://cdn.pixabay.com/photo/2016/11/08/05/20/sunset-1807524_1280.jpg"
                    alt="Education Impact"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 bg-secondary text-white p-8 rounded-3xl shadow-xl max-w-xs -rotate-2">
                  <p className="serif text-2xl font-bold mb-2 italic">"Education is the most powerful weapon."</p>
                  <p className="text-sm font-bold uppercase tracking-widest opacity-70">— Nelson Mandela</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Social Section */}
        <section className="pb-10 bg-white">
          <section className="relative py-10">
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="lg:text-4xl text-3xl font-light leading-[1.1] mb-8">
                  Ready to make a  <br />
                  <span className="italic font-medium text-secondary">difference?</span>
                </h1>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="cursor-pointer w-full sm:w-auto px-10 py-4 bg-[#014f86] text-white rounded-full text-lg font-medium hover:scale-105 transition-transform">
                    Start the Process
                  </button>
                  <button className="cursor-pointer w-full sm:w-auto px-10 py-4 border border-stone-300 rounded-full text-lg font-medium hover:scale-105 transition-transform hover:bg-white transition-colors">
                    View Student List
                  </button>
                </div>
              </motion.div>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}
