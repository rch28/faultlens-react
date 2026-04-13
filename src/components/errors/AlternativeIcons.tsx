import React from 'react';

const S = 120;

// ── MINIMAL VARIANT ─────────────────────────────────────────────────
// Clean line-based icons with subtle animations

const MinimalNotFound: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
      .mn-float{animation:mn-float 3s ease-in-out infinite}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <g className="mn-float">
      <circle cx="52" cy="52" r="18" stroke="#64748B" strokeWidth="2.5" fill="none"/>
      <line x1="65" y1="65" x2="80" y2="80" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="52" y="58" textAnchor="middle" fontSize="18" fontWeight="600" fill="#94A3B8" fontFamily="system-ui">?</text>
    </g>
  </svg>
);

const MinimalUnauthorized: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-shake { 0%,100%{transform:rotate(0)} 20%{transform:rotate(-5deg)} 40%{transform:rotate(5deg)} 60%{transform:rotate(-3deg)} 80%{transform:rotate(0)} }
      .mn-shake{animation:mn-shake 3s ease-in-out infinite;transform-origin:60px 60px}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <g className="mn-shake">
      <path d="M44 56V48a16 16 0 0132 0v8" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <rect x="40" y="56" width="40" height="28" rx="4" stroke="#64748B" strokeWidth="2.5" fill="none"/>
      <circle cx="60" cy="68" r="3" fill="#64748B"/>
      <line x1="60" y1="71" x2="60" y2="76" stroke="#64748B" strokeWidth="2" strokeLinecap="round"/>
    </g>
  </svg>
);

const MinimalForbidden: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.04)} }
      .mn-pulse{animation:mn-pulse 2.5s ease-in-out infinite;transform-origin:center}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <g className="mn-pulse">
      <path d="M60 26L34 40v18c0 18 11 33 26 38 15-5 26-20 26-38V40L60 26z" stroke="#64748B" strokeWidth="2.5" fill="none"/>
      <line x1="50" y1="52" x2="70" y2="68" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="70" y1="52" x2="50" y2="68" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"/>
    </g>
  </svg>
);

const MinimalServerError: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
      .mn-blink{animation:mn-blink 1.5s ease-in-out infinite}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <rect x="38" y="38" width="44" height="18" rx="3" stroke="#64748B" strokeWidth="2.5" fill="none"/>
    <rect x="38" y="62" width="44" height="18" rx="3" stroke="#64748B" strokeWidth="2.5" fill="none"/>
    <circle className="mn-blink" cx="46" cy="47" r="2.5" fill="#64748B"/>
    <circle className="mn-blink" cx="46" cy="71" r="2.5" fill="#64748B" style={{animationDelay:'0.3s'}}/>
    <line x1="54" y1="47" x2="74" y2="47" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/>
    <line x1="54" y1="71" x2="74" y2="71" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/>
    <path d="M56 38l2-8m4 8l2-8m4 8l2-8" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
  </svg>
);

const MinimalTimeout: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-spin { 0%{transform:rotate(0)} 100%{transform:rotate(360deg)} }
      .mn-hand{animation:mn-spin 4s linear infinite;transform-origin:60px 60px}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <circle cx="60" cy="60" r="28" stroke="#64748B" strokeWidth="2.5" fill="none"/>
    <line x1="60" y1="60" x2="60" y2="42" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"/>
    <line className="mn-hand" x1="60" y1="60" x2="60" y2="38" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="60" cy="60" r="2.5" fill="#64748B"/>
  </svg>
);

