import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';

const App = () => {
  const [stats, setStats] = useState({
    steps: 0,
    hydration: 0,
    calories: 0
  });

  const updateStat = (stat, value) => {
    setStats(prev => ({
      ...prev,
      [stat]: Math.max(0, prev[stat] + value)
    }));
  };

  // Initialize GSAP animations
  useEffect(() => {
    // Animate stat bars when component mounts
    gsap.fromTo('.stat-bar', {
      width: 0
    }, {
      width: '100%',
      duration: 1.5,
      ease: 'power2.out',
      stagger: 0.2
    });
  }, []);

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">
            <i className="fas fa-shield-alt"></i>
            <h1>Aegis Fit</h1>
          </div>
          <ul className="nav-links">
            <li><a href="#dashboard">Dashboard</a></li>
            <li><a href="#stats">Stats</a></li>
            <li><a href="#enhancements">Enhancements</a></li>
          </ul>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Level Up Your Real-Life Health</h1>
          <p>Transform your fitness journey into an RPG adventure with Aegis Fit</p>
        </div>
      </header>

      <main className="dashboard">
        <div className="grid-container">
          <div className="grid-item xp-card" style={{gridColumn: 'span 2', gridRow: 'span 2'}}>
            <div className="card-header">
              <i className="fas fa-shoe-prints"></i>
              <h2>XP Gained</h2>
            </div>
            <div className="card-content">
              <div className="stat-value">{stats.steps}</div>
              <div className="stat-label">Steps Today</div>
              <div className="controls">
                <button onClick={() => updateStat('steps', -100)}>-100</button>
                <button onClick={() => updateStat('steps', 100)}>+100</button>
              </div>
            </div>
          </div>

          <div className="grid-item mana-card" style={{gridColumn: 'span 2'}}>
            <div className="card-header">
              <i className="fas fa-tint"></i>
              <h2>Mana Level</h2>
            </div>
            <div className="card-content">
              <div className="stat-value">{stats.hydration}L</div>
              <div className="stat-label">Hydration</div>
              <div className="controls">
                <button onClick={() => updateStat('hydration', -0.5)}>-0.5L</button>
                <button onClick={() => updateStat('hydration', 0.5)}>+0.5L</button>
              </div>
            </div>
          </div>

          <div className="grid-item energy-card" style={{gridColumn: 'span 2'}}>
            <div className="card-header">
              <i className="fas fa-bolt"></i>
              <h2>Energy Core</h2>
            </div>
            <div className="card-content">
              <div className="stat-value">{stats.calories} cal</div>
              <div className="stat-label">Calories Burned</div>
              <div className="controls">
                <button onClick={() => updateStat('calories', -50)}>-50 cal</button>
                <button onClick={() => updateStat('calories', 50)}>+50 cal</button>
              </div>
            </div>
          </div>

          <div className="grid-item stats-card" style={{gridColumn: 'span 4'}}>
            <div className="card-header">
              <i className="fas fa-chart-bar"></i>
              <h2>Character Stats</h2>
            </div>
            <div className="stats-content">
              <div className="stat-bar-container">
                <div className="stat-label">Strength</div>
                <div className="stat-bar strength-bar"></div>
              </div>
              <div className="stat-bar-container">
                <div className="stat-label">Endurance</div>
                <div className="stat-bar endurance-bar"></div>
              </div>
              <div className="stat-bar-container">
                <div className="stat-label">Agility</div>
                <div className="stat-bar agility-bar"></div>
              </div>
              <div className="stat-bar-container">
                <div className="stat-label">Vitality</div>
                <div className="stat-bar vitality-bar"></div>
              </div>
            </div>
          </div>

          <div className="grid-item enhancements-card" style={{gridColumn: 'span 2', gridRow: 'span 2'}}>
            <div className="card-header">
              <i className="fas fa-microchip"></i>
              <h2>Cyber Enhancements</h2>
            </div>
            <div className="enhancements-content">
              <div className="enhancement">
                <h3>Neural Link</h3>
                <p>Biometric data synchronization</p>
                <div className="status-indicator connected">Connected</div>
              </div>
              <div className="enhancement">
                <h3>Biometric Sync</h3>
                <p>Real-time health monitoring</p>
                <div className="status-indicator active">Active</div>
              </div>
            </div>
          </div>

          <div className="grid-item achievements-card" style={{gridColumn: 'span 2', gridRow: 'span 2'}}>
            <div className="card-header">
              <i className="fas fa-trophy"></i>
              <h2>Achievements</h2>
            </div>
            <div className="achievements-content">
              <div className="achievement">
                <i className="fas fa-medal"></i>
                <div>
                  <h3>First Steps</h3>
                  <p>Complete your first 1000 steps</p>
                </div>
              </div>
              <div className="achievement">
                <i className="fas fa-fire"></i>
                <div>
                  <h3>Calorie Crusher</h3>
                  <p>Burn 500 calories in a day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>© 2023 Aegis Fit. Level up your life.</p>
      </footer>
    </div>
  );
};

export default App;