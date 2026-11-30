/**
 * Treatment names in sentence case for display ("Signature Facial" → "Signature facial").
 * Only simple capitalised words after the first are lowered; acronyms such as "LED" stay.
 */
export function sentenceCase(name: string): string {
  return name
    .split(' ')
    .map((w, i) => (i > 0 && /^[A-Z][a-z’']+$/.test(w) ? w.toLowerCase() : w))
    .join(' ')
}
