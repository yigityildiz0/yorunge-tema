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

export async function dilBul($: EngineInterface, options: PluginOptions): Promise<Dil> {
  if (options.dil !== 'otomatik') return dilSec(options.dil)
  const ayar = (await $.config.list()).find(satir => satir.key === 'language')?.value
  const sistem = (await $.env.get('LC_ALL')) || (await $.env.get('LC_MESSAGES')) || (await $.env.get('LANG'))
  return dilSec(options.dil, ayar, sistem, Intl.DateTimeFormat().resolvedOptions().locale)
}

/** Komut argümanını karşılaştırmaya hazırlar: küçük harf, aksansız (ı → i, ç → c ...). */
export function sade(metin: string) {
  return metin.trim().toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i')
}

// `ad` temanın adı, `k` komutu (eğik çizgisiz).
export const METIN = {
  tr: {
    aciklama: (ad: string) => `${ad} temasını aç (kapat, oturum, koyu, açık, canlı ... yazılabilir)`,
    acik: (ad: string) => `${ad} teması açık.`,
    oturum: (ad: string) => `${ad} teması yalnız bu oturum için açık.`,
    kapali: (ad: string, k: string) => `${ad} teması kapandı, Claude'un kendi görünümü geri geldi. Açmak için /${k}.`,
    geri: (ad: string, onceki: string) => `${ad} teması kapandı, ${onceki} geri geldi.`,
    zaten: (ad: string, k: string) => `${ad} teması zaten kapalı, ekrandaki görünüme dokunulmadı. Açmak için /${k}.`,
    cizilmiyor: (ad: string) => `${ad} teması ayarlandı. Bu yüzeyde tema çizilemiyor.`,
    saklandi: (k: string) => `Tema şu an ekranda değil; ayar /${k} ile uygulanır.`,
    kullanim: (k: string) => `Kullanım › /${k} (açar), /${k} oturum, /${k} kapat · görünüm: koyu, açık, otomatik · sahne: canlı, dengeli, sakin`,
    baska: (komut: string) => ` Bu klasörde ${komut} ile seçilmiş başka bir tema da kayıtlı; yeni sohbette o açılırsa /${komut} off yaz.`,
    gorunum: { koyu: 'Görünüm: koyu.', acik: 'Görünüm: açık.', otomatik: 'Görünüm: uygulamanın açık/koyu ayarını izler.' },
    kademe: { canli: 'Sahne: canlı (arka plan öne çıkar, yazı biraz daha az net).', dengeli: 'Sahne: dengeli.', sakin: 'Sahne: sakin (yazı en net).' },
  },
  en: {
    aciklama: (ad: string) => `Turn the ${ad} theme on (also: off, session, dark, light, vivid ...)`,
    acik: (ad: string) => `${ad} is on.`,
    oturum: (ad: string) => `${ad} is on for this session.`,
    kapali: (ad: string, k: string) => `${ad} is off and Claude's own look is back. Run /${k} to turn it on.`,
    geri: (ad: string, onceki: string) => `${ad} is off, ${onceki} is back.`,
    zaten: (ad: string, k: string) => `${ad} is already off; what is on screen was left alone. Run /${k} to turn it on.`,
    cizilmiyor: (ad: string) => `${ad} is set. This surface cannot draw it.`,
    saklandi: (k: string) => `The theme is not on screen; /${k} applies this.`,
    kullanim: (k: string) => `Use /${k} (turns it on), /${k} session, /${k} off · look: dark, light, auto · scene: vivid, balanced, calm`,
    baska: (komut: string) => ` This folder also has another theme chosen with ${komut}; if a new chat opens with it, run /${komut} off.`,
    gorunum: { koyu: 'Look: dark.', acik: 'Look: light.', otomatik: "Look: follows the app's light or dark setting." },
    kademe: { canli: 'Scene: vivid (more backdrop, slightly less text contrast).', dengeli: 'Scene: balanced.', sakin: 'Scene: calm (clearest text).' },
  },
} as const
