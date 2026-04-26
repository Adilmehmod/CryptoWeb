import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const CalIcon = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="white">
    <path d="M8 6l8 6-8 6z"/>
  </svg>
)

const Blue = ({ children }) => (
  <span style={{ color: '#2563eb' }}>{children}</span>
)

export default function AboutUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} style={{ borderRadius: '20px', overflow: 'hidden', background: '#f0efeb' }}>
      <div style={{
        display: 'grid',
        border: '1px solid white',
        gridTemplateColumns: '1fr 1fr',
        minHeight: '88vh',
        background: '#f0efeb',
        borderRadius: '100px',
        overflow: 'hidden',
      }}>
        {/* Left panel */}
        <div style={{
          padding: '104px 93px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 }}
            style={{
              fontFamily: '"Neue Haas Unica", Arial, sans-serif',
              fontSize: '18px',
              color: '#888',
              marginBottom: '41px',
              fontWeight: 400,
              letterSpacing: '-0.01em',
            }}
          >
            About Us
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
            style={{
              fontFamily: '"Neue Haas Unica", Arial, sans-serif',
              fontSize: '2.4vw',
              fontWeight: 500,
              lineHeight: 1.28,
              letterSpacing: '-0.04em',
              color: '#000',
              marginBottom: '62px',
              marginTop: 0,
            }}
          >
            We're an <Blue>Award-Winning Agency</Blue> supporting{' '}
            <Blue>Crypto Projects</Blue> since 2019, with a Proven track
            record of <Blue>Helping 250+ Brands</Blue> like <Blue>Polkadot</Blue>,{' '}
            <Blue>ICP</Blue>, and <Blue>OKX</Blue> through <Blue>PR</Blue>,{' '}
            <Blue>Social Media</Blue>, <Blue>Influencer Marketing</Blue>, and <Blue>Ads</Blue>.
          </motion.h2>

          <motion.button
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            whileHover={{ scale: 1.03, background: '#1d4ed8' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '18px',
              background: '#2563eb', color: '#fff',
              borderRadius: '21px', padding: '21px 47px',
              fontFamily: '"Neue Haas Unica", Arial, sans-serif',
              fontSize: '1vw', fontWeight: 500,
              letterSpacing: '-0.02em',
              border: 'none', cursor: 'pointer',
              width: 'fit-content',
              transition: 'background 0.2s',
            }}
          >
            <div style={{
              width: '33px', height: '33px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.22)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <CalIcon />
            </div>
            Book a Meeting
          </motion.button>
        </div>

        {/* Right — photo placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            background: '#d8d6d0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '500px',
          }}
        >
          <div style={{ textAlign: 'center', opacity: 0.3 }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', justifyContent: 'center', marginBottom: '18px' }}>
              {[58, 72, 64, 76, 60, 70, 66, 68].map((h, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '47px', height: '47px', borderRadius: '50%', background: '#555' }} />
                  <div style={{ width: '41px', height: `${h}px`, borderRadius: '10px', background: '#555' }} />
                </div>
              ))}
            </div>
            <p style={{ fontSize: '17px', color: '#444', fontWeight: 500, fontFamily: 'Arial, sans-serif' }}>Team Photo</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
