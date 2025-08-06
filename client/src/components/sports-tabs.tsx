import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

interface Sport {
  id: number;
  name: string;
  icon: string;
  eventCount?: number;
}

export default function SportsTabs() {
  const [selectedSport, setSelectedSport] = useState<number>(1);

  const { data: sports = [] } = useQuery<Sport[]>({
    queryKey: ['/api/sports'],
  });

  const sportsWithCounts = [
    { id: 0, name: "All Sports", icon: "fas fa-globe", eventCount: 245 },
    { id: 1, name: "Football", icon: "fas fa-futbol", eventCount: 36 },
    { id: 2, name: "Tennis", icon: "fas fa-table-tennis", eventCount: 17 },
    { id: 3, name: "Basketball", icon: "fas fa-basketball-ball", eventCount: 22 },
    { id: 4, name: "Hockey", icon: "fas fa-hockey-puck", eventCount: 15 },
    { id: 5, name: "Volleyball", icon: "fas fa-volleyball-ball", eventCount: 12 },
    { id: 6, name: "Badminton", icon: "fas fa-shuttlecock", eventCount: 8 },
    { id: 7, name: "Baseball", icon: "fas fa-baseball-ball", eventCount: 19 }
  ];

  return (
    <div className="sports-tabs-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Recent bet</span>
          <h2 className="section-title">Choose Your Match & Place A Bet</h2>
        </div>
        
        <div className="sports-tabs">
          <div className="tabs-list">
            {sportsWithCounts.map((sport) => (
              <button
                key={sport.id}
                onClick={() => setSelectedSport(sport.id)}
                className={`tab-item ${selectedSport === sport.id ? 'active' : ''}`}
              >
                <div className="tab-icon">
                  <i className={sport.icon}></i>
                </div>
                <span className="tab-name">{sport.name}</span>
                {sport.eventCount && (
                  <span className="tab-count">({sport.eventCount})</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}