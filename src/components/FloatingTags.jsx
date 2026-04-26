import { motion } from 'framer-motion'

// Positions tuned so tags overlap the moon in its lower region
// The moon sits bottom-center; tags scatter around it
const tags = [
  { label: 'PR',                     top: '8%',  left: '17%',   right: undefined, delay: 0   },
  { label: 'Social Media Marketing', top: '7%',  left: undefined, right: '4%',    delay: 0.5 },
  { label: 'Yap Strategy',           top: '46%', left: '53%',   right: undefined, delay: 1.2 },
  { label: 'Go-To-Market-Strategy',  top: '52%', left: '1%',    right: undefined, delay: 1.8 },
  { label: 'Influencer Strategy',    top: '68%', left: undefined, right: '1%',    delay: 0.9 },
]

export default function FloatingTags() {
  return (
    <>
      {tags.map((tag, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{
            opacity: 1,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: tag.delay + 0.5 },
            y: {
              duration: 4.5 + i * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: tag.delay,
            },
          }}
          style={{
            position: 'absolute',
            top: tag.top,
            left: tag.left,
            right: tag.right,
            /* Transparent glass — you see moon / black through it */
            background: 'rgba(0,0,0,0.35)',
            border: '1px solid rgba(255,255,255,0.25)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            borderRadius: '999px',
            padding: '10px 20px',
            fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
            fontSize: 'clamp(12px, 0.95vw, 15px)',
            fontWeight: 400,
            letterSpacing: '-0.01em',
            color: '#ffffff',
            whiteSpace: 'nowrap',
            zIndex: 8,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {tag.label}
        </motion.div>
      ))}
    </>
  )
}