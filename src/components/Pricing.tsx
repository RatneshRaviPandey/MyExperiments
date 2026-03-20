import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const plans = [
  {
    name: 'Starter',
    price: { monthly: 0, annual: 0 },
    description: 'Perfect for side projects and learning.',
    color: 'from-gray-400 to-gray-500',
    features: [
      '5 Projects',
      '10 GB Storage',
      'Community Support',
      'CI/CD Pipeline',
      '1 Team Member',
    ],
    cta: 'Get started free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: { monthly: 29, annual: 23 },
    description: 'For professional developers and small teams.',
    color: 'from-violet-500 to-pink-500',
    features: [
      'Unlimited Projects',
      '100 GB Storage',
      'Priority Support',
      'Advanced Analytics',
      '10 Team Members',
      'Custom Domains',
      'AI Code Assist',
    ],
    cta: 'Start Pro trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: 99, annual: 79 },
    description: 'For large teams that need maximum control.',
    color: 'from-cyan-500 to-blue-500',
    features: [
      'Unlimited Everything',
      '1 TB Storage',
      'Dedicated Support',
      'SSO & SAML',
      'Unlimited Members',
      'SLA Guarantee',
      'On-Premise Option',
      'Custom Contracts',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [annual, setAnnual] = useState(false);

  return (
    <section
      id="pricing"
      ref={ref}
      className={`py-24 ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
          >
            Pricing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-4xl sm:text-5xl font-extrabold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Simple,{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              transparent pricing
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className={`text-lg max-w-xl mx-auto mb-8 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            No hidden fees. Cancel any time. Scale only when you need to.
          </motion.p>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3"
          >
            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(v => !v)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                annual ? 'bg-violet-600' : isDark ? 'bg-gray-700' : 'bg-gray-300'
              }`}
            >
              <motion.div
                animate={{ x: annual ? 24 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
              />
            </button>
            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Annual{' '}
              <span className="text-emerald-400 font-semibold text-xs">Save 20%</span>
            </span>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl border p-8 ${
                plan.highlighted
                  ? 'border-violet-500 bg-gradient-to-b from-violet-600/10 to-pink-600/5 shadow-2xl shadow-violet-500/20'
                  : isDark
                  ? 'bg-gray-900 border-gray-800'
                  : 'bg-white border-gray-200 shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              <div
                className={`w-10 h-10 rounded-xl mb-4 bg-gradient-to-br ${plan.color}`}
              />
              <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className={`text-5xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ${annual ? plan.price.annual : plan.price.monthly}
                </span>
                <span className={`text-sm ml-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.price.monthly === 0 ? '' : '/mo'}
                </span>
              </div>
              <a
                href="#contact"
                className={`block text-center py-3 rounded-full font-semibold text-sm mb-8 transition-all hover:scale-105 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg shadow-violet-500/25'
                    : isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </a>
              <ul className="space-y-3">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check size={16} className="text-emerald-400 flex-shrink-0" />
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
