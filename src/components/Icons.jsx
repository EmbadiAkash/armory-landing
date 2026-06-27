// All SVGs inline — no external resources per contest rules

export const BoltIcon = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M13 2L4.5 13.5H11.5L11 22L19.5 10.5H12.5L13 2Z" fill={color} stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
  </svg>
);

export const ArmoryLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Armory logo">
    <path d="M16 2L28 8V16C28 22.627 22.627 28 16 28C9.373 28 4 22.627 4 16V8L16 2Z" fill="#FFC801" stroke="#FFC801" strokeWidth="1"/>
    <path d="M16 8L22 11V16C22 19.314 19.314 22 16 22C12.686 22 10 19.314 10 16V11L16 8Z" fill="#172B36"/>
    <path d="M16 13L18.5 14.5V17C18.5 18.381 17.381 19.5 16 19.5C14.619 19.5 13.5 18.381 13.5 17V14.5L16 13Z" fill="#FFC801"/>
  </svg>
);

export const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 9L7.5 13.5L15 5" stroke="#FFC801" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ArrowRightIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ChevronDownIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const AgentIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="6" y="6" width="20" height="20" rx="4" stroke="#FFC801" strokeWidth="1.5"/>
    <circle cx="16" cy="13" r="3" stroke="#FFC801" strokeWidth="1.5"/>
    <path d="M10 22C10 19.239 12.686 17 16 17C19.314 17 22 19.239 22 22" stroke="#FFC801" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const PipelineIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="8" cy="16" r="3" stroke="#FF9932" strokeWidth="1.5"/>
    <circle cx="16" cy="8" r="3" stroke="#FF9932" strokeWidth="1.5"/>
    <circle cx="24" cy="16" r="3" stroke="#FF9932" strokeWidth="1.5"/>
    <circle cx="16" cy="24" r="3" stroke="#FF9932" strokeWidth="1.5"/>
    <path d="M11 16H13M19 16H21M16 11V13M16 19V21" stroke="#FF9932" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const DataIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="5" y="20" width="5" height="7" rx="1" stroke="#D9E8E2" strokeWidth="1.5"/>
    <rect x="13.5" y="14" width="5" height="13" rx="1" stroke="#D9E8E2" strokeWidth="1.5"/>
    <rect x="22" y="8" width="5" height="19" rx="1" stroke="#D9E8E2" strokeWidth="1.5"/>
    <path d="M7.5 19L16 13L24.5 7" stroke="#FFC801" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const ShieldIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M16 4L26 8V16C26 21.523 21.523 26 16 26C10.477 26 6 21.523 6 16V8L16 4Z" stroke="#FFC801" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M11 16L14.5 19.5L21 12" stroke="#FFC801" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const IntegrationIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="8" cy="8" r="4" stroke="#FF9932" strokeWidth="1.5"/>
    <circle cx="24" cy="8" r="4" stroke="#FF9932" strokeWidth="1.5"/>
    <circle cx="8" cy="24" r="4" stroke="#FF9932" strokeWidth="1.5"/>
    <circle cx="24" cy="24" r="4" stroke="#FF9932" strokeWidth="1.5"/>
    <path d="M12 8H20M8 12V20M24 12V20M12 24H20" stroke="#FF9932" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const SpeedIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6 20C6 13.373 10.477 8 16 8C21.523 8 26 13.373 26 20" stroke="#D9E8E2" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M16 20L20 13" stroke="#FFC801" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="16" cy="20" r="2" fill="#FFC801"/>
  </svg>
);

// Decorative grid SVG for hero background
export const GridPattern = () => (
  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{position:'absolute',top:0,left:0,opacity:0.06}}>
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D9E8E2" strokeWidth="0.5"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);

// Radial glow for hero
export const RadialGlow = ({ color = '#FFC801', cx = '50%', cy = '50%', r = '40%' }) => (
  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
    style={{position:'absolute',top:0,left:0,pointerEvents:'none'}}>
    <defs>
      <radialGradient id={`glow-${color.replace('#','')}`} cx={cx} cy={cy} r={r}>
        <stop offset="0%" stopColor={color} stopOpacity="0.15"/>
        <stop offset="100%" stopColor={color} stopOpacity="0"/>
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" fill={`url(#glow-${color.replace('#','')})`}/>
  </svg>
);
