// Importation des vrais logos depuis FontAwesome (react-icons)
import { FaInstagram, FaTiktok, FaPinterest } from 'react-icons/fa';

export function Footer() {
  return (
    <>
      {/* Structure HTML du composant */}
      <footer id="footer" className="custom-footer shell">
        <div className="footer-top">
          <div className="footer-brand-section">
            <h3>Eclat Botanique</h3>
            <p> Le rituel botanique d’excellence pour révéler la clarté et la vitalité originelles de votre peau.</p>
          </div>
          
          <div className="footer-links">
            <a href="#hero">Accueil</a>
            <a href="#products">Produits</a>
            <a href="#footer">Contact</a>
          </div>
          
          <div className="footer-social">
            <a href="#" className="social-link">
              <FaInstagram className="social-icon" />
              <span>Instagram</span>
            </a>

            <a href="#" className="social-link">
              <FaTiktok className="social-icon" />
              <span>TikTok</span>
            </a>

            <a href="#" className="social-link">
              <FaPinterest className="social-icon" />
              <span>Pinterest</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Eclat Botanique. Tous droits réservés.</span>
        </div>
      </footer>
    </>
  );
}
