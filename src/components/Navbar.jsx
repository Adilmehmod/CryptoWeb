import { motion } from 'framer-motion'
import { useState } from 'react'

const TelegramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.285 7.043L1.5 22.5l3.585-.77C6.912 23.034 9.37 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm5.894 16.29c-.246.692-1.424 1.32-1.96 1.374-.535.052-1.04.246-3.5-.73-2.946-1.18-4.834-4.154-4.98-4.348-.146-.19-1.2-1.597-1.2-3.046 0-1.45.756-2.163 1.025-2.46.268-.296.583-.37.778-.37.194 0 .39.002.56.01.18.01.42-.068.655.5.247.593.836 2.044.91 2.19.073.148.12.32.024.516-.098.196-.146.32-.292.492-.146.172-.307.384-.438.516-.146.146-.297.305-.128.598.17.292.754 1.243 1.618 2.014 1.112.992 2.05 1.3 2.342 1.448.292.146.46.122.632-.074.17-.196.73-.854.924-1.147.195-.292.39-.243.66-.146.268.098 1.705.804 2 .95.292.146.487.22.56.34.073.122.073.71-.172 1.4z"/>
  </svg>
)

const CalIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
    <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM5 8V6h14v2H5zm2 4h10v2H7zm0 4h7v2H7z"/>
  </svg>
)

const MenuIcon = () => (
  <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="0" y1="1" x2="22" y2="1"/>
    <line x1="0" y1="8" x2="22" y2="8"/>
    <line x1="0" y1="15" x2="22" y2="15"/>
  </svg>
)

const pillBase = {
  background: '#ffffff',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
}

export default function Navbar() {
  return (
    <>
      <style>{`
        .navbar-inner {
          display: flex;
          align-items: stretch;
          gap: 10px;
        }
        .nav-contact { display: flex; }
        .nav-chat { display: flex; }
        .nav-book { display: flex; }
        .nav-menu-label { display: inline; }

        @media (max-width: 1100px) {
          .nav-contact { display: none; }
        }
        @media (max-width: 860px) {
          .nav-chat { display: none; }
        }
        @media (max-width: 680px) {
          .nav-book { display: none; }
          .nav-menu-label { display: none; }
        }
      `}</style>
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ padding: 'clamp(8px, 1vw, 15px) clamp(8px, 1vw, 15px) 0' }}
      >
        <nav className="navbar-inner">
          {/* Logo pill */}
          <div style={{ ...pillBase, padding: 'clamp(12px, 1.2vw, 18px) clamp(14px, 1.8vw, 26px)', gap: '12px', flex: 1, minWidth: 0 }}>
            <svg width="clamp(28px, 2.5vw, 38px)" height="clamp(28px, 2.5vw, 38px)" viewBox="0 0 26 26" fill="none" style={{ flexShrink: 0, width: 'clamp(28px, 2.5vw, 38px)', height: 'clamp(28px, 2.5vw, 38px)' }}>
              <rect x="0" y="0" width="11" height="11" rx="2" fill="black"/>
              <rect x="15" y="0" width="11" height="11" rx="2" fill="black"/>
              <rect x="0" y="15" width="11" height="11" rx="2" fill="black"/>
            </svg>
            <span style={{
              fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
              fontWeight: 600,
              fontSize: 'clamp(15px, 1.4vw, 20px)',
              color: '#000',
              letterSpacing: '-0.03em',
              whiteSpace: 'nowrap',
            }}>
              lunar strategy
            </span>
          </div>

          {/* Contact pill — hidden below 1100px */}
          <div className="nav-contact" style={{ ...pillBase, flexDirection: 'column', justifyContent: 'center', padding: 'clamp(10px, 1vw, 13px) clamp(18px, 2.5vw, 36px)', gap: '3px', textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(11px, 0.9vw, 14px)', color: '#aaa', letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>get in touch</div>
            <div style={{ fontSize: 'clamp(13px, 1.2vw, 18px)', color: '#111', fontWeight: 400, letterSpacing: '-0.025em', fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif', whiteSpace: 'nowrap' }}>info@lunarstrategy.com</div>
          </div>

          {/* Live Chat pill — hidden below 860px */}
          <div className="nav-chat">
            <NavPill bg="#2563eb" icon={<TelegramIcon />} label="Start Live Chat" />
          </div>

          {/* Book a Meeting pill — hidden below 680px */}
          <div className="nav-book">
            <NavPill bg="linear-gradient(135deg,#2563eb,#7c3aed)" icon={<CalIcon />} label="Book a Meeting" />
          </div>

          {/* Menu pill — always visible, label hides on mobile */}
          <motion.button
            whileHover={{ background: '#f5f5f5' }}
            whileTap={{ scale: 0.97 }}
            style={{
              ...pillBase,
              gap: '12px',
              padding: 'clamp(12px, 1.2vw, 18px) clamp(16px, 1.8vw, 29px)',
              fontSize: 'clamp(15px, 1.3vw, 19px)', fontWeight: 500, color: '#111',
              cursor: 'pointer', whiteSpace: 'nowrap',
              fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
              letterSpacing: '-0.02em',
              border: 'none',
              flexShrink: 0,
            }}
          >
            <span className="nav-menu-label">menu</span> <MenuIcon />
          </motion.button>
        </nav>
      </motion.div>
    </>
  )
}

function NavPill({ bg, icon, label }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      style={{
        display: 'flex', alignItems: 'center', gap: 'clamp(10px, 1vw, 14px)',
        padding: 'clamp(12px, 1.2vw, 18px) clamp(16px, 1.8vw, 29px)', borderRadius: '12px',
        background: '#ffffff',
        fontSize: 'clamp(14px, 1.2vw, 18px)', fontWeight: 500, color: '#111',
        cursor: 'pointer', whiteSpace: 'nowrap',
        fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
        letterSpacing: '-0.025em',
        border: 'none',
        flexShrink: 0,
      }}
    >
      <div style={{
        width: 'clamp(28px, 2.5vw, 36px)', height: 'clamp(28px, 2.5vw, 36px)', borderRadius: '50%',
        background: bg, display: 'flex',
        alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        {icon}
      </div>
      {label}
    </motion.button>
  )
}
