import { motion } from 'framer-motion'
import Moon from './Moon'
import FloatingTags from './FloatingTags'

const CalCircleIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
    <path d="M8 5l10 7-10 7z"/>
  </svg>
)

export default function Hero() {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      minHeight: '90vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingTop: '100px',
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      <FloatingTags />

      {/* NO maxWidth constraint — text fills the full width like the reference */}
      <div style={{
        position: 'relative',
        zIndex: 6,
        width: '100%',
        padding: '0 100px',
      }}>
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
            fontSize: 'clamp(80px, 10.6vw, 162px)',
            fontWeight: 500,
            lineHeight: '0.93',
            letterSpacing: '-0.04em',
            color: '#ffffff',
            margin: '0 0 40px 0',
            textAlign: 'center',
          }}
        >
          Your Crypto Ecosystem<br />Growth Agency
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
            fontSize: 'clamp(20px, 1.75vw, 27px)',
            fontWeight: 400,
            lineHeight: '1.55',
            letterSpacing: '-0.02em',
            color: 'rgba(255,255,255,0.75)',
            textAlign: 'center',
            maxWidth: '1000px',
            margin: '0 auto 60px',
          }}
        >
          Since 2019, we've worked together with 250+ ecosystems and projects in the Crypto space.
        </motion.p>

        {/* CTA pill button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          whileHover={{ scale: 1.04, background: '#1a48f0' }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '18px',
            background: '#2B59FF',
            color: '#fff',
            borderRadius: '9999px',
            padding: '23px 57px',
            fontSize: 'clamp(19px, 1.4vw, 24px)',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
            letterSpacing: '-0.02em',
            transition: 'background 0.2s',
            boxShadow: '0 0 40px rgba(43,89,255,0.35)',
          }}
        >
          <div style={{
            width: '38px', height: '38px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.20)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <CalCircleIcon />
          </div>
          Book a Free Consultation
        </motion.button>
      </div>

      {/* Moon — large sphere, bottom-center, atmospheric fade into black */}
      <div style={{
        position: 'absolute',
        bottom: '-15%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(85vw, 860px)',
        height: 'min(85vw, 860px)',
        zIndex: 2,
        pointerEvents: 'none',
        WebkitMaskImage: [
          'radial-gradient(ellipse 68% 60% at 50% 58%, black 25%, transparent 75%)',
        ].join(','),
        maskImage: [
          'radial-gradient(ellipse 68% 60% at 50% 58%, black 25%, transparent 75%)',
        ].join(','),
      }}>
        <Moon />
      </div>
    </div>
  )
}