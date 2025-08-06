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
      <div className="container mx-auto px-4">
        <div className="header-content">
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

          {/* Center Section - Logo */}
          <div className="header-center">
            <div className="logo-container">
              <div className="logo-shape">
                <div className="logo-gem">
                  <i className="fas fa-gem"></i>
                </div>
              </div>
              <span className="logo-text">PREMIUM</span>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="header-nav">
            <a href="#" className="nav-item active">
              <span>HOME</span>
              <i className="fas fa-chevron-down"></i>
            </a>
            <a href="#" className="nav-item">ABOUT US</a>
            <a href="#" className="nav-item">
              <span>ALL BETS</span>
              <i className="fas fa-chevron-down"></i>
            </a>
            <a href="#" className="nav-item">CONTACT US</a>
            <a href="#" className="nav-item">
              <span>PAGES</span>
              <i className="fas fa-chevron-down"></i>
            </a>
            <a href="#" className="nav-item">FAQ</a>
            <a href="#" className="nav-item">
              <span>DASHBOARD</span>
              <i className="fas fa-chevron-down"></i>
            </a>
          </nav>

          {/* Right Section - Date, Time & Dark Mode */}
          <div className="header-right">
            <div className="datetime-section">
              <div className="date-item">
                <i className="fas fa-calendar"></i>
                <span>{currentDate}</span>
              </div>
              <div className="time-item">
                <i className="fas fa-clock"></i>
                <span>{currentTime}</span>
              </div>
            </div>
            <button className="dark-mode-toggle">
              DARK MODE
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
