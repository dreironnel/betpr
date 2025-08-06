import { Button } from "@/components/ui/button";

export default function HeroBanner() {
  return (
    <section className="peredion-hero">
      <div className="hero-background">
        <div className="bg-gradient-overlay"></div>
        <div className="bg-pattern-overlay"></div>
        <div className="geometric-shapes">
          <div className="shape-circle shape-1"></div>
          <div className="shape-circle shape-2"></div>
          <div className="shape-triangle"></div>
          <div className="floating-lines">
            <div className="line line-1"></div>
            <div className="line line-2"></div>
            <div className="line line-3"></div>
          </div>
        </div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              PREDICTION<br />
              <span className="hero-subtitle">ON ALL KIND OF SPORTS</span>
            </h1>
            <div className="hero-buttons">
              <Button className="peredion-btn-primary">
                BET NOW
                <svg className="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Button>
              <Button className="peredion-btn-play">
                <div className="play-icon">
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
                    <path d="M1 1l10 6-10 6V1z" fill="currentColor"/>
                  </svg>
                </div>
              </Button>
            </div>
          </div>

          <div className="hero-graphics">
            <div className="football-container">
              <div className="football-3d">
                <div className="football-sphere">
                  <div className="football-pattern"></div>
                </div>
                <div className="football-glow"></div>
              </div>
              <div className="dynamic-rings">
                <div className="ring ring-1"></div>
                <div className="ring ring-2"></div>
                <div className="ring ring-3"></div>
              </div>
            </div>

            <div className="streaming-widget">
              <div className="widget-container">
                <div className="widget-header">
                  <div className="widget-controls">
                    <div className="control-dot red"></div>
                    <div className="control-dot yellow"></div>
                    <div className="control-dot green"></div>
                  </div>
                </div>
                <div className="widget-screen">
                  <div className="stream-preview"></div>
                </div>
              </div>
              <div className="stream-text">
                <span className="stream-title">Watch Your Fav</span>
                <span className="stream-subtitle">Live Stream...</span>
              </div>
            </div>
          </div>
        </div>

        <div className="betslip-indicator">
          <div className="betslip-tab">
            <span>Betslip</span>
            <span className="bet-count">0</span>
          </div>
        </div>
      </div>
    </section>
  );
}