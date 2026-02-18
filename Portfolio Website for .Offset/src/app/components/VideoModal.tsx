import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  duration: string;
}

export function VideoModal({ isOpen, onClose, title, duration }: VideoModalProps) {
  const appleEasing = [0.25, 0.1, 0.25, 1];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.95)',
              backdropFilter: 'blur(20px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: appleEasing }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: appleEasing }}
          >
            <div
              className="relative w-full max-w-5xl rounded-2xl p-6 md:p-8"
              style={{
                backgroundColor: '#0f0f0f',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                }}
              >
                <X size={20} className="text-white" />
              </button>

              {/* Video placeholder */}
              <div
                className="w-full aspect-video rounded-lg mb-6 flex items-center justify-center"
                style={{
                  backgroundColor: '#000000',
                }}
              >
                <p className="text-[#666666]">YouTube embed placeholder</p>
              </div>

              {/* Title and duration */}
              <h3 className="text-white text-2xl mb-2" style={{ fontWeight: 600 }}>
                {title}
              </h3>
              <p className="text-[#999999]">{duration}</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
