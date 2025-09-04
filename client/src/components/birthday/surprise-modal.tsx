import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface SurpriseContent {
  emoji: string;
  title: string;
  message: string;
}

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: SurpriseContent | null;
}

export default function SurpriseModal({ isOpen, onClose, content }: SurpriseModalProps) {
  if (!content) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="modal-overlay"
        >
          <motion.div
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border-4 border-primary relative"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            data-testid="modal-content"
          >
            <button 
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              onClick={onClose}
              data-testid="button-close-modal"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="text-center">
              <motion.div 
                className="text-6xl mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                data-testid="modal-emoji"
              >
                {content.emoji}
              </motion.div>
              
              <motion.h3 
                className="dancing-script text-3xl text-primary mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                data-testid="modal-title"
              >
                {content.title}
              </motion.h3>
              
              <motion.p 
                className="text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                data-testid="modal-message"
              >
                {content.message}
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
