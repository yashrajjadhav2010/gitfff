import React, { useState } from 'react';
import { Eye, EyeOff, Maximize2, Minus, Plus, RotateCcw, Sparkles, X } from 'lucide-react';

export interface DiaryElementMemory {
  id: string;
  title: string;
  quote: string;
  story: string;
  accentColor: string;
}

export const DIARY_MEMORIES: DiaryElementMemory[] = [
  {
    id: 'mentos-top',
    title: 'Strawberry Mentos',
    quote: '"GOOD VIBES! that keeps me going."',
    story:
      'Even something as small as sharing a sweet strawberry Mentos became a reminder of the easy, cheerful energy you always bring around.',
    accentColor: '#A82D72',
  },
  {
    id: 'kitkat-cutout',
    title: 'The KitKat Window',
    quote: '"Have a break, have a KitKat"',
    story:
      'I cut out this frame by hand so the KitKat wrapper you gave me could sit right at the center of the page — because good memories are worth framing.',
    accentColor: '#C82829',
  },
  {
    id: 'break-bubble',
    title: 'Never Want a Break',
    quote: '"I Never want a Break from you"',
    story:
      'KitKat talks about taking a break, but with a best friend like you, there is never a moment I want a break from our conversations and laughs.',
    accentColor: '#527BB8',
  },
  {
    id: 'pause-bubble',
    title: 'Moments to Pause',
    quote: '"Moments I wish I could Pause!"',
    story:
      'Some conversations and simple moments with you feel so comforting that I genuinely wish time could slow down just a little.',
    accentColor: '#4F89B8',
  },
  {
    id: 'mentos-bottom',
    title: 'Kept With Care',
    quote: 'Sweet wrappers saved instead of thrown away',
    story:
      'Most people throw wrappers away in seconds. I kept both of these because of who gave them to me and how much that day meant.',
    accentColor: '#8E3A85',
  },
  {
    id: 'happy-title',
    title: 'Things That Make Me Happy',
    quote: '"Thing that make me Happy"',
    story:
      'Your kindness, your encouragement when things feel heavy, and small thoughtful gestures like this — these are the things that truly make me happy.',
    accentColor: '#765FA6',
  },
];

interface DigitalDiaryPageProps {
  discoveredIds: string[];
  selectedMemoryId: string | null;
  onSelectMemory: (id: string | null) => void;
}

