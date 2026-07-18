import React from 'react';

export const GoldTrophy = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path 
      d="M12 2L15.09 8.26L22 9L17 13.14L18.18 21L12 17.77L5.82 21L7 13.14L2 9L8.91 8.26L12 2Z" 
      fill="#FFD700" 
      stroke="#DAA520" 
      strokeWidth="1"
    />
  </svg>
);

export const SilverTrophy = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path 
      d="M12 2L15.09 8.26L22 9L17 13.14L18.18 21L12 17.77L5.82 21L7 13.14L2 9L8.91 8.26L12 2Z" 
      fill="#C0C0C0" 
      stroke="#A0A0A0" 
      strokeWidth="1"
    />
  </svg>
);

export const BronzeTrophy = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path 
      d="M12 2L15.09 8.26L22 9L17 13.14L18.18 21L12 17.77L5.82 21L7 13.14L2 9L8.91 8.26L12 2Z" 
      fill="#CD7F32" 
      stroke="#8B4513" 
      strokeWidth="1"
    />
  </svg>
);

export const getTrophyIcon = (position) => {
  switch (parseInt(position)) {
    case 1:
      return <GoldTrophy />;
    case 2:
      return <SilverTrophy />;
    case 3:
      return <BronzeTrophy />;
    default:
      return position;
  }
};