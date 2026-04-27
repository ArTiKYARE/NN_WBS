import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const GuitarStrings = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Create 6 guitar strings (like a real guitar)
  const strings = [
    { note: 'E', thickness: 3, color: '#ff2a6d' },
    { note: 'A', thickness: 3, color: '#ff2a6d' },
    { note: 'D', thickness: 2.5, color: '#05d9e8' },
    { note: 'G', thickness: 2.5, color: '#05d9e8' },
    { note: 'B', thickness: 2, color: '#7b2cbf' },
    { note: 'E', thickness: 2, color: '#7b2cbf' }
  ]

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {strings.map((string, index) => (
        <motion.div
          key={index}
          className="absolute left-0 right-0 string-line"
          style={{
            top: `${15 + index * 14}%`,
            height: `${string.thickness}px`,
            background: `linear-gradient(90deg, transparent, ${string.color}40, transparent)`
          }}
          animate={{
            scaleY: mousePosition.y > window.innerHeight * (index / 6) && 
                     mousePosition.y < window.innerHeight * ((index + 1) / 6) ? 1.5 : 1,
            opacity: mousePosition.y > window.innerHeight * (index / 6) && 
                     mousePosition.y < window.innerHeight * ((index + 1) / 6) ? 0.8 : 0.3
          }}
          transition={{ duration: 0.2 }}
        >
          {/* String vibration effect on hover */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, transparent, ${string.color}, transparent)`
            }}
            animate={{
              scaleY: [1, 1.2, 1],
            }}
            transition={{
              duration: 0.1,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: Math.random() * 2 + 1
            }}
          />
          
          {/* Note label */}
          <span 
            className="absolute right-4 text-xs font-bold opacity-20"
            style={{ color: string.color }}
          >
            {string.note}
          </span>
        </motion.div>
      ))}

      {/* Decorative tuner pegs */}
      <div className="absolute top-0 right-0 w-32 h-full opacity-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute right-0 w-8 h-8 rounded-full border-2 border-neon-red"
            style={{ top: `${12 + i * 14}%` }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default GuitarStrings
