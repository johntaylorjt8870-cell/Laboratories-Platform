export type Category = 'nonmetal' | 'metal' | 'noble'

export interface Element {
  z: number
  sym: string
  ar: string
  a: number // most common mass number
  cat: Category
}

export const ELEMENTS: Element[] = [
  { z: 1, sym: 'H', ar: 'هيدروجين', a: 1, cat: 'nonmetal' },
  { z: 2, sym: 'He', ar: 'هيليوم', a: 4, cat: 'noble' },
  { z: 3, sym: 'Li', ar: 'ليثيوم', a: 7, cat: 'metal' },
  { z: 4, sym: 'Be', ar: 'بيريليوم', a: 9, cat: 'metal' },
  { z: 5, sym: 'B', ar: 'بورون', a: 11, cat: 'nonmetal' },
  { z: 6, sym: 'C', ar: 'كربون', a: 12, cat: 'nonmetal' },
  { z: 7, sym: 'N', ar: 'نيتروجين', a: 14, cat: 'nonmetal' },
  { z: 8, sym: 'O', ar: 'أكسجين', a: 16, cat: 'nonmetal' },
  { z: 9, sym: 'F', ar: 'فلور', a: 19, cat: 'nonmetal' },
  { z: 10, sym: 'Ne', ar: 'نيون', a: 20, cat: 'noble' },
  { z: 11, sym: 'Na', ar: 'صوديوم', a: 23, cat: 'metal' },
  { z: 12, sym: 'Mg', ar: 'مغنزيوم', a: 24, cat: 'metal' },
  { z: 13, sym: 'Al', ar: 'ألمنيوم', a: 27, cat: 'metal' },
  { z: 14, sym: 'Si', ar: 'سيليكون', a: 28, cat: 'nonmetal' },
  { z: 15, sym: 'P', ar: 'فوسفور', a: 31, cat: 'nonmetal' },
  { z: 16, sym: 'S', ar: 'كبريت', a: 32, cat: 'nonmetal' },
  { z: 17, sym: 'Cl', ar: 'كلور', a: 35, cat: 'nonmetal' },
  { z: 18, sym: 'Ar', ar: 'أرغون', a: 40, cat: 'noble' },
  { z: 19, sym: 'K', ar: 'بوتاسيوم', a: 39, cat: 'metal' },
  { z: 20, sym: 'Ca', ar: 'كالسيوم', a: 40, cat: 'metal' },
]

export const byZ = (z: number) => ELEMENTS.find((e) => e.z === z)
export const bySym = (s: string) => ELEMENTS.find((e) => e.sym === s)

export const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q']

/** Maximum capacity of shell n: y = 2 × n² (square n FIRST, then multiply by 2). */
export const capacity = (n: number) => 2 * n * n

/**
 * Electron distribution following the lesson's rules (valid for up to 20 electrons):
 * lowest shells first, and the last shell never holds more than 8 electrons.
 */
export function distribute(electrons: number): number[] {
  const out: number[] = []
  let rest = Math.max(0, Math.floor(electrons))
  let n = 1
  while (rest > 0 && n <= 7) {
    let take: number
    if (n <= 2) take = Math.min(capacity(n), rest)
    else if (rest <= 8) take = rest
    else take = 8
    out.push(take)
    rest -= take
    n += 1
  }
  return out
}

export const distString = (shells: number[]) => (shells.length ? shells.join('-') : '0')

export const valence = (z: number) => {
  const d = distribute(z)
  return d.length ? d[d.length - 1] : 0
}

/** TeX for nuclear symbol with optional charge, e.g. ^{23}_{11}Na^{+} */
export function chargeTex(charge: number): string {
  if (charge === 0) return ''
  const mag = Math.abs(charge)
  const sign = charge > 0 ? '+' : '-'
  // Book convention: the number first and sign after (2+ , 2−)
  return mag === 1 ? sign : `${mag}${sign}`
}

export const nuclearTex = (sym: string, a: number | string, z: number | string, charge = 0) =>
  `\\ce{^{${a}}_{${z}}${sym}${charge ? `^{${chargeTex(charge)}}` : ''}}`

export const ionTex = (sym: string, charge: number) => `\\ce{${sym}${charge ? `^{${chargeTex(charge)}}` : ''}}`

/** Wavelength (nm) → CSS color (visible spectrum approximation) */
export function wavelengthToColor(w: number): string {
  let R = 0,
    G = 0,
    B = 0
  if (w >= 380 && w < 440) {
    R = -(w - 440) / 60
    B = 1
  } else if (w < 490) {
    G = (w - 440) / 50
    B = 1
  } else if (w < 510) {
    G = 1
    B = -(w - 510) / 20
  } else if (w < 580) {
    R = (w - 510) / 70
    G = 1
  } else if (w < 645) {
    R = 1
    G = -(w - 645) / 65
  } else if (w <= 780) {
    R = 1
  }
  let f = 1
  if (w >= 380 && w < 420) f = 0.4 + (0.6 * (w - 380)) / 40
  else if (w > 700 && w <= 780) f = 0.4 + (0.6 * (780 - w)) / 80
  const c = (x: number) => Math.round(255 * Math.pow(x * f, 0.8))
  return `rgb(${c(R)},${c(G)},${c(B)})`
}

export const rnd = (n: number) => Math.floor(Math.random() * n)
export const pick = <T,>(arr: T[]): T => arr[rnd(arr.length)]
export const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = rnd(i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
