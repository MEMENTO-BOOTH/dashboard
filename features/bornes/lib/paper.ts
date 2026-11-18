export const FEUILLES_MAX_DEFAULT = 400;

export function feuillesMaxOf(capacite: number | null | undefined): number {
  return capacite && capacite > 0 ? capacite : FEUILLES_MAX_DEFAULT;
}
