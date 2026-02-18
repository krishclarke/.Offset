import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

export function HomeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const appleEasing = [0.25, 0.1, 0.25, 1];
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollIndicator(false);
      } else {
        setShowScrollIndicator(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const softwareTools = [
    { name: 'Premiere Pro', abbr: 'Pr', color: '#9999FF' },
    { name: 'After Effects', abbr: 'Ae', color: '#9999FF' },
    { name: 'DaVinci Resolve', abbr: 'Da', color: '#F9C84A' },
    { name: 'Photoshop', abbr: 'Ps', color: '#31A8FF' },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 overflow-hidden py-32"
      style={{ backgroundColor: '#000000' }}
    >
      {/* Subtle blue radial glow at center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(41, 121, 255, 0.08) 0%, transparent 50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex-1 flex flex-col">
        {/* Hero - Title and Tagline */}
        <div className="flex flex-col items-center justify-center flex-1 mb-24">
          <motion.h1
            className="text-white text-center mb-6"
            style={{
              fontSize: 'clamp(80px, 12vw, 160px)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.9, ease: appleEasing, delay: 0.1 }}
          >
            <span style={{ color: '#2979FF', lineHeight: '1' }}>.</span>Offset
          </motion.h1>

          <motion.p
            className="text-white text-center"
            style={{
              fontSize: '18px',
              opacity: 0.5,
              letterSpacing: '0.02em',
            }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 0.5 } : { opacity: 0 }}
            transition={{ duration: 0.7, ease: appleEasing, delay: 0.3 }}
          >
            We edit. You grow.
          </motion.p>
        </div>

        {/* About Section - Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 lg:gap-16 items-start">
          {/* Left column - About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, ease: appleEasing, delay: 0.5 }}
          >
            <h2
              className="text-white mb-8"
              style={{
                fontSize: 'clamp(32px, 4vw, 48px)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
              }}
            >
              About
            </h2>

            <p
              className="text-[#999999]"
              style={{
                fontSize: '16px',
                lineHeight: '1.7',
                opacity: 0.6,
              }}
            >
              With 2 years of professional experience in the digital content landscape, I've mastered the art of retention-based editing. My expertise lies specifically within the Commentary and Business niches, where pacing and visual clarity are paramount. I engineer viewer attention through optimized workflows that ensure your content not only looks premium but performs exceptionally well with the algorithm.
            </p>
          </motion.div>

          {/* Right column - Software Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, ease: appleEasing, delay: 0.6 }}
          >
            <div
              className="relative rounded-2xl p-6 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0a0a0a 0%, #000000 100%)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              {/* Top-right glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(41, 121, 255, 0.1) 0%, transparent 60%)',
                }}
              />

              <h3
                className="text-white mb-6 relative z-10"
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  opacity: 0.8,
                }}
              >
                Software Stack
              </h3>

              <div className="grid grid-cols-2 gap-3 relative z-10">
                {softwareTools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    className="group/tile relative rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      transition: 'all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)',
                    }}
                    whileHover={{
                      y: -2,
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      borderColor: 'rgba(41, 121, 255, 0.3)',
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, ease: appleEasing, delay: 0.7 + index * 0.08 }}
                  >
                    <motion.div
                      className="mb-2"
                      style={{
                        fontSize: '28px',
                        fontWeight: 700,
                        color: tool.color,
                      }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3, ease: appleEasing }}
                    >
                      {tool.abbr}
                    </motion.div>
                    <p
                      className="text-[#666666] group-hover/tile:text-white transition-colors duration-300 text-center"
                      style={{
                        fontSize: '9px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        fontWeight: 500,
                      }}
                    >
                      {tool.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      {showScrollIndicator && isInView && (
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <div className="relative w-0.5 h-16" style={{ backgroundColor: '#333333' }}>
            <motion.div
              className="absolute w-2 h-2 rounded-full left-1/2 transform -translate-x-1/2"
              style={{ backgroundColor: '#2979FF' }}
              animate={{
                y: [0, 48, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: appleEasing,
              }}
            />
          </div>
        </motion.div>
      )}
    </section>
  );
}
