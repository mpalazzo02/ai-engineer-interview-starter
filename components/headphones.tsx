export function Headphones() {
  return (
    <svg viewBox="0 0 400 440" role="img" aria-label="Aura One wireless headphones in Cloud" className="headphones-art">
      <defs>
        <linearGradient id="band" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fbf8ef"/><stop offset=".45" stopColor="#c8c6bf"/><stop offset=".75" stopColor="#efede5"/><stop offset="1" stopColor="#aeadab"/></linearGradient>
        <linearGradient id="cup" x1="0" y1="0" x2="1" y2=".5"><stop stopColor="#f4f1e8"/><stop offset=".65" stopColor="#d7d5cc"/><stop offset="1" stopColor="#b9b8b2"/></linearGradient>
        <linearGradient id="cushion" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#898982"/><stop offset=".45" stopColor="#b7b6ad"/><stop offset="1" stopColor="#96968e"/></linearGradient>
        <filter id="shadow" x="-80%" y="-50%" width="260%" height="250%"><feDropShadow dx="10" dy="24" stdDeviation="14" floodColor="#453d35" floodOpacity=".23"/></filter>
      </defs>
      <ellipse cx="210" cy="381" rx="118" ry="13" fill="#8a7460" opacity=".12"/>
      <g transform="rotate(-13 200 220)" filter="url(#shadow)">
        <path d="M91 243V161C91 25 308 25 308 161V243" fill="none" stroke="url(#band)" strokeWidth="34" strokeLinecap="round"/>
        <path d="M101 194V163C101 44 298 44 298 163V194" fill="none" stroke="#a8a69f" strokeWidth="7"/>
        <path d="M85 203V256M315 203V256" stroke="#b9b7b0" strokeWidth="12" strokeLinecap="round"/>
        <g transform="rotate(8 90 280)">
          <rect x="49" y="208" width="81" height="150" rx="39" fill="url(#cushion)"/>
          <rect x="41" y="207" width="69" height="150" rx="33" fill="url(#cup)" stroke="#d9d6cc"/>
          <rect x="47" y="214" width="54" height="136" rx="27" fill="none" stroke="#f7f5ee" strokeWidth="2"/>
          <path d="M65 244v61" stroke="#ebe7dd" strokeWidth="2" strokeLinecap="round"/>
        </g>
        <g transform="rotate(-8 309 280)">
          <rect x="267" y="208" width="81" height="150" rx="39" fill="url(#cushion)"/>
          <rect x="288" y="207" width="69" height="150" rx="33" fill="url(#cup)" stroke="#d9d6cc"/>
          <rect x="297" y="214" width="53" height="136" rx="26" fill="none" stroke="#f7f5ee" strokeWidth="2"/>
          <circle cx="323" cy="332" r="3" fill="#a4a297"/>
          <text x="323" y="283" textAnchor="middle" transform="rotate(-90 323 283)" fill="#a5a397" fontSize="8" letterSpacing="3" fontFamily="Arial">AURA</text>
        </g>
      </g>
    </svg>
  );
}