const MinimalBadGateway: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-break-l { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-3px,-1px)} }
      @keyframes mn-break-r { 0%,100%{transform:translate(0,0)} 50%{transform:translate(3px,1px)} }
      .mn-bl{animation:mn-break-l 2s ease-in-out infinite;transform-origin:45px 60px}
      .mn-br{animation:mn-break-r 2s ease-in-out infinite;transform-origin:75px 60px}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <g className="mn-bl"><rect x="28" y="52" width="24" height="16" rx="8" stroke="#64748B" strokeWidth="2.5" fill="none"/></g>
    <g className="mn-br"><rect x="68" y="52" width="24" height="16" rx="8" stroke="#64748B" strokeWidth="2.5" fill="none"/></g>
    <path d="M58 56l4 8-4 0 4 8" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MinimalMaintenance: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-gear { 0%{transform:rotate(0)} 100%{transform:rotate(360deg)} }
      .mn-gear{animation:mn-gear 6s linear infinite;transform-origin:55px 55px}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <g className="mn-gear">
      <circle cx="55" cy="55" r="12" stroke="#64748B" strokeWidth="2.5" fill="none"/>
      <circle cx="55" cy="55" r="5" stroke="#94A3B8" strokeWidth="1.5" fill="none"/>
      {[0,60,120,180,240,300].map((a,i)=>(
        <line key={i} x1={55+11*Math.cos(a*Math.PI/180)} y1={55+11*Math.sin(a*Math.PI/180)} x2={55+16*Math.cos(a*Math.PI/180)} y2={55+16*Math.sin(a*Math.PI/180)} stroke="#64748B" strokeWidth="3" strokeLinecap="round"/>
      ))}
    </g>
    <path d="M72 80l-12-12" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M70 82l6-6-4-4-6 6z" stroke="#64748B" strokeWidth="2" fill="none"/>
  </svg>
);

const MinimalRateLimit: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-needle { 0%,100%{transform:rotate(-20deg)} 50%{transform:rotate(50deg)} }
      .mn-needle{animation:mn-needle 1.5s ease-in-out infinite;transform-origin:60px 65px}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <path d="M30 72A33 33 0 0190 72" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" fill="none"/>
    <path d="M70 42A33 33 0 0190 72" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6"/>
    <g className="mn-needle"><line x1="60" y1="65" x2="60" y2="40" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"/></g>
    <circle cx="60" cy="65" r="3" fill="#64748B"/>
  </svg>
);

const MinimalNetworkError: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-flicker { 0%,100%{opacity:0.3} 50%{opacity:0.8} }
      .mn-w1{animation:mn-flicker 1.5s ease-in-out infinite}
      .mn-w2{animation:mn-flicker 1.5s ease-in-out infinite 0.3s}
      .mn-w3{animation:mn-flicker 1.5s ease-in-out infinite 0.6s}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <path className="mn-w3" d="M30 52c0 0 12-14 30-14s30 14 30 14" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path className="mn-w2" d="M40 62c0 0 8-10 20-10s20 10 20 10" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path className="mn-w1" d="M50 72c0 0 4-6 10-6s10 6 10 6" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <circle cx="60" cy="80" r="3" fill="#64748B"/>
    <line x1="34" y1="82" x2="86" y2="38" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.6"/>
  </svg>
);

const MinimalBadRequest: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }
      .mn-bounce{animation:mn-bounce 2s ease-in-out infinite;transform-origin:center}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <g className="mn-bounce">
      <path d="M60 30L90 80H30L60 30z" stroke="#64748B" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
      <line x1="60" y1="46" x2="60" y2="62" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="60" cy="70" r="2.5" fill="#64748B"/>
    </g>
  </svg>
);

