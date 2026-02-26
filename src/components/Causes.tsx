import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import React, { useState, useEffect } from "react";

const initialCauses = [
  {
    id: 1,
    title: "Disaster Relief",
    description: "Providing emergency aid and support to communities affected by natural disasters.",
    target_amount: 50000,
    raised_amount: 45000,
    image_url: "https://picsum.photos/seed/disaster/800/600",
    category: "Emergency"
  },
  {
    id: 2,
    title: "Medical Assistance",
    description: "Offering medical care and supplies to those in urgent need.",
    target_amount: 40000,
    raised_amount: 32500,
    image_url: "https://picsum.photos/seed/medical/800/600",
    category: "Health"
  },
  {
    id: 3,
    title: "Education for All",
    description: "Ensuring access to quality education for children worldwide.",
    target_amount: 35000,
    raised_amount: 32500,
    image_url: "https://picsum.photos/seed/edu/800/600",
    category: "Education"
  }
];

export default function Causes() {

  // ✅ FIX: causes must be state, not constant
  const [causes, setCauses] = useState(initialCauses);
  const [selectedCause, setSelectedCause] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
    phone: "",
    interest: "Education"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [message, setMessage] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => { };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCause) return;
    setIsSubmitting(true);

    setTimeout(() => {
      setCauses(prev =>
        prev.map(c =>
          c.id === selectedCause.id
            ? {
              ...c,
              raised_amount:
                c.raised_amount + Number(formData.amount)
            }
            : c
        )
      );

      setMessage({
        type: "success",
        text: "Thank you for your generous donation!"
      });

      setTimeout(() => {
        setSelectedCause(null);
        setMessage(null);
        setFormData({
          name: "",
          email: "",
          amount: "",
          phone: "",
          interest: "Education"
        });
        setIsSubmitting(false);
      }, 2000);

    }, 1000);
  };

  return (
    <section id="causes" className="py-5">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            Urgent Causes
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Support our ongoing campaigns and help us reach our goals.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {causes.map((cause, idx) => {
            const percentage =
              (cause.raised_amount / cause.target_amount) * 100;
            return (
              <motion.div
                key={cause.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={cause.image_url}
                    alt={cause.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-primary">
                    {cause.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl mb-3">
                    {cause.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                    {cause.description}
                  </p>
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-bold text-secondary">
                        ${cause.raised_amount.toLocaleString()} Raised
                      </span>
                      <span className="text-gray-400">
                        {Math.round(percentage)}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCause(cause)}
                    className="w-full bg-accent hover:bg-yellow-500 text-gray-900 py-3 rounded-xl font-bold transition-all"
                  >
                    Donate Now
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ✅ Modal stays EXACT same */}
      <AnimatePresence>
        {selectedCause && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCause(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* MODAL UI */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 bg-white rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl">Donate to {selectedCause.title}</h3>
                  <button onClick={() => setSelectedCause(null)} className="p-2 hover:bg-gray-100 rounded-full">
                    <X />
                  </button>
                </div>
                {message ? (
                  <div
                    className={`p-4 rounded-xl mb-6 ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                      }`}
                  >
                    {message.text}
                  </div>
                ) : (
                  <form onSubmit={handleDonate} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Your Name</label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Email Address</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Donation Amount ($)</label>
                      <input
                        required
                        type="number"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        placeholder="50"
                      />
                    </div>
                    <button
                      disabled={isSubmitting}
                      className="w-full bg-accent hover:bg-yellow-500 text-gray-900 py-4 rounded-xl font-bold text-lg shadow-lg transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? "Processing..." : "Complete Donation"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}