import { ArrowRight } from 'lucide-react'
import { isFirstVisitService, useBusiness } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatDuration, formatPrice } from '@/lib/time'
import { sentenceCase } from '@/lib/text'

/** The treatment menu: one calm, centred column with hairline dividers. Everything comes from the database. */
export function Services() {
  const { setup, services } = useBusiness()
  const { requestBooking } = useBookingIntent()
  const starter = services.find((s) => isFirstVisitService(s.name))

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24 border-t border-line">
      <div className="wrap py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-menu text-center">
          <p className="eyebrow">Treatment menu</p>
          <h2 id="services-title" className="mt-4 text-[32px] sm:text-[40px]">
            Treatments
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-[17px] text-ink-muted">
            Every treatment shows its length and price before you book.
            {starter ? ` New to the studio? Start with a ${sentenceCase(starter.name).toLowerCase()}.` : ''}
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-menu border border-line bg-white px-5 py-2 sm:px-10 sm:py-4">
          {setup === 'loading' ? (
            <ul aria-label="Loading treatments">
              {Array.from({ length: 6 }, (_, i) => (
                <li key={i} className="flex justify-between gap-6 border-b border-line py-7 last:border-0">
                  <div className="flex-1 space-y-2.5">
                    <div className="skeleton h-5 w-1/2" />
                    <div className="skeleton h-4 w-full" />
                  </div>
                  <div className="skeleton h-5 w-14" />
                </li>
              ))}
            </ul>
          ) : setup !== 'ready' && !services.length ? (
            <p className="py-8 text-center text-ink-muted">
              Our treatment menu will appear here soon. In the meantime, please call us to book.
            </p>
          ) : services.length === 0 ? (
            <p className="py-8 text-center text-ink-muted">
              No treatments are open for online booking right now. Please call us and we’ll help you find a time.
            </p>
          ) : (
            <ol>
              {services.map((s) => {
                const price = formatPrice(s.price)
                const first = s.id === starter?.id
                return (
                  <li key={s.id} className="border-b border-line py-7 last:border-0">
                    {first && (
                      <p className="mb-2 flex items-center gap-2 font-display text-[12px] uppercase tracking-wide2 text-accent-ink">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        Start here
                      </p>
                    )}
                    <div className="flex items-baseline justify-between gap-5 sm:gap-8">
                      <h3 className="min-w-0 text-[19px] leading-snug sm:text-[21px]">{sentenceCase(s.name)}</h3>
                      <p className="tnum shrink-0 whitespace-nowrap text-right text-[16px] text-ink">
                        <span className="text-ink-muted">{formatDuration(s.duration_minutes)}</span>
                        {price && (
                          <>
                            <span className="mx-2.5 text-rule" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-semibold">{price}</span>
                          </>
                        )}
                      </p>
                    </div>
                    {s.description && (
                      <p className="mt-2 max-w-[34rem] text-[15.5px] leading-relaxed text-ink-muted">{s.description}</p>
                    )}
                    <button
                      type="button"
                      onClick={() => requestBooking({ serviceId: s.id })}
                      className="group -ml-1 mt-3 inline-flex min-h-[44px] items-center gap-2 rounded px-1 font-display text-[14px] uppercase tracking-wide2 text-primary hover:text-primary-dark"
                      aria-label={`Book ${s.name}`}
                    >
                      Book
                      <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </li>
                )
              })}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
