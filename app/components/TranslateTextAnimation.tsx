"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ReactNode } from "react"

interface TranslateTextAnimationProps {
  animationKey: string
  children: ReactNode
  className?: string
  as?: "div" | "p" | "span" | "figcaption"
}

const motionTags = {
  div: motion.div,
  p: motion.p,
  span: motion.span,
  figcaption: motion.figcaption,
}

export default function TranslateTextAnimation({
  animationKey,
  children,
  className,
  as = "div",
}: TranslateTextAnimationProps) {
  const MotionTag = motionTags[as]

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
    >
      <MotionTag
        key={animationKey}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={className}
      >
        {children}
      </MotionTag>
    </AnimatePresence>
  )
}
