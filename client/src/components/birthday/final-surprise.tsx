import { useState } from "react";
import { motion } from "framer-motion";

interface FinalSurpriseProps {
  onFinalSurprise: () => void;
  onSendHearts: () => void;
  onPartyMode: () => void;
}

export default function FinalSurprise({ onFinalSurprise, onSendHearts, onPartyMode }: FinalSurpriseProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleFinalSurpriseClick = () => {
    setIsRevealed(true);
    onFinalSurprise();
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-primary/10 to-secondary/10 relative">
      <div className="max-w-4xl mx-auto text-center">
        {!isRevealed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.button 
              className="bg-gradient-to-r from-primary to-secondary text-white px-12 py-4 rounded-full text-xl font-semibold transform transition-all shadow-lg dancing-script"
              onClick={handleFinalSurpriseClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="button-final-surprise"
            >
              🎂 One Final Surprise! 🎂
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="dancing-script text-6xl md:text-7xl text-primary mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              data-testid="heading-final-message"
            >
              I Love You So Much! 💖
            </motion.h2>
            
            {/* Romantic image */}
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Romantic couple"
                className="rounded-3xl shadow-2xl mx-auto max-w-md w-full"
                data-testid="img-romantic-couple"
              />
            </motion.div>

            <motion.div 
              className="bg-white rounded-3xl p-8 shadow-xl border-4 border-accent max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="dancing-script text-3xl text-primary mb-6" data-testid="text-birthday-wish">
                Happy Birthday to the most incredible woman in the world! 🌍
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-final-message">
                Every day with you feels like a celebration, but today is extra special. 
                You bring so much joy, love, and beauty into my life. 
                I hope this little interactive birthday card made you smile as much as you make me smile every single day! 
                I love you more than words can express! 💕✨
              </p>
              
              <motion.div 
                className="mt-8 flex justify-center space-x-4 flex-wrap gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <motion.button 
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-full hover:bg-primary/90 transition-all transform"
                  onClick={onSendHearts}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid="button-send-hearts"
                >
                  Send Hearts 💕
                </motion.button>
                <motion.button 
                  className="bg-accent text-accent-foreground px-6 py-3 rounded-full hover:bg-accent/90 transition-all transform"
                  onClick={onPartyMode}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid="button-party-mode"
                >
                  Party Mode 🎉
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
