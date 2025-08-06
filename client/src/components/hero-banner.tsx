import { Button } from "@/components/ui/button";

export default function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-wrapper">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              <span className="hero-subtitle">Make place your bet online</span>
              <h1 className="hero-title">
                PREDICTION ON THE<br />
                <span className="hero-highlight">GREAT SPORTS.</span>
              </h1>
              <div className="hero-buttons">
                <Button className="btn-bet-now">BET NOW</Button>
                <Button className="btn-explore" variant="outline">EXPLORE</Button>
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-player">
                <div className="player-silhouette"></div>
                <div className="hero-shapes">
                  <div className="shape shape-1"></div>
                  <div className="shape shape-2"></div>
                  <div className="shape shape-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-background">
          <div className="bg-gradient"></div>
          <div className="bg-pattern"></div>
        </div>
      </div>
    </section>
  );
}