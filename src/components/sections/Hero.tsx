import { motion } from 'motion/react'
import Aurora from '../react-bits/Aurora'
import BlurText from '../react-bits/BlurText'
import CountUp from '../react-bits/CountUp'
import GradientText from '../react-bits/GradientText'
import Magnet from '../react-bits/Magnet'
import ShinyText from '../react-bits/ShinyText'
import StarBorder from '../react-bits/StarBorder'
import { profile } from '../../data/portfolio'
import { useTheme } from '../../hooks/useTheme'

const auroraStops = {
  light: ['#c4b5fd', '#f0abfc', '#a5b4fc'],
  dark: ['#4c1d95', '#86198f', '#4338ca'],
}

export default function Hero() {
  const { theme } = useTheme()
  const colorStops = theme === 'dark' ? auroraStops.dark : auroraStops.light

  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0" aria-hidden="true">
        <Aurora colorStops={colorStops} amplitude={1.1} blend={0.75} speed={0.9} />
      </div>
      <div className="bg-grid mask-fade-b absolute inset-0" aria-hidden="true" />
      {/* Fade into the page background */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#fafafa] dark:to-[#08070f]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-20 pt-32 text-center sm:px-8">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass mb-8 flex items-center gap-2.5 rounded-full px-4 py-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <ShinyText
            text={profile.availability}
            speed={2.5}
            yoyo
            color="#71717a"
            shineColor="#8b5cf6"
            className="text-sm font-medium"
          />
        </motion.div>

        {/* Name */}
        <BlurText
          text={profile.name}
          animateBy="letters"
          delay={35}
          stepDuration={0.25}
          className="font-display text-6xl font-bold tracking-tighter text-zinc-900 sm:text-7xl md:text-8xl dark:text-white"
        />

        {/* Role */}
        <GradientText
          className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl"
          colors={['#8b5cf6', '#d946ef', '#6366f1']}
          animationSpeed={6}
        >
          {profile.role}
        </GradientText>

        {/* Tagline */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-400">
          {profile.tagline}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <StarBorder as="a" href="#work" color="#a78bfa" speed="5s" className="cursor-pointer">
            View my work
          </StarBorder>

          <Magnet padding={40} magnetStrength={4} wrapperClassName="cursor-pointer">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-zinc-300/80 bg-white/60 px-8 py-4 text-base font-semibold text-zinc-800 backdrop-blur-md transition-all duration-300 hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-violet-400/60 dark:hover:text-violet-300"
            >
              Let&apos;s talk
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          </Magnet>
        </div>

        {/* Stats */}
        <div className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-y-10 sm:grid-cols-4">
          {profile.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center ${i !== 0 ? 'sm:border-l sm:border-zinc-900/10 sm:dark:border-white/10' : ''}`}
            >
              <div className="font-display text-3xl font-bold text-zinc-900 sm:text-4xl dark:text-white">
                <CountUp to={stat.value} duration={2.2} />
                <span className="text-gradient">{stat.suffix}</span>
              </div>
              <p className="mt-1.5 px-2 text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#skills"
        aria-label="Scroll to skills"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-400 transition-colors hover:text-violet-500 sm:flex dark:text-zinc-500"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative h-9 w-5 rounded-full border-2 border-current">
          <motion.span
            className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-current"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </a>
    </section>
  )
}
