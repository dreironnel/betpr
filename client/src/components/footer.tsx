export default function Footer() {
  const socialLinks = [
    { icon: "fab fa-facebook-f", href: "#" },
    { icon: "fab fa-twitter", href: "#" },
    { icon: "fab fa-instagram", href: "#" },
    { icon: "fab fa-youtube", href: "#" },
    { icon: "fab fa-telegram", href: "#" }
  ];

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { name: "Sports Betting", href: "#" },
        { name: "Live Casino", href: "#" },
        { name: "Promotions", href: "#" },
        { name: "Help Center", href: "#" }
      ]
    },
    {
      title: "Sports",
      links: [
        { name: "Football", href: "#" },
        { name: "Basketball", href: "#" },
        { name: "Tennis", href: "#" },
        { name: "Hockey", href: "#" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "#" },
        { name: "FAQ", href: "#" },
        { name: "Terms & Conditions", href: "#" },
        { name: "Privacy Policy", href: "#" }
      ]
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-text">MSport</span>
            </div>
            <p className="footer-description">
              The most trusted sports betting platform with secure and reliable 
              services for millions of customers worldwide.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} className="social-link">
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            {footerLinks.map((section, index) => (
              <div key={index} className="link-section">
                <h4 className="section-title">{section.title}</h4>
                <ul className="link-list">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href={link.href} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="payment-methods">
            <span className="payment-label">We accept:</span>
            <div className="payment-icons">
              <i className="fab fa-cc-visa"></i>
              <i className="fab fa-cc-mastercard"></i>
              <i className="fab fa-cc-paypal"></i>
              <i className="fab fa-bitcoin"></i>
            </div>
          </div>
          <div className="copyright">
            <p>&copy; 2024 MSport. All rights reserved.</p>
            <p className="license-info">Licensed and regulated betting operator</p>
          </div>
        </div>
      </div>
    </footer>
  );
}