const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo-row">
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <polygon points="3,24 14,4 25,24" stroke="#ffffff" strokeWidth="1.75" />
              <line x1="14" y1="4" x2="14" y2="24" stroke="#8ab4cf" strokeWidth="1.4" />
            </svg>
            <span>AtrioWings</span>
          </div>
          <p className="footer__tagline">Building things is our mission.</p>
        </div>

        <div className="footer__links">
          <a href="#mission">Mission</a>
          <a href="#projects">Projects</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer__copy">
          © {CURRENT_YEAR} AtrioWings Architectural Engineering. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
