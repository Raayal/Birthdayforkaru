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
            
            <motion.div 
              className="bg-white rounded-3xl p-8 shadow-xl border-4 border-accent max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="dancing-script text-3xl text-primary mb-6" data-testid="text-birthday-wish">
                Happy Birthday Karuna ✨
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-final-message">
                So let me start the thing. When I first met you I felt like everything was just blooming around me like a perfect seed. I could feel the connection and for the first time I felt different for someone when I looked at you. It was different. I couldn't take my eyes off you and the time could freeze just as the movies. I could feel my heart beat fasten near you. Even when I'm around you, I feel the sensation of calmness. Idk maybe not everyone has seen this side of me but when I'm around you even my voice changes and the way I talk to people changes. It feels totally different. The time we have spent together just feels like a romantic movie. I thought something couldn't exist but when I saw you it had completely changed. I still remember the memories we have created together. If you ask me what I love the most about you, that is everything. Your eyes, your face , your body , your mindset, your energy, your soul, and ofc how can I forget the way you act around me, literally everything I love you that I couldn't even list it. You really make my half part in life. You really matter the most. I really appreciate taking part with you on the journey. For my pretty babe, I'm sorry if I couldn't be able to arrange something real ma but I really wanted to make this day special for both of us. You are really the greatest and the best person I have ever met in life. It's a special day, and for the special day I really wanted to be there. Tho I couldn't be there this year, I want to always be there for all upcoming birthdays. Thank you for showing me the love I always needed from you. You deserved the best out of the best. You deserve my everything. Happy birthday babe. I love you❤️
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
