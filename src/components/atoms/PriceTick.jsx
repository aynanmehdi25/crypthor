import React, { useEffect, useRef } from 'react'
import { motion, useAnimation } from 'framer-motion'

const PriceTick = ({ value, prefix = '$', className }) => {
  const controls = useAnimation()
  const prevValue = useRef(value)

  useEffect(() => {
    if (value > prevValue.current) {
      controls.start({ backgroundColor: 'rgba(16, 185, 129, 0.2)', transition: { duration: 0.3 } }).then(() => {
        controls.start({ backgroundColor: 'transparent' })
      })
    } else if (value < prevValue.current) {
      controls.start({ backgroundColor: 'rgba(239, 68, 68, 0.2)', transition: { duration: 0.3 } }).then(() => {
        controls.start({ backgroundColor: 'transparent' })
      })
    }
    prevValue.current = value
  }, [value, controls])

  return (
    <motion.span
      animate={controls}
      className={`rounded px-1 font-mono ${className}`}
    >
      {prefix}{value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </motion.span>
  )
}

export default PriceTick
