import { Link } from 'react-router-dom'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** Groups days with the same hours: "Monday – Wednesday 10:00 AM – 6:00 PM". */
function hourGroups(hours: ReturnType<typeof useBusiness>['hours']) {
  const rows = WEEK_ORDER.map((d) => {
    const h = hours.find((x) => x.weekday === d)
    const label = h?.is_open && h.start_time && h.end_time ? `${formatDbTime(h.start_time)} – ${formatDbTime(h.end_time)}` : null
    return { d, label }
  })
  const groups: { from: number; to: number; label: string | null }[] = []
  for (const r of rows) {
    const last = groups[groups.length - 1]
    if (last && last.label === r.label) last.to = r.d
    else groups.push({ from: r.d, to: r.d, label: r.label })
  }
  return groups.filter((g) => g.label)
}

const heading = 'font-display text-[12px] font-normal uppercase tracking-wide2 text-ink-muted'

export function Footer() {
  const { hours } = useBusiness()
  const { name, phone, email, address } = useBusinessIdentity()
  const groups = hourGroups(hours)
  const year = new Date().getFullYear()
  const title = name || SITE.fallbackName

  return (
    <footer className="border-t border-line bg-page">
      <div className="wrap pb-8 pt-16 sm:pt-20">
        <p className="font-display text-[22px] uppercase leading-tight tracking-[0.14em] text-ink [overflow-wrap:anywhere] sm:text-[30px] sm:tracking-[0.2em]">
          {title}
        </p>
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className={heading}>Book</h2>
            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink-muted">
              Request a time online whenever suits you. The studio confirms every request before it is final.
            </p>
            <a href="#book" className="btn-primary mt-5">
              Book your appointment
            </a>
          </div>

          <div className="lg:col-span-3 lg:col-start-6">
            <h2 className={heading}>Visit</h2>
            {address && (
              <p className="mt-3 text-[15px] leading-relaxed text-ink">
                {address}
                <br />
                <a
                  href={mapsHref(address)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center font-semibold text-primary underline decoration-rule underline-offset-[6px] hover:decoration-primary"
                >
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </p>
            )}
            <ul className="mt-2 space-y-1 text-[15px]">
              {phone && (
                <li>
                  <a href={telHref(phone)} className="tnum inline-flex min-h-[32px] items-center text-ink hover:text-primary">
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex min-h-[32px] items-center break-all text-ink hover:text-primary">
                    {email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-4 lg:col-start-9">
            <h2 className={heading}>Opening hours</h2>
            {groups.length ? (
              <ul className="mt-3 space-y-1.5 text-[15px]">
                {groups.map((g) => (
                  <li key={g.from} className="flex flex-wrap justify-between gap-x-6">
                    <span className="text-ink-muted">{g.from === g.to ? WEEKDAYS[g.from] : `${WEEKDAYS[g.from]} – ${WEEKDAYS[g.to]}`}</span>
                    <span className="tnum text-ink">{g.label}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[15px] text-ink-muted">See the opening hours above.</p>
            )}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-5 text-[14px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5">
            <BrandMark className="h-5 w-5" />
            © {year} {title}
          </p>
          <Link to="/admin" className="inline-flex min-h-[44px] items-center text-ink-muted underline-offset-4 hover:text-ink hover:underline">
            Studio team sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
