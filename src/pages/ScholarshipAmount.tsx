import { motion } from "motion/react";
import { Info, GraduationCap, Heart, ShieldCheck, Wallet, Users } from "lucide-react";
import { SCHOLARSHIP_DATA, NOTES } from "./config/constants";

export default function ScholarshipAmount() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-secondary-100 selection:text-emerald-900">
      {/* Header Section */}
      <header className="relative overflow-hidden bg-white border-b border-slate-200 lg:py-10 md:py-8">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-7xl mx-auto px-6 lg:py-1 py-10 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-emerald-100">
              <GraduationCap className="w-10 h-10 text-emerald-600" />
            </div>
            <h1 className=" text-5xl md:text-7xl font-medium tracking-tight text-slate-900 mb-4 italic">
              Moral Parenting Trust
            </h1>
            <p className="text-slate-500 text-lg md:text-xl max-w-2xl font-light">
              Amount (Min) of Scholarship & It's Distribution
            </p>
            <div className="mt-6 inline-flex items-center px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-sm font-medium border border-slate-200">
              Applicable from July 2025
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:py-10 py-8">
        {/* Stats / Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Moral Child (MC)</h3>
            <p className="text-slate-500 text-sm leading-relaxed">The primary beneficiaries of the scholarship program, supported throughout their academic journey.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center mb-6">
              <Heart className="w-6 h-6 text-rose-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Moral Parent (MP)</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Dedicated sponsors who provide the minimum scholarship amount to support their assigned Moral Child.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Trust Fund</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Ensures smooth operations, management, and extra support for the Moral Children and the program.</p>
          </motion.div>
        </div>

        {/* Data Table Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden mb-16"
        >
          <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl  italic font-bold text-slate-900">Scholarship Distribution Table</h2>
              <p className="text-slate-500 text-sm mt-1">Detailed breakdown of yearly and per-session amounts</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">
              <Wallet className="w-3.5 h-3.5" />
              Currency: TK (Taka)
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th rowSpan={2} className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-r border-slate-100">Code</th>
                  <th rowSpan={2} className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-r border-slate-100">Level of Study / Class</th>
                  <th colSpan={4} className="p-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 border-r border-slate-100">Yearly Distribution</th>
                  <th colSpan={2} className="p-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">Per Session (2 Months)</th>
                </tr>
                <tr className="bg-slate-50/50">
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-r border-slate-100">Scholarship to MC</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-r border-slate-100">Coordinator Honorium</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-r border-slate-100">Trust Fund</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-emerald-600 border-r border-slate-100">Total by MP</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-r border-slate-100">Deduction from MP</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-blue-600">Received by MC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SCHOLARSHIP_DATA.map((row, idx) => (
                  <motion.tr 
                    key={row.code}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="group hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="p-6 font-mono text-xs text-slate-400 border-r border-slate-100">{row.code}</td>
                    <td className="p-6 text-sm font-medium text-slate-900 border-r border-slate-100">{row.studyLevel}</td>
                    <td className="p-6 text-sm text-slate-600 border-r border-slate-100">{row.scholarshipMC.toLocaleString()}</td>
                    <td className="p-6 text-sm text-slate-600 border-r border-slate-100">{row.coordinatorHonorium.toLocaleString()}</td>
                    <td className="p-6 text-sm text-slate-600 border-r border-slate-100">{row.trustFund.toLocaleString()}</td>
                    <td className="p-6 text-sm font-bold text-emerald-600 border-r border-slate-100">{row.totalMP.toLocaleString()}</td>
                    <td className="p-6 text-sm text-slate-600 border-r border-slate-100">{row.deductionPerSession.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td className="p-6 text-sm font-bold text-blue-600">{row.receivedByMC.toLocaleString()}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Notes Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Info className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl  italic font-medium text-slate-900">Important Notes</h2>
            </div>
            
            <div className="space-y-4">
              {NOTES.map((note, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm"
                >
                  <div className="mt-1 w-5 h-5 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-slate-400">
                    {idx + 1}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {note}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#065a82] lg:h-[470px] rounded-[2.5rem] p-12 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
            
            <div className="relative lg z-10 space-y-5">
              <h3 className="text-3xl  italic font-medium">Our Mission</h3>
              <p className="text-slate-400 leading-relaxed font-light">
                The Moral Parenting Trust is dedicated to fostering educational excellence and moral growth. Through a transparent and structured scholarship program, we connect compassionate sponsors with deserving students, ensuring that financial barriers never stand in the way of a bright future.
              </p>
              <div className="pt-8 border-t border-white/10 flex flex-wrap gap-6">
                <div className="space-y-1">
                  <div className="lg:text-2xl text-xl font-medium">100%</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Transparency</div>
                </div>
                <div className="space-y-1">
                  <div className="lg:text-2xl text-xl font-medium">6 Levels</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Academic Support</div>
                </div>
                <div className="space-y-1">
                  <div className="lg:text-2xl text-xl font-medium">Bi-Monthly</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Distributions</div>
                </div>
              </div>
              <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-semibold hover:bg-slate-100 transition-colors shadow-lg shadow-white/5">
                Become a Moral Parent
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
