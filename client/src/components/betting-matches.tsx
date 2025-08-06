import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";

interface Team {
  id: number;
  name: string;
  logo?: string;
  abbreviation?: string;
}

interface Match {
  id: number;
  homeTeam: Team;
  awayTeam: Team;
  homeScore?: number;
  awayScore?: number;
  status: 'upcoming' | 'live' | 'finished';
  date: string;
  league?: string;
  odds?: {
    home: number;
    draw?: number;
    away: number;
  };
}

export default function BettingMatches() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'live'>('upcoming');

  const { data: upcomingMatches = [] } = useQuery<Match[]>({
    queryKey: ['/api/matches/upcoming'],
  });

  const { data: liveMatches = [] } = useQuery<Match[]>({
    queryKey: ['/api/matches/live'],
  });

  const matches = activeTab === 'upcoming' ? upcomingMatches : liveMatches;

  // Add odds functionality
  const handleOddsClick = (match: Match, selection: string, odds: number) => {
    console.log(`Selected ${selection} for ${match.homeTeam.name} vs ${match.awayTeam.name} at odds ${odds}`);
    // Add to betslip functionality would go here
  };

  return (
    <section className="betting-matches">
      <div className="container">
        <div className="matches-header">
          <div className="matches-tabs">
            <button 
              onClick={() => setActiveTab('upcoming')}
              className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
            >
              Upcoming Matches
            </button>
            <button 
              onClick={() => setActiveTab('live')}
              className={`tab-btn ${activeTab === 'live' ? 'active' : ''}`}
            >
              Live Matches
            </button>
          </div>
        </div>

        <div className="matches-grid">
          {matches.map((match) => (
            <div key={match.id} className="match-card">
              <div className="match-header">
                <div className="league-info">
                  <i className="fas fa-futbol sport-icon"></i>
                  <span className="league-name">
                    {match.league || "UEFA Champions League"}
                  </span>
                  <span className="match-count">(3)</span>
                </div>
                <Button className="see-all-btn" variant="ghost" size="sm">
                  See all
                </Button>
              </div>

              <div className="match-content">
                <div className="match-info">
                  <div className="match-time">
                    {activeTab === 'live' ? (
                      <div className="live-indicator">
                        <span className="live-dot"></span>
                        <span className="live-time">23:51 in-play</span>
                      </div>
                    ) : (
                      <div className="scheduled-time">
                        <span className="match-date">24 Nov</span>
                        <span className="match-clock">9:22 am</span>
                      </div>
                    )}
                  </div>

                  <div className="teams-container">
                    <div className="team home-team">
                      <div className="team-logo">
                        <div className="logo-placeholder">
                          {match.homeTeam.abbreviation || match.homeTeam.name.slice(0, 2)}
                        </div>
                      </div>
                      <span className="team-name">{match.homeTeam.name}</span>
                      {activeTab === 'live' && match.homeScore !== undefined && (
                        <span className="team-score">{match.homeScore}</span>
                      )}
                    </div>

                    <div className="vs-divider">
                      {activeTab === 'live' ? (
                        <span className="score-display">VS</span>
                      ) : (
                        <span className="vs-text">VS</span>
                      )}
                    </div>

                    <div className="team away-team">
                      <div className="team-logo">
                        <div className="logo-placeholder">
                          {match.awayTeam.abbreviation || match.awayTeam.name.slice(0, 2)}
                        </div>
                      </div>
                      <span className="team-name">{match.awayTeam.name}</span>
                      {activeTab === 'live' && match.awayScore !== undefined && (
                        <span className="team-score">{match.awayScore}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="betting-odds">
                  <div className="odds-container">
                    <button 
                      className="odds-btn home-odds"
                      onClick={() => handleOddsClick(match, match.homeTeam.name, 2.45)}
                    >
                      <span className="odds-value">2.45</span>
                      <span className="odds-label">1</span>
                    </button>
                    
                    <button 
                      className="odds-btn draw-odds"
                      onClick={() => handleOddsClick(match, 'Draw', 3.20)}
                    >
                      <span className="odds-value">3.20</span>
                      <span className="odds-label">X</span>
                    </button>
                    
                    <button 
                      className="odds-btn away-odds"
                      onClick={() => handleOddsClick(match, match.awayTeam.name, 2.80)}
                    >
                      <span className="odds-value">2.80</span>
                      <span className="odds-label">2</span>
                    </button>
                  </div>
                  
                  <div className="match-actions">
                    <Button className="more-markets-btn" size="sm">
                      <span className="markets-count">+33</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}