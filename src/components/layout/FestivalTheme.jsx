/**
 * ============================================================================
 *  FESTIVAL THEME CONTROLLER
 *  Yahan se aap kisi bhi festival ko easily ON / OFF ya change kar sakte hain.
 *
 *  Kaise hatayein:
 *    `enabled: false` kar dein — logo cap aur walking Santa dono turant hatt jayenge.
 *
 *  Kaise change karein:
 *    `activeFestival` ka naam badlein aur neeche uska config add/edit karein.
 * ============================================================================
 */
const FESTIVAL_CONFIG = {
  enabled: true,
  activeFestival: 'christmas',

  festivals: {
    christmas: {
      label: 'Christmas',
      logoCap: true,
      walkingCharacter: true,
      walkDurationSeconds: 18, // Bada number = slow walk, chhota number = fast walk
      showAccentLine: true,
      accentGradient:
        'linear-gradient(90deg, rgba(220,38,38,0.85) 0%, rgba(255,255,255,0.65) 50%, rgba(22,163,74,0.85) 100%)',
    },

    // Future festival example — zarurat padne par activeFestival: 'newYear' kar dein:
    // newYear: {
    //   label: 'New Year',
    //   logoCap: false,
    //   walkingCharacter: false,
    //   walkDurationSeconds: 18,
    //   showAccentLine: true,
    //   accentGradient:
    //     'linear-gradient(90deg, rgba(250,204,21,0.9) 0%, rgba(56,108,254,0.85) 100%)',
    // },
  },
};

function getActiveFestival() {
  if (!FESTIVAL_CONFIG.enabled) return null;
  return FESTIVAL_CONFIG.festivals[FESTIVAL_CONFIG.activeFestival] ?? null;
}

/**
 * Logo icon ke peak par lagne wali Santa Cap
 */
