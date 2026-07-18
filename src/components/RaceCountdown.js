import React, { useState, useEffect } from 'react';

const RaceCountdown = ({ raceDate, raceTime, circuitName }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isFinished: false
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Parse race date and time
      const raceDateTime = new Date(`${raceDate}T${raceTime}:00.000Z`);
      const now = new Date();
      const difference = raceDateTime.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds, isFinished: false });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [raceDate, raceTime]);

  if (timeLeft.isFinished) {
    return null; // Don't show countdown if race is finished
  }

  return (
    <div className="relative mb-8">
      <div className="bg-neutral-800 rounded-lg overflow-hidden p-6">
        <div className="flex items-center justify-between">
          {/* Left Image */}
          <div className="hidden md:block flex-shrink-0">
            <img
              src="/images/racestarttv.png"
              alt="Race Start"
              className="w-32 h-32 object-cover rounded-lg"
            />
          </div>
          
          {/* Center Content */}
          <div className="flex-1 text-center text-white px-4 md:px-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-yellow-400">
              Prochaine course
            </h2>
            <p className="text-lg md:text-xl mb-4 opacity-90">
              En direct sur RaceStartTV !
            </p>
            
            {/* Countdown */}
            <div className="flex justify-center space-x-4 md:space-x-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-400">
                  {timeLeft.days}
                </div>
                <div className="text-xs md:text-sm opacity-80">
                  {timeLeft.days > 1 ? 'Jours' : 'Jour'}
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-400">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <div className="text-xs md:text-sm opacity-80">Heures</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-400">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <div className="text-xs md:text-sm opacity-80">Minutes</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-400">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <div className="text-xs md:text-sm opacity-80">Secondes</div>
              </div>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="hidden md:block flex-shrink-0">
            <img
              src="/images/racestarttv.png"
              alt="Race Start"
              className="w-32 h-32 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaceCountdown;