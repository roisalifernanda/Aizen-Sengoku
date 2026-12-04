import { motion } from 'framer-motion'

export default function Reveal({
  children,
  delay = 0,
  duration = 0.45,
  yOffset = 24,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration,
        delay,
        type: 'spring',
        stiffness: 80,
        damping: 15,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
