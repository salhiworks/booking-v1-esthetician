import { useMemo } from 'react'
import { ArrowRight } from 'lucide-react'
import { useBusiness } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { businessNow, businessToday, dateKey } from '@/lib/businessTime'
import { openDays, slotsForDay } from '@/lib/availability'
import { formatClock, formatDateKey, minutesOf } from '@/lib/time'
import { sentenceCase } from '@/lib/text'

/**
 * The real next free time for the first treatment on the menu (a skin consultation when
 * offered), worked out from the same busy times and rules as the booking form. Shown only
 * when it is known — never a guess.
 */
export function NextAvailable() {
  const { setup, services, hours, blocked, busy, settings, timeZone } = useBusiness()
  const { requestBooking } = useBookingIntent()
  const service = services[0]

  const next = useMemo(() => {
    if (setup !== 'ready' || !timeZone || !service || busy.status !== 'ready') return null
    const now = businessNow(timeZone)
    for (const day of openDays(hours, blocked, businessToday(timeZone), 30)) {
      const key = dateKey(day)
      if (key > busy.to) break
      const slots = slotsForDay({ day, service, hours, blocked, busy: busy.slots, settings, now })
      if (slots.length) return { key, start: slots[0].start }
    }
    return null
  }, [setup, timeZone, service, busy, hours, blocked, settings])

  if (setup === 'loading' || (setup === 'ready' && busy.status !== 'ready' && busy.status !== 'error')) {
    return (
      <div className="border-t border-line pt-5" aria-hidden="true">
        <div className="skeleton h-4 w-44" />
        <div className="skeleton mt-3 h-6 w-60" />
      </div>
    )
  }
  if (!next || !service) return null

  return (
    <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[14px] text-ink-muted">Next free time · {sentenceCase(service.name)}</p>
        <p className="tnum mt-1 font-display text-[21px] tracking-open text-ink">
          {formatDateKey(next.key, 'short')} · {formatClock(next.start)}
        </p>
      </div>
      <button
        type="button"
        className="btn-quiet -ml-3 self-start sm:ml-0 sm:self-auto"
        onClick={() => requestBooking({ serviceId: service.id, date: next.key, startMinutes: minutesOf(next.start) })}
      >
        Request this time <ArrowRight size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
