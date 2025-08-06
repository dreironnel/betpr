import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Header() {
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      }));
      setCurrentDate(now.toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      }).toUpperCase());
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="peredion-header">
      <div className="header-wrapper">
        <div className="header-container">
          {/* Left Section - User Info */}
          <div className="header-left">
            <div className="user-item">
              <i className="fas fa-user-circle"></i>
              <span>HI, JOHN DOE</span>
            </div>
            <div className="user-item">
              <i className="fas fa-envelope"></i>
              <span>PREDION@MAIL.CO</span>
            </div>
            <div className="user-item">
              <i className="fas fa-globe"></i>
              <span>ENG</span>
            </div>
          </div>

          {/* Center Section - Empty for now, logo will be in nav */}
          <div className="header-logo"></div>

          {/* Right Section - Date, Time & Dark Mode */}
          <div className="header-right">
            <div className="datetime-wrapper">
              <div className="date-display">
                <i className="fas fa-calendar"></i>
                <span>{currentDate}</span>
              </div>
              <div className="time-display">
                <i className="fas fa-clock"></i>
                <span>{currentTime}</span>
              </div>
            </div>
            <button className="dark-mode-btn">
              DARK MODE
            </button>
          </div>
        </div>

        {/* Navigation Bar - Second Row */}
        <div className="nav-container">
          <nav className="main-nav">
            <a href="#" className="nav-link active">
              <span>HOME</span>
              <i className="fas fa-chevron-down"></i>
            </a>
            <a href="#" className="nav-link">ABOUT US</a>
            <a href="#" className="nav-link">
              <span>ALL BETS</span>
              <i className="fas fa-chevron-down"></i>
            </a>
            <a href="#" className="nav-link">CONTACT US</a>
            
            {/* Premium Shield Logo in Navigation */}
            <div className="nav-logo-shield">
              <div className="shield-banner">
                <div className="shield-content">
                  <div className="shield-icon">
                    <i className="fas fa-gem"></i>
                  </div>
                  <span className="shield-text">PREMIUM</span>
                </div>
              </div>
            </div>
            
            <a href="#" className="nav-link">
              <span>PAGES</span>
              <i className="fas fa-chevron-down"></i>
            </a>
            <a href="#" className="nav-link">FAQ</a>
            <a href="#" className="nav-link">
              <span>DASHBOARD</span>
              <i className="fas fa-chevron-down"></i>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
