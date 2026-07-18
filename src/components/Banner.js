import React from 'react';
import olivierIRacingLogo from '../assets/olivieriracing_logo.jpg';
import raceStartLogo from '../assets/racestarttv.png';
// Note: iRacing logo should be added to assets folder as iracing_logo.png
// import iRacingLogo from '../assets/iracing_logo.png';

const Banner = () => {
  return (
    <div className="banner-container">
      <div className="banner-overlay">
        <div className="banner-content">
          <div className="banner-left">
            <img 
              src={olivierIRacingLogo} 
              alt="OlivierIRacing Logo" 
              className="banner-logo-img"
            />
            <div className="banner-logo">
              <h1 className="banner-title">OlivierIRacing</h1>
              <p className="banner-subtitle">Gentlemen, start your engines !</p>
            </div>
          </div>
          <div className="banner-right">
            <div className="banner-links">
            <a 
              href="https://youtube.com/@olivieriracing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="banner-link youtube"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a2.875 2.875 0 0 0-2.026-2.026C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.472.615A2.875 2.875 0 0 0 .502 6.186C-.113 8.153-.113 12-.113 12s0 3.847.615 5.814a2.875 2.875 0 0 0 2.026 2.026C4.495 20.455 12 20.455 12 20.455s7.505 0 9.472-.615a2.875 2.875 0 0 0 2.026-2.026C24.113 15.847 24.113 12 24.113 12s0-3.847-.615-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              YouTube
            </a>
            <a 
              href="https://discord.gg/olivieriracing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="banner-link discord"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.195.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              Discord
            </a>
            </div>
            <div className="flex items-center space-x-4">
              <a 
                href="https://www.twitch.tv/racestarttv" 
                target="_blank" 
                rel="noopener noreferrer"
                className="banner-logo-link"
              >
                <img 
                  src={raceStartLogo} 
                  alt="RaceStart TV - Twitch" 
                  className="banner-logo-img banner-logo-right"
                />
              </a>
              <a 
                href="https://www.iracing.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="banner-logo-link"
              >
                <img 
                  src="/images/iracing_logo.png" 
                  alt="iRacing" 
                  className="banner-logo-img banner-logo-right"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;