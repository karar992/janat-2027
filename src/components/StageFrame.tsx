import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export default function StageFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <motion.main className={`stage ${wide ? 'stage-wide' : ''}`} initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }} transition={{ duration: .65 }}>
      {children}
    </motion.main>
  )
}
