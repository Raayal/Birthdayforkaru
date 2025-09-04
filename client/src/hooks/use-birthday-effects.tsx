import { useState, useCallback } from "react";

interface SurpriseContent {
  emoji: string;
  title: string;
  message: string;
}

export function useBirthdayEffects() {
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState<SurpriseContent | null>(null);

  const showSurprise = useCallback((content: SurpriseContent) => {
    setModalContent(content);
    setShowModal(true);
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setModalContent(null);
  }, []);

  const createHeartBurst = useCallback((element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 6; i++) {
      const heart = document.createElement('div');
      heart.innerHTML = '💕';
      heart.className = 'heart-particle text-2xl fixed z-50';
      heart.style.left = centerX + 'px';
      heart.style.top = centerY + 'px';
      heart.style.animationDelay = (i * 0.1) + 's';
      
      const angle = (i / 6) * 2 * Math.PI;
      const distance = 50 + Math.random() * 50;
      setTimeout(() => {
        heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
      }, 10);
      
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 3000);
    }
  }, []);

  const createFloatingHeart = useCallback(() => {
    const heart = document.createElement('div');
    heart.innerHTML = ['💕', '💖', '💗', '💘', '💝'][Math.floor(Math.random() * 5)];
    heart.className = 'heart-particle text-3xl fixed z-40';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = window.innerHeight + 'px';
    heart.style.animationDuration = (2 + Math.random() * 2) + 's';
    
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }, []);

  const triggerConfetti = useCallback(() => {
    const confettiColors = ['🎊', '🎉', '✨', '🌟', '💫', '🎈', '🎂', '💕', '💖', '🦋'];
    
    for (let i = 0; i < 60; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.innerHTML = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.className = 'heart-particle text-3xl fixed z-40';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-50px';
        confetti.style.animationDuration = (2 + Math.random() * 3) + 's';
        
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
      }, i * 30);
    }
  }, []);

  const triggerHeartBurst = useCallback((element: HTMLElement) => {
    createHeartBurst(element);
  }, [createHeartBurst]);

  return {
    showModal,
    modalContent,
    showSurprise,
    closeModal,
    triggerConfetti,
    triggerHeartBurst,
    createFloatingHeart,
  };
}
