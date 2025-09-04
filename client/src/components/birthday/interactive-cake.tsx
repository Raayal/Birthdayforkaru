import { useState } from "react";
import { motion } from "framer-motion";

interface InteractiveCakeProps {
  onCandleClick: (element: HTMLElement) => void;
}

export default function InteractiveCake({ onCandleClick }: InteractiveCakeProps) {
  const [blownCandles, setBlownCandles] = useState<Set<number>>(new Set());
  
  const handleCandleClick = (candleIndex: number, event: React.MouseEvent<HTMLDivElement>) => {
    if (!blownCandles.has(candleIndex)) {
      setBlownCandles(prev => new Set([...Array.from(prev), candleIndex]));
      onCandleClick(event.currentTarget);
      
      // Show special message when all candles are blown
      if (blownCandles.size === 2) { // Will be 3 after this click
        setTimeout(() => {
          // This will be handled by the parent component's modal system
        }, 500);
      }
    }
  };

  return (
    <div className="inline-block relative" data-testid="cake-container">
      <motion.div 
        className="text-8xl md:text-9xl mb-4"
        animate={{ rotate: [0, -2, 2, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        data-testid="cake-emoji"
      >
        🎂
      </motion.div>
      
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 flex space-x-2">
        {[1, 2, 3].map((candleNum) => (
          <motion.div
            key={candleNum}
            className={`text-2xl cursor-pointer transition-all duration-300 hover:scale-110 ${
              blownCandles.has(candleNum) ? 'opacity-30 scale-75' : ''
            }`}
            onClick={(e) => handleCandleClick(candleNum, e)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            data-testid={`candle-${candleNum}`}
          >
            🕯️
          </motion.div>
        ))}
      </div>
      
      <p className="text-sm text-muted-foreground mt-4 dancing-script text-xl" data-testid="text-cake-instructions">
        Make a wish and click the candles! 🌟
      </p>
      
      {blownCandles.size === 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-16 left-1/2 transform -translate-x-1/2 text-4xl"
          data-testid="wish-granted-indicator"
        >
          ✨
        </motion.div>
      )}
    </div>
  );
}
