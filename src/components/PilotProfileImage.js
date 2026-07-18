import React, { useState } from 'react';

const PilotProfileImage = ({ custId, piloteName, className = "", size = "w-16 h-16" }) => {
  const [imageSrc, setImageSrc] = useState(`/images/tractioncup/pilotes/${custId}_profil.jpg`);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    if (!imageError) {
      setImageError(true);
      // Try PNG format
      setImageSrc(`/images/tractioncup/pilotes/${custId}_profil.png`);
    } else {
      // If both JPG and PNG fail, use fallback
      setImageSrc('/images/tractioncup/pilotes/peggy.png');
    }
  };

  return (
    <div className={`relative ${size} ${className}`}>
      <img
        src={imageSrc}
        alt={`Photo de profil de ${piloteName}`}
        className="w-full h-full object-cover object-center rounded-full border-2 border-neutral-600"
        onError={handleImageError}
        loading="lazy"
      />
    </div>
  );
};

export default PilotProfileImage;