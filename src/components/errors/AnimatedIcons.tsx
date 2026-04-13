import React from 'react';

const iconSize = 120;

// 404 - Broken link / magnifying glass searching
export const NotFoundIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes searchBounce {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        25% { transform: translate(4px, -6px) rotate(5deg); }
        50% { transform: translate(-2px, -3px) rotate(-3deg); }
        75% { transform: translate(2px, -5px) rotate(2deg); }
      }
      @keyframes questionPulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(0.9); }
      }
      @keyframes floatParticle {
        0%, 100% { opacity: 0; transform: translateY(0) scale(0); }
        20% { opacity: 1; transform: translateY(-5px) scale(1); }
        80% { opacity: 0.5; transform: translateY(-20px) scale(0.5); }
      }
      .search-group { animation: searchBounce 3s ease-in-out infinite; transform-origin: center; }
      .question-mark { animation: questionPulse 2s ease-in-out infinite; transform-origin: center; }
      .float-p1 { animation: floatParticle 3s ease-out infinite; }
      .float-p2 { animation: floatParticle 3s ease-out infinite 0.5s; }
      .float-p3 { animation: floatParticle 3s ease-out infinite 1s; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2"/>
    <g className="search-group">
      <circle cx="52" cy="50" r="22" stroke="#3B82F6" strokeWidth="4" fill="#DBEAFE"/>
      <line x1="68" y1="66" x2="85" y2="83" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="85" cy="83" r="4" fill="#3B82F6"/>
    </g>
    <g className="question-mark">
      <text x="52" y="58" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#3B82F6" fontFamily="system-ui">?</text>
    </g>
    <circle className="float-p1" cx="30" cy="35" r="3" fill="#93C5FD"/>
    <circle className="float-p2" cx="80" cy="28" r="2" fill="#60A5FA"/>
    <circle className="float-p3" cx="25" cy="70" r="2.5" fill="#93C5FD"/>
  </svg>
);

// 401 - Lock / key icon
export const UnauthorizedIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes lockShake {
        0%, 100% { transform: rotate(0deg); }
        10% { transform: rotate(-8deg); }
        20% { transform: rotate(8deg); }
        30% { transform: rotate(-5deg); }
        40% { transform: rotate(5deg); }
        50% { transform: rotate(0deg); }
      }
      @keyframes keyGlow {
        0%, 100% { opacity: 0.4; }
        50% { opacity: 1; }
      }
      .lock-body { animation: lockShake 2.5s ease-in-out infinite; transform-origin: 60px 65px; }
      .key-glow { animation: keyGlow 2s ease-in-out infinite; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="2"/>
    <g className="lock-body">
      <path d="M42 55V45C42 35.06 50.06 27 60 27C69.94 27 78 35.06 78 45V55" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <rect x="36" y="55" width="48" height="35" rx="6" fill="#8B5CF6"/>
      <rect x="36" y="55" width="48" height="35" rx="6" stroke="#7C3AED" strokeWidth="2" fill="none"/>
      <circle cx="60" cy="70" r="5" fill="#F5F3FF"/>
      <rect x="58" y="73" width="4" height="8" rx="2" fill="#F5F3FF"/>
    </g>
    <circle className="key-glow" cx="60" cy="70" r="10" fill="none" stroke="#C4B5FD" strokeWidth="1.5" opacity="0.5"/>
  </svg>
);

// 403 - Shield with X
export const ForbiddenIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes shieldPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      @keyframes xDraw {
        0% { stroke-dashoffset: 40; }
        50% { stroke-dashoffset: 0; }
        100% { stroke-dashoffset: 0; }
      }
      .shield-body { animation: shieldPulse 2.5s ease-in-out infinite; transform-origin: center; }
      .x-line { stroke-dasharray: 40; animation: xDraw 2s ease-out infinite; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2"/>
    <g className="shield-body">
      <path d="M60 20L30 35V55C30 75 42 92 60 98C78 92 90 75 90 55V35L60 20Z" fill="#EF4444" opacity="0.15"/>
      <path d="M60 20L30 35V55C30 75 42 92 60 98C78 92 90 75 90 55V35L60 20Z" stroke="#EF4444" strokeWidth="3" fill="none"/>
      <line className="x-line" x1="48" y1="48" x2="72" y2="72" stroke="#EF4444" strokeWidth="4" strokeLinecap="round"/>
      <line className="x-line" x1="72" y1="48" x2="48" y2="72" stroke="#EF4444" strokeWidth="4" strokeLinecap="round"/>
    </g>
  </svg>
);

