import { motion, useReducedMotion } from 'motion/react'

/**
 * A small in-view reveal primitive. Fades + lifts its content once it scrolls
 * into view. Under `prefers-reduced-motion` the lift is dropped and only a
 * gentle opacity fade remains. `as` selects the rendered element so headings,
 * paragraphs and lists keep their semantics.
 */
export default function Reveal({
  as = 'div',
  delay = 0,
  y = 18,
  className,
  children,
  ...rest
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
