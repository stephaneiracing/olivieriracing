import React, { useState } from 'react';

const LiveryImage = ({ custId, piloteName, className = "", onImageClick }) => {
  const [imageSrc, setImageSrc] = useState(`/images/tractioncup/pilotes/${custId}_livree.jpg`);
  const [imageError, setImageError] = useState(0); // 0: JPG, 1: PNG, 2: JPEG, 3: Failed

  const handleImageError = () => {
    if (imageError === 0) {
      setImageError(1);
      setImageSrc(`/images/tractioncup/pilotes/${custId}_livree.png`);
    } else if (imageError === 1) {
      setImageError(2);
      setImageSrc(`/images/tractioncup/pilotes/${custId}_livree.jpeg`);
    } else {
      setImageError(3);
      // No fallback image for liveries, just show a placeholder
    }
  };

  const handleClick = () => {
    if (imageError !== 3 && onImageClick) {
      onImageClick(imageSrc);
    }
  };

  if (imageError === 3) {
    return (
      <div className={`bg-neutral-700 rounded-lg border-2 border-neutral-600 flex items-center justify-center ${className}`}>
        <div className="text-neutral-400 text-sm text-center p-4">
          <div className="mb-2">🏎️</div>
          <div>Livrée non disponible</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <img
        src={imageSrc}
        alt={`Livrée de ${piloteName}`}
        className="w-full h-full object-cover object-center rounded-lg border-2 border-neutral-600 cursor-pointer hover:opacity-90 transition-opacity"
        onError={handleImageError}
        onClick={handleClick}
        loading="lazy"
      />
    </div>
  );
};

export default LiveryImage;