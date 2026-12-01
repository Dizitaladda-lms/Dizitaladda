export default function StateIdentityIcon({ code, className = "site-state-svg" }) {
  switch (code) {
    case "DL": // Delhi NCR - India Gate
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#FEF3C7" />
          <rect x="6" y="24" width="28" height="3" fill="#B45309" />
          <path d="M10 24 V9 H30 V24 H24 V16 A4 4 0 0 0 16 16 V24 Z" fill="#D97706" />
          <rect x="9" y="7" width="22" height="2.5" fill="#92400E" />
        </svg>
      );
    case "MH": // Maharashtra - Gateway of India
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#DBEAFE" />
          <rect x="4" y="24" width="32" height="4" fill="#1D4ED8" />
          <path d="M8 24 V11 L11 8 L14 11 H26 L29 8 L32 11 V24 H24 V16 A4 4 0 0 0 16 16 V24 Z" fill="#B45309" />
          <circle cx="20" cy="8" r="2.5" fill="#92400E" />
        </svg>
      );
    case "KA": // Karnataka - Palace Dome
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#FCE7F3" />
          <rect x="5" y="23" width="30" height="4" fill="#BE185D" />
          <rect x="8" y="15" width="24" height="8" fill="#F59E0B" />
          <path d="M14 15 Q20 4 26 15 Z" fill="#DB2777" />
          <circle cx="20" cy="7" r="1.5" fill="#FBBF24" />
        </svg>
      );
    case "UP": // Uttar Pradesh - Taj Mahal
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#E0F2FE" />
          <rect x="5" y="24" width="30" height="3" fill="#0284C7" />
          <rect x="8" y="12" width="2" height="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.6" />
          <rect x="30" y="12" width="2" height="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.6" />
          <path d="M12 24 V15 H28 V24 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.8" />
          <path d="M14 15 Q20 5 26 15 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.8" />
          <path d="M17 24 V19 A3 3 0 0 1 23 19 V24 Z" fill="#CBD5E1" />
        </svg>
      );
    case "HR": // Haryana - Modern Skyline
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#EDE9FE" />
          <rect x="7" y="13" width="7" height="13" fill="#6D28D9" />
          <rect x="16" y="7" width="8" height="19" fill="#4F46E5" />
          <rect x="26" y="11" width="7" height="15" fill="#7C3AED" />
          <rect x="18" y="10" width="4" height="2" fill="#C4B5FD" />
          <rect x="18" y="14" width="4" height="2" fill="#C4B5FD" />
        </svg>
      );
    case "PB": // Punjab - Golden Temple
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#FEF9C3" />
          <rect x="4" y="22" width="32" height="5" fill="#0EA5E9" />
          <rect x="12" y="13" width="16" height="9" fill="#F59E0B" />
          <path d="M15 13 Q20 5 25 13 Z" fill="#D97706" />
          <rect x="18" y="16" width="4" height="6" fill="#FEF08A" />
        </svg>
      );
    case "RJ": // Rajasthan - Hawa Mahal
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#FFE4E6" />
          <path d="M8 25 V14 L14 8 L20 5 L26 8 L32 14 V25 Z" fill="#E11D48" />
          <circle cx="15" cy="15" r="1.5" fill="#FFE4E6" />
          <circle cx="20" cy="13" r="1.5" fill="#FFE4E6" />
          <circle cx="25" cy="15" r="1.5" fill="#FFE4E6" />
          <circle cx="15" cy="20" r="1.5" fill="#FFE4E6" />
          <circle cx="20" cy="20" r="1.5" fill="#FFE4E6" />
          <circle cx="25" cy="20" r="1.5" fill="#FFE4E6" />
        </svg>
      );
    case "UK": // Himachal & Uttarakhand - Himalayan Peaks
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#DCFCE7" />
          <polygon points="5,25 16,8 26,25" fill="#15803D" />
          <polygon points="16,25 26,10 35,25" fill="#166534" />
          <polygon points="13,13 16,8 19,13" fill="#FFFFFF" />
          <polygon points="23.5,14 26,10 28.5,14" fill="#FFFFFF" />
        </svg>
      );
    case "GJ": // Gujarat - Statue / Monument
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#FFEDD5" />
          <rect x="6" y="24" width="28" height="3" fill="#C2410C" />
          <path d="M16 24 L17 11 H23 L24 24 Z" fill="#EA580C" />
          <circle cx="20" cy="8" r="2.5" fill="#EA580C" />
        </svg>
      );
    case "TN": // Tamil Nadu - Temple Gopuram
      return (
        <svg viewBox="0 0 40 30" className={className} aria-hidden="true">
          <rect width="40" height="30" rx="5" fill="#F3E8FF" />
          <polygon points="10,25 15,7 25,7 30,25" fill="#9333EA" />
          <rect x="13" y="12" width="14" height="2" fill="#FDE047" />
          <rect x="11.5" y="17" width="17" height="2" fill="#FDE047" />
          <rect x="18" y="21" width="4" height="4" fill="#3B0764" />
        </svg>
      );
    default:
      return <span className="site-abroad-code">{code}</span>;
  }
}
