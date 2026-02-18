import { motion, useInView, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import { Plus, X, Instagram, Youtube, Twitter, Mail } from 'lucide-react';

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const appleEasing = [0.25, 0.1, 0.25, 1];

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What niches do you specialize in?',
      answer: 'We focus on commentary and business content — niches where retention, pacing, and trust-building matter most.',
    },
    {
      question: "What's your turnaround time?",
      answer: 'Typically 3–5 business days per video, depending on length and complexity.',
    },
    {
      question: 'What do you need to get started?',
      answer: 'Raw footage, any scripts or talking points, reference videos you like, and brand guidelines if you have them.',
    },
    {
      question: 'Do you offer revisions?',
      answer: 'Yes — every project includes two rounds of revisions to make sure the final cut is exactly right.',
    },
    {
      question: 'What software do you use?',
      answer: 'Adobe Premiere Pro for editing and Adobe After Effects for motion graphics and visual effects.',
    },
  ];

  const socials = [
    { label: 'Instagram', handle: '@offset.edits', icon: Instagram },
    { label: 'YouTube', handle: '@offsetedits', icon: Youtube },
    { label: 'Twitter/X', handle: '@offsetedits', icon: Twitter },
    { label: 'Email', handle: 'hello@offset.studio', icon: Mail },
  ];

  const handleFaqClick = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-20 mb-12 lg:mb-20">
          {/* Left column */}
          <div>
            <motion.p
              className="text-[#666666] mb-6"
              style={{
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                fontWeight: 500,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: appleEasing }}
            >
              04 — Let's Talk
            </motion.p>

            {/* Heading with word-by-word reveal */}
            <div className="mb-8 overflow-hidden">
              {['Let\'s', 'work', 'together.'].map((word, index) => (
                <motion.span
                  key={index}
                  className="text-white inline-block mr-6"
                  style={{
                    fontSize: 'clamp(60px, 8vw, 96px)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                  }}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.7, ease: appleEasing, delay: index * 0.15 }}
                >
                  {word}
                  {index < 2 && <br />}
                </motion.span>
              ))}
            </div>

            <motion.p
              className="text-[#999999] mb-10"
              style={{ fontSize: '16px', lineHeight: '1.6' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: appleEasing, delay: 0.5 }}
            >
              Have a project in mind? Let's build something worth watching.
            </motion.p>

            <motion.button
              className="group relative px-6 md:px-8 py-3 md:py-4 rounded-full transition-all duration-300"
              style={{
                border: '2px solid #2979FF',
                color: '#2979FF',
                fontWeight: 600,
                fontSize: '16px',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: appleEasing, delay: 0.6 }}
              whileHover={{
                backgroundColor: '#2979FF',
                color: '#000000',
              }}
              onClick={() => window.location.href = 'mailto:hello@offset.studio'}
            >
              Get in Touch →
            </motion.button>
          </div>

          {/* Right column - FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.7, ease: appleEasing, delay: 0.4 }}
          >
            <p
              className="text-[#666666] mb-8"
              style={{
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                fontWeight: 500,
              }}
            >
              FAQ
            </p>

            <div className="space-y-0">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  className="border-b"
                  style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, ease: appleEasing, delay: 0.5 + index * 0.08 }}
                >
                  <button
                    onClick={() => handleFaqClick(index)}
                    className="w-full py-6 flex items-start justify-between text-left group"
                  >
                    <span
                      className="text-white pr-6 group-hover:text-[#2979FF] transition-colors duration-300"
                      style={{ fontSize: '18px', fontWeight: 500 }}
                    >
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openFaqIndex === index ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: appleEasing }}
                      className="flex-shrink-0 mt-1"
                    >
                      {openFaqIndex === index ? (
                        <X size={20} style={{ color: '#2979FF' }} />
                      ) : (
                        <Plus size={20} style={{ color: '#2979FF' }} />
                      )}
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: appleEasing }}
                        className="overflow-hidden"
                      >
                        <p
                          className="text-[#999999] pb-6"
                          style={{ fontSize: '16px', lineHeight: '1.6' }}
                        >
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Socials strip */}
        <motion.div
          className="border-t pt-8"
          style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease: appleEasing, delay: 0.8 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {socials.map((social, index) => (
              <a
                key={social.label}
                href="#"
                className="group flex flex-col"
              >
                <p
                  className="text-[#666666] mb-2"
                  style={{
                    fontSize: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontWeight: 500,
                  }}
                >
                  {social.label}
                </p>
                <p
                  className="text-white group-hover:text-[#2979FF] transition-colors duration-300"
                  style={{ fontSize: '14px', fontWeight: 500 }}
                >
                  {social.handle}
                </p>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        className="text-center mt-16"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, ease: appleEasing, delay: 1 }}
      >
        <p className="text-[#333333]" style={{ fontSize: '12px' }}>
          © 2025 .Offset
        </p>
      </motion.div>
    </section>
  );
}
