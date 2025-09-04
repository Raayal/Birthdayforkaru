import { useState } from "react";
import { motion } from "framer-motion";

interface InteractiveMessagesProps {
  onEmojiClick: (surprise: { emoji: string; title: string; message: string }) => void;
  onCelebrate: () => void;
}

export default function InteractiveMessages({ onEmojiClick, onCelebrate }: InteractiveMessagesProps) {
  const [currentMessage, setCurrentMessage] = useState("Tap the emojis above to see sweet messages! 💕");
  const [ageClicked, setAgeClicked] = useState(false);

  const emojiMessages = [
    "You're the sweetest person I know! 🍯",
    "Your smile could power the whole world! 🔆",
    "You make my heart skip beats! 💓",
    "You're my favorite notification! 📱💕",
    "You're perfectly imperfect and I love it! ✨",
    "You make ordinary moments extraordinary! 🌟",
    "Your hugs are my safe place! 🤗",
    "You're my daily dose of happiness! 😊"
  ];

  const emojis = ["😘", "🥰", "😍", "🤗", "😚", "🌟", "💫", "🦋"];

  const handleEmojiClick = (index: number, event: React.MouseEvent<HTMLButtonElement>) => {
    const message = emojiMessages[index];
    setCurrentMessage(message);
    
    // Show in modal too
    onEmojiClick({
      emoji: emojis[index],
      title: "Sweet Message!",
      message: message
    });
  };

  const handleAgeClick = () => {
    if (!ageClicked) {
      setAgeClicked(true);
      onEmojiClick({
        emoji: "🎂",
        title: "Another Amazing Year!",
        message: "25 years of being absolutely incredible! Here's to many more! 🥳"
      });
    }
  };

  return (
    <section className="py-16 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          className="dancing-script text-5xl md:text-6xl text-center text-primary mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="heading-celebration"
        >
          Celebrating You! 🎉
        </motion.h2>
        
        {/* Interactive Age Counter */}
        <motion.div 
          className="mb-12 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-block bg-white rounded-3xl p-8 shadow-xl border-4 border-primary">
            <p className="text-lg text-muted-foreground mb-4 dancing-script" data-testid="text-age-intro">
              You are now...
            </p>
            <motion.div 
              className="text-8xl md:text-9xl font-bold birthday-counter cursor-pointer"
              onClick={handleAgeClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={ageClicked ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.5 }}
              data-testid="button-age-counter"
            >
              25
            </motion.div>
            <p className="text-lg text-muted-foreground mt-4 dancing-script" data-testid="text-age-outro">
              years of pure amazingness! ✨
            </p>
            <motion.button 
              className="mt-6 bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-all transform hover:scale-105"
              onClick={onCelebrate}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="button-celebrate"
            >
              🎊 Celebrate! 🎊
            </motion.button>
          </div>
        </motion.div>

        <motion.h2 
          className="dancing-script text-5xl md:text-6xl text-center text-primary mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="heading-tap-love"
        >
          Tap for More Love! 💕
        </motion.h2>
        
        {/* Interactive Message Bubbles */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 justify-items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {emojis.map((emoji, index) => (
            <motion.button
              key={index}
              className={`rounded-full w-20 h-20 flex items-center justify-center text-2xl transition-all ${
                index % 3 === 0 ? 'bg-primary text-primary-foreground' :
                index % 3 === 1 ? 'bg-secondary text-secondary-foreground' :
                'bg-accent text-accent-foreground'
              }`}
              onClick={(e) => handleEmojiClick(index, e)}
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              data-testid={`button-emoji-${index + 1}`}
            >
              {emoji}
            </motion.button>
          ))}
        </motion.div>

        {/* Message Display Area */}
        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-xl border-2 border-primary min-h-32 flex items-center justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="dancing-script text-2xl text-muted-foreground text-center" data-testid="text-message-display">
            {currentMessage}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
