import { Button } from "@/components/ui/button";

export default function AboutSection() {
  const stats = [
    { icon: "fas fa-users", value: "8,285.81", label: "Bet Player" },
    { icon: "fas fa-globe", value: "858,784", label: "All Sports" },
    { icon: "fas fa-play", value: "83,828,081", label: "Streaming" }
  ];

  return (
    <section className="about-section">
      <div className="container">
        <div className="about-wrapper">
          <div className="about-image">
            <div className="about-img-container">
              <div className="about-player">
                <div className="player-figure"></div>
                <div className="about-shapes">
                  <div className="about-shape shape-1"></div>
                  <div className="about-shape shape-2"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-content">
            <div className="section-header">
              <span className="section-subtitle">About us</span>
              <h2 className="section-title">
                We provide the most<br />
                <span className="title-highlight">reliable & legal betting</span>
              </h2>
            </div>

            <div className="about-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-icon">
                    <i className={stat.icon}></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-description">
              <p>
                We provide our services to our millions of customers extremely seriously. 
                They play with Peredion because they enjoy the social experiences that 
                sports and games bring to their lives and the freedom that following your 
                instincts gives you.
              </p>

              <ul className="about-features">
                <li>We analyze offers on its size, and the wagering requirements.</li>
                <li>we recommend is completely secure and trustworthy.</li>
                <li>Our customers are our most valued asset.</li>
              </ul>
            </div>

            <Button className="about-cta-btn">BET NOW</Button>
          </div>
        </div>
      </div>
    </section>
  );
}