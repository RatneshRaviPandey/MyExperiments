import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const faqs = [
  {
    q: 'Is there a free plan?',
    a: 'Yes! Our Starter plan is completely free, forever. No credit card required. You get 5 projects, 10 GB storage, and full access to our core CI/CD pipeline.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Absolutely. There are no long-term contracts. Cancel your subscription at any time from your account settings and you will not be charged again.',
  },
  {
    q: 'How does the AI assistant work?',
    a: 'Our AI assistant is powered by the latest large language models, fine-tuned on engineering workflows. It can generate code, write documentation, suggest refactors, and automate repetitive tasks directly inside your projects.',
  },
  {
    q: 'What security certifications do you hold?',
    a: 'NexGen is SOC 2 Type II certified, GDPR compliant, and ISO 27001 certified. We conduct third-party penetration tests quarterly and publish transparency reports.',
  },
  {
    q: 'Do you offer on-premise deployment?',
    a: 'Yes, on-premise and private cloud deployment is available on the Enterprise plan. Reach out to our sales team and we will help you architect a solution that fits your infrastructure requirements.',
  },
  {
    q: 'What SLA do you offer?',
    a: 'Pro plans receive a 99.9% uptime SLA. Enterprise customers receive a 99.99% SLA with a dedicated incident response team available 24/7.',
  },
];

export default function FAQ() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      ref={ref}
      className={`py-24 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-amber-500/10 text-amber-400 border border-amber-500/20"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className={`text-4xl sm:text-5xl font-extrabold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Common{' '}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              questions
            </span>
          </motion.h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07 }}
              className={`rounded-xl border overflow-hidden ${
                isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {faq.q}
                </span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={18} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className={`px-5 pb-5 text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
