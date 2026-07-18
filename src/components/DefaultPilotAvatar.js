import React from 'react';

const DefaultPilotAvatar = ({ className = "w-16 h-16" }) => {
  return (
    <div className={`${className} rounded-full bg-neutral-700 border-2 border-neutral-600 flex items-center justify-center overflow-hidden`}>
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full text-neutral-400"
        fill="currentColor"
      >
        {/* Head/Neck */}
        <ellipse cx="50" cy="75" rx="12" ry="8" className="fill-neutral-500" />
        
        {/* Helmet base */}
        <path 
          d="M50 25 C35 25, 25 35, 25 50 C25 60, 30 68, 38 72 L62 72 C70 68, 75 60, 75 50 C75 35, 65 25, 50 25 Z" 
          className="fill-neutral-300"
        />
        
        {/* Helmet visor */}
        <path 
          d="M50 30 C38 30, 30 38, 30 48 C30 55, 34 61, 40 64 L60 64 C66 61, 70 55, 70 48 C70 38, 62 30, 50 30 Z" 
          className="fill-neutral-600"
        />
        
        {/* Visor reflection */}
        <path 
          d="M45 35 C40 35, 36 39, 36 44 C36 48, 38 51, 42 53 L48 53 C50 51, 52 48, 52 44 C52 39, 48 35, 45 35 Z" 
          className="fill-neutral-500 opacity-50"
        />
        
        {/* Helmet details */}
        <line x1="32" y1="45" x2="68" y2="45" className="stroke-neutral-400" strokeWidth="0.5" />
        <line x1="32" y1="50" x2="68" y2="50" className="stroke-neutral-400" strokeWidth="0.5" />
        
        {/* Chin strap */}
        <path 
          d="M38 65 Q50 70, 62 65" 
          className="stroke-neutral-500 fill-none" 
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};

export default DefaultPilotAvatar;