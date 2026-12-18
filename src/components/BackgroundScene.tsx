import type { FC } from 'react'

const sparkles = [
  { top: '12%', left: '18%', delay: '0s', duration: '3.4s', size: 12 },
  { top: '22%', left: '68%', delay: '1.1s', duration: '4.2s', size: 10 },
  { top: '15%', left: '42%', delay: '2.0s', duration: '3.8s', size: 14 },
  { top: '28%', left: '84%', delay: '0.6s', duration: '4.8s', size: 10 },
]

const fireflies = [
  { bottom: '12%', left: '14%', delay: '0s', duration: '4.2s' },
  { bottom: '18%', left: '26%', delay: '0.9s', duration: '3.6s' },
  { bottom: '10%', left: '38%', delay: '1.7s', duration: '4.8s' },
  { bottom: '16%', left: '52%', delay: '0.4s', duration: '3.9s' },
  { bottom: '11%', left: '64%', delay: '2.1s', duration: '4.5s' },
  { bottom: '19%', left: '75%', delay: '1.3s', duration: '3.7s' },
  { bottom: '14%', left: '86%', delay: '0.7s', duration: '4.4s' },
  { bottom: '8%', left: '45%', delay: '2.5s', duration: '4.1s' },
]

const shootingStars = [
  { top: '8%', left: '15%', delay: '1s', duration: '9s', width: 120 },
  { top: '16%', left: '48%', delay: '5.5s', duration: '13s', width: 95 },
  { top: '5%', left: '68%', delay: '9.5s', duration: '17s', width: 140 },
]

interface BackgroundSceneProps {
  isEvening: boolean
  onToggleEvening: () => void
}

export default function BackgroundScene({ isEvening, onToggleEvening }: BackgroundSceneProps) {

  return (
    <>
      <div
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, #050B2B 0%, #0B1F5C 45%, #1E4D9C 75%, #2F6E9E 100%)',
        }}
      >
      {/* 1. Base Night Image */}
      <div
        className="night-sky-base fixed inset-0 pointer-events-none transition-opacity duration-[1600ms] ease-in-out"
        style={{
          backgroundImage: "url('/assets/night-sky.jpg')",
          backgroundSize: 'cover',
          opacity: isEvening ? 0.15 : 1,
        }}
      />

      {/* Evening Twilight Overlay */}
      <div
        className="fixed inset-0 pointer-events-none transition-opacity duration-[1600ms] ease-in-out"
        style={{
          background:
            'linear-gradient(180deg, #161542 0%, #4E2A68 35%, #C45B54 68%, #F29C50 100%)',
          opacity: isEvening ? 0.92 : 0,
        }}
      />

      {/* 2. Stars Layer + Sparkles */}
      <div
        className="fixed inset-0 pointer-events-none transition-opacity duration-[1600ms] ease-in-out"
        style={{
          backgroundImage: `
            radial-gradient(1.5px 1.5px at 12% 18%, #FFFFFF 100%, transparent),
            radial-gradient(1px 1px at 24% 9%, #FFFFFF 100%, transparent),
            radial-gradient(1.5px 1.5px at 36% 24%, #FFFFFF 100%, transparent),
            radial-gradient(1px 1px at 48% 12%, #FFFFFF 100%, transparent),
            radial-gradient(1.5px 1.5px at 58% 28%, #FFFFFF 100%, transparent),
            radial-gradient(1px 1px at 72% 15%, #FFFFFF 100%, transparent),
            radial-gradient(1.5px 1.5px at 82% 22%, #FFFFFF 100%, transparent),
            radial-gradient(1px 1px at 91% 10%, #FFFFFF 100%, transparent),
            radial-gradient(1px 1px at 16% 35%, #FFFFFF 100%, transparent),
            radial-gradient(1.5px 1.5px at 64% 38%, #FFFFFF 100%, transparent)
          `,
          opacity: isEvening ? 0.15 : 0.85,
        }}
      />
      {sparkles.map((s, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          fill="#FFFFFF"
          className="night-sparkle fixed pointer-events-none transition-opacity duration-[1200ms] ease-in-out"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
            opacity: isEvening ? 0 : undefined,
          }}
        >
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      ))}

      {/* 2b. Shooting Stars (periodic streaks) */}
      {shootingStars.map((star, idx) => (
        <span
          key={idx}
          className="night-shooting-star fixed pointer-events-none transition-opacity duration-[1200ms]"
          style={{
            top: star.top,
            left: star.left,
            width: star.width,
            height: 2,
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(190,225,255,0.65) 65%, rgba(255,255,255,1) 100%)',
            borderRadius: 999,
            boxShadow: '0 0 8px rgba(255, 255, 255, 0.7)',
            animationDelay: star.delay,
            animationDuration: star.duration,
            opacity: isEvening ? 0 : undefined,
          }}
        />
      ))}

      {/* 3. Interactive Moon (rendered above -z-10 layers so clicks reach it) */}
      </div>
      <button
        type="button"
        onClick={onToggleEvening}
        aria-label={isEvening ? 'Return to night sky' : 'Set moon for evening sky'}
        title={isEvening ? 'Click to raise the moon' : 'Touch the moon for evening'}
        className="fixed top-10 right-8 sm:top-14 sm:right-16 z-30 h-20 w-20 rounded-full pointer-events-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 transition-all duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: isEvening ? 'translateY(72vh) scale(0.85)' : 'translateY(0) scale(1)',
          opacity: isEvening ? 0.25 : 1,
          willChange: 'transform',
        }}
      >
        <span
          className="night-moon block h-full w-full rounded-full"
          style={{
            backgroundColor: isEvening ? '#FFD27A' : '#FFF6D5',
            boxShadow: isEvening
              ? '0 0 50px 14px rgba(244, 158, 76, 0.45)'
              : '0 0 40px 10px rgba(255, 236, 170, 0.35)',
            willChange: 'transform',
          }}
        />
      </button>
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

      {/* 4. Drifting Clouds */}
      <svg
        viewBox="0 0 320 100"
        fill={isEvening ? 'rgba(255, 210, 170, 0.65)' : 'rgba(255, 255, 255, 0.7)'}
        className="night-cloud night-cloud-1 fixed top-[14%] left-0 w-72 sm:w-96 opacity-70 pointer-events-none transition-colors duration-[1600ms]"
        style={{ willChange: 'transform' }}
      >
        <path d="M55 82h205c22 0 40-15 40-34 0-17-14-31-32-33C260 6 244 0 226 0c-22 0-41 11-50 28-6-3-14-5-22-5-22 0-40 16-43 37-4-1-8-2-13-2-20 0-36 11-43 24z" />
      </svg>

      <svg
        viewBox="0 0 260 85"
        fill={isEvening ? 'rgba(255, 195, 160, 0.5)' : 'rgba(255, 255, 255, 0.55)'}
        className="night-cloud night-cloud-2 hidden sm:block fixed top-[26%] left-0 w-56 sm:w-72 opacity-60 pointer-events-none transition-colors duration-[1600ms]"
        style={{ willChange: 'transform' }}
      >
        <path d="M40 70h175c18 0 32-12 32-27 0-14-12-25-27-26C213 5 198 0 182 0c-19 0-35 9-43 23-5-2-11-4-18-4-18 0-33 13-36 30-3-1-7-1-11-1-16 0-29 9-34 22z" />
      </svg>

      <svg
        viewBox="0 0 220 75"
        fill={isEvening ? 'rgba(255, 210, 175, 0.45)' : 'rgba(255, 255, 255, 0.5)'}
        className="night-cloud night-cloud-3 hidden sm:block fixed top-[8%] left-0 w-44 sm:w-60 opacity-50 pointer-events-none transition-colors duration-[1600ms]"
        style={{ willChange: 'transform' }}
      >
        <path d="M35 62h150c15 0 27-10 27-23 0-12-10-21-23-22C183 4 170 0 156 0c-16 0-30 8-37 20-4-2-10-3-16-3-15 0-28 11-31 25-3-1-6-1-9-1-14 0-24 8-28 21z" />
      </svg>

      {/* 5. Rolling Hills */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="fixed bottom-0 left-0 w-full h-32 sm:h-44 pointer-events-none"
      >
        <defs>
          <linearGradient id="night-hills-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1f5c2e" />
            <stop offset="100%" stopColor="#0f3320" />
          </linearGradient>
        </defs>
        <path
          d="M0,120 C240,40 480,180 760,110 C1020,45 1240,140 1440,85 L1440,220 L0,220 Z"
          fill="url(#night-hills-grad)"
          opacity="0.9"
        />
      </svg>

      {/* 5b. Left-side Wooden House & Hanging Corner Lantern */}
      <div className="fixed bottom-0 left-0 w-[230px] sm:w-[300px] md:w-[340px] pointer-events-none select-none">
        {/* Warm ambient lantern glow halo */}
        <div
          className="night-lantern-glow absolute rounded-full pointer-events-none"
          style={{
            right: '13%',
            top: '39%',
            width: 110,
            height: 110,
            transform: 'translate(50%, -50%)',
            background:
              'radial-gradient(circle, rgba(255,214,120,0.65) 0%, rgba(255,170,70,0.25) 45%, rgba(255,150,50,0) 75%)',
          }}
        />

        <svg
          viewBox="0 0 360 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-auto block"
        >
          <defs>
            <linearGradient id="cabin-window-glow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF0BA" />
              <stop offset="100%" stopColor="#F5A65B" />
            </linearGradient>
            <linearGradient id="cabin-solar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#264D84" />
              <stop offset="100%" stopColor="#13294B" />
            </linearGradient>
            <linearGradient id="lantern-core" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF8D6" />
              <stop offset="100%" stopColor="#FFB84D" />
            </linearGradient>
          </defs>

          {/* Extending wooden fence to the right */}
          <g fill="#5B422E">
            <rect x="200" y="302" width="160" height="8" rx="1" />
            <rect x="200" y="324" width="160" height="8" rx="1" />
            <rect x="242" y="286" width="16" height="74" rx="2" fill="#4A3525" />
            <rect x="315" y="290" width="14" height="70" rx="2" fill="#4A3525" />
          </g>

          {/* Cabin interior wall */}
          <rect x="0" y="138" width="198" height="222" fill="#2A1E16" />

          {/* Glowing window panes */}
          <rect x="18" y="166" width="76" height="92" rx="3" fill="url(#cabin-window-glow)" opacity="0.92" />
          <line x1="56" y1="166" x2="56" y2="258" stroke="#4D3525" strokeWidth="5" />
          <line x1="18" y1="212" x2="94" y2="212" stroke="#4D3525" strokeWidth="5" />
          <rect x="16" y="164" width="80" height="96" rx="3" stroke="#4D3525" strokeWidth="6" />

          {/* Doorway glass */}
          <rect x="116" y="166" width="52" height="92" rx="2" fill="#3B4E73" opacity="0.65" />
          <line x1="142" y1="166" x2="142" y2="258" stroke="#4D3525" strokeWidth="4" />
          <line x1="116" y1="214" x2="168" y2="214" stroke="#4D3525" strokeWidth="4" />

          {/* Porch wooden beams & posts */}
          <rect x="0" y="132" width="236" height="16" fill="#5D422E" />
          <rect x="98" y="144" width="16" height="176" fill="#6E4F38" />
          <rect x="176" y="144" width="18" height="176" fill="#6E4F38" />
          <rect x="108" y="254" width="76" height="10" fill="#5B402D" />
          <rect x="122" y="264" width="6" height="44" fill="#4A3424" />
          <rect x="142" y="264" width="6" height="44" fill="#4A3424" />
          <rect x="162" y="264" width="6" height="44" fill="#4A3424" />

          {/* Porch deck & steps */}
          <rect x="92" y="308" width="128" height="16" rx="2" fill="#5B422E" />
          <rect x="118" y="324" width="114" height="18" rx="2" fill="#4E3828" />
          <rect x="142" y="342" width="102" height="18" rx="2" fill="#3E2D20" />

          {/* Slanted roof */}
          <polygon points="0,34 295,128 290,148 0,124" fill="#2E221B" />
          <polygon points="0,58 292,134 288,150 0,132" fill="#4D3829" />

          {/* Solar panel mounted on roof */}
          <g>
            <polygon
              points="18,44 218,104 196,126 0,92"
              fill="url(#cabin-solar)"
              stroke="#7EA4CF"
              strokeWidth="2.5"
            />
            <line x1="66" y1="58" x2="48" y2="100" stroke="#7EA4CF" strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="118" y1="74" x2="100" y2="109" stroke="#7EA4CF" strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="170" y1="90" x2="150" y2="118" stroke="#7EA4CF" strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="9" y1="68" x2="207" y2="115" stroke="#7EA4CF" strokeOpacity="0.55" strokeWidth="1.5" />
          </g>

          {/* Hanging Lantern at the roof corner */}
          <g className="night-lantern" style={{ transformOrigin: '266px 140px' }}>
            {/* Chain */}
            <line x1="266" y1="138" x2="266" y2="156" stroke="#3B2B1E" strokeWidth="3" />
            {/* Cap */}
            <path d="M250 162 L266 150 L282 162 Z" fill="#4A3525" />
            <rect x="247" y="162" width="38" height="4" rx="2" fill="#3B2B1E" />
            {/* Glowing glass body */}
            <polygon points="252,166 280,166 276,196 256,196" fill="url(#lantern-core)" />
            {/* Inner flame */}
            <ellipse cx="266" cy="183" rx="5" ry="8" fill="#FFFFFF" opacity="0.85" />
            {/* Bottom rim */}
            <rect x="253" y="196" width="26" height="5" rx="2" fill="#3B2B1E" />
          </g>

          {/* Foliage & bushes */}
          <g fill="#163D25">
            <circle cx="14" cy="285" r="28" />
            <circle cx="48" cy="298" r="24" />
            <circle cx="78" cy="318" r="26" />
            <circle cx="24" cy="328" r="36" fill="#0F2C1B" />
            <circle cx="102" cy="342" r="24" fill="#0F2C1B" />
          </g>
        </svg>
      </div>

      {/* 5c. Right-side Windmill on Grassland */}
      <div className="fixed bottom-10 sm:bottom-14 right-4 sm:right-14 w-[130px] sm:w-[175px] pointer-events-none select-none">
        <svg
          viewBox="0 0 180 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
        >
          {/* Tapered Windmill Tower */}
          <polygon points="72,96 108,96 126,238 54,238" fill="#3A2E28" />
          <polygon points="88,96 108,96 126,238 96,238" fill="#2A201B" opacity="0.55" />

          {/* Tower horizontal wood bands */}
          <line x1="68" y1="130" x2="112" y2="130" stroke="#4D3D34" strokeWidth="3" />
          <line x1="63" y1="168" x2="117" y2="168" stroke="#4D3D34" strokeWidth="3" />
          <line x1="58" y1="206" x2="122" y2="206" stroke="#4D3D34" strokeWidth="3" />

          {/* Tiny warm glowing window */}
          <rect x="83" y="138" width="14" height="20" rx="2" fill="#FFE6A3" opacity="0.9" />
          <line x1="90" y1="138" x2="90" y2="158" stroke="#3A2E28" strokeWidth="2" />
          <line x1="83" y1="148" x2="97" y2="148" stroke="#3A2E28" strokeWidth="2" />

          {/* Door */}
          <path d="M79 238 V212 C79 205 101 205 101 212 V238 Z" fill="#231914" />

          {/* Conical Roof Cap */}
          <path d="M64 100 L90 66 L116 100 Z" fill="#25392F" />
          <ellipse cx="90" cy="100" rx="26" ry="5" fill="#1C2C24" />

          {/* Rotating Blades */}
          <g className="night-windmill-blades" style={{ transformOrigin: '90px 92px' }}>
            {[0, 90, 180, 270].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 90 92)`}>
                {/* Main spar */}
                <rect x="87" y="10" width="6" height="82" rx="2" fill="#5A4537" />
                {/* Lattice sail */}
                <rect
                  x="93"
                  y="14"
                  width="22"
                  height="60"
                  rx="2"
                  fill="rgba(235, 226, 204, 0.85)"
                  stroke="#5A4537"
                  strokeWidth="2"
                />
                <line x1="93" y1="34" x2="115" y2="34" stroke="#5A4537" strokeWidth="1.5" />
                <line x1="93" y1="54" x2="115" y2="54" stroke="#5A4537" strokeWidth="1.5" />
                <line x1="104" y1="14" x2="104" y2="74" stroke="#5A4537" strokeWidth="1.5" />
              </g>
            ))}
            {/* Center hub */}
            <circle cx="90" cy="92" r="9" fill="#4A372B" stroke="#2A1E16" strokeWidth="2.5" />
          </g>
        </svg>
      </div>

      {/* 6. Fireflies */}
      {fireflies.map((f, idx) => (
        <span
          key={idx}
          className="night-firefly fixed h-1.5 w-1.5 rounded-full pointer-events-none transition-opacity duration-[1200ms]"
          style={{
            bottom: f.bottom,
            left: f.left,
            backgroundColor: '#FFD27A',
            boxShadow: '0 0 10px 3px rgba(255, 210, 122, 0.75)',
            animationDelay: f.delay,
            animationDuration: f.duration,
            opacity: isEvening ? 0 : undefined,
          }}
        />
      ))}

      {/* 7. Soft Radial Vignette */}
      <div
        className="fixed inset-0 pointer-events-none transition-opacity duration-[1600ms]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(5, 11, 43, 0) 40%, rgba(5, 11, 43, 0.55) 100%)',
        }}
      />
      </div>
    </>
  )
}