// 500 - Server on fire
export const ServerErrorIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes flame1 {
        0%, 100% { transform: scaleY(1) translateY(0); opacity: 0.9; }
        50% { transform: scaleY(1.3) translateY(-3px); opacity: 1; }
      }
      @keyframes flame2 {
        0%, 100% { transform: scaleY(1.1) translateY(-1px); opacity: 1; }
        50% { transform: scaleY(0.9) translateY(1px); opacity: 0.8; }
      }
      @keyframes serverShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-1px); }
        75% { transform: translateX(1px); }
      }
      .flame-1 { animation: flame1 0.8s ease-in-out infinite; transform-origin: bottom center; }
      .flame-2 { animation: flame2 0.6s ease-in-out infinite 0.2s; transform-origin: bottom center; }
      .server-shake { animation: serverShake 0.3s ease-in-out infinite; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2"/>
    <g className="server-shake">
      <rect x="35" y="45" width="50" height="16" rx="3" fill="#FCA5A5" stroke="#EF4444" strokeWidth="2"/>
      <rect x="35" y="65" width="50" height="16" rx="3" fill="#FCA5A5" stroke="#EF4444" strokeWidth="2"/>
      <circle cx="43" cy="53" r="2.5" fill="#EF4444"/>
      <circle cx="43" cy="73" r="2.5" fill="#EF4444"/>
      <line x1="50" y1="53" x2="75" y2="53" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
      <line x1="50" y1="73" x2="75" y2="73" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
    </g>
    <g className="flame-1">
      <path d="M50 45C50 45 48 35 52 28C52 28 55 35 53 40C53 40 56 33 58 30C58 30 60 38 56 45" fill="#F97316" opacity="0.9"/>
    </g>
    <g className="flame-2">
      <path d="M62 45C62 45 60 37 64 30C64 30 67 37 65 42C65 42 68 35 70 32C70 32 72 40 68 45" fill="#EF4444" opacity="0.85"/>
    </g>
    <g className="flame-1" style={{ animationDelay: '0.4s' }}>
      <path d="M72 47C72 47 71 40 74 35C74 35 76 40 74.5 44" fill="#F59E0B" opacity="0.7"/>
    </g>
  </svg>
);

// 400 - Warning triangle with exclamation
export const BadRequestIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes warnBounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-4px); }
      }
      @keyframes exclamationBlink {
        0%, 70%, 100% { opacity: 1; }
        80% { opacity: 0.3; }
      }
      .warn-triangle { animation: warnBounce 2s ease-in-out infinite; transform-origin: center; }
      .exclamation { animation: exclamationBlink 2s ease-in-out infinite; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2"/>
    <g className="warn-triangle">
      <path d="M60 25L95 85H25L60 25Z" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" strokeLinejoin="round"/>
      <g className="exclamation">
        <rect x="57" y="42" width="6" height="22" rx="3" fill="#F59E0B"/>
        <circle cx="60" cy="73" r="3.5" fill="#F59E0B"/>
      </g>
    </g>
  </svg>
);

// 408/504 - Clock / hourglass timeout
export const TimeoutIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes clockSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes clockPulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.03); opacity: 0.9; }
      }
      .clock-hand-min { animation: clockSpin 4s linear infinite; transform-origin: 60px 58px; }
      .clock-hand-hr { animation: clockSpin 12s linear infinite; transform-origin: 60px 58px; }
      .clock-face { animation: clockPulse 3s ease-in-out infinite; transform-origin: center; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2"/>
    <g className="clock-face">
      <circle cx="60" cy="58" r="32" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3"/>
      {/* Hour markers */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
        <line
          key={i}
          x1={60 + 26 * Math.cos((angle - 90) * Math.PI / 180)}
          y1={58 + 26 * Math.sin((angle - 90) * Math.PI / 180)}
          x2={60 + 29 * Math.cos((angle - 90) * Math.PI / 180)}
          y2={58 + 29 * Math.sin((angle - 90) * Math.PI / 180)}
          stroke="#D97706"
          strokeWidth={angle % 90 === 0 ? 2.5 : 1.5}
          strokeLinecap="round"
        />
      ))}
      <line className="clock-hand-hr" x1="60" y1="58" x2="60" y2="40" stroke="#D97706" strokeWidth="3" strokeLinecap="round"/>
      <line className="clock-hand-min" x1="60" y1="58" x2="60" y2="35" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="60" cy="58" r="3" fill="#D97706"/>
    </g>
    {/* Alert indicator */}
    <circle cx="85" cy="30" r="8" fill="#EF4444"/>
    <text x="85" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white" fontFamily="system-ui">!</text>
  </svg>
);

