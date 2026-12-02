import { useLenisScroll } from './useLenisScroll'

export function useScrollProgress(threshold = 48) {
  return useLenisScroll() > threshold
}
