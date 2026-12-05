import { Language } from "@/app/components/LanguageToggle"
import TranslateTextAnimation from "@/app/components/TranslateTextAnimation"

interface EditorsNoteProps {
  activeLang: Language
  title?: Record<Language, string>
  items: Record<Language, string[]>
  variant?: "lines" | "bullets"
}

const defaultTitle: Record<Language, string> = {
  EN: "How We 'Makigduyog'",
  CEB: "Giunsa Nato Ang 'Makigduyog'",
}

export default function EditorsNote({
  activeLang,
  title = defaultTitle,
  items,
  variant = "lines",
}: EditorsNoteProps) {
  const notes = items[activeLang]

  if (!notes || notes.length === 0) return null

  return (
    <section
      aria-labelledby="editors-note-title"
      className="w-full border-b border-white/10 py-10 md:py-14 px-5 select-none"
    >
      <div className="max-w-4xl mx-auto bg-black p-6 sm:p-8 md:p-10">
        <TranslateTextAnimation
          animationKey={activeLang}
          className="space-y-4 md:space-y-6"
        >
          <h2
            id="editors-note-title"
            className="font-montserrat font-bold text-theme-white text-2xl leading-snug"
          >
            {title[activeLang]}
          </h2>

          {variant === "bullets" ? (
            <ul className="list-disc pl-5 space-y-3 md:space-y-4 text-theme-white">
              {notes.map((line, idx) => (
                <li
                  key={idx}
                  className="body-text leading-relaxed text-theme-white text-sm sm:text-base md:text-lg"
                >
                  {line}
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-4 md:space-y-6">
              {notes.map((line, idx) => (
                <p
                  key={idx}
                  className="body-text leading-relaxed text-theme-white text-sm sm:text-base md:text-lg"
                >
                  {line}
                </p>
              ))}
            </div>
          )}
        </TranslateTextAnimation>
      </div>
    </section>
  )
}
