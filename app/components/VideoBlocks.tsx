import TranslateTextAnimation from "./TranslateTextAnimation"

export default function VideoBlocks({
  src,
  caption,
}: {
  src: string
  caption?: string
}) {
  return (
    <figure className="max-w-[85vw] sm:max-w-sm md:max-w-md mx-auto w-full flex flex-col items-center my-16 px-4">
      <video
        src={src}
        controls
        preload="none"
        playsInline
        muted
        className="w-full aspect-video bg-black shadow-lg"
      />
      {caption && (
        <TranslateTextAnimation
          animationKey={caption}
          as="figcaption"
          className="caption-text text-theme-white mt-4 text-center max-w-2xl"
        >
          {caption}
        </TranslateTextAnimation>
      )}
    </figure>
  )
}
