"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

export type Language = "EN" | "CEB"

interface LanguageToggleProps {
  activeLang: Language
  setActiveLang: (lang: Language) => void
}

export default function LanguageToggle({
  activeLang,
  setActiveLang,
}: LanguageToggleProps) {
  const inlineRef = useRef<HTMLDivElement>(null)
  const [showFloating, setShowFloating] = useState(false)

  useEffect(() => {
    const el = inlineRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFloating(
          !entry.isIntersecting && entry.boundingClientRect.top < 0,
        )
      },
      { threshold: 0 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div
        ref={inlineRef}
        className="w-full flex justify-center py-12 px-4 border-b border-white/10 select-none"
      >
        <div className="flex flex-wrap justify-center gap-2 text-sm sm:text-[16px] font-libre text-theme-white">
          <button
            type="button"
            onClick={() => setActiveLang("EN")}
            aria-pressed={activeLang === "EN"}
            className={`hover:text-theme-yellow transition-colors cursor-pointer ${
              activeLang === "EN" ? "text-theme-yellow" : ""
            }`}
          >
            Read this article in English
          </button>
          <span
            aria-hidden="true"
            className="px-4 opacity-50"
          >
            |
          </span>
          <button
            type="button"
            onClick={() => setActiveLang("CEB")}
            aria-pressed={activeLang === "CEB"}
            className={`hover:text-theme-yellow transition-colors cursor-pointer ${
              activeLang === "CEB" ? "text-theme-yellow" : ""
            }`}
          >
            Basaha kini nga artikulo sa Bisaya
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showFloating && (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="group"
            aria-label="Switch language"
            className="fixed bottom-5 right-5 z-50 flex items-center px-4 py-2.5 bg-theme-black backdrop-blur-md border border-white/10 shadow-lg text-xs sm:text-sm font-libre text-theme-white select-none"
          >
            <button
              type="button"
              onClick={() => setActiveLang("EN")}
              aria-pressed={activeLang === "EN"}
              className={`hover:text-theme-yellow transition-colors cursor-pointer ${
                activeLang === "EN" ? "text-theme-yellow" : ""
              }`}
            >
              English
            </button>
            <span
              aria-hidden="true"
              className="px-2.5 opacity-50"
            >
              |
            </span>
            <button
              type="button"
              onClick={() => setActiveLang("CEB")}
              aria-pressed={activeLang === "CEB"}
              className={`hover:text-theme-yellow transition-colors cursor-pointer ${
                activeLang === "CEB" ? "text-theme-yellow" : ""
              }`}
            >
              Bisaya
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
