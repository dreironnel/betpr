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
    <header className="premium-header">
      <div className="premium-container">
        {/* Left Section - User Info */}
        <div className="header-left">
          <div className="user-info">
            <i className="fas fa-user-circle text-premium-coral"></i>
            <span>HI, JOHN DOE</span>
          </div>
          <div className="user-email">
            <i className="fas fa-envelope text-premium-coral"></i>
            <span>PREDION@MAIL.CO</span>
          </div>
          <div className="language-selector">
            <i className="fas fa-globe text-premium-coral"></i>
            <span>ENG</span>
          </div>
        </div>

        {/* Center Section - Logo */}
        <div className="header-center">
          <div className="premium-logo">
            <div className="logo-icon">
              <i className="fas fa-gem"></i>
            </div>
            <span className="logo-text">PREMIUM</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="main-navigation">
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

        {/* Right Section - Date, Time & Dark Mode */}
        <div className="header-right">
          <div className="datetime-info">
            <div className="date-section">
              <i className="fas fa-calendar text-premium-coral"></i>
              <span>{currentDate}</span>
            </div>
            <div className="time-section">
              <i className="fas fa-clock text-premium-coral"></i>
              <span>{currentTime}</span>
            </div>
          </div>
          <Button className="dark-mode-btn">
            DARK MODE
          </Button>
        </div>
      </div>
    </header>
  );
}
