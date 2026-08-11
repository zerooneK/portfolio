import BlurText from '../react-bits/BlurText'
import GradientText from '../react-bits/GradientText'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: string
  accent?: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={`mb-14 ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <div className={`mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
        <span className="font-mono text-sm font-medium text-violet-600 dark:text-violet-400">
          /{index}
        </span>
        <span className="h-px w-10 bg-gradient-to-r from-violet-500 to-fuchsia-500" />
        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-600 dark:text-zinc-300">
          {eyebrow}
        </span>
      </div>

      <BlurText
        text={title}
        animateBy="words"
        delay={45}
        className="font-display text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-white"
      />

      {accent && (
        <GradientText
          className={`mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl ${centered ? '' : 'mx-0!'}`}
          colors={['#8b5cf6', '#d946ef', '#6366f1']}
          animationSpeed={6}
        >
          {accent}
        </GradientText>
      )}

      {description && (
        <p className={`mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 ${centered ? 'mx-auto max-w-2xl' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}
