import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { VideoCard } from './VideoCard';
import { VideoModal } from './VideoModal';

export function LongFormSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const appleEasing = [0.25, 0.1, 0.25, 1];

  const [selectedVideo, setSelectedVideo] = useState<{ title: string; duration: string } | null>(null);

  const videos = [
    { title: 'The Algorithm Explained', duration: '18:42' },
    { title: 'Why Most Businesses Fail Online', duration: '24:15' },
    { title: 'The Commentary Formula', duration: '31:08' },
    { title: 'Building a Brand From Zero', duration: '22:54' },
  ];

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
              01 — Long Form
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
              The Work.
            </motion.h2>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-[1100px]">
            {videos.map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.96 }}
                transition={{ duration: 0.7, ease: appleEasing, delay: 0.3 + index * 0.1 }}
              >
                <VideoCard
                  title={video.title}
                  duration={video.duration}
                  onClick={() => setSelectedVideo(video)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        title={selectedVideo?.title || ''}
        duration={selectedVideo?.duration || ''}
      />
    </>
  );
}
