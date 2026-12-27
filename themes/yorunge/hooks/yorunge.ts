import type { Tema } from './cekirdek'
import { renkler } from './palet'
import { sceneSvg } from './sahne'

export const YORUNGE: Tema = {
  id: 'yorunge',
  ad: { tr: 'Yörünge', en: 'Orbit' },
  alt: {
    tr: 'Yıldızlı gökyüzünde parlayan güneşin çevresinde dönen piksel yengeçler',
    en: 'Pixel crabs orbit a glowing sun in a starry sky',
  },
  sahne: 'yorunge',
  varsayilanGorunum: 'koyu',
  // Bulanıklık küçük tutulur: 14'te yıldızlar, halkalar ve yengeçler seçilmiyordu. Okunurluğu opaklık sağlar.
  cam: { canli: { blur: 2, opacity: 0.46 }, dengeli: { blur: 3, opacity: 0.62 }, sakin: { blur: 14, opacity: 0.74 } },
  renkler,
  sahneGorunumluMu: true,
  ciz: sceneSvg,
}
