import Container from "../primitives/Container";
import BrandLogo from "./BrandLogo";

function SiteFooter() {
  return (
    <footer className="footer">
      <Container className="footer-grid">
        <div>
          <h3 className="footer-brand">Sonia Hair Salon</h3>
          <p>
            Beauty and hair salon service for women and men in Highland Park, New Jersey. Precision cuts,
            color, styling, and healthy hair care.
          </p>
          <p className="footer-highlight">732-900-1583</p>
          <p>soniahairsalon@email.com</p>
          <div className="footer-socials" aria-label="Social links">
            <a className="social-pill" href="https://www.instagram.com/soniafloreshair/?hl=es" target="_blank" rel="noreferrer" aria-label="Instagram">
              <img src="/instagram-icon.svg" alt="Instagram" />
            </a>
            <a className="social-pill" href="https://www.facebook.com/profile.php?id=100063058268349" target="_blank" rel="noreferrer" aria-label="Facebook">
              <img src="/facebook-icon.svg" alt="Facebook" />
            </a>
            <a className="social-pill" href="https://www.instagram.com/soniafloreshair/?hl=es" target="_blank" rel="noreferrer" aria-label="TikTok">
              <img src="/tiktok-icon.svg" alt="TikTok" />
            </a>
          </div>
        </div>

        <div>
          <h4>Address</h4>
          <p>
            242 Raritan Ave.
            <br />
            Highland Park, NJ 08904
          </p>
        </div>

        <div>
          <h4>Open Hours</h4>
          <p>Mon - Tue: Closed</p>
          <p>Wed - Thu: 11:00 am - 8:00 pm</p>
          <p>Friday: 11:00 am - 7:00 pm</p>
          <p>Saturday: 10:00 am - 5:00 pm</p>
          <p>Sunday: Closed</p>
        </div>
      </Container>
      <div className="footer-bottom">© 2026 Sonia Hair Salon. All rights reserved.</div>
    </footer>
  );
}

export default SiteFooter;
