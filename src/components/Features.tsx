import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Zap,
  Shield,
  BarChart2,
  Globe,
  Cpu,
  Layers,
  RefreshCw,
  Bell,
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const features = [
  {
    icon: <Zap size={24} />,
    title: 'Blazing Fast',
    description:
      'Optimised at every layer — from edge CDN to database queries — so your app loads in milliseconds anywhere in the world.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: <Shield size={24} />,
    title: 'Enterprise Security',
    description:
      'SOC 2 Type II certified. End-to-end encryption, role-based access control, and automated vulnerability scanning built in.',
    color: 'from-green-400 to-teal-500',
  },
  {
    icon: <BarChart2 size={24} />,
    title: 'Real-Time Analytics',
    description:
      'Track user behaviour, conversion funnels, and performance metrics in a beautiful dashboard updated every second.',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    icon: <Globe size={24} />,
    title: 'Global Edge Network',
    description:
      '200+ edge locations worldwide. Your content is served from the nearest node, guaranteeing <50ms response times.',
    color: 'from-violet-400 to-purple-500',
  },
  {
    icon: <Cpu size={24} />,
    title: 'AI-Powered',
    description:
      'Built-in AI assistants for code generation, content creation, and smart automation that learns your workflow.',
    color: 'from-pink-400 to-rose-500',
  },
  {
    icon: <Layers size={24} />,
    title: '200+ Integrations',
    description:
      'Connect your favourite tools — Slack, GitHub, Jira, Stripe, and hundreds more — with one-click integrations.',
    color: 'from-cyan-400 to-sky-500',
  },
  {
    icon: <RefreshCw size={24} />,
    title: 'Zero-Downtime Deploys',
    description:
      'Blue-green deployments and automatic rollback ensure your users never experience downtime during updates.',
    color: 'from-lime-400 to-emerald-500',
  },
  {
    icon: <Bell size={24} />,
    title: 'Smart Alerts',
    description:
      'Intelligent alerting that learns your baseline and notifies you only when something truly needs your attention.',
    color: 'from-amber-400 to-yellow-500',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="features"
      ref={ref}
      className={`py-24 ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-violet-500/10 text-violet-400 border border-violet-500/20"
          >
            Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-4xl sm:text-5xl font-extrabold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              succeed
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`max-w-2xl mx-auto text-lg ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            A carefully crafted toolkit that covers the complete lifecycle of modern
            software — from idea to production and beyond.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map(f => (
            <motion.div
              key={f.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`relative p-6 rounded-2xl border group cursor-default transition-colors ${
                isDark
                  ? 'bg-gray-900 border-gray-800 hover:border-gray-700'
                  : 'bg-white border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md'
              }`}
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-violet-600/5 to-pink-600/5" />

              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${f.color} text-white shadow-lg`}
              >
                {f.icon}
              </div>
              <h3
                className={`font-bold text-lg mb-2 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                {f.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
