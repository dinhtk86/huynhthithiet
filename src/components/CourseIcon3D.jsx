import React from 'react';

export default function CourseIcon3D({ courseId, size = 64 }) {
  if (courseId === 'tlhdc') {
    // 3D Mind and Neural Crystal
    return (
      <div
        className="relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#6633A6] to-[#32105F] p-3 text-white shadow-3d-md"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md" fill="none">
          <defs>
            <linearGradient id="mindGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#C4A7F5" />
            </linearGradient>
            <linearGradient id="mindGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#32105F" />
            </linearGradient>
          </defs>
          {/* Isometric Cube Base */}
          <polygon points="50,15 82,32 50,50 18,32" fill="url(#mindGrad1)" opacity="0.95" />
          <polygon points="18,32 50,50 50,85 18,67" fill="#6633A6" />
          <polygon points="50,50 82,32 82,67 50,85" fill="#32105F" />
          {/* Inner Glowing Neural Core */}
          <circle cx="50" cy="50" r="14" fill="#FFFFFF" opacity="0.8" />
          <circle cx="50" cy="50" r="8" fill="#8B5CF6" />
          {/* Neural Orbit Lines */}
          <path d="M28,38 Q50,20 72,38 Q50,58 28,38" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="3 3" />
          <circle cx="72" cy="38" r="4" fill="#FFFFFF" />
          <circle cx="28" cy="38" r="3.5" fill="#C4A7F5" />
        </svg>
      </div>
    );
  }

  if (courseId === 'tlhql') {
    // 3D Leadership Beacon and Network
    return (
      <div
        className="relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#A77DF0] via-[#6633A6] to-[#32105F] p-3 text-white shadow-3d-md"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md" fill="none">
          <defs>
            <linearGradient id="leadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#C4A7F5" />
            </linearGradient>
          </defs>
          {/* Hexagonal Leadership Platform */}
          <polygon points="50,12 85,30 85,70 50,88 15,70 15,30" stroke="#C4A7F5" strokeWidth="2" fill="rgba(50, 16, 95, 0.4)" />
          {/* 3D Tiered Pedestal */}
          <polygon points="50,22 75,36 50,50 25,36" fill="url(#leadGrad)" />
          <polygon points="25,36 50,50 50,72 25,58" fill="#6633A6" />
          <polygon points="50,50 75,36 75,58 50,72" fill="#32105F" />
          {/* Star of Vision / Leader Crown */}
          <polygon points="50,26 53,35 62,35 55,41 58,49 50,44 42,49 45,41 38,35 47,35" fill="#FFFFFF" />
          {/* Satellite Team Nodes */}
          <circle cx="85" cy="30" r="5" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="15" cy="70" r="5" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="85" cy="70" r="5" fill="#C4A7F5" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (courseId === 'tlkh') {
    // 3D Target Heart and Psychology Matrix
    return (
      <div
        className="relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#32105F] p-3 text-white shadow-3d-md"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md" fill="none">
          <defs>
            <linearGradient id="custGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F1EAFE" />
            </linearGradient>
          </defs>
          {/* 3D Isometric Shopping Prism / Bag */}
          <polygon points="50,18 78,32 50,48 22,32" fill="url(#custGrad)" />
          <polygon points="22,32 50,48 50,82 22,66" fill="#6633A6" />
          <polygon points="50,48 78,32 78,66 50,82" fill="#32105F" />
          {/* Heart of Empathy / Consumer insight */}
          <path
            d="M50,44 C45,36 34,38 34,48 C34,58 50,66 50,66 C50,66 66,58 66,48 C66,38 55,36 50,44 Z"
            fill="#FFFFFF"
            stroke="#8B5CF6"
            strokeWidth="1.5"
          />
          {/* Impulse Rings */}
          <circle cx="50" cy="50" r="32" stroke="#C4A7F5" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        </svg>
      </div>
    );
  }

  // ddkd: 3D Shield Balance and Culture Pillar
  return (
    <div
      className="relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#6633A6] to-[#32105F] p-3 text-white shadow-3d-md"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md" fill="none">
        <defs>
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#C4A7F5" />
          </linearGradient>
        </defs>
        {/* 3D Faceted Shield */}
        <polygon points="50,14 82,24 82,56 50,86 18,56 18,24" fill="url(#shieldGrad)" />
        <polygon points="50,14 18,24 18,56 50,86" fill="#6633A6" opacity="0.85" />
        <polygon points="50,14 82,24 82,56 50,86" fill="#32105F" opacity="0.9" />
        {/* Scales of Justice and Ethics */}
        <line x1="50" y1="28" x2="50" y2="68" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <line x1="32" y1="38" x2="68" y2="38" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        {/* Scale Pans */}
        <polygon points="32,46 25,56 39,56" fill="#C4A7F5" />
        <polygon points="68,44 61,54 75,54" fill="#FFFFFF" />
        <circle cx="50" cy="26" r="4" fill="#FFFFFF" />
      </svg>
    </div>
  );
}