export const DigitalDiaryPage: React.FC<DigitalDiaryPageProps> = ({
  discoveredIds,
  selectedMemoryId,
  onSelectMemory,
}) => {
  const [showHotspots, setShowHotspots] = useState<boolean>(true);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState<boolean>(false);
  const [zoomScale, setZoomScale] = useState<number>(1.35);

  const selectedMemory = DIARY_MEMORIES.find((m) => m.id === selectedMemoryId) || null;

  const handleSelect = (id: string) => {
    onSelectMemory(id);
  };

  // Ruled notebook line Y positions
  const ruledLines = Array.from({ length: 25 }, (_, i) => 78 + i * 36);

  const renderMentosWrapper = (uid: string) => (
    <g>
      <defs>
        <linearGradient id={`mentos-bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6D195E" />
          <stop offset="28%" stopColor="#AE2B7E" />
          <stop offset="55%" stopColor="#D14D9F" />
          <stop offset="80%" stopColor="#8E1F6B" />
          <stop offset="100%" stopColor="#58124C" />
        </linearGradient>
        <linearGradient id={`mentos-sheen-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="70%" stopColor="#000000" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* Wrapper drop shadow */}
      <rect x="-112" y="-52" width="224" height="106" rx="4" fill="rgba(30,18,28,0.22)" />

      {/* Main wrapper body */}
      <rect x="-114" y="-54" width="228" height="108" rx="3" fill={`url(#mentos-bg-${uid})`} />

      {/* Crimped left & right serrated edges */}
      <path
        d="M -114 -54 L -121 -48 L -114 -42 L -121 -36 L -114 -30 L -121 -24 L -114 -18 L -121 -12 L -114 -6 L -121 0 L -114 6 L -121 12 L -114 18 L -121 24 L -114 30 L -121 36 L -114 42 L -121 48 L -114 54 Z"
        fill="#7C1B68"
      />
      <path
        d="M 114 -54 L 121 -48 L 114 -42 L 121 -36 L 114 -30 L 121 -24 L 114 -18 L 121 -12 L 114 -6 L 121 0 L 114 6 L 121 12 L 114 18 L 121 24 L 114 30 L 121 36 L 114 42 L 121 48 L 114 54 Z"
        fill="#6A1759"
      />

      {/* Strawberry artwork on left */}
      <g transform="translate(-52, 6)">
        <ellipse cx="0" cy="4" rx="28" ry="26" fill="#B52236" opacity="0.88" />
        <path
          d="M -22 -4 C -24 -22, 24 -22, 22 -4 C 20 18, 6 32, 0 34 C -6 32, -20 18, -22 -4 Z"
          fill="#C92338"
        />
        <path d="M -14 -18 Q 0 -28 14 -18 Q 4 -12 -14 -18 Z" fill="#4FA348" />
        <circle cx="-8" cy="-2" r="1.3" fill="#F8D28C" />
        <circle cx="4" cy="2" r="1.3" fill="#F8D28C" />
        <circle cx="-4" cy="12" r="1.3" fill="#F8D28C" />
        <circle cx="9" cy="11" r="1.3" fill="#F8D28C" />
        <circle cx="0" cy="22" r="1.3" fill="#F8D28C" />
      </g>

      {/* Vegetarian green mark */}
      <g transform="translate(-88, -38)">
        <rect x="0" y="0" width="15" height="15" rx="1.5" fill="#FFFFFF" stroke="#2D8A4E" strokeWidth="1.4" />
        <circle cx="7.5" cy="7.5" r="4" fill="#2D8A4E" />
      </g>

      {/* Metallic glossy sheen */}
      <rect x="-114" y="-54" width="228" height="108" fill={`url(#mentos-sheen-${uid})`} />

      {/* Slanted "mentos" logo */}
      <g transform="rotate(-7)">
        <text
          x="10"
          y="2"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="36"
          letterSpacing="-1"
          fill="#263B7A"
          stroke="#E5EBF7"
          strokeWidth="3.2"
          paintOrder="stroke"
        >
          mentos
        </text>
        {/* Strawberry flavour ribbon */}
        <rect x="-42" y="10" width="96" height="22" rx="2" fill="#4E963F" stroke="#E8F5E3" strokeWidth="1.2" />
        <text
          x="6"
          y="21"
          textAnchor="middle"
          fontFamily="sans-serif"
          fontWeight="700"
          fontSize="10.5"
          fill="#FFFFFF"
        >
          strawberry
        </text>
        <text
          x="6"
          y="30"
          textAnchor="middle"
          fontFamily="sans-serif"
          fontWeight="600"
          fontSize="8.5"
          fill="#F2FBE9"
        >
          flavour
        </text>
      </g>

      <text
        x="48"
        y="43"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontWeight="700"
        fontSize="8"
        letterSpacing="1.2"
        fill="#F8D8EE"
        opacity="0.9"
      >
        TOFFEE
      </text>
    </g>
  );

  const renderHeart = (x: number, y: number, scale = 1, rot = 0, fill = '#B83D35') => (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
      <path
        d="M 0 5 C -2 -2, -12 -4, -12 3 C -12 10, -2 15, 0 18 C 2 15, 12 10, 12 3 C 12 -4, 2 -2, 0 5 Z"
        fill={fill}
        stroke="#4A1A17"
        strokeWidth="0.9"
      />
    </g>
  );

  const renderFourPointStar = (x: number, y: number, size = 10, rot = 0, stroke = '#2A252B', fill = '#C7D3ED') => (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      <path
        d={`M 0 ${-size} Q 0 0 ${size} 0 Q 0 0 0 ${size} Q 0 0 ${-size} 0 Q 0 0 0 ${-size} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </g>
  );

  const renderMusicNote = (x: number, y: number, rot = 0) => (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`} fill="#242024">
      <ellipse cx="0" cy="10" rx="4.2" ry="3" transform="rotate(-20 0 10)" />
      <ellipse cx="11" cy="8" rx="4.2" ry="3" transform="rotate(-20 11 8)" />
      <path d="M 3.5 9 L 3.5 -4 L 14.5 -6 L 14.5 7" stroke="#242024" strokeWidth="2.1" fill="none" />
      <path d="M 3.5 -4 L 14.5 -6" stroke="#242024" strokeWidth="3.2" />
    </g>
  );

  const renderDiarySVG = () => (
    <svg
      viewBox="0 0 720 994"
      className="h-full w-full select-none"
      role="img"
      aria-label="Interactive digital recreation of Pari's decorated diary page with Strawberry Mentos wrappers, KitKat cutout window, handwritten clouds, and Thing that make me Happy lettering"
    >
      <defs>
        <linearGradient id="paper-base" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8F5EF" />
          <stop offset="55%" stopColor="#F3EFE7" />
          <stop offset="100%" stopColor="#EBE5DA" />
        </linearGradient>

        <linearGradient id="kitkat-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F02C20" />
          <stop offset="50%" stopColor="#DC1F16" />
          <stop offset="100%" stopColor="#B81610" />
        </linearGradient>

        <linearGradient id="wafer-brown" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#694330" />
          <stop offset="50%" stopColor="#7C523D" />
          <stop offset="100%" stopColor="#583625" />
        </linearGradient>

        <linearGradient id="lavender-cloud" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D8D2F2" />
          <stop offset="60%" stopColor="#C1BCE6" />
          <stop offset="100%" stopColor="#DEDBF5" />
        </linearGradient>

        <linearGradient id="blue-cloud" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8AA3DE" />
          <stop offset="55%" stopColor="#B0C3EC" />
          <stop offset="100%" stopColor="#7F98D9" />
        </linearGradient>

        <linearGradient id="sky-cloud" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8EC2E6" />
          <stop offset="55%" stopColor="#B6D9F2" />
          <stop offset="100%" stopColor="#7DB6DF" />
        </linearGradient>

        <linearGradient id="happy-ink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7761AB" />
          <stop offset="50%" stopColor="#8D78BE" />
          <stop offset="100%" stopColor="#675199" />
        </linearGradient>

        <filter id="soft-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1E1816" floodOpacity="0.22" />
        </filter>

        <filter id="crayon-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>

        {/* Bear-like scalloped cutout window path matching the physical diary */}
        <path
          id="kitkat-window-path"
          d="M 226 244
             C 245 232, 275 235, 290 248
             C 320 232, 395 230, 434 244
             C 452 230, 488 232, 502 252
             C 526 270, 526 306, 504 328
             C 514 356, 514 398, 496 426
             C 548 446, 558 492, 534 522
             C 512 544, 484 532, 474 522
             C 486 558, 500 606, 504 654
             C 510 688, 488 708, 456 706
             C 424 702, 398 672, 382 650
             C 356 672, 314 706, 272 710
             C 240 712, 224 686, 232 652
             C 240 606, 246 564, 242 526
             C 212 540, 180 520, 182 480
             C 184 446, 212 426, 234 420
             C 214 394, 212 356, 222 332
             C 202 308, 204 260, 226 244 Z"
        />
        <clipPath id="kitkat-window-clip">
          <use href="#kitkat-window-path" />
        </clipPath>
      </defs>

      {/* 1. Ruled Notebook Paper Base */}
      <rect x="0" y="0" width="720" height="994" fill="url(#paper-base)" />
      {ruledLines.map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="720"
          y2={y}
          stroke="#C2CBD7"
          strokeWidth="1.25"
        />
      ))}

      {/* 2. Top Scalloped Crimson Decorative Border */}
      <path
        d="M 0 0 L 720 0 L 720 34
           L 708 42 L 696 32 L 684 42 L 672 32 L 660 42 L 648 32 L 636 42 L 624 32 L 612 42 L 600 32
           L 588 42 L 576 32 L 564 42 L 552 32 L 540 42 L 528 32 L 516 42 L 504 32 L 492 42 L 480 32
           L 468 42 L 456 32 L 444 42 L 432 32 L 420 42 L 408 32 L 396 42 L 384 32 L 372 42 L 360 32
           L 348 42 L 336 32 L 324 42 L 312 32 L 300 42 L 288 32 L 276 42 L 264 32 L 252 42 L 240 32
           L 228 42 L 216 32 L 204 42 L 192 32 L 180 42 L 168 32 L 156 42 L 144 32 L 132 42 L 120 32
           L 108 42 L 96 32 L 84 42 L 72 32 L 60 42 L 48 32 L 36 42 L 24 32 L 12 42 L 0 32 Z"
        fill="#8E1D25"
      />

      {/* 3. Four Hanging Heart-Cherry Stem Clusters */}
      {[
        { cx: 52, spread: 34 },
        { cx: 346, spread: 38 },
        { cx: 478, spread: 38 },
        { cx: 658, spread: 34 },
      ].map((cluster, idx) => (
        <g key={idx}>
          <path
            d={`M ${cluster.cx} 36 Q ${cluster.cx - 12} 54 ${cluster.cx - cluster.spread} 64`}
            stroke="#2D2322"
            strokeWidth="1.6"
            fill="none"
          />
          <path
            d={`M ${cluster.cx} 36 Q ${cluster.cx - 2} 58 ${cluster.cx + 2} 84`}
            stroke="#2D2322"
            strokeWidth="1.6"
            fill="none"
          />
          <path
            d={`M ${cluster.cx} 36 Q ${cluster.cx + 14} 54 ${cluster.cx + cluster.spread} 66`}
            stroke="#2D2322"
            strokeWidth="1.6"
            fill="none"
          />
          {renderHeart(cluster.cx - cluster.spread, 62, 0.95, 12, '#C84738')}
          {renderHeart(cluster.cx + 2, 82, 1.05, -5, '#C84738')}
          {renderHeart(cluster.cx + cluster.spread, 64, 0.95, -18, '#C84738')}
        </g>
      ))}

      {/* 4. Center Scalloped Cutout Window + Red KitKat Wrapper */}
      <g
        onClick={() => handleSelect('kitkat-cutout')}
        className="cursor-pointer transition-opacity hover:opacity-95"
      >
        {/* Cutout recessed backing */}
        <use href="#kitkat-window-path" fill="#3B231A" />

        <g clipPath="url(#kitkat-window-clip)">
          {/* Right exposed wafer + nutrition edge */}
          <rect x="200" y="220" width="350" height="510" fill="#B5221A" />

          {/* Exposed KitKat chocolate wafer fingers */}
          <g transform="translate(330, 240)">
            <rect x="0" y="0" width="42" height="470" fill="url(#wafer-brown)" />
            <rect x="44" y="0" width="48" height="470" fill="url(#wafer-brown)" stroke="#482B1D" strokeWidth="2" />
            <rect x="94" y="0" width="44" height="470" fill="url(#wafer-brown)" stroke="#482B1D" strokeWidth="2" />
            {/* Embossed KitKat oval on chocolate */}
            <g transform="translate(68, 285) rotate(-90)">
              <rect x="-46" y="-16" width="92" height="32" rx="16" fill="#674230" stroke="#4D2F20" strokeWidth="2.5" />
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontWeight="700"
                fontSize="20"
                fill="#4D2F20"
              >
                KitKat
              </text>
            </g>
          </g>

          {/* Left torn red wrapper flap */}
          <path
            d="M 180 220 L 420 220 L 320 450 L 425 715 L 180 715 Z"
            fill="url(#kitkat-red)"
          />
          <path d="M 420 220 L 320 450 L 425 715" stroke="#FA6E59" strokeWidth="2" fill="none" opacity="0.55" />

          {/* White barcode peek on left */}
          <g transform="translate(194, 445)">
            <rect x="0" y="0" width="44" height="92" fill="#F2F0EC" />
            {[6, 12, 16, 23, 28, 34, 42, 48, 53, 60, 67, 74, 82].map((barY, i) => (
              <rect key={i} x="5" y={barY} width="34" height={i % 3 === 0 ? 3 : 1.5} fill="#1B1918" />
            ))}
          </g>

          {/* Vertical "Have a break, have a KitKat" */}
          <text
            x="266"
            y="495"
            textAnchor="middle"
            transform="rotate(90 266 495)"
            fontFamily="sans-serif"
            fontWeight="600"
            fontSize="22"
            fill="#FFF7F4"
            letterSpacing="0.4"
          >
            Have a break, have a KitKat
          </text>

          {/* Right nutrition grid peek */}
          <g transform="translate(448, 226)">
            <rect x="0" y="0" width="90" height="122" fill="#EDEDEA" stroke="#3B3A39" strokeWidth="1" />
            <line x1="28" y1="0" x2="28" y2="122" stroke="#3B3A39" strokeWidth="1" />
            <line x1="56" y1="0" x2="56" y2="122" stroke="#3B3A39" strokeWidth="1" />
            <line x1="0" y1="45" x2="90" y2="45" stroke="#3B3A39" strokeWidth="1" />
            <line x1="0" y1="84" x2="90" y2="84" stroke="#3B3A39" strokeWidth="1" />
          </g>

          {/* Nestle KitKat Oval Logo */}
          <g transform="translate(366, 336) rotate(-7)">
            <ellipse cx="0" cy="0" rx="68" ry="38" fill="#FFFFFF" stroke="#B61812" strokeWidth="3" />
            <ellipse cx="0" cy="0" rx="61" ry="31" fill="#DA2017" />
            <rect x="-46" y="-22" width="32" height="12" rx="4" fill="#FFFFFF" />
            <text x="-30" y="-13" textAnchor="middle" fontFamily="sans-serif" fontWeight="700" fontSize="8" fill="#222">
              Nestlé
            </text>
            <text
              x="2"
              y="12"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontStyle="italic"
              fontSize="36"
              fill="#FFFFFF"
            >
              KitKat
            </text>
          </g>
        </g>

        {/* Cutout scalloped paper edge + dashed stitch outline */}
        <use
          href="#kitkat-window-path"
          fill="none"
          stroke="#FAF8F4"
          strokeWidth="4"
        />
        <use
          href="#kitkat-window-path"
          fill="none"
          stroke="#2E292E"
          strokeWidth="2.2"
          strokeDasharray="6 5"
        />
      </g>

      {/* 5. Top-Left Diagonal Strawberry Mentos Wrapper */}
      <g
        transform="translate(152, 126) rotate(-27)"
        onClick={() => handleSelect('mentos-top')}
        className="cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
      >
        {renderMentosWrapper('top')}
      </g>

      {/* Small blue splash & red heart near top-left */}
      <g fill="#4152A8">
        <ellipse cx="212" cy="216" rx="4.5" ry="12" transform="rotate(-24 212 216)" />
        <ellipse cx="226" cy="211" rx="4.5" ry="13" transform="rotate(-3 226 211)" />
        <ellipse cx="240" cy="216" rx="4.5" ry="12" transform="rotate(24 240 216)" />
      </g>
      {renderHeart(296, 188, 0.55, 0, '#A63A32')}

      {/* 6. Left Upper Cloud Bubble ("GOOD VIBES! that keeps me going.") */}
      <g
        onClick={() => handleSelect('mentos-top')}
        className="cursor-pointer"
      >
        {/* Curved arrow pointing to top Mentos */}
        <path
          d="M 160 242 Q 182 222 164 202"
          fill="none"
          stroke="#231E23"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 157 210 L 164 200 L 173 207"
          fill="none"
          stroke="#231E23"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Scalloped lavender cloud */}
        <path
          d="M 28 265
             C 16 254, 24 236, 40 238
             C 48 224, 72 224, 82 234
             C 96 222, 122 224, 132 236
             C 148 228, 174 234, 178 248
             C 198 252, 206 270, 194 284
             C 202 302, 186 322, 166 318
             C 156 334, 128 338, 114 328
             C 96 340, 68 336, 58 322
             C 36 326, 20 310, 26 292
             C 12 284, 14 268, 28 265 Z"
          fill="url(#lavender-cloud)"
          stroke="#2B252E"
          strokeWidth="1.9"
        />
        <text
          x="108"
          y="268"
          textAnchor="middle"
          fontFamily="Caveat, cursive"
          fontWeight="600"
          fontSize="21"
          fill="#221D24"
        >
          GOOD VIBES!
        </text>
        <text
          x="106"
          y="290"
          textAnchor="middle"
          fontFamily="Caveat, cursive"
          fontWeight="600"
          fontSize="21"
          fill="#221D24"
        >
          that keeps
        </text>
        <text
          x="106"
          y="312"
          textAnchor="middle"
          fontFamily="Caveat, cursive"
          fontWeight="600"
          fontSize="21"
          fill="#221D24"
        >
          me going.
        </text>
      </g>

      {/* 7. Left Vertical Blue Cloud Bubble ("I Never want a Break from you") */}
      <g
        onClick={() => handleSelect('break-bubble')}
        className="cursor-pointer"
      >
        <path
          d="M 44 432
             C 28 416, 36 388, 56 386
             C 66 364, 102 362, 114 382
             C 138 386, 152 414, 140 438
             C 156 462, 154 494, 140 516
             C 156 544, 154 578, 138 602
             C 156 626, 150 662, 128 678
             C 118 706, 78 716, 56 696
             C 32 694, 24 664, 38 644
             C 22 620, 24 584, 38 560
             C 22 532, 24 496, 40 472
             C 28 456, 30 440, 44 432 Z"
          fill="url(#blue-cloud)"
          stroke="#27242C"
          strokeWidth="1.9"
        />
        <g transform="translate(86, 536) rotate(-90)">
          <text
            x="0"
            y="-12"
            textAnchor="middle"
            fontFamily="Caveat, cursive"
            fontWeight="600"
            fontSize="29"
            fill="#1D1A21"
          >
            I Never want a
          </text>
          <text
            x="-6"
            y="22"
            textAnchor="middle"
            fontFamily="Caveat, cursive"
            fontWeight="600"
            fontSize="29"
            fill="#1D1A21"
          >
            Break from you
          </text>
        </g>

        {/* Left surrounding stars, hearts, music note & curved arrow */}
        {renderFourPointStar(34, 356, 9, 10)}
        {renderHeart(186, 376, 1.35, -18, '#B84037')}
        {renderFourPointStar(202, 502, 7, 15, '#262226', '#262226')}
        {renderHeart(182, 616, 1.15, -10, '#B84037')}
        {renderMusicNote(178, 668, -12)}
        {renderHeart(200, 720, 1.1, -12, '#B84037')}

        {/* Curved double arrow near bottom left */}
        <path
          d="M 122 692 Q 152 718 180 698"
          fill="none"
          stroke="#231E23"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path d="M 128 686 L 120 691 L 126 699" fill="none" stroke="#231E23" strokeWidth="2.2" />
        <path d="M 173 694 L 182 697 L 178 706" fill="none" stroke="#231E23" strokeWidth="2.2" />
      </g>

      {/* 8. Right Diagonal Sky-Blue Cloud ("Moments I wish I could Pause!") */}
      <g
        onClick={() => handleSelect('pause-bubble')}
        className="cursor-pointer"
      >
        <g transform="translate(608, 536) rotate(-47)">
          <path
            d="M -102 -18
               C -116 -36, -98 -60, -76 -54
               C -62 -72, -30 -72, -16 -56
               C 4 -72, 36 -70, 50 -52
               C 74 -60, 102 -44, 102 -20
               C 118 -2, 114 26, 94 36
               C 90 58, 62 70, 38 60
               C 20 74, -14 74, -30 58
               C -54 70, -86 58, -94 36
               C -116 26, -118 -2, -102 -18 Z"
            fill="url(#sky-cloud)"
            stroke="#27242C"
            strokeWidth="1.9"
          />
          <text
            x="0"
            y="-4"
            textAnchor="middle"
            fontFamily="Caveat, cursive"
            fontWeight="600"
            fontSize="26"
            fill="#1D1A21"
          >
            Moments I wish
          </text>
          <text
            x="4"
            y="24"
            textAnchor="middle"
            fontFamily="Caveat, cursive"
            fontWeight="600"
            fontSize="26"
            fill="#1D1A21"
          >
            I could Pause!
          </text>
        </g>

        {/* Right side doodles */}
        {renderHeart(632, 342, 1.15, -14, '#B84037')}
        {renderHeart(532, 386, 1.1, -18, '#B84037')}
        {renderHeart(656, 416, 0.6, 0, '#B84037')}
        {renderFourPointStar(604, 416, 11, -10, '#27242C', '#9FAAD9')}
        {renderMusicNote(552, 424, -18)}
        {renderHeart(668, 566, 0.72, -12, '#242024')}
        {renderMusicNote(656, 622, 6)}
        {renderHeart(582, 646, 1.1, -8, '#B84037')}
        {renderHeart(690, 678, 1.05, -14, '#B84037')}
        {/* Small black 5-point star near bottom-left of Pause cloud */}
        <path
          d="M 520 582 L 523 589 L 530 589 L 524 593 L 526 600 L 520 596 L 514 600 L 516 593 L 510 589 L 517 589 Z"
          fill="#221E22"
        />
        {/* 3 colorful drops near bottom-right of KitKat cutout */}
        <ellipse cx="506" cy="726" rx="4.5" ry="9" transform="rotate(-12 506 726)" fill="#B84037" />
        <ellipse cx="520" cy="712" rx="4.5" ry="9" transform="rotate(24 520 712)" fill="#4D68BA" />
        <ellipse cx="536" cy="719" rx="7" ry="4" transform="rotate(-12 536 719)" fill="#B84037" />
      </g>

      {/* 9. Bottom-Right Diagonal Strawberry Mentos Wrapper + Lavender Crayon Aura */}
      <g
        onClick={() => handleSelect('mentos-bottom')}
        className="cursor-pointer"
      >
        <ellipse
          cx="592"
          cy="822"
          rx="126"
          ry="58"
          transform="rotate(-44 592 822)"
          fill="#9E7FD1"
          opacity="0.46"
          filter="url(#crayon-blur)"
        />
        <g transform="translate(590, 810) rotate(-45)">
          {renderMentosWrapper('bottom')}
        </g>
      </g>

      {/* 10. Bottom Brush Lettering: "Thing that make me Happy" */}
      <g
        onClick={() => handleSelect('happy-title')}
        className="cursor-pointer"
      >
        <text
          x="52"
          y="832"
          fontFamily="Caveat, cursive"
          fontWeight="600"
          fontSize="74"
          fill="#3E2D2A"
          letterSpacing="-0.5"
        >
          Thing that
        </text>

        {renderHeart(432, 798, 1.35, -16, '#9B3A35')}

        <text
          x="196"
          y="886"
          fontFamily="Caveat, cursive"
          fontWeight="600"
          fontSize="68"
          fill="#3E2D2A"
          letterSpacing="-0.5"
        >
          make me
        </text>

        {renderHeart(418, 882, 1.4, -10, '#9B3A35')}

        <text
          x="58"
          y="972"
          fontFamily="Caveat, cursive"
          fontWeight="600"
          fontSize="148"
          fill="url(#happy-ink)"
          letterSpacing="1"
          opacity="0.92"
        >
          Happy
        </text>
      </g>

      {/* Interactive Hotspot Rings (subtle, toggleable) */}
      {showHotspots && (
        <g className="pointer-events-none">
          {[
            { id: 'mentos-top', cx: 152, cy: 126, color: '#B5337A' },
            { id: 'kitkat-cutout', cx: 368, cy: 458, color: '#D63830' },
            { id: 'break-bubble', cx: 88, cy: 536, color: '#527BB8' },
            { id: 'pause-bubble', cx: 608, cy: 536, color: '#4F89B8' },
            { id: 'mentos-bottom', cx: 590, cy: 810, color: '#9E4CA6' },
            { id: 'happy-title', cx: 240, cy: 924, color: '#765FA6' },
          ].map((spot) => {
            const isFound = discoveredIds.includes(spot.id);
            const isSelected = selectedMemory?.id === spot.id;
            return (
              <g key={spot.id} transform={`translate(${spot.cx}, ${spot.cy})`}>
                <circle
                  r={isSelected ? 19 : 15}
                  fill="#FFFFFF"
                  fillOpacity="0.9"
                  stroke={spot.color}
                  strokeWidth="2.5"
                />
                <circle
                  r={6}
                  fill={isFound ? spot.color : 'none'}
                  stroke={spot.color}
                  strokeWidth="2"
                />
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );

  return (
    <>
      <div className="animate-diary-reveal mx-auto w-full max-w-[440px]">
        {/* Physical Diary Spread Frame */}
        <div className="relative overflow-hidden rounded-sm border border-[#DED4C4] bg-[#FDFBF7] p-2 sm:p-2.5 shadow-[0_24px_52px_-16px_rgba(38,31,29,0.25),0_4px_14px_-4px_rgba(38,31,29,0.12)]">
          <div className="aspect-[1435/1982] w-full overflow-hidden rounded-[2px]">
            {renderDiarySVG()}
          </div>
        </div>

        {/* Toolbar directly beneath the digital diary page */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E3DCCF] pt-3">
          <button
            type="button"
            onClick={() => setShowHotspots((v) => !v)}
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#DCD3C4] bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium text-[#4A423B] transition-colors hover:border-[#7D293B] hover:text-[#7D293B] whitespace-nowrap cursor-pointer"
          >
            {showHotspots ? (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{showHotspots ? 'Hide Markers' : 'Show Markers'}</span>
          </button>

          <span className="text-xs text-[#635B54] tabular-nums">
            {discoveredIds.length}/{DIARY_MEMORIES.length} memories tapped
          </span>

          <button
            type="button"
            onClick={() => setIsZoomModalOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#DCD3C4] bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium text-[#221F1D] transition-colors hover:border-[#7D293B] hover:text-[#7D293B] whitespace-nowrap cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zoom Page</span>
          </button>
        </div>

        {/* Interactive Memory Reveal Card when Pari taps any element on the digital diary */}
        {selectedMemory ? (
          <div
            className="animate-note-unfold mt-4 border bg-[#FFFDF9] p-4 sm:p-5 shadow-sm"
            style={{ borderColor: `${selectedMemory.accentColor}45` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  className="text-[11px] font-medium uppercase tracking-[0.16em]"
                  style={{ color: selectedMemory.accentColor }}
                >
                  {selectedMemory.title}
                </p>
                <p className="mt-1 font-hand text-2xl leading-snug text-[#221F1D]">
                  {selectedMemory.quote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectMemory(null)}
                aria-label="Close memory detail"
                className="flex min-h-[40px] min-w-[40px] items-center justify-center text-[#635B54] hover:text-[#221F1D] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#4C453F]">
              {selectedMemory.story}
            </p>
          </div>
        ) : (
          <div className="mt-4 flex items-center justify-center gap-2 border border-dashed border-[#D8CEBE] bg-[#FAF6EE] px-4 py-3 text-center text-xs text-[#635B54]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#A82D72]" aria-hidden="true" />
            <span>Tap the Mentos, KitKat cutout, clouds, or Happy lettering to unlock hidden notes</span>
          </div>
        )}
      </div>

      {/* Crisp Vector Zoom Lightbox */}
      {isZoomModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed digital diary view"
          className="fixed inset-0 z-50 flex flex-col bg-[#1B1715]/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-[#FAF7F2] sm:px-6">
            <span className="font-display text-lg sm:text-xl tracking-wide truncate">
              Our Little Memory · {Math.round(zoomScale * 100)}%
            </span>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoomScale((s) => Math.max(1, Number((s - 0.3).toFixed(2))))}
                disabled={zoomScale <= 1}
                aria-label="Zoom out"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 bg-white/5 text-white hover:bg-white/15 disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoomScale(1)}
                aria-label="Reset zoom"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-white/15 bg-white/5 px-3 text-xs font-medium text-white hover:bg-white/15 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <button
                type="button"
                onClick={() => setZoomScale((s) => Math.min(2.6, Number((s + 0.3).toFixed(2))))}
                disabled={zoomScale >= 2.6}
                aria-label="Zoom in"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 bg-white/5 text-white hover:bg-white/15 disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsZoomModalOpen(false)}
                aria-label="Close zoom view"
                className="ml-1 flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/20 bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4 sm:mr-1.5" aria-hidden="true" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-start justify-center">
            <div
              className="origin-top transition-transform duration-200"
              style={{
                width: `${Math.round(420 * zoomScale)}px`,
                maxWidth: 'none',
              }}
            >
              <div className="aspect-[1435/1982] w-full overflow-hidden rounded-sm shadow-2xl">
                {renderDiarySVG()}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
