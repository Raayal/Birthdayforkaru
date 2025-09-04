import { useState } from "react";
import { motion } from "framer-motion";

interface LoveNotesProps {
  onNoteClick: (element: HTMLElement) => void;
}

export default function LoveNotes({ onNoteClick }: LoveNotesProps) {
  const [revealedNotes, setRevealedNotes] = useState<Set<number>>(new Set());

  const notes = [
    {
      id: 1,
      emoji: "💌",
      title: "Why I Love You",
      hiddenMessage: "Your smile lights up my entire world, and your laugh is my favorite sound in the universe! 🌟"
    },
    {
      id: 2,
      emoji: "💝",
      title: "My Promise",
      hiddenMessage: "I promise to make every birthday even more special than the last! 🎂✨"
    },
    {
      id: 3,
      emoji: "🌹",
      title: "You Are",
      hiddenMessage: "The most beautiful, kind, and amazing person I've ever met! You make life magical! 🦄"
    },
    {
      id: 4,
      emoji: "🎁",
      title: "Your Gift",
      hiddenMessage: "Your real gift is the memories we have created together but i really wanted to gift you something in real 🎀"
    },
    {
      id: 5,
      emoji: "🌈",
      title: "Our Future",
      hiddenMessage: "I can't wait to celebrate many more birthdays with you by my side! Forever and always! 💍"
    },
    {
      id: 6,
      emoji: "💫",
      title: "Today & Always",
      hiddenMessage: "You deserve to be celebrated not just today, but every single day! Happy Birthday, my love! 🥳"
    }
  ];

  const handleNoteClick = (noteId: number, event: React.MouseEvent<HTMLDivElement>) => {
    if (!revealedNotes.has(noteId)) {
      setRevealedNotes(prev => new Set([...Array.from(prev), noteId]));
      onNoteClick(event.currentTarget);
    }
  };

  return (
    <section className="py-16 px-4 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          className="dancing-script text-5xl md:text-6xl text-center text-primary mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="heading-love-notes"
        >
          Love Notes Just for You 💌
        </motion.h2>
        
        <motion.p 
          className="text-center text-muted-foreground mb-12 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          data-testid="text-notes-instructions"
        >
          Click each envelope to read your special messages!
        </motion.p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note, index) => (
            <motion.div
              key={note.id}
              className="cursor-pointer"
              onClick={(e) => handleNoteClick(note.id, e)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-testid={`note-envelope-${note.id}`}
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-accent transition-all duration-300">
                <div className="text-center">
                  <div className="text-5xl mb-4" data-testid={`emoji-note-${note.id}`}>
                    {note.emoji}
                  </div>
                  <h3 className="dancing-script text-2xl text-primary mb-3" data-testid={`title-note-${note.id}`}>
                    {note.title}
                  </h3>
                  <div className="text-muted-foreground min-h-16 flex items-center justify-center" data-testid={`content-note-${note.id}`}>
                    {revealedNotes.has(note.id) ? (
                      <motion.p
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        {note.hiddenMessage}
                      </motion.p>
                    ) : (
                      <p>Click to reveal... 💕</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
