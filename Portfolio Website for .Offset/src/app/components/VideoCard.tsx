import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface VideoCardProps {
  title: string;
  duration: string;
  onClick: () => void;
  isShort?: boolean;
}

export function VideoCard({ title, duration, onClick, isShort = false }: VideoCardProps) {
  const appleEasing = [0.25, 0.1, 0.25, 1];

  return (
    <motion.button
      onClick={onClick}
      className={`group relative overflow-hidden ${
        isShort ? 'w-52 flex-shrink-0' : 'w-full'
      } ${isShort ? 'aspect-[9/16]' : 'aspect-video'}`}
      style={{
        backgroundColor: '#0f0f0f',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.05)',
      }}
      whileHover={{
        y: -4,
        borderColor: 'rgba(41, 121, 255, 0.3)',
        transition: { duration: 0.3, ease: appleEasing },
      }}
    >
      {/* Noise texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          opacity: 0.03,
          mixBlendMode: 'overlay',
        }}
      />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(41, 121, 255, 0.1) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-6">
        {/* Play Icon */}
        <motion.div
          className="mb-4"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3, ease: appleEasing }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              border: '2px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <Play size={20} className="text-white ml-1 group-hover:text-[#2979FF] transition-colors duration-300" fill="currentColor" />
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="text-white text-center mb-2" style={{ fontSize: isShort ? '14px' : '16px', fontWeight: 500 }}>
          {title}
        </h3>

        {/* Duration */}
        <p className="text-[#999999]" style={{ fontSize: isShort ? '12px' : '14px' }}>
          {duration}
        </p>
      </div>
    </motion.button>
  );
}
