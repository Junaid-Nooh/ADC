/**
 * First letters of the first two words of a name — an honest monogram, never a
 * face. Falls back to an em-dash when no letters/digits are present. Shared by
 * the testimonial blocks via the <Monogram> primitive.
 */
export function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w[0] ?? ''))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase());
  return letters.join('') || '—';
}
