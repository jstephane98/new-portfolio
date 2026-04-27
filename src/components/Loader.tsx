import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      style={{ pointerEvents: 'none' }}
      className="fixed inset-0 z-[100] grid place-items-center bg-bg-base"
    >
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-brand-violet/30 border-t-brand-violet animate-spin" />
        <div className="absolute inset-2 rounded-full border-2 border-brand-cyan/20 border-b-brand-cyan animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
      </div>
    </motion.div>
  )
}
