// Temanın renkleri: iki görünüm, tek tanım. Metin, düğme, uyarı, diff ve seçim çiftleri `make-colors.js`
// denetiminden sorunsuz geçer; tests/tema.test.ts bunu her koşuda yeniden sınar.
// Kenarlıklar Claude'un varsayılanı kadar siliktir. `contrast: 'more'` KULLANMA: yüksek kontrast temaları içindir,
// uygulamadaki bütün çizgileri neredeyse beyaz yapar.
// Düğmenin üzerine gelince renk bir ton AÇILIR (`stops: 500`): koyulaşınca üstündeki yazı 4,5:1 altına iniyordu.

import type { Gorunum } from './cekirdek'
import { makeColors } from './make-colors.js'

export const TANIM = {
  label: 'Yörünge',
  roles: {
    accent: { seed: '#E0805C', stops: { 300: '#EDAC95', 500: '#d56636', 600: '#7E3300' } },
    danger: '#E5614F',
    success: '#7FB77E',
    warning: '#E3A93C',
    pro: '#B48AD6',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#F7EFE3',
        'surface-1': '#FBF5EB',
        'surface-2': '#FFFBF4',
        'text-primary': '#2A1C14',
        'text-secondary': '#433228',
        'text-muted': '#5A493F',
      },
    },
    git: {
      added: '#175C30',
      removed: '#A32A20',
      modified: '#7A5200',
      merged: '#6A3FA0',
      closed: '#A32A20',
      conflicting: '#96450A',
      draft: '#565656',
    },
    roles: { warning: { seed: '#E3A93C', fillShade: 300 } },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#14110F',
        'surface-1': '#1B1714',
        'surface-2': '#211C18',
        'surface-3': '#211C18',
        'text-primary': '#F2E9DD',
        'text-secondary': '#D8CEC0',
        'text-muted': '#BDB2A3',
      },
    },
    git: {
      added: '#6FD08C',
      removed: '#FF8A80',
      modified: '#F0C454',
      merged: '#C9AEFF',
      closed: '#FF9C94',
      conflicting: '#FFA96B',
      draft: '#BDBDBD',
    },
    roles: {
      danger: { seed: '#E5614F', stops: { 500: '#ea4b2f' } },
      warning: { seed: '#E3A93C', fillShade: 300 },
    },
  },
} as const

/** Tek görünümlü seçimde yalnız o yarı gönderilir; `otomatik` ikisini de gönderir. */
export function renkler(gorunum: Gorunum) {
  if (gorunum === 'otomatik') return makeColors(TANIM)
  return makeColors({ ...TANIM, only: gorunum === 'koyu' ? 'dark' : 'light' })
}
