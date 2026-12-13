import type { EngineInterface, PluginOptions } from 'claude-code'

export type Dil = 'tr' | 'en'

export function dilSec(ayar: unknown, ...ipuclari: unknown[]): Dil {
  if (ayar === 'en' || ayar === 'tr') return ayar
  if (ayar !== 'otomatik') return 'tr'
  for (const ipucu of ipuclari) {
    if (typeof ipucu !== 'string') continue
    const dil = ipucu.trim().toLowerCase()
    if (/^(en(?:[-_.]|$)|english\b)/.test(dil)) return 'en'
    if (/^(tr(?:[-_.]|$)|türkçe\b|turkish\b)/.test(dil)) return 'tr'
  }
  return 'tr'
}

export async function metinler($: EngineInterface, options: PluginOptions) {
  if (options.dil !== 'otomatik') return DIZGILER[dilSec(options.dil)]
  const ayar = (await $.config.list()).find(satir => satir.key === 'language')?.value
  const sistem = (await $.env.get('LC_ALL')) || (await $.env.get('LC_MESSAGES')) || (await $.env.get('LANG'))
  return DIZGILER[dilSec(options.dil, ayar, sistem, Intl.DateTimeFormat().resolvedOptions().locale)]
}

/** Komut argümanını karşılaştırmaya hazırlar: küçük harf, aksansız (ı → i, ç → c ...). */
export function sade(metin: string) {
  return metin.trim().toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i')
}

const DIZGILER = {
  "tr": {
    "dil": "tr",
    "ad": "Yörünge",
    "aciklama": "Yörünge temasını aç, kapat ya da yalnız bu oturum için kur",
    "alt": "Yıldızlı gökyüzünde parlayan güneşin çevresinde dönen piksel yengeçler",
    "kapali": "Yörünge teması kapandı. Açmak için /yorunge aç.",
    "acik": "Yörünge teması açık.",
    "oturum": "Yörünge teması yalnız bu oturum için açık.",
    "cizilmiyor": "Yörünge teması ayarlandı. Bu yüzeyde tema çizilemiyor.",
    "kontrast": "Yörünge temasının metin kontrastı masaüstü sınırının altında.",
    "kullanim": "Kullanım › /yorunge aç, /yorunge oturum, /yorunge kapat",
    "basarisiz": "Yörünge teması açılamadı."
  },
  "en": {
    "dil": "en",
    "ad": "Orbit",
    "aciklama": "Turn the Orbit theme on or off, or set it for this session only",
    "alt": "Pixel crabs orbit a glowing sun in a starry sky",
    "kapali": "Orbit is off. Run /yorunge on to turn it back on.",
    "acik": "Orbit is on.",
    "oturum": "Orbit is on for this session.",
    "cizilmiyor": "Orbit is set. This surface cannot draw it.",
    "kontrast": "Orbit theme text contrast is below the desktop threshold.",
    "kullanim": "Use /yorunge on, /yorunge session or /yorunge off.",
    "basarisiz": "Could not turn Orbit on."
  }
} as const
