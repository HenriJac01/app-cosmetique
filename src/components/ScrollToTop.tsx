import { useState, useEffect } from 'react';
// Utilisation de FontAwesome pour la cohérence avec votre Header/Footer
import { FaArrowUp } from 'react-icons/fa';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Optimisation de la performance du scroll
    let isThrottled = false;
    
    const toggleVisibility = () => {
      if (isThrottled) return;
      isThrottled = true;
      
      setTimeout(() => {
        setIsVisible(window.scrollY > 300);
        isThrottled = false;
      }, 150); // Évite de surcharger le processeur à chaque pixel scrollé
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Structure HTML */}
      <div className="scroll-btn-container">
        <button
          className={`scroll-to-top-btn ${isVisible ? 'is-active' : ''}`}
          onClick={scrollToTop}
          aria-label="Retour en haut de page"
          title="Retour en haut de page"
        >
          <FaArrowUp className="scroll-btn-icon" />
        </button>
      </div>
    </>
  );
}
