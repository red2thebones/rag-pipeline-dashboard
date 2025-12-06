import { useState, useEffect } from 'react';
// Custom logo image imported from assets folder - HL
import logo from '../assets/lulexlogosample.png';

function Header() {
  // Live clock state updated every second - HL
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time as HH:MM:SS - HL
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  // Format date as Day, Month DD, YYYY - HL
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <header className="dashboard-header">
      {/* Logo and title section - horizontal layout with vertical alignment - HL */}
      <div className="header-brand">
        {/* Custom logo imported from src/assets/lulexlogosample.png - HL */}
        <img
          src={logo}
          alt="Lulex Logo"
          className="header-logo"
        />
        <div className="header-titles">
          <h1>RAG Pipeline Dashboard</h1>
          <span className="header-subtitle">Real-time System Monitor</span>
        </div>
      </div>

      {/* Live clock section - HL */}
      <div className="header-clock">
        <span className="clock-time">{formatTime(time)}</span>
        <span className="clock-date">{formatDate(time)}</span>
      </div>
    </header>
  );
}

export default Header;
