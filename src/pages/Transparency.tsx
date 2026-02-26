import { ChevronRight, HelpCircle, Minus, Plus, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from "motion/react";



export default function TransparencyPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "How are my donations distributed?",
      a: "100% of public donations go directly to our programs. Our administrative costs are covered by private donors and corporate partners."
    },
    {
      q: "Can I choose which cause my money goes to?",
      a: "Yes, when you donate through a specific cause card, your funds are earmarked exclusively for that project."
    },
    {
      q: "Is my donation tax-deductible?",
      a: "Humanity Foundation is a registered 501(c)(3) non-profit. All donations are tax-deductible to the full extent of the law."
    },
    {
      q: "How do you select 'Moral Children' for scholarships?",
      a: "We use a rigorous selection process based on academic merit, financial need, and community recommendations."
    }
  ];

  const donations = [
    { id: "TXN-9021", donor: "Anonymous", date: "2024-05-20", amount: 500.00, cause: "Disaster Relief", status: "Completed" },
    { id: "TXN-9022", donor: "Sarah Jenkins", date: "2024-05-19", amount: 1250.00, cause: "Scholarships", status: "Completed" },
    { id: "TXN-9023", donor: "TechCorp Global", date: "2024-05-18", amount: 10000.00, cause: "Education", status: "Pending" },
    { id: "TXN-9024", donor: "Michael Chen", date: "2024-05-18", amount: 50.00, cause: "Medical Help", status: "Completed" },
    { id: "TXN-9025", donor: "Emma Wilson", date: "2024-05-17", amount: 200.00, cause: "Disaster Relief", status: "Completed" },
  ];

  return (
    <div className="pt-16 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 text-primary font-bold uppercase tracking-widest mb-4">
            <ShieldCheck className="w-5 h-5" /> Transparency & Trust
          </div>
          <h1 className="text-5xl md:text-7xl mb-6">Financial Accountability</h1>
          <p className="text-xl text-gray-500 max-w-3xl">
            We believe in complete transparency. Here you can track every dollar donated and see exactly how it's being used to change lives.
          </p>
        </div>

        {/* Table Section - Redesigned for "Gorgeus & Charming" */}
        <div id="history" className="mb-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-[0.3em] mb-2">
                <div className="w-8 h-[1px] bg-secondary"></div>
                Real-time Audit
              </div>
              <h2 className="text-4xl md:text-5xl font-serif italic">Live Ledger</h2>
            </div>
            <div className="hidden md:block text-right">
              <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1">Last Updated</div>
              <div className="text-sm font-mono font-bold">21 FEB 2026 • 15:42:01</div>
            </div>
          </div>

          <div className="relative group/table">
            {/* Decorative elements */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5 rounded-[40px] blur-2xl opacity-0 group-hover/table:opacity-100 transition-opacity duration-700 -z-10"></div>

            <div className="bg-white rounded-[32px] shadow-[0_0_50px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <div className="min-w-[900px]">
                  {/* Table Header */}
                  <div className="grid grid-cols-6 gap-4 px-10 py-6 bg-gray-50/50 border-b border-gray-100">
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Transaction ID</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Contributor</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Timestamp</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Amount</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Allocation</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 text-right">Verification</div>
                  </div>

                  {/* Table Body */}
                  <div className="divide-y divide-gray-50">
                    {donations.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-6 gap-4 px-10 py-6 items-center hover:bg-gray-50/80 transition-all cursor-default group/row"
                      >
                        <div className="font-mono text-[11px] text-gray-400 group-hover/row:text-primary transition-colors">
                          #{item.id}
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500 group-hover/row:from-primary group-hover/row:to-primary/80 group-hover/row:text-white transition-all">
                            {item.donor[0]}
                          </div>
                          <div className="font-bold text-gray-900">{item.donor}</div>
                        </div>
                        <div className="text-sm text-gray-500 font-medium">
                          {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="font-mono text-lg font-bold text-gray-900">
                          <span className="text-primary/40 mr-1">$</span>
                          {item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                          <div className="text-sm italic font-serif text-gray-600">{item.cause}</div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.status === 'Completed'
                              ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                              : 'bg-amber-50 text-amber-600 border border-amber-100'
                            }`}>
                            <div className={`w-1 h-1 rounded-full ${item.status === 'Completed' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></div>
                            {item.status}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Table Footer */}
              <div className="px-10 py-6 bg-gray-50/30 border-t border-gray-100 flex items-center justify-between">
                <div className="text-xs text-gray-400 font-medium">
                  Showing <span className="text-gray-900 font-bold">5</span> of <span className="text-gray-900 font-bold">1,240</span> transactions
                </div>
                <button className="text-xs font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-1 uppercase tracking-widest">
                  View Full Audit Trail <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Accordion Section - Recipe 8 Inspired */}
        <div id="faq" className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="p-3 bg-secondary/10 rounded-2xl w-fit mb-6">
              <HelpCircle className="text-secondary w-8 h-8" />
            </div>
            <h2 className="text-4xl mb-6">Common Questions</h2>
            <p className="text-gray-500 mb-8">
              Everything you need to know about our operations, funding, and impact. If you have other questions, please reach out to our team.
            </p>
            <button className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-all">
              Contact Support
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white transition-colors"
                >
                  <span className="text-lg font-bold">{faq.q}</span>
                  <div className={`p-2 rounded-full transition-all ${openFaq === idx ? 'bg-primary text-white rotate-180' : 'bg-white text-gray-400'}`}>
                    {openFaq === idx ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 text-gray-500 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}