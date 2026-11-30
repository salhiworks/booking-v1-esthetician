import { ArrowRight } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { images } from '@/data/images'
import { telHref } from '@/lib/links'
import { todayStatus } from '@/lib/openStatus'
import { SITE } from '@/config'
import { NextAvailable } from './NextAvailable'

/**
 * Asymmetric hero: the studio's name set large and widely spaced across the top, then a
 * narrow column of copy on the left and a smaller, softly lit product photo offset right.
 */
export function Hero() {
  const { setup, hours, blocked, timeZone } = useBusiness()
  const { name, phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()
  const status = setup === 'ready' ? todayStatus(hours, blocked, timeZone) : null
  const title = name || (setup === 'loading' ? '' : SITE.fallbackName)

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-28">
      <div className="wrap grid grid-cols-1 pb-20 pt-10 sm:pt-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:pb-24 lg:pt-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">Esthetician · Skincare studio</p>
          <h1
            id="hero-title"
            className="mt-5 min-h-[1.1em] text-[2rem] uppercase leading-[1.08] tracking-[0.12em] [overflow-wrap:anywhere] sm:text-[3rem] sm:tracking-[0.16em] lg:text-[clamp(3rem,4.4vw,4.375rem)] lg:tracking-[0.18em]"
          >
            {title}
          </h1>
          <div className="mt-8 h-px w-full bg-line sm:mt-10 lg:mt-8" aria-hidden="true" />
        </div>

        {/* The photo sits beside the wordmark on desktop (columns 8–12, top aligned with the name), below it on phones. */}
        <figure className="ml-auto mt-10 w-[86%] sm:mt-14 sm:w-[70%] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-[2.375rem] lg:w-full">
          <img
            src={images.hero.src}
            srcSet={images.hero.srcSet}
            sizes="(min-width: 1024px) 460px, 86vw"
            alt={images.hero.alt}
            width={1200}
            height={1500}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-[2px] bg-band object-cover object-[30%_center]"
          />
        </figure>

        <div className="mt-12 lg:col-span-7 lg:row-start-2 lg:mt-8">
          <p className="max-w-[30rem] font-display text-[24px] leading-[1.35] tracking-open text-ink sm:text-[28px] lg:text-[26px]">
            Facials and skin care in a calm, unhurried treatment room.
          </p>
          <p className="mt-5 max-w-[30rem] text-[17px] leading-relaxed text-ink-muted">
            Choose a treatment and a time that is actually free. Your request stays pending until the studio
            confirms it with you.
          </p>
          <div className="mt-9 flex flex-col gap-3 lg:mt-7 sm:flex-row sm:items-center sm:gap-6">
            <button
              type="button"
              onClick={() => requestBooking({})}
              className="btn-primary h-[52px] whitespace-nowrap px-8 text-[16px]"
            >
              Book your appointment
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            {phone && (
              <a
                href={telHref(phone)}
                className="inline-flex min-h-[44px] items-center justify-center text-[16px] text-ink underline decoration-rule underline-offset-[6px] hover:decoration-primary sm:justify-start"
              >
                or call&nbsp;<span className="tnum">{phone}</span>
              </a>
            )}
          </div>
          <p className="tnum mt-8 flex min-h-[24px] lg:mt-6 items-center gap-2.5 text-[15px] text-ink-muted">
            {status && (
              <>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {status}
              </>
            )}
          </p>
          <div className="mt-8 max-w-[30rem] lg:mt-5">
            <NextAvailable />
          </div>
        </div>
      </div>
    </section>
  )
}
