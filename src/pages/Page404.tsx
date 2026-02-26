import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function Page404() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-100 px-6">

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

      {/* glass card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative backdrop-blur-xl bg-white/70 border border-white/40 shadow-[0_20px_80px_rgba(0,0,0,0.15)] rounded-3xl px-10 py-8 text-center max-w-lg w-full"
      >

        {/* animated 404 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-8xl font-bold bg-[#003566] bg-clip-text text-transparent"
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-3xl font-semibold text-gray-900"
        >
          Page not found
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-4 text-gray-600"
        >
          The page you are looking for doesn’t exist or has been moved.
        </motion.p>

        {/* buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex justify-center gap-4"
        >
          <Link
            to="/"
            className="px-6 py-3 rounded-xl bg-secondary text-white font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all"
          >
            Go Home
          </Link>

          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl bg-white/70 backdrop-blur-md border border-gray-200 text-gray-800 font-semibold hover:bg-white transition-all"
          >
            Contact Support
          </Link>
        </motion.div>

      </motion.div>

    </main>
  );
}