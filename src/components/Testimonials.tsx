import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO, CloudScale',
    avatar: 'SC',
    color: 'from-violet-400 to-purple-500',
    rating: 5,
    text: 'NexGen cut our deployment time by 80%. The zero-downtime deploys and global edge network are game changers. Our team ships features 3× faster now.',
  },
  {
    name: 'Marcus Johnson',
    role: 'Lead Engineer, DataFlow',
    avatar: 'MJ',
    color: 'from-pink-400 to-rose-500',
    rating: 5,
    text: 'The AI-powered features are genuinely useful — not just marketing fluff. Code generation and smart alerts have saved us dozens of hours every week.',
  },
  {
    name: 'Priya Patel',
    role: 'Founder, Launchpad',
    avatar: 'PP',
    color: 'from-cyan-400 to-blue-500',
    rating: 5,
    text: 'As a solo founder I needed something that could scale. NexGen\'s 200+ integrations let me plug in every tool I already use. Absolutely worth every penny.',
  },
  {
    name: 'Tom Wilson',
    role: 'VP Engineering, Nexus',
    avatar: 'TW',
    color: 'from-green-400 to-teal-500',
    rating: 5,
    text: 'Security was our #1 concern. SOC 2 certification, end-to-end encryption, and RBAC out of the box. The compliance team loves it.',
  },
  {
    name: 'Aisha Roberts',
    role: 'Product Manager, Orbit',
    avatar: 'AR',
    color: 'from-orange-400 to-amber-500',
    rating: 5,
    text: 'Real-time analytics are stunning. I can see exactly what users are doing and make decisions instantly. The UX is also beautiful — my whole team adopted it immediately.',
  },
  {
    name: 'Liam Turner',
    role: 'DevOps Lead, Horizon',
    avatar: 'LT',
    color: 'from-indigo-400 to-violet-500',
    rating: 5,
    text: 'The global edge network is no joke. We serve users in 40 countries and every single one gets <50ms load times. Customer complaints about speed dropped to zero.',
  },
];

export default function Testimonials() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`py-24 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-pink-500/10 text-pink-400 border border-pink-500/20"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-4xl sm:text-5xl font-extrabold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Loved by{' '}
            <span className="bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
              thousands
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className={`text-lg max-w-xl mx-auto ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Don't just take our word for it — hear what engineering leaders are saying.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`p-6 rounded-2xl border transition-all ${
                isDark
                  ? 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                  : 'bg-gray-50 border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md'
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold bg-gradient-to-br ${t.color}`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {t.name}
                  </div>
                  <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
