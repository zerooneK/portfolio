import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '../data/portfolio'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
          scrolled
            ? 'border-b border-zinc-200/70 bg-white/70 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#08070f]/70'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 via-purple-500 to-fuchsia-500 font-display text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
              {profile.initials}
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
              {profile.name}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-colors duration-300 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-px h-px origin-left scale-x-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:shadow-violet-500/50 hover:brightness-110 active:scale-95 md:inline-block"
            >
              Hire me
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(v => !v)}
              className="relative grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-zinc-300/70 bg-white/60 text-zinc-700 backdrop-blur-md transition-colors hover:border-violet-400 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 md:hidden"
            >
              <div className="flex w-4 flex-col items-end gap-[5px]">
                <span
                  className={`h-[2px] rounded-full bg-current transition-all duration-300 ${menuOpen ? 'w-4 translate-y-[7px] rotate-45' : 'w-4'}`}
                />
                <span
                  className={`h-[2px] rounded-full bg-current transition-all duration-300 ${menuOpen ? 'w-0 opacity-0' : 'w-3'}`}
                />
                <span
                  className={`h-[2px] rounded-full bg-current transition-all duration-300 ${menuOpen ? 'w-4 -translate-y-[7px] -rotate-45' : 'w-4'}`}
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-2 bg-white/95 backdrop-blur-2xl dark:bg-[#08070f]/95"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-bold tracking-tight text-zinc-900 transition-colors hover:text-violet-600 dark:text-white dark:hover:text-violet-400"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ delay: 0.05 * links.length + 0.05, duration: 0.4 }}
              className="mt-6 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-3.5 font-semibold text-white shadow-xl shadow-violet-500/30"
            >
              Hire me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
