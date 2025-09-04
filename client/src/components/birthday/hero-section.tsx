import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import InteractiveCake from "./interactive-cake";

interface HeroSectionProps {
  onHeartClick: (surprise: { emoji: string; title: string; message: string }) => void;
  onCakeInteraction: (element: HTMLElement) => void;
}

export default function HeroSection({ onHeartClick, onCakeInteraction }: HeroSectionProps) {
  const [revealedElements, setRevealedElements] = useState(0);

  useEffect(() => {
    // Progressive reveal animation
    const timer = setInterval(() => {
      setRevealedElements(prev => {
        if (prev < 4) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, 500);

    return () => clearInterval(timer);
  }, []);

  const heartSurprises = [
    { emoji: "💕", title: "Sweet!", message: "You make every day feel like a celebration!" },
    { emoji: "🌟", title: "Amazing!", message: "Just like you - absolutely amazing!" },
    { emoji: "🦋", title: "Beautiful!", message: "You're more beautiful inside and out!" },
    { emoji: "🌈", title: "Magical!", message: "You add magic to everything you touch!" },
    { emoji: "✨", title: "Wonderful!", message: "Today is wonderful because you're in it!" }
  ];

  const handleHeartClick = (index: number, event: React.MouseEvent<HTMLButtonElement>) => {
    const surprise = heartSurprises[index];
    onHeartClick(surprise);
    onCakeInteraction(event.currentTarget);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-4 py-8 z-10">
      <div className="max-w-4xl mx-auto">
        {/* Birthday Message Reveal */}
        <div className="mb-8">
          <motion.h1 
            className="dancing-script text-6xl md:text-8xl font-bold text-primary mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={revealedElements >= 1 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            data-testid="text-main-title"
          >
            Happy Birthday
          </motion.h1>
          
          <motion.h2 
            className="dancing-script text-4xl md:text-6xl text-secondary-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={revealedElements >= 2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            data-testid="text-sub-title"
          >
            My Beautiful Love ❤️
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={revealedElements >= 3 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            data-testid="text-intro"
          >
            Today is extra special because it's the day my favorite person was born! 
            Click around to discover all the surprises I've prepared just for you...
          </motion.p>
        </div>

        {/* Interactive Birthday Cake */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={revealedElements >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <InteractiveCake onCandleClick={onCakeInteraction} />
        </motion.div>

        {/* Clickable Hearts for Surprises */}
        <motion.div 
          className="grid grid-cols-3 md:grid-cols-5 gap-4 max-w-lg mx-auto"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={revealedElements >= 4 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {heartSurprises.map((_, index) => (
            <motion.button
              key={index}
              className="text-4xl animate-pulse-heart hover:scale-110 transition-transform"
              onClick={(e) => handleHeartClick(index, e)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
              data-testid={`button-heart-${index + 1}`}
            >
              {['❤️', '💖', '💕', '💗', '💝'][index]}
            </motion.button>
          ))}
        </motion.div>
        
        <motion.p 
          className="text-sm text-muted-foreground mt-4 dancing-script text-lg"
          initial={{ opacity: 0 }}
          animate={revealedElements >= 4 ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          data-testid="text-heart-instructions"
        >
          Click the hearts for sweet surprises! 💕
        </motion.p>
      </div>
    </section>
  );
}
