import React from 'react';

export interface FloatingHeartItem {
  id: number;
  leftPercent: number;
  color: string;
  size: number;
  kind: 'heart' | 'bow' | 'star';
}

export const PookieBearSticker: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
    {/* Ears */}
    <circle cx="30" cy="30" r="16" fill="#D4A373" stroke="#5C3D2E" strokeWidth="2.5" />
    <circle cx="30" cy="30" r="9" fill="#F7C5D8" />
    <circle cx="90" cy="30" r="16" fill="#D4A373" stroke="#5C3D2E" strokeWidth="2.5" />
    <circle cx="90" cy="30" r="9" fill="#F7C5D8" />

    {/* Head */}
    <ellipse cx="60" cy="58" rx="40" ry="34" fill="#E6B88A" stroke="#5C3D2E" strokeWidth="2.5" />

    {/* Rosy pookie cheeks */}
    <ellipse cx="35" cy="63" rx="7.5" ry="4.5" fill="#F48FB1" opacity="0.65" />
    <ellipse cx="85" cy="63" rx="7.5" ry="4.5" fill="#F48FB1" opacity="0.65" />

    {/* Snout */}
    <ellipse cx="60" cy="64" rx="14" ry="11" fill="#FFF4E6" />
    <ellipse cx="60" cy="59.5" rx="4.5" ry="3.2" fill="#5C3D2E" />
    <path d="M 55 65 Q 60 70 65 65" fill="none" stroke="#5C3D2E" strokeWidth="2.2" strokeLinecap="round" />

    {/* Cute eyes */}
    <circle cx="43" cy="52" r="3.6" fill="#3B261D" />
    <circle cx="44.2" cy="50.8" r="1.2" fill="#FFFFFF" />
    <circle cx="77" cy="52" r="3.6" fill="#3B261D" />
    <circle cx="78.2" cy="50.8" r="1.2" fill="#FFFFFF" />

    {/* Little ribbon bow on top */}
    <g transform="translate(60, 22)">
      <path d="M 0 0 C -12 -10, -22 -4, -18 5 C -14 11, -4 6, 0 0 Z" fill="#D64B8A" stroke="#6E1E44" strokeWidth="1.6" />
      <path d="M 0 0 C 12 -10, 22 -4, 18 5 C 14 11, 4 6, 0 0 Z" fill="#D64B8A" stroke="#6E1E44" strokeWidth="1.6" />
      <circle cx="0" cy="1" r="4.2" fill="#F48FB1" stroke="#6E1E44" strokeWidth="1.6" />
    </g>

    {/* Little held heart */}
    <path
      d="M 60 99 C 52 93, 47 87, 47 82 C 47 78, 50.5 75, 54 75 C 56.8 75, 59 77, 60 79.2 C 61 77, 63.2 75, 66 75 C 69.5 75, 73 78, 73 82 C 73 87, 68 93, 60 99 Z"
      fill="#C82829"
      stroke="#5C1819"
      strokeWidth="1.8"
    />
  </svg>
);

export const PookieRibbonBow: React.FC<{ className?: string }> = ({ className = 'w-16 h-10' }) => (
  <svg viewBox="0 0 100 54" className={className} aria-hidden="true">
    <path d="M 46 26 L 28 50 L 39 46 L 48 28 Z" fill="#C23A78" />
    <path d="M 54 26 L 72 50 L 61 46 L 52 28 Z" fill="#D64B8A" />
    <path
      d="M 50 24 C 32 4, 8 8, 12 25 C 16 39, 36 33, 50 24 Z"
      fill="#E568A2"
      stroke="#82224E"
      strokeWidth="1.8"
    />
    <path
      d="M 50 24 C 68 4, 92 8, 88 25 C 84 39, 64 33, 50 24 Z"
      fill="#D64B8A"
      stroke="#82224E"
      strokeWidth="1.8"
    />
    <circle cx="50" cy="24" r="6.5" fill="#F8B4D4" stroke="#82224E" strokeWidth="1.8" />
  </svg>
);

export const MiniCandySticker: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <g transform="rotate(-25 30 30)">
      <path d="M 8 24 L 2 18 L 2 42 L 8 36 Z" fill="#A82D72" />
      <path d="M 52 24 L 58 18 L 58 42 L 52 36 Z" fill="#A82D72" />
      <rect x="8" y="18" width="44" height="24" rx="7" fill="#D64B8A" stroke="#7A1D4D" strokeWidth="2" />
      <line x1="20" y1="19" x2="24" y2="41" stroke="#FCE7F0" strokeWidth="2.5" opacity="0.65" />
      <line x1="34" y1="19" x2="38" y2="41" stroke="#FCE7F0" strokeWidth="2.5" opacity="0.65" />
    </g>
  </svg>
);

export const MiniChocolateSticker: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <g transform="rotate(14 30 30)">
      <rect x="12" y="10" width="36" height="40" rx="4" fill="#6E4431" stroke="#3D2216" strokeWidth="2" />
      <rect x="16" y="14" width="12" height="14" rx="1.5" fill="#84553F" />
      <rect x="32" y="14" width="12" height="14" rx="1.5" fill="#84553F" />
      <path d="M 10 30 L 50 26 L 50 50 C 50 52 48 52 46 52 L 14 52 C 12 52 10 50 10 48 Z" fill="#D62828" />
      <ellipse cx="30" cy="40" rx="12" ry="6" fill="#FFFFFF" />
      <ellipse cx="30" cy="40" rx="9.5" ry="4.2" fill="#D62828" />
    </g>
  </svg>
);

export const FloatingHeartsOverlay: React.FC<{ items: FloatingHeartItem[] }> = ({ items }) => {
  if (items.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="animate-float-up-heart absolute bottom-8"
          style={{
            left: `${item.leftPercent}%`,
            color: item.color,
          }}
        >
          {item.kind === 'bow' ? (
            <svg width={item.size + 6} height={item.size} viewBox="0 0 40 28" fill="currentColor">
              <path d="M 20 14 C 12 4, 2 7, 4 15 C 6 22, 14 19, 20 14 Z" />
              <path d="M 20 14 C 28 4, 38 7, 36 15 C 34 22, 26 19, 20 14 Z" />
              <circle cx="20" cy="14" r="3.5" fill="#FFFDF9" />
            </svg>
          ) : item.kind === 'star' ? (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M 12 1 Q 12 12 23 12 Q 12 12 12 23 Q 12 12 1 12 Q 12 12 12 1 Z" />
            </svg>
          ) : (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};
