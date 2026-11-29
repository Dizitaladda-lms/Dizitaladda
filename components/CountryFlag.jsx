export default function CountryFlag({ code, className = "site-flag-svg" }) {
  switch (code) {
    case "UK":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#012169" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="7" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="12" />
          <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#fff" />
          {[0, 6, 12, 18, 24, 30, 36].map((y) => (
            <rect key={y} y={y} width="60" height="3.2" fill="#B22234" />
          ))}
          <rect width="26" height="21" fill="#3C3B6E" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="15" height="40" fill="#FF0000" />
          <rect x="15" width="30" height="40" fill="#fff" />
          <rect x="45" width="15" height="40" fill="#FF0000" />
          <path d="M30 9 L33 17 L40 16 L35 21 L37 26 L30 23 L23 26 L25 21 L20 16 L27 17 Z" fill="#FF0000" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#00008B" />
          <rect width="28" height="19" fill="#012169" />
          <path d="M0,0 L28,19 M28,0 L0,19" stroke="#fff" strokeWidth="3" />
          <path d="M14,0 V19 M0,9.5 H28" stroke="#fff" strokeWidth="5" />
          <path d="M14,0 V19 M0,9.5 H28" stroke="#C8102E" strokeWidth="3" />
          <circle cx="45" cy="14" r="2" fill="#fff" />
          <circle cx="40" cy="24" r="2" fill="#fff" />
          <circle cx="48" cy="28" r="2" fill="#fff" />
          <circle cx="14" cy="30" r="3" fill="#fff" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="13.4" fill="#000" />
          <rect y="13.3" width="60" height="13.4" fill="#DD0000" />
          <rect y="26.6" width="60" height="13.4" fill="#FFCE00" />
        </svg>
      );
    case "IE":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="20" height="40" fill="#169B62" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#FF883E" />
        </svg>
      );
    case "NZ":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#00247D" />
          <rect width="28" height="19" fill="#012169" />
          <path d="M0,0 L28,19 M28,0 L0,19" stroke="#fff" strokeWidth="3" />
          <path d="M14,0 V19 M0,9.5 H28" stroke="#fff" strokeWidth="5" />
          <path d="M14,0 V19 M0,9.5 H28" stroke="#C8102E" strokeWidth="3" />
          <circle cx="45" cy="12" r="2.2" fill="#CC142B" stroke="#fff" strokeWidth="0.8" />
          <circle cx="40" cy="22" r="2.2" fill="#CC142B" stroke="#fff" strokeWidth="0.8" />
          <circle cx="50" cy="22" r="2.2" fill="#CC142B" stroke="#fff" strokeWidth="0.8" />
          <circle cx="45" cy="31" r="2.4" fill="#CC142B" stroke="#fff" strokeWidth="0.8" />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="20" height="40" fill="#0055A4" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#EF4135" />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect x="16" width="44" height="13.4" fill="#00732F" />
          <rect x="16" y="13.3" width="44" height="13.4" fill="#fff" />
          <rect x="16" y="26.6" width="44" height="13.4" fill="#000" />
          <rect width="16" height="40" fill="#FF0000" />
        </svg>
      );
    case "SG":
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="20" fill="#EF3340" />
          <rect y="20" width="60" height="20" fill="#fff" />
          <circle cx="15" cy="10" r="6" fill="#fff" />
          <circle cx="17.5" cy="10" r="5" fill="#EF3340" />
        </svg>
      );
    default:
      return <span className="site-abroad-code">{code}</span>;
  }
}
