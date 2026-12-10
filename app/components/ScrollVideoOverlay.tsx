"use client"
import { useRef, useEffect } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import TranslateTextAnimation from "./TranslateTextAnimation"

interface ScrollVideoOverlayProps {
  authorImg1: string
  authorImg2?: string
  participantVideoSrc: string
  participantCopyright: string
  participantCaption: string
}

export default function ScrollVideoOverlay({
  authorImg1,
  authorImg2,
  participantVideoSrc,
  participantCopyright,
  participantCaption,
}: ScrollVideoOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const yOffset = useTransform(
    scrollYProgress,
    [0.2, 0.4, 0.7, 0.9],
    ["100dvh", "0dvh", "0dvh", "-100dvh"],
  )

  const bgDarkenOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.4, 0.7, 0.9],
    [0, 0.5, 0.5, 0],
  )
  const img2Opacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1])

  const videoCardRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const isInView = useInView(videoCardRef, { margin: "-40% 0px -40% 0px" })

  useEffect(() => {
    if (isInView) {
      videoRef.current?.play().catch(() => {})
    } else {
      videoRef.current?.pause()
    }
  }, [isInView])

  return (
    <div
      ref={containerRef}
      className="relative h-[220svh] md:h-[400vh] w-full bg-theme-black my-12 md:my-20"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden flex items-center justify-center">
        <Image
          src={authorImg1}
          alt="Author's perspective background 1"
          fill
          quality={90}
          className="object-contain z-0"
          sizes="100vw"
        />

        {authorImg2 && (
          <motion.div
            style={{ opacity: img2Opacity }}
            className="absolute inset-0 z-0"
          >
            <Image
              src={authorImg2}
              alt="Author's perspective background 2"
              fill
              quality={90}
              className="object-contain z-0"
              sizes="100vw"
            />
          </motion.div>
        )}

        <motion.div
          style={{ opacity: bgDarkenOpacity }}
          className="pointer-events-none absolute inset-0 bg-black z-0"
        />

        <motion.div
          ref={videoCardRef}
          style={{ y: yOffset }}
          className="relative z-10 w-full flex flex-col items-center px-4"
        >
          <div className="bg-offwhite w-fit max-w-[78vw] sm:max-w-xs md:max-w-sm shadow-2xl flex flex-col items-center">
            <video
              ref={videoRef}
              src={participantVideoSrc}
              preload="none"
              controls
              playsInline
              loop
              muted
              className="w-auto h-auto max-w-[78vw] sm:max-w-xs md:max-w-sm max-h-[50vh] md:max-h-[55vh] object-contain bg-black"
            />
            <div className="pt-4 pb-5 md:pt-5 md:pb-7 px-4 w-full">
              <p className="font-libre text-xs md:text-[14px] text-offblack text-center">
                {/* © */} {participantCopyright}
              </p>
            </div>
          </div>
          {participantCaption && (
            <TranslateTextAnimation
              animationKey={participantCaption}
              as="p"
              className="caption-text text-theme-white mt-4 md:mt-5 text-center max-w-lg text-sm sm:text-base shadow-black drop-shadow-md"
            >
              {participantCaption}
            </TranslateTextAnimation>
          )}
        </motion.div>
      </div>
    </div>
  )
}