// 502 - Broken chain / gateway
export const BadGatewayIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes chainBreakLeft {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        50% { transform: translate(-4px, -2px) rotate(-5deg); }
      }
      @keyframes chainBreakRight {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        50% { transform: translate(4px, 2px) rotate(5deg); }
      }
      @keyframes sparkle {
        0%, 100% { opacity: 0; transform: scale(0); }
        50% { opacity: 1; transform: scale(1); }
      }
      .chain-left { animation: chainBreakLeft 2s ease-in-out infinite; transform-origin: 45px 60px; }
      .chain-right { animation: chainBreakRight 2s ease-in-out infinite; transform-origin: 75px 60px; }
      .spark-1 { animation: sparkle 2s ease-in-out infinite 0.3s; transform-origin: center; }
      .spark-2 { animation: sparkle 2s ease-in-out infinite 0.6s; transform-origin: center; }
      .spark-3 { animation: sparkle 2s ease-in-out infinite 0.9s; transform-origin: center; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2"/>
    <g className="chain-left">
      <rect x="25" y="50" width="28" height="20" rx="10" fill="none" stroke="#DC2626" strokeWidth="3.5"/>
    </g>
    <g className="chain-right">
      <rect x="67" y="50" width="28" height="20" rx="10" fill="none" stroke="#DC2626" strokeWidth="3.5"/>
    </g>
    {/* Sparks at break point */}
    <circle className="spark-1" cx="58" cy="55" r="2" fill="#F97316"/>
    <circle className="spark-2" cx="62" cy="62" r="1.5" fill="#FBBF24"/>
    <circle className="spark-3" cx="56" cy="65" r="1.8" fill="#F97316"/>
    {/* Lightning bolt */}
    <path d="M58 48L62 56H56L60 64" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
  </svg>
);

// 503 - Maintenance / wrench + gear
export const MaintenanceIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes gearSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes gearSpinReverse {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(-360deg); }
      }
      @keyframes wrenchSwing {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(15deg); }
        75% { transform: rotate(-15deg); }
      }
      .gear-1 { animation: gearSpin 6s linear infinite; transform-origin: 48px 50px; }
      .gear-2 { animation: gearSpinReverse 4s linear infinite; transform-origin: 78px 68px; }
      .wrench { animation: wrenchSwing 2s ease-in-out infinite; transform-origin: 40px 80px; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2"/>
    {/* Large gear */}
    <g className="gear-1">
      <circle cx="48" cy="50" r="14" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2.5"/>
      <circle cx="48" cy="50" r="6" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2"/>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <rect
          key={i}
          x={48 + 12 * Math.cos(angle * Math.PI / 180) - 3}
          y={50 + 12 * Math.sin(angle * Math.PI / 180) - 3}
          width="6"
          height="6"
          rx="1"
          fill="#F59E0B"
          transform={`rotate(${angle} ${48 + 12 * Math.cos(angle * Math.PI / 180)} ${50 + 12 * Math.sin(angle * Math.PI / 180)})`}
        />
      ))}
    </g>
    {/* Small gear */}
    <g className="gear-2">
      <circle cx="78" cy="68" r="10" fill="#FDE68A" stroke="#D97706" strokeWidth="2"/>
      <circle cx="78" cy="68" r="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5"/>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <rect
          key={i}
          x={78 + 8.5 * Math.cos(angle * Math.PI / 180) - 2.5}
          y={68 + 8.5 * Math.sin(angle * Math.PI / 180) - 2.5}
          width="5"
          height="5"
          rx="1"
          fill="#D97706"
          transform={`rotate(${angle} ${78 + 8.5 * Math.cos(angle * Math.PI / 180)} ${68 + 8.5 * Math.sin(angle * Math.PI / 180)})`}
        />
      ))}
    </g>
    {/* Wrench */}
    <g className="wrench">
      <path d="M32 88L50 70" stroke="#92400E" strokeWidth="3" strokeLinecap="round"/>
      <path d="M48 72C48 72 52 68 56 68C56 68 54 74 50 74L48 72Z" fill="#92400E"/>
    </g>
  </svg>
);

