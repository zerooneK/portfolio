import ScrollVelocity from '../react-bits/ScrollVelocity'
import { skills } from '../../data/portfolio'

export default function SkillsMarquee() {
  // ScrollVelocity renders ONE row per entry — pass two full rows (the second
  // row automatically scrolls in the opposite direction).
  const row = skills.marquee.join('  ✦  ')
  const texts = [row, row]

  return (
    <section className="relative overflow-hidden py-8" aria-label="Technologies">
      <div className="mask-fade-x">
        <ScrollVelocity
          texts={texts}
          velocity={45}
          damping={60}
          stiffness={400}
          className="px-8 font-display text-5xl font-bold md:text-7xl"
          scrollerClassName="text-outline"
        />
      </div>
    </section>
  )
}