const MinimalUnknown: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes mn-sad { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2px)} }
      .mn-sad{animation:mn-sad 3s ease-in-out infinite;transform-origin:center}
    `}</style>
    <circle cx="60" cy="60" r="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 4"/>
    <g className="mn-sad">
      <circle cx="60" cy="60" r="28" stroke="#64748B" strokeWidth="2.5" fill="none"/>
      <circle cx="50" cy="54" r="2.5" fill="#64748B"/>
      <circle cx="70" cy="54" r="2.5" fill="#64748B"/>
      <path d="M48 72c0 0 5-6 12-6s12 6 12 6" stroke="#64748B" strokeWidth="2" strokeLinecap="round" fill="none"/>
    </g>
  </svg>
);

// ── FILLED VARIANT ──────────────────────────────────────────────────
// Bold, filled shapes with vibrant colors

const FilledNotFound: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-bob { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-5px) rotate(3deg)} }
      .fl-bob{animation:fl-bob 2.5s ease-in-out infinite;transform-origin:center}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#DBEAFE"/>
    <g className="fl-bob">
      <circle cx="54" cy="52" r="20" fill="#3B82F6" opacity="0.2"/>
      <circle cx="54" cy="52" r="20" stroke="#3B82F6" strokeWidth="3.5" fill="none"/>
      <line x1="69" y1="67" x2="84" y2="82" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="84" cy="82" r="5" fill="#3B82F6"/>
      <text x="54" y="59" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#3B82F6" fontFamily="system-ui">?</text>
    </g>
  </svg>
);

const FilledUnauthorized: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-jiggle { 0%,100%{transform:rotate(0)} 15%{transform:rotate(-6deg)} 30%{transform:rotate(6deg)} 45%{transform:rotate(-3deg)} 60%{transform:rotate(0)} }
      .fl-jiggle{animation:fl-jiggle 3s ease-in-out infinite;transform-origin:60px 62px}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#EDE9FE"/>
    <g className="fl-jiggle">
      <path d="M44 56V47a16 16 0 0132 0v9" stroke="#8B5CF6" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <rect x="38" y="56" width="44" height="32" rx="5" fill="#8B5CF6"/>
      <circle cx="60" cy="70" r="4" fill="#EDE9FE"/>
      <rect x="58.5" y="73" width="3" height="7" rx="1.5" fill="#EDE9FE"/>
    </g>
  </svg>
);

const FilledForbidden: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-throb { 0%,100%{transform:scale(1)} 50%{transform:scale(1.06)} }
      .fl-throb{animation:fl-throb 2s ease-in-out infinite;transform-origin:center}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEE2E2"/>
    <g className="fl-throb">
      <path d="M60 22L32 36v20c0 19 12 35 28 40 16-5 28-21 28-40V36L60 22z" fill="#EF4444" opacity="0.25"/>
      <path d="M60 22L32 36v20c0 19 12 35 28 40 16-5 28-21 28-40V36L60 22z" stroke="#EF4444" strokeWidth="3" fill="none"/>
      <line x1="50" y1="50" x2="70" y2="70" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="70" y1="50" x2="50" y2="70" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round"/>
    </g>
  </svg>
);

const FilledServerError: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-flame { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.25)} }
      @keyframes fl-tremble { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-1.5px)} 75%{transform:translateX(1.5px)} }
      .fl-flame{animation:fl-flame 0.7s ease-in-out infinite;transform-origin:bottom}
      .fl-tremble{animation:fl-tremble 0.25s ease-in-out infinite}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEE2E2"/>
    <g className="fl-tremble">
      <rect x="36" y="46" width="48" height="15" rx="3" fill="#EF4444" opacity="0.7"/>
      <rect x="36" y="66" width="48" height="15" rx="3" fill="#EF4444" opacity="0.7"/>
      <circle cx="44" cy="53.5" r="2.5" fill="white" opacity="0.8"/>
      <circle cx="44" cy="73.5" r="2.5" fill="white" opacity="0.8"/>
      <line x1="52" y1="53.5" x2="76" y2="53.5" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      <line x1="52" y1="73.5" x2="76" y2="73.5" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
    </g>
    <g className="fl-flame">
      <path d="M48 46c0 0-2-8 3-14 0 0 3 6 1 10 0 0 4-5 6-8 0 0 2 7-2 12" fill="#F97316"/>
    </g>
    <g className="fl-flame" style={{animationDelay:'0.3s'}}>
      <path d="M64 46c0 0-2-7 3-12 0 0 3 5 1 9 0 0 4-4 6-7 0 0 2 6-2 10" fill="#EF4444"/>
    </g>
  </svg>
);

const FilledTimeout: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-tick { 0%{transform:rotate(0)} 100%{transform:rotate(360deg)} }
      .fl-tick{animation:fl-tick 3s linear infinite;transform-origin:60px 58px}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEF3C7"/>
    <circle cx="60" cy="58" r="30" fill="#F59E0B" opacity="0.15"/>
    <circle cx="60" cy="58" r="30" stroke="#F59E0B" strokeWidth="3" fill="none"/>
    {[0,90,180,270].map((a,i)=>(
      <line key={i} x1={60+24*Math.cos((a-90)*Math.PI/180)} y1={58+24*Math.sin((a-90)*Math.PI/180)} x2={60+28*Math.cos((a-90)*Math.PI/180)} y2={58+28*Math.sin((a-90)*Math.PI/180)} stroke="#D97706" strokeWidth="2.5" strokeLinecap="round"/>
    ))}
    <line x1="60" y1="58" x2="60" y2="40" stroke="#D97706" strokeWidth="3" strokeLinecap="round"/>
    <line className="fl-tick" x1="60" y1="58" x2="60" y2="36" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="60" cy="58" r="3.5" fill="#D97706"/>
    <circle cx="84" cy="32" r="9" fill="#EF4444"/>
    <text x="84" y="36" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white" fontFamily="system-ui">!</text>
  </svg>
);

const FilledBadGateway: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-snap-l { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-5px,-2px) rotate(-4deg)} }
      @keyframes fl-snap-r { 0%,100%{transform:translate(0,0)} 50%{transform:translate(5px,2px) rotate(4deg)} }
      .fl-sl{animation:fl-snap-l 2s ease-in-out infinite;transform-origin:42px 60px}
      .fl-sr{animation:fl-snap-r 2s ease-in-out infinite;transform-origin:78px 60px}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEE2E2"/>
    <g className="fl-sl"><rect x="24" y="50" width="28" height="20" rx="10" fill="#DC2626" opacity="0.3"/><rect x="24" y="50" width="28" height="20" rx="10" stroke="#DC2626" strokeWidth="3" fill="none"/></g>
    <g className="fl-sr"><rect x="68" y="50" width="28" height="20" rx="10" fill="#DC2626" opacity="0.3"/><rect x="68" y="50" width="28" height="20" rx="10" stroke="#DC2626" strokeWidth="3" fill="none"/></g>
    <path d="M57 50l4 8h-6l4 8" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const FilledMaintenance: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-gear { 0%{transform:rotate(0)} 100%{transform:rotate(360deg)} }
      .fl-gear1{animation:fl-gear 5s linear infinite;transform-origin:50px 52px}
      .fl-gear2{animation:fl-gear 3.5s linear infinite reverse;transform-origin:76px 68px}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEF3C7"/>
    <g className="fl-gear1">
      <circle cx="50" cy="52" r="13" fill="#F59E0B" opacity="0.3"/>
      <circle cx="50" cy="52" r="13" stroke="#F59E0B" strokeWidth="2.5" fill="none"/>
      <circle cx="50" cy="52" r="5" fill="#FEF3C7"/>
      {[0,45,90,135,180,225,270,315].map((a,i)=>(
        <circle key={i} cx={50+13*Math.cos(a*Math.PI/180)} cy={52+13*Math.sin(a*Math.PI/180)} r="3" fill="#F59E0B"/>
      ))}
    </g>
    <g className="fl-gear2">
      <circle cx="76" cy="68" r="9" fill="#D97706" opacity="0.3"/>
      <circle cx="76" cy="68" r="9" stroke="#D97706" strokeWidth="2" fill="none"/>
      <circle cx="76" cy="68" r="3.5" fill="#FEF3C7"/>
      {[0,72,144,216,288].map((a,i)=>(
        <circle key={i} cx={76+9*Math.cos(a*Math.PI/180)} cy={68+9*Math.sin(a*Math.PI/180)} r="2.5" fill="#D97706"/>
      ))}
    </g>
  </svg>
);

const FilledRateLimit: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-needle { 0%,100%{transform:rotate(-25deg)} 50%{transform:rotate(55deg)} }
      .fl-needle{animation:fl-needle 1.5s ease-in-out infinite;transform-origin:60px 65px}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FFF7ED"/>
    <path d="M28 75A35 35 0 0192 75" fill="none" stroke="#E5E7EB" strokeWidth="10" strokeLinecap="round"/>
    <path d="M65 42A35 35 0 0192 75" fill="none" stroke="#EF4444" strokeWidth="10" strokeLinecap="round" opacity="0.7"/>
    <path d="M28 75A35 35 0 0150 43" fill="none" stroke="#22C55E" strokeWidth="10" strokeLinecap="round" opacity="0.7"/>
    <path d="M50 43A35 35 0 0165 42" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" opacity="0.7"/>
    <g className="fl-needle"><line x1="60" y1="65" x2="60" y2="40" stroke="#1F2937" strokeWidth="3" strokeLinecap="round"/></g>
    <circle cx="60" cy="65" r="5" fill="#1F2937"/>
  </svg>
);

const FilledNetworkError: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-wave { 0%,100%{opacity:0.2} 50%{opacity:0.7} }
      .fl-w1{animation:fl-wave 1.5s ease-in-out infinite}
      .fl-w2{animation:fl-wave 1.5s ease-in-out infinite 0.2s}
      .fl-w3{animation:fl-wave 1.5s ease-in-out infinite 0.4s}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#E0E7FF"/>
    <path className="fl-w3" d="M28 52c0 0 12-14 32-14s32 14 32 14" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" fill="none"/>
    <path className="fl-w2" d="M38 62c0 0 8-10 22-10s22 10 22 10" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" fill="none"/>
    <path className="fl-w1" d="M48 72c0 0 4-6 12-6s12 6 12 6" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" fill="none"/>
    <circle cx="60" cy="80" r="4" fill="#6366F1"/>
    <line x1="32" y1="84" x2="88" y2="36" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round"/>
  </svg>
);

const FilledBadRequest: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-wobble { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
      .fl-wobble{animation:fl-wobble 2s ease-in-out infinite;transform-origin:center}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#FEF3C7"/>
    <g className="fl-wobble">
      <path d="M60 26L94 84H26L60 26z" fill="#F59E0B" opacity="0.2"/>
      <path d="M60 26L94 84H26L60 26z" stroke="#F59E0B" strokeWidth="3" strokeLinejoin="round" fill="none"/>
      <rect x="57" y="42" width="6" height="20" rx="3" fill="#F59E0B"/>
      <circle cx="60" cy="72" r="3.5" fill="#F59E0B"/>
    </g>
  </svg>
);

const FilledUnknown: React.FC = () => (
  <svg width={S} height={S} viewBox="0 0 120 120" fill="none">
    <style>{`
      @keyframes fl-sad { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }
      .fl-sad{animation:fl-sad 3s ease-in-out infinite;transform-origin:center}
    `}</style>
    <circle cx="60" cy="60" r="56" fill="#F3F4F6"/>
    <g className="fl-sad">
      <circle cx="60" cy="60" r="32" fill="#9CA3AF" opacity="0.15"/>
      <circle cx="60" cy="60" r="32" stroke="#9CA3AF" strokeWidth="2.5" fill="none"/>
      <circle cx="48" cy="52" r="3.5" fill="#6B7280"/>
      <circle cx="72" cy="52" r="3.5" fill="#6B7280"/>
      <path d="M46 74c0 0 6-7 14-7s14 7 14 7" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </g>
  </svg>
);

// ── ICON VARIANT MAPS ───────────────────────────────────────────────

export const minimalIconMap: Record<string, React.FC> = {
  notFound: MinimalNotFound,
  unauthorized: MinimalUnauthorized,
  forbidden: MinimalForbidden,
  serverError: MinimalServerError,
  badRequest: MinimalBadRequest,
  timeout: MinimalTimeout,
  badGateway: MinimalBadGateway,
  maintenance: MinimalMaintenance,
  rateLimit: MinimalRateLimit,
  networkError: MinimalNetworkError,
  unknown: MinimalUnknown,
};

export const filledIconMap: Record<string, React.FC> = {
  notFound: FilledNotFound,
  unauthorized: FilledUnauthorized,
  forbidden: FilledForbidden,
  serverError: FilledServerError,
  badRequest: FilledBadRequest,
  timeout: FilledTimeout,
  badGateway: FilledBadGateway,
  maintenance: FilledMaintenance,
  rateLimit: FilledRateLimit,
  networkError: FilledNetworkError,
  unknown: FilledUnknown,
};
