import { useEffect, useRef } from 'react'

const clients = [
  {
    name: 'Aethir',
    logo: (
      <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
        <path d="M16 2L2 28h28L16 2zm0 6l9 18H7L16 8z" fill="white" opacity="0.9"/>
      </svg>
    )
  },
  {
    name: 'INTERNET\nCOMPUTER',
    logo: (
      <svg width="22" height="14" viewBox="0 0 40 26" fill="none">
        <path d="M10 13C10 8 14 4 20 4C25 4 29 7 30 11" stroke="#FF0025" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
        <path d="M30 13C30 18 26 22 20 22C15 22 11 19 10 15" stroke="#29ABE2" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
        <circle cx="10" cy="13" r="3" fill="#FF0025"/>
        <circle cx="30" cy="13" r="3" fill="#29ABE2"/>
      </svg>
    )
  },
  {
    name: 'Polkadot',
    logo: (
      <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="7" r="4" fill="#E6007A"/>
        <circle cx="16" cy="25" r="4" fill="#E6007A"/>
        <circle cx="6" cy="11" r="4" fill="#E6007A"/>
        <circle cx="26" cy="11" r="4" fill="#E6007A"/>
        <circle cx="6" cy="21" r="4" fill="#E6007A"/>
        <circle cx="26" cy="21" r="4" fill="#E6007A"/>
      </svg>
    )
  },
  {
    name: 'PRIVASEA',
    logo: (
      <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="11" height="11" rx="2" fill="white" opacity="0.85"/>
        <rect x="17" y="4" width="11" height="11" rx="2" fill="white" opacity="0.85"/>
        <rect x="4" y="17" width="11" height="11" rx="2" fill="white" opacity="0.85"/>
        <rect x="17" y="17" width="11" height="11" rx="2" fill="white" opacity="0.85"/>
      </svg>
    )
  },
  {
    name: 'neo',
    logo: (
      <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="2" width="13" height="13" rx="3" fill="#00e599"/>
        <rect x="17" y="2" width="13" height="13" rx="3" fill="#00e599"/>
        <rect x="2" y="17" width="13" height="13" rx="3" fill="#00e599"/>
      </svg>
    )
  },
  {
    name: 'Cookie3',
    logo: (
      <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="13" stroke="white" strokeWidth="2.5" fill="none" opacity="0.85"/>
        <circle cx="11" cy="13" r="2.5" fill="white" opacity="0.85"/>
        <circle cx="19" cy="10" r="2" fill="white" opacity="0.85"/>
        <circle cx="20" cy="20" r="2.5" fill="white" opacity="0.85"/>
        <circle cx="13" cy="21" r="1.5" fill="white" opacity="0.85"/>
      </svg>
    )
  },
  {
    name: 'humanity\nprotocol',
    logo: (
      <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="13" stroke="white" strokeWidth="2.5" fill="none" opacity="0.85"/>
        <circle cx="16" cy="16" r="5" stroke="white" strokeWidth="2" fill="none" opacity="0.85"/>
        <line x1="16" y1="3" x2="16" y2="11" stroke="white" strokeWidth="2" opacity="0.85"/>
        <line x1="16" y1="21" x2="16" y2="29" stroke="white" strokeWidth="2" opacity="0.85"/>
        <line x1="3" y1="16" x2="11" y2="16" stroke="white" strokeWidth="2" opacity="0.85"/>
        <line x1="21" y1="16" x2="29" y2="16" stroke="white" strokeWidth="2" opacity="0.85"/>
      </svg>
    )
  },
  {
    name: 'SOLANA',
    logo: (
      <svg width="22" height="16" viewBox="0 0 44 32" fill="none">
        <path d="M6 24h32l-6 6H0l6-6z" fill="#9945FF"/>
        <path d="M6 13h32l-6 6H0l6-6z" fill="#14F195"/>
        <path d="M6 2h32l-6 6H0l6-6z" fill="#9945FF"/>
      </svg>
    )
  },
]

// Triple the items - animate 1/3 of the width so the loop is seamless
const tripled = [...clients, ...clients, ...clients]

export default function Carousel() {
  return (
    <div style={{
      position: 'relative',
      overflow: 'hidden',
      height: '88px',
      display: 'flex',
      alignItems: 'center',
      flexShrink: 0,
    }}>
      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .carousel-track {
          display: flex;
          gap: 10px;
          width: max-content;
          align-items: center;
          padding-left: 10px;
          animation: ticker 38s linear infinite;
          will-change: transform;
        }
        .carousel-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Edge fades */}
      <div style={{
        position: 'absolute', top: 0, left: 0, bottom: 0, width: '160px',
        background: 'linear-gradient(to right, #000 30%, transparent)',
        zIndex: 4, pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: 0, right: 0, bottom: 0, width: '160px',
        background: 'linear-gradient(to left, #000 30%, transparent)',
        zIndex: 4, pointerEvents: 'none',
      }} />

      <div className="carousel-track">
        {tripled.map((c, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '11px',
            background: 'rgba(30,30,30,0.85)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '18px',
            padding: '0 24px',
            height: '64px',
            whiteSpace: 'nowrap',
            fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
            fontSize: '15px',
            fontWeight: 500,
            letterSpacing: c.name.includes('\n') ? '-0.01em' : '-0.025em',
            color: '#f0f0f0',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {c.logo}
            </div>
            <span style={{ whiteSpace: 'pre', textAlign: 'left', lineHeight: '1.15', fontSize: c.name.includes('\n') ? '13px' : '15px' }}>
              {c.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