// 429 - Rate limit / speedometer
export const RateLimitIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes needleSwing {
        0%, 100% { transform: rotate(-30deg); }
        50% { transform: rotate(60deg); }
      }
      @keyframes meterPulse {
        0%, 100% { opacity: 0.6; }
        50% { opacity: 1; }
      }
      .needle { animation: needleSwing 1.5s ease-in-out infinite; transform-origin: 60px 65px; }
      .red-zone { animation: meterPulse 1.5s ease-in-out infinite; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="2"/>
    {/* Meter arc */}
    <path d="M28 75A35 35 0 0 1 92 75" fill="none" stroke="#E5E7EB" strokeWidth="8" strokeLinecap="round"/>
    <path d="M65 42A35 35 0 0 1 92 75" fill="none" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" className="red-zone"/>
    <path d="M28 75A35 35 0 0 1 50 43" fill="none" stroke="#22C55E" strokeWidth="8" strokeLinecap="round"/>
    <path d="M50 43A35 35 0 0 1 65 42" fill="none" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round"/>
    {/* Needle */}
    <g className="needle">
      <line x1="60" y1="65" x2="60" y2="38" stroke="#DC2626" strokeWidth="3" strokeLinecap="round"/>
    </g>
    <circle cx="60" cy="65" r="5" fill="#1F2937" stroke="#374151" strokeWidth="2"/>
    {/* Labels */}
    <text x="32" y="88" fontSize="8" fill="#6B7280" fontFamily="system-ui">LOW</text>
    <text x="76" y="88" fontSize="8" fill="#EF4444" fontWeight="bold" fontFamily="system-ui">MAX</text>
  </svg>
);

// Network Error - Disconnected wifi
export const NetworkErrorIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes waveFlicker {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 0.8; }
      }
      @keyframes dotBlink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.2; }
      }
      @keyframes slashDraw {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.6; }
      }
      .wave-1 { animation: waveFlicker 1.5s ease-in-out infinite; }
      .wave-2 { animation: waveFlicker 1.5s ease-in-out infinite 0.3s; }
      .wave-3 { animation: waveFlicker 1.5s ease-in-out infinite 0.6s; }
      .wifi-dot { animation: dotBlink 1s ease-in-out infinite; }
      .slash-line { animation: slashDraw 2s ease-in-out infinite; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="2"/>
    {/* WiFi waves */}
    <path className="wave-3" d="M28 52C28 52 40 38 60 38C80 38 92 52 92 52" stroke="#A5B4FC" strokeWidth="4" strokeLinecap="round" fill="none"/>
    <path className="wave-2" d="M38 62C38 62 46 52 60 52C74 52 82 62 82 62" stroke="#818CF8" strokeWidth="4" strokeLinecap="round" fill="none"/>
    <path className="wave-1" d="M48 72C48 72 52 66 60 66C68 66 72 72 72 72" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" fill="none"/>
    <circle className="wifi-dot" cx="60" cy="80" r="4" fill="#6366F1"/>
    {/* Diagonal slash */}
    <line className="slash-line" x1="30" y1="85" x2="90" y2="35" stroke="#EF4444" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

// Unknown / Generic error - Sad face
export const UnknownErrorIcon: React.FC = () => (
  <svg width={iconSize} height={iconSize} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="error-icon">
    <style>{`
      @keyframes sadBounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3px); }
      }
      @keyframes eyeBlink {
        0%, 40%, 44%, 100% { transform: scaleY(1); }
        42% { transform: scaleY(0.1); }
      }
      .sad-face { animation: sadBounce 3s ease-in-out infinite; transform-origin: center; }
      .eye-left { animation: eyeBlink 4s ease-in-out infinite; transform-origin: 45px 52px; }
      .eye-right { animation: eyeBlink 4s ease-in-out infinite; transform-origin: 75px 52px; }
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="2"/>
    <g className="sad-face">
      <circle cx="60" cy="60" r="35" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="2.5"/>
      <g className="eye-left">
        <circle cx="45" cy="52" r="4" fill="#6B7280"/>
        <circle cx="46" cy="50.5" r="1.5" fill="white"/>
      </g>
      <g className="eye-right">
        <circle cx="75" cy="52" r="4" fill="#6B7280"/>
        <circle cx="76" cy="50.5" r="1.5" fill="white"/>
      </g>
      {/* Sad mouth */}
      <path d="M45 75C45 75 52 67 60 67C68 67 75 75 75 75" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </g>
  </svg>
);

// Map icon types to components
export const iconMap: Record<string, React.FC> = {
  notFound: NotFoundIcon,
  unauthorized: UnauthorizedIcon,
  forbidden: ForbiddenIcon,
  serverError: ServerErrorIcon,
  badRequest: BadRequestIcon,
  timeout: TimeoutIcon,
  badGateway: BadGatewayIcon,
  maintenance: MaintenanceIcon,
  rateLimit: RateLimitIcon,
  networkError: NetworkErrorIcon,
  unknown: UnknownErrorIcon,
};

export const AnimatedErrorIcon: React.FC<{ iconType: string }> = ({ iconType }) => {
  const IconComponent = iconMap[iconType] || UnknownErrorIcon;
  return <IconComponent />;
};
