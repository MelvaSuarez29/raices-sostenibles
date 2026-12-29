import { motion, useReducedMotion } from 'motion/react'
import './AnimatedTitle.css'

export default function AnimatedTitle({
  text,
  as: Tag = 'h2',
  className = '',
  id,
}) {
  const reduceMotion = useReducedMotion()
  const words = text.split(' ')

  return (
    <Tag id={id} className={`animated-title ${className}`.trim()}>
      {reduceMotion ? (
        text
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <span className="animated-title__words" aria-hidden="true">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="animated-title__slot">
                <motion.span
                  className="animated-title__word"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: 'easeOut',
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </>
      )}
    </Tag>
  )
}
