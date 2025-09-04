import { motion } from "framer-motion";

export default function FloatingHearts() {
  const hearts = [
    { id: 1, emoji: "💕", top: "10%", left: "10%", delay: 0 },
    { id: 2, emoji: "💖", top: "20%", left: "80%", delay: 1 },
    { id: 3, emoji: "💗", top: "60%", left: "15%", delay: 2 },
    { id: 4, emoji: "💝", top: "80%", left: "85%", delay: 1.5 },
    { id: 5, emoji: "💘", top: "40%", left: "70%", delay: 0.5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="floating-heart text-2xl absolute"
          style={{ 
            top: heart.top, 
            left: heart.left,
          }}
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: heart.delay
          }}
          data-testid={`floating-heart-${heart.id}`}
        >
          {heart.emoji}
        </motion.div>
      ))}
    </div>
  );
}
