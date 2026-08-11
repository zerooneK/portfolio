import type { ReactNode } from 'react'
import DecryptedText from '../react-bits/DecryptedText'
import Dock from '../react-bits/Dock'
import GradientText from '../react-bits/GradientText'
import ShinyText from '../react-bits/ShinyText'
import StarBorder from '../react-bits/StarBorder'
import { profile } from '../../data/portfolio'

function GitHubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.13-.02-2.05-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
    </svg>
  )
}

function DribbbleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32M8.56 2.75c4.37 6 6 9.42 8.03 17.72" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

const iconMap: Record<string, ReactNode> = {
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
  x: <XIcon />,
  dribbble: <DribbbleIcon />,
  email: <EmailIcon />,
}

export default function Contact() {
  const dockItems = profile.socials.map(social => ({
    icon: iconMap[social.id],
    label: social.label,
    onClick: () => window.open(social.url, '_blank', 'noopener,noreferrer'),
  }))

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-zinc-200/80 bg-gradient-to-b from-violet-50/80 via-white to-fuchsia-50/60 px-6 py-20 text-center sm:px-16 dark:border-white/[0.08] dark:from-violet-950/25 dark:via-[#0c0b16] dark:to-fuchsia-950/20">
          {/* ambient glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-gradient-to-r from-violet-500/25 via-fuchsia-500/20 to-indigo-500/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />

          <div className="relative">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="font-mono text-sm font-medium text-violet-600 dark:text-violet-400">
                /04
              </span>
              <span className="h-px w-10 bg-gradient-to-r from-violet-500 to-fuchsia-500" />
              <ShinyText
                text="Contact"
                speed={2.5}
                yoyo
                color="#8b5cf6"
                shineColor="#d946ef"
                className="text-xs font-semibold uppercase tracking-[0.28em]"
              />
            </div>

            <h2 className="font-display text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-white">
              Let&apos;s build something
            </h2>
            <GradientText
              className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
              colors={['#8b5cf6', '#d946ef', '#6366f1']}
              animationSpeed={6}
            >
              extraordinary
            </GradientText>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Have a project in mind, a role to fill, or just want to say hi? My inbox is always
              open — I usually reply within 24 hours.
            </p>

            {/* Email */}
            <a
              href={`mailto:${profile.email}`}
              className="group mt-10 inline-block"
              aria-label={`Email ${profile.email}`}
            >
              <DecryptedText
                text={profile.email}
                animateOn="inViewHover"
                sequential
                revealDirection="start"
                speed={40}
                maxIterations={8}
                className="font-display text-xl font-semibold text-violet-600 underline decoration-violet-300 decoration-2 underline-offset-8 transition-colors group-hover:text-fuchsia-600 sm:text-2xl dark:text-violet-300 dark:decoration-violet-500/50 dark:group-hover:text-fuchsia-300"
              />
            </a>

            {/* Social dock */}
            <div className="relative mx-auto mt-12 h-44 w-fit">
              <Dock
                items={dockItems}
                magnification={64}
                distance={160}
                baseItemSize={46}
                panelHeight={60}
                dockHeight={150}
              />
            </div>

            {/* CTA */}
            <div className="mt-14 flex justify-center">
              <StarBorder as="a" href={`mailto:${profile.email}`} color="#a78bfa" speed="5s" className="cursor-pointer">
                Start a project
              </StarBorder>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
