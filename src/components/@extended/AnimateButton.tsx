import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface AnimateButtonProps {
  children?: ReactNode;
  /** Scale factors applied on hover and while pressed. */
  scale?: { hover: number; tap: number };
}

/** Wraps a button with a subtle grow-on-hover / shrink-on-press animation. */
export default function AnimateButton({ children, scale = { hover: 1.02, tap: 0.97 } }: AnimateButtonProps) {
  return (
    <motion.div style={{ display: 'block' }} whileHover={{ scale: scale.hover }} whileTap={{ scale: scale.tap }}>
      {children}
    </motion.div>
  );
}
