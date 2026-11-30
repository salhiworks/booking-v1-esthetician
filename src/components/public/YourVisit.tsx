import { images } from '@/data/images'

const STEPS = [
  {
    title: 'Before you arrive',
    body: 'Your request stays pending until the studio confirms it with you. Plan to arrive a few minutes early so there is time to settle in.',
  },
  {
    title: 'A short conversation',
    body: 'Your esthetician asks about your current routine and what you would like from the session. This happens in person, never through this website.',
  },
  {
    title: 'Your treatment',
    body: 'The session runs for the time shown on the menu. You can ask for a pause or a change at any point, whether it is warmth, pressure or simply quiet.',
  },
  {
    title: 'Afterwards',
    body: 'A few unhurried minutes before you head out, with time for any questions about caring for your skin at home.',
  },
]

/** "What to expect at your first facial": plain and practical. No results promises, credentials or numbers. */
export function YourVisit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="scroll-mt-24 border-t border-line">
      <div className="wrap grid grid-cols-1 gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <figure className="w-[82%] sm:w-[60%] lg:col-span-4 lg:w-full lg:pt-2">
          <img
            src={images.room.src}
            srcSet={images.room.srcSet}
            sizes="(min-width: 1024px) 380px, 82vw"
            alt={images.room.alt}
            width={1400}
            height={1050}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[2px] bg-band object-cover object-[45%_center]"
          />
        </figure>

        <div className="lg:col-span-7 lg:col-start-6">
          <p className="eyebrow">First visit</p>
          <h2 id="visit-title" className="mt-4 max-w-[26rem] text-[30px] leading-[1.25] sm:text-[38px]">
            What to expect at your first facial
          </h2>
          <ol className="mt-10 border-t border-line">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-3 border-b border-line py-6 sm:grid-cols-[4rem_1fr]">
                <span className="tnum pt-0.5 font-display text-[14px] tracking-wide2 text-accent-ink" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[19px]">{s.title}</h3>
                  <p className="mt-1.5 max-w-[34rem] text-[16px] leading-relaxed text-ink-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[34rem] text-[15px] leading-relaxed text-ink-muted">
            The booking form only asks for your name and how to reach you. Please don’t include skin or health details in
            your message.
          </p>
        </div>
      </div>
    </section>
  )
}
