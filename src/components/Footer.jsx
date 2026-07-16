import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-logo">The Progress Letter</h2>

        <p className="footer-tagline">
          Thank you for taking the time to experience this reflection. Every
          journey begins with a single step, and every step is worth
          remembering.
        </p>

        <div className="footer-links">
          <a href="#">Home</a>
          <a href="#">Journey</a>
          <a href="#">Reflection</a>
          <a href="#">Timeline</a>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 The Progress Letter. All rights reserved.
          </p>

          <div className="footer-socials">
            <a href="#">🌱</a>
            <a href="#">✨</a>
            <a href="#">🚀</a>
          </div>

          <p className="footer-made">
            Crafted with <span>purpose</span>.
          </p>
        </div>

        <p className="footer-note">
          Progress isn't measured by perfection. It's measured by persistence.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
