import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { VideoCard } from './VideoCard';
import { VideoModal } from './VideoModal';

export function ShortsSection() {
  const ref = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const appleEasing = [0.25, 0.1, 0.25, 1];

  const [selectedVideo, setSelectedVideo] = useState<{ title: string; duration: string } | null>(null);
  const [showHint, setShowHint] = useState(true);

  const shorts = [
    { title: 'Hook in 3 Seconds', duration: '0:58' },
    { title: 'Editing Trick', duration: '0:45' },
    { title: 'Why Pacing Matters', duration: '1:00' },
    { title: 'Color Grade in 60s', duration: '0:59' },
  ];

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (scrollRef.current && isInView) {
        e.preventDefault();
        scrollRef.current.scrollLeft += e.deltaY;
        setShowHint(false);
      }
    };

    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (scrollElement) {
        scrollElement.removeEventListener('wheel', handleWheel);
      }
    };
  }, [isInView]);

  return (
    <>
      <section
        ref={ref}
        className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20"
        style={{ backgroundColor: '#000000' }}
      >
        <div className="relative z-10 w-full max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="mb-12">
            <motion.p
              className="text-[#666666] mb-3"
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
              02 — Shorts
            </motion.p>

            <motion.h2
              className="text-white"
              style={{
                fontSize: 'clamp(48px, 6vw, 72px)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
              }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.9, ease: appleEasing, delay: 0.1 }}
            >
              Quick Cuts.
            </motion.h2>
          </div>

          {/* Horizontal Scroll Strip */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 0.9, ease: appleEasing, delay: 0.2 }}
          >
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide touch-pan-x"
              style={{
                scrollBehavior: 'smooth',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {shorts.map((short, index) => (
                <motion.div
                  key={short.title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                  transition={{ duration: 0.6, ease: appleEasing, delay: 0.4 + index * 0.1 }}
                >
                  <VideoCard
                    title={short.title}
                    duration={short.duration}
                    onClick={() => setSelectedVideo(short)}
                    isShort
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hint text */}
          {showHint && (
            <motion.p
              className="text-center text-[#666666] mt-6"
              style={{ fontSize: '12px' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              ← scroll to explore →
            </motion.p>
          )}
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        title={selectedVideo?.title || ''}
        duration={selectedVideo?.duration || ''}
      />

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
