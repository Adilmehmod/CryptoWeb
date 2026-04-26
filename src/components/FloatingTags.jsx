import { motion } from 'framer-motion'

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
      <style>{`
        @media (max-width: 600px) {
          .floating-tag-edge { display: none !important; }
        }
      `}</style>
      {tags.map((tag, i) => {
        const isEdge = tag.right === '4%' || tag.left === '1%' || tag.right === '1%'
        return (
          <motion.div
            key={i}
            className={isEdge ? 'floating-tag-edge' : undefined}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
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
              background: 'rgba(0,0,0,0.35)',
              border: '1px solid rgba(255,255,255,0.25)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              borderRadius: '999px',
              padding: 'clamp(7px, 0.7vh, 10px) clamp(12px, 1.2vw, 20px)',
              fontFamily: '"Neue Haas Unica", "Helvetica Neue", Arial, sans-serif',
              fontSize: 'clamp(10px, 0.95vw, 15px)',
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
        )
      })}
    </>
  )
}
