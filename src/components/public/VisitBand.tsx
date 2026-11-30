import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { businessToday } from '@/lib/businessTime'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'

/** Address, phone and opening hours on the pale blush band, just before booking. All from the database. */
export function VisitBand() {
  const { setup, hours, timeZone } = useBusiness()
  const { address, phone, email } = useBusinessIdentity()
  const todayDow = timeZone ? businessToday(timeZone).getDay() : -1
  const loading = setup === 'loading'

  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-24 bg-band">
      <div className="wrap grid grid-cols-1 gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow">Visit the studio</p>
          <h2 id="location-title" className="mt-4 text-[30px] sm:text-[36px]">
            Hours &amp; location
          </h2>
          <dl className="mt-10 space-y-7 text-[16px]">
            {loading ? (
              <>
                <div className="skeleton h-5 w-56" />
                <div className="skeleton h-5 w-40" />
              </>
            ) : (
              <>
                {address && (
                  <div>
                    <dt className="font-display text-[12px] uppercase tracking-wide2 text-ink-muted">Address</dt>
                    <dd className="mt-1.5">
                      <p className="text-[18px] text-ink">{address}</p>
                      <a
                        href={mapsHref(address)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex min-h-[36px] items-center font-semibold text-primary underline decoration-rule underline-offset-[6px] hover:decoration-primary"
                      >
                        Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                )}
                {phone && (
                  <div>
                    <dt className="font-display text-[12px] uppercase tracking-wide2 text-ink-muted">Phone</dt>
                    <dd className="mt-1.5">
                      <a href={telHref(phone)} className="tnum text-[18px] text-ink underline decoration-rule underline-offset-[6px] hover:decoration-primary">
                        {phone}
                      </a>
                    </dd>
                  </div>
                )}
                {email && (
                  <div>
                    <dt className="font-display text-[12px] uppercase tracking-wide2 text-ink-muted">Email</dt>
                    <dd className="mt-1.5 min-w-0">
                      <a href={`mailto:${email}`} className="break-words text-[18px] text-ink underline decoration-rule underline-offset-[6px] hover:decoration-primary">
                        {email}
                      </a>
                    </dd>
                  </div>
                )}
              </>
            )}
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="font-display text-[12px] uppercase tracking-wide2 text-ink-muted lg:mt-[5.5rem]">Opening hours</h3>
          {loading ? (
            <div className="mt-4 space-y-3" aria-hidden="true">
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} className="skeleton h-5 w-full" />
              ))}
            </div>
          ) : hours.length === 0 ? (
            <p className="mt-4 text-ink-muted">Opening hours will be published soon.</p>
          ) : (
            <table className="mt-3 w-full border-t border-rule text-[16px]">
              <caption className="sr-only">Opening hours, Monday to Sunday</caption>
              <tbody>
                {WEEK_ORDER.map((dow) => {
                  const h = hours.find((x) => x.weekday === dow)
                  const open = h?.is_open && h.start_time && h.end_time
                  const today = dow === todayDow
                  return (
                    <tr key={dow} className={`border-b border-rule ${today ? 'font-semibold' : ''}`}>
                      <th scope="row" className="py-3 pr-4 text-left font-[inherit]">
                        {WEEKDAYS[dow]}
                        {today && (
                          <span className="ml-2.5 font-display text-[11px] font-normal uppercase tracking-wide2 text-accent-ink">
                            Today
                          </span>
                        )}
                      </th>
                      <td className={`tnum py-3 text-right ${open ? 'text-ink' : 'text-ink-muted'}`}>
                        {open ? `${formatDbTime(h!.start_time)} – ${formatDbTime(h!.end_time)}` : 'Closed'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  )
}
