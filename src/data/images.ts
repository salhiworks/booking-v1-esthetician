/**
 * Every photo on the site, in one place. Replace a file in public/images (or point
 * a value at another URL) to change it everywhere.
 *
 * All photos: Unsplash License (free for commercial use, no permission needed).
 * Credits are listed in README.md → "Photography".
 */
export const images = {
  hero: {
    src: '/images/hero-serum-1200.webp',
    srcSet: '/images/hero-serum-900.webp 720w, /images/hero-serum-1200.webp 1200w',
    alt: 'A hand holding a glass serum dropper in soft window light',
  },
  room: {
    src: '/images/room-detail-1400.webp',
    srcSet: '/images/room-detail-800.webp 800w, /images/room-detail-1400.webp 1400w',
    alt: 'A rolled towel, a plain pump bottle, a tea light and pink tulips on a white side table',
  },
}
