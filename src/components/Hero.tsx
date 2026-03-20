import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' as const },
  }),
};

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-16 ${
        isDark ? 'bg-gray-950' : 'bg-gray-50'
      }`}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-violet-600/20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-pink-600/20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
          <span
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border ${
              isDark
                ? 'bg-violet-500/10 border-violet-500/30 text-violet-300'
                : 'bg-violet-50 border-violet-200 text-violet-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            🚀 Trusted by 50,000+ developers worldwide
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6"
        >
          <span className={isDark ? 'text-white' : 'text-gray-900'}>
            Build the future,{' '}
          </span>
          <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            ship faster
          </span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className={`max-w-2xl mx-auto text-lg sm:text-xl mb-10 leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          NexGen is the all-in-one platform that empowers teams to design, develop,
          and deploy world-class products — faster than ever before.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 text-white font-semibold text-base shadow-lg shadow-violet-500/25 hover:shadow-violet-500/50 hover:scale-105 transition-all duration-300"
          >
            Start for free <ArrowRight size={18} />
          </a>
          <a
            href="#features"
            className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base border transition-all duration-300 hover:scale-105 ${
              isDark
                ? 'border-gray-700 text-gray-300 hover:border-violet-500 hover:text-violet-400'
                : 'border-gray-300 text-gray-700 hover:border-violet-400 hover:text-violet-600'
            }`}
          >
            <Play size={16} fill="currentColor" /> Watch demo
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto p-8 rounded-2xl border ${
            isDark
              ? 'bg-gray-900/50 border-gray-800'
              : 'bg-white/80 border-gray-200'
          } backdrop-blur-sm`}
        >
          {[
            { value: '50K+', label: 'Active Users' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '200+', label: 'Integrations' },
            { value: '4.9★', label: 'Avg. Rating' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className={`text-sm mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
