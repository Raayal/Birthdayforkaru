import { useEffect } from "react";
import HeroSection from "@/components/birthday/hero-section";
import PhotoGallery from "@/components/birthday/photo-gallery";
import InteractiveMessages from "@/components/birthday/interactive-messages";
import LoveNotes from "@/components/birthday/love-notes";
import FinalSurprise from "@/components/birthday/final-surprise";
import SurpriseModal from "@/components/birthday/surprise-modal";
import FloatingHearts from "@/components/birthday/floating-hearts";
import { useBirthdayEffects } from "@/hooks/use-birthday-effects";

export default function BirthdayPage() {
  const { 
    showModal, 
    modalContent, 
    closeModal, 
    triggerConfetti, 
    triggerHeartBurst,
    createFloatingHeart,
    showSurprise 
  } = useBirthdayEffects();

  useEffect(() => {
    document.title = "Happy Birthday My Love ❤️";
    
    // Create periodic floating hearts
    const interval = setInterval(createFloatingHeart, 3000);
    return () => clearInterval(interval);
  }, [createFloatingHeart]);

  return (
    <div className="relative min-h-screen">
      <FloatingHearts />
      
      <HeroSection 
        onHeartClick={showSurprise}
        onCakeInteraction={triggerHeartBurst}
      />
      
      <PhotoGallery onPhotoClick={showSurprise} />
      
      <InteractiveMessages 
        onEmojiClick={showSurprise}
        onCelebrate={triggerConfetti}
      />
      
      <LoveNotes onNoteClick={triggerHeartBurst} />
      
      <FinalSurprise 
        onFinalSurprise={triggerConfetti}
        onSendHearts={() => {
          for (let i = 0; i < 20; i++) {
            setTimeout(createFloatingHeart, i * 100);
          }
          showSurprise({
            emoji: "💕",
            title: "Hearts Sent!",
            message: "Sending you all my love and a million hearts! You deserve them all! 💕💕💕"
          });
        }}
        onPartyMode={() => {
          triggerConfetti();
          showSurprise({
            emoji: "🎉",
            title: "PARTY TIME!",
            message: "It's your birthday! Time to party like it's the best day ever! 🎊🥳🎈"
          });
        }}
      />

      <SurpriseModal 
        isOpen={showModal}
        onClose={closeModal}
        content={modalContent}
      />
    </div>
  );
}
