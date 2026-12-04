import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div className="fixed top-0 left-0 right-0 h-1.5 z-50 pointer-events-none bg-transparent">
      <motion.div
        className="h-full bg-[#C8F135] border-b-2 border-r-2 border-[#111111] shadow-[0_2px_0_#111111] origin-left"
        style={{ scaleX }}
      />
    </div>
  )
}
