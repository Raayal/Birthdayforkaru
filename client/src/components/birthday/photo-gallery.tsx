import { motion } from "framer-motion";

interface PhotoGalleryProps {
  onPhotoClick: (surprise: { emoji: string; title: string; message: string }) => void;
}

export default function PhotoGallery({ onPhotoClick }: PhotoGalleryProps) {
  const memories = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Birthday celebration",
      caption: "Our first birthday together 💕",
      surprise: { emoji: "📸", title: "Memory Lane", message: "Every photo with you is a treasure!" }
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Romantic moment",
      caption: "That perfect sunset 🌅",
      surprise: { emoji: "💫", title: "Perfect Moment", message: "This moment was perfect because you were there!" }
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Heart hands gesture",
      caption: "You complete my heart 💖",
      surprise: { emoji: "🌅", title: "Beautiful View", message: "The view was beautiful, but not as beautiful as you!" }
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      alt: "Birthday party decorations",
      caption: "Every celebration with you ✨",
      surprise: { emoji: "🎉", title: "Celebration", message: "Every moment with you deserves to be celebrated!" }
    }
  ];

  return (
    <section className="py-16 px-4 bg-card relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="dancing-script text-5xl md:text-6xl text-center text-primary mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="heading-gallery"
        >
          Our Beautiful Memories ✨
        </motion.h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              className="bg-white rounded-2xl p-3 shadow-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:rotate-1"
              onClick={() => onPhotoClick(memory.surprise)}
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-testid={`photo-memory-${memory.id}`}
            >
              <img 
                src={memory.src}
                alt={memory.alt}
                className="w-full h-48 object-cover rounded-xl mb-3"
                data-testid={`img-memory-${memory.id}`}
              />
              <p className="text-sm text-center text-muted-foreground dancing-script" data-testid={`text-caption-${memory.id}`}>
                {memory.caption}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="dancing-script text-2xl text-muted-foreground" data-testid="text-photo-instructions">
            Click on any photo to see a special message! 📸💕
          </p>
        </motion.div>
      </div>
    </section>
  );
}