function SantaCapSvg() {
  return (
    <svg
      viewBox="0 0 40 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
      aria-hidden="true"
    >
      {/* Main red floppy cone */}
      <path
        d="M5 20C7 10 15 3.5 23 4.5C28.5 5.2 32 9 34 14.5C30 13.8 27.5 14 25.5 15.5C24.5 11.8 22 9.5 18.5 10C15 10.5 13.2 14.2 16 20H5Z"
        fill="#DC2626"
      />
      {/* Subtle shading */}
      <path
        d="M17.5 5C23 4.2 28.5 6.8 31.8 11.8C29 9.5 25.5 8.6 22.5 9.2C20.2 9.6 18.5 10.3 17.5 5Z"
        fill="#EF4444"
        opacity="0.7"
      />
      {/* Fluffy white brim */}
      <path
        d="M3.5 20.5C3.5 18.2 5.3 16.5 7.6 16.5H19.4C21.7 16.5 23.5 18.2 23.5 20.5C23.5 22.8 21.7 24.5 19.4 24.5H7.6C5.3 24.5 3.5 22.8 3.5 20.5Z"
        fill="#FFFFFF"
      />
      <circle cx="6.5" cy="20.5" r="3.4" fill="#F8FAFC" />
      <circle cx="13.5" cy="20" r="3.7" fill="#FFFFFF" />
      <circle cx="20.5" cy="20.5" r="3.4" fill="#F8FAFC" />
      {/* Fluffy white pom-pom */}
      <circle cx="34.5" cy="15.5" r="3.8" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Header ke bottom par right-to-left walk karta hua Santa Claus (facing left)
 */
function WalkingSantaSvg() {
  return (
    <svg
      viewBox="0 0 56 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[30px] sm:h-[34px] w-auto overflow-visible drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
      aria-hidden="true"
    >
      {/* Back leg (animated stride) */}
      <g className="santa-leg-back">
        <path d="M26 30L28 38" stroke="#B91C1C" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="26.8" cy="39.5" rx="4.2" ry="2.2" fill="#1E293B" />
      </g>

      {/* Gift sack on back (right side) */}
      <g>
        <path
          d="M32 18C38 16 45 20 46 27C46.6 31.2 43.2 33.8 38.2 33.5C33.5 33.2 31 29.8 31.2 25.5L32 18Z"
          fill="#B45309"
        />
        <path
          d="M34 18.5C36 16.5 39.5 16.5 41.2 19C39 20.4 36.2 20.2 34 18.5Z"
          fill="#D97706"
        />
        <path d="M32.5 18.8C35.2 19.8 37.8 19.8 39.8 18.8" stroke="#FDE047" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Front leg (animated stride) */}
      <g className="santa-leg-front">
        <path d="M23 30L20.5 38" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="19" cy="39.5" rx="4.4" ry="2.3" fill="#0F172A" />
      </g>

      {/* Torso / Red Coat */}
      <g className="santa-body-bob">
        <path
          d="M17.5 19.5C17.5 16.2 20.2 14 23.8 14H26.5C30.2 14 33 16.8 33 20.5V29.5C33 30.9 31.9 32 30.5 32H19.8C18.5 32 17.5 30.9 17.5 29.6V19.5Z"
          fill="#DC2626"
        />
        {/* White coat bottom fur trim */}
        <rect x="16.5" y="29.2" width="17.5" height="3.2" rx="1.6" fill="#FFFFFF" />
        {/* Black belt + gold buckle */}
        <rect x="17" y="24.2" width="16.2" height="3" rx="0.8" fill="#1E293B" />
        <rect x="20.2" y="23.7" width="4.4" height="4" rx="0.8" stroke="#FACC15" strokeWidth="1.3" fill="#1E293B" />

        {/* Arm holding sack */}
        <g className="santa-arm">
          <path d="M24 19.5L17.5 23.5" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
          <circle cx="16.8" cy="23.8" r="2.2" fill="#FFFFFF" />
          <circle cx="15.4" cy="23.4" r="1.9" fill="#FCA5A5" />
        </g>

        {/* Head (facing left) */}
        <circle cx="23.5" cy="11.2" r="5.6" fill="#FED7AA" />
        {/* Eye & Rosy nose */}
        <circle cx="20.5" cy="10.4" r="0.9" fill="#0F172A" />
        <circle cx="17.9" cy="11.6" r="1.35" fill="#F87171" />
        {/* Fluffy white beard & mustache */}
        <path
          d="M17.6 12.8C17.2 16.5 20.2 19.5 24 19.2C27.5 18.9 29.2 16.3 28.4 13C26.2 14.3 22.2 14.2 19.5 12.8H17.6Z"
          fill="#FFFFFF"
        />
        <path
          d="M17.2 12.6C18.6 11.7 20.2 12.2 21.4 13.2"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Santa Hat (pointing back right) */}
        <path
          d="M17.8 8.2C18.8 3.2 24 1.2 29.5 2.4C33 3.2 35.8 5.2 37 8C34.2 6.6 31.8 6.5 29.8 7.5C28.8 5.8 26.8 5 24.5 5.4C22.2 5.8 20.5 6.8 19.5 8.2H17.8Z"
          fill="#DC2626"
        />
        <rect x="16.8" y="6.8" width="13.5" height="3.2" rx="1.6" fill="#FFFFFF" />
        <circle cx="37.2" cy="8.2" r="2.2" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

/**
 * Logo icon ke upar lagne wala festival overlay
 */
export function FestivalLogoOverlay() {
  const festival = getActiveFestival();
  if (!festival?.logoCap) return null;

  if (FESTIVAL_CONFIG.activeFestival === 'christmas') {
    return (
      <span
        className="pointer-events-none select-none absolute -top-[9px] left-[12.14%] -translate-x-[34%] -rotate-[10deg] z-20"
        aria-hidden="true"
      >
        <SantaCapSvg />
      </span>
    );
  }

  return null;
}

/**
 * Header ke bottom par right-to-left walk karne wali festival strip
 */
export function FestivalHeaderStrip() {
  const festival = getActiveFestival();
  if (!festival) return null;

  return (
    <div
      className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-10 overflow-hidden z-20"
      aria-hidden="true"
    >
      {/* Subtle festive bottom border line */}
      {festival.showAccentLine && (
        <div
          className="absolute inset-x-0 bottom-0 h-[2px] opacity-80"
          style={{ background: festival.accentGradient }}
        />
      )}

      {/* Right-to-left walking Santa */}
      {festival.walkingCharacter && FESTIVAL_CONFIG.activeFestival === 'christmas' && (
        <div
          className="santa-walk-track absolute bottom-[1px] left-0"
          style={{
            animationDuration: `${festival.walkDurationSeconds ?? 18}s`,
          }}
        >
          <WalkingSantaSvg />
        </div>
      )}
    </div>
  );
}
