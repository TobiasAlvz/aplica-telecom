import { motion, useReducedMotion } from 'motion/react';
export default function MotionIndicator() {
  const reduced = useReducedMotion();
  return <motion.span aria-hidden="true" className="motion-dot" initial={false} animate={reduced ? { opacity: 1 } : { opacity: [0.55, 1], scale: [0.8, 1] }} transition={{ duration: 0.5 }} />;
}
