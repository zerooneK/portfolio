import { profile } from '../../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-10 dark:border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-600 via-purple-500 to-fuchsia-500 font-display text-xs font-bold text-white">
            {profile.initials}
          </span>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} {profile.name}. Crafted with React, Tailwind & React Bits.
          </p>
        </div>

        <div className="flex items-center gap-5">
          {profile.socials
            .filter(s => s.id !== 'email')
            .map(social => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-zinc-500 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
              >
                {social.label}
              </a>
            ))}
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition-colors hover:text-violet-600 dark:text-zinc-300 dark:hover:text-violet-400"
        >
          Back to top
          <span className="grid h-8 w-8 place-items-center rounded-full border border-zinc-300/80 bg-white/60 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-violet-400 dark:border-white/10 dark:bg-white/5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </span>
        </button>
      </div>
    </footer>
  )
}
