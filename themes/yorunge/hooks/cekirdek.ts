// Tema çekirdeği: bir eklentideki bütün temaları tek yerden yönetir (Yörünge'nin herkese açık sürümünde tek tema vardır).
//
// Kurallar:
//  - Kalıcı seçim tek kayıttır (`tema`): aynı anda en çok bir tema seçili olabilir.
//  - Bir komut yalnız kendi temasını açar, kapatır ya da ayarlar.
//  - `$.command.run` HİÇ kullanılmaz: motor onu "kişi yazmış gibi" çalıştırır, her çağrı sohbete ayrı bir mesaj
//    olarak düşer. Başka tema eklentileri yalnız izlenir, onlara komut gönderilmez.
//  - `$.theme.clear()` hangi eklentininki olursa olsun ekrandaki temayı siler; bu yüzden yalnız kendi temamız
//    ekrandayken çağrılır.

import type { EngineInterface, On, PluginOptions, ThemeColors } from 'claude-code'

import { dilBul, METIN, sade, type Dil } from './dil'
import { azaltilmis, bosta, hareketBaslat, hareketKur } from './hareket'

/** `otomatik`: uygulamanın kendi açık/koyu ayarını izler. */
export type Gorunum = 'koyu' | 'acik' | 'otomatik'
/** Cam örtünün kademesi: sahne ne kadar öne çıksın, yazı ne kadar net dursun. */
export type Kademe = 'canli' | 'dengeli' | 'sakin'
export type Cam = { blur: number; opacity: number }

export type Tema = {
  /** Hem kayıttaki ad hem komut: `/yorunge`. */
  id: string
  ad: Record<Dil, string>
  /** Sahnenin sesli okuyucu açıklaması. */
  alt: Record<Dil, string>
  sahne: string
  varsayilanGorunum: Gorunum
  cam: Record<Kademe, Cam>
  renkler: (gorunum: Gorunum) => { theme: ThemeColors; problems: string[] }
  /** Sahne görünüme göre ayrı mı çizilir? Öyleyse görünüm sahne adına eklenir. */
  sahneGorunumluMu: boolean
  ciz: (still: boolean, gorunum: Gorunum) => string
}

/** Kayıtta tutulan en çok iddia sayısı: aşınca en eskisi gider. */
const IDDIA_SINIRI = 200
const YOK = 'yok'
const RAINY = 'r:rainy-window'

const kapat = new Set(['off', 'kapa', 'kapat', 'close', 'disable', 'none', 'sil', 'kaldir', 'stop'])
const ac = new Set(['', 'on', 'ac', 'open', 'enable', 'start', 'baslat'])
const oturum = new Set(['oturum', 'session', 'sohbet', 'chat', 'this', 'only', 'sadece', 'yalniz'])
const gorunumler = new Map<string, Gorunum>([
  ['koyu', 'koyu'], ['dark', 'koyu'], ['gece', 'koyu'],
  ['acik', 'acik'], ['light', 'acik'], ['gunduz', 'acik'],
  ['otomatik', 'otomatik'], ['auto', 'otomatik'], ['system', 'otomatik'], ['sistem', 'otomatik'],
])
const kademeler = new Map<string, Kademe>([
  ['canli', 'canli'], ['vivid', 'canli'],
  ['dengeli', 'dengeli'], ['balanced', 'dengeli'],
  ['sakin', 'sakin'], ['calm', 'sakin'],
])

const sahneAdi = (t: Tema, g: Gorunum) => (t.sahneGorunumluMu && g !== 'koyu' ? `${t.sahne}-${g}` : t.sahne)
const GORUNUMLER = ['koyu', 'acik', 'otomatik'] as const

async function secili<T extends string>($: EngineInterface, anahtar: string, gecerli: Map<string, T>, varsayilan: T) {
  try {
    const deger = await $.store.get(anahtar)
    return (typeof deger === 'string' && gecerli.get(deger)) || varsayilan
  } catch {
    return varsayilan // kayıt okunamazsa tema yine de kurulur
  }
}

// ——— Başka eklentilerin seçimlerinin kaydı ("iddia"): `p:<klasör>`, `s:<oturum>` (theme-examples), `r:` (rainy-window) ———

async function iddialar($: EngineInterface): Promise<string[]> {
  const kayit = await $.store.get('iddia')
  return Array.isArray(kayit) ? kayit.filter((x): x is string => typeof x === 'string') : []
}

async function iddiaAnahtari($: EngineInterface, oturumMu: boolean) {
  return oturumMu ? 's:' + (await $.session.id()) : 'p:' + (await $.session.cwd())
}

async function iddiaYaz($: EngineInterface, anahtar: string, ekle: boolean) {
  const eski = await iddialar($)
  if (!ekle && !eski.includes(anahtar)) return
  const liste = eski.filter(x => x !== anahtar)
  if (ekle) liste.push(anahtar)
  await $.store.set('iddia', liste.slice(-IDDIA_SINIRI))
}

/** Bu proje ya da oturum için Anthropic bir sahne seçmiş mi? Okunamazsa "hayır". */
async function baskasininMi($: EngineInterface) {
  try {
    const liste = await iddialar($)
    return liste.includes(await iddiaAnahtari($, false)) || liste.includes(await iddiaAnahtari($, true))
  } catch {
    return false
  }
}

/** Kullanıcının yazdığı `/custom-theme` komutundan iddiayı çıkarır: `<ad> [session]` ekler, `off [session]` siler. */
async function customThemeIsle($: EngineInterface, args: string, metin: string | undefined) {
  const kelimeler = sade(args).split(/\s+/).filter(Boolean)
  const ilk = kelimeler[0]
  if (ilk === undefined || ilk === 'list') return
  const oturumMu = kelimeler.length > 1 && kelimeler.at(-1) === 'session'
  const anahtar = await iddiaAnahtari($, oturumMu)
  if (ilk === 'off') return iddiaYaz($, anahtar, false)
  // Bilinmeyen ad komutta hata kodu vermez, düz metinle bildirir: seçim sayılmaz.
  if (/^\s*No theme named/i.test(metin ?? '')) return
  return iddiaYaz($, anahtar, true)
}

// ——— Seçim ve ekran ———

/** Şu an ekranda duran kendi temamız; başka bir eklenti tema kurunca ya da silince boşalır. */
let ekranda: Tema | undefined

async function secim($: EngineInterface, temalar: readonly Tema[], varsayilan: string): Promise<Tema | undefined> {
  let deger = await $.store.get('tema')
  // 0.3.x kaydı: yalnız `off` bayrağı vardı.
  if (deger === undefined && (await $.store.get('off')) === true) deger = YOK
  if (deger === YOK) return undefined
  return temalar.find(t => t.id === deger) ?? temalar.find(t => t.id === varsayilan)
}

async function secimYaz($: EngineInterface, id: string) {
  await $.store.set('tema', id)
  await $.store.delete('off')
}

async function kur($: EngineInterface, t: Tema, dil: Dil) {
  const g = await secili($, 'gorunum:' + t.id, gorunumler, t.varsayilanGorunum)
  const kademe = await secili($, 'kademe:' + t.id, kademeler, 'dengeli')
  const set = await $.theme.set({
    colors: { ...t.renkler(g).theme, label: t.ad[dil] },
    ...(g === 'otomatik' ? {} : { overrideColorScheme: g === 'koyu' ? ('dark' as const) : ('light' as const) }),
    backdrop: { scene: sahneAdi(t, g), glass: t.cam[kademe] },
  })
  ekranda = t
  return set
}

// ——— Kancalar ———

/** `varsayilan`: hiç seçim yapılmamışsa açılışta kurulan temanın kimliği. */
export function temalariKur(on: On, options: PluginOptions, temalar: readonly Tema[], varsayilan: string) {
  // Boş pencerede ve prefersReducedMotion açıkken hareketsiz kopya (kaynak koruma, hareket.ts); istemde canlıya döner.
  hareketKur(on)

  on('session.start', async ($, e, next) => {
    hareketBaslat($)
    const dil = await dilBul($, options)
    for (const t of temalar) await $.command.register({ name: t.id, description: METIN[dil].aciklama(t.ad[dil]) })
    // Tema kapalıysa ya da Anthropic bu proje/oturum için sahne seçtiyse kurma: o seçim zaten kendi kurulumunu yapar.
    const t = await secim($, temalar, varsayilan)
    if (t !== undefined && !(await baskasininMi($))) await kur($, t, dil)
    return next(e)
  })

  // Başka bir eklentinin kurduğu ya da sildiği tema yalnız izlenir: `kapat` onun temasına dokunmasın.
  on('theme.set', async (_, e, next) => {
    const set = await next(e)
    const b = e.backdrop
    const sahne = b !== undefined && 'scene' in b ? b.scene : undefined
    if (!temalar.some(t => GORUNUMLER.some(g => sahneAdi(t, g) === sahne))) ekranda = undefined
    return set
  })
  on('theme.clear', async (_, e, next) => {
    const set = await next(e)
    ekranda = undefined
    return set
  })

  for (const t of temalar) {
    on('command.run', { command: t.id }, async ($, e) => {
      const dil = await dilBul($, options)
      const m = METIN[dil]
      const ad = t.ad[dil]
      const arg = sade(e.args)

      if (ac.has(arg)) {
        await secimYaz($, t.id)
        const liste = await iddialar($)
        const baska = liste.includes(await iddiaAnahtari($, false)) ? 'custom-theme' : liste.includes(RAINY) ? 'rainy-window' : undefined
        await iddiaYaz($, await iddiaAnahtari($, false), false)
        await iddiaYaz($, await iddiaAnahtari($, true), false)
        const set = await kur($, t, dil)
        return { text: (set.isDrawn ? m.acik(ad) : m.cizilmiyor(ad)) + (baska ? m.baska(baska) : '') }
      }
      if (oturum.has(arg)) {
        // Yalnız bu oturum: kalıcı hiçbir şeye dokunmaz.
        const set = await kur($, t, dil)
        return { text: set.isDrawn ? m.oturum(ad) : m.cizilmiyor(ad) }
      }
      if (kapat.has(arg)) {
        const secilen = await secim($, temalar, varsayilan)
        const buEkranda = ekranda?.id === t.id
        if (secilen?.id === t.id) await secimYaz($, YOK)
        if (!buEkranda) return { text: m.zaten(ad, t.id) }
        if (secilen !== undefined && secilen.id !== t.id) {
          // Yalnız bu oturum için açılmıştı: kalıcı seçilen temaya dönülür.
          await kur($, secilen, dil)
          return { text: m.geri(ad, secilen.ad[dil]) }
        }
        await $.theme.clear()
        return { text: m.kapali(ad, t.id) }
      }
      const g = gorunumler.get(arg)
      const k = kademeler.get(arg)
      if (g !== undefined || k !== undefined) {
        await $.store.set((g !== undefined ? 'gorunum:' : 'kademe:') + t.id, g ?? k)
        const bilgi = g !== undefined ? m.gorunum[g] : m.kademe[k as Kademe]
        if (ekranda?.id !== t.id) return { text: `${bilgi} ${m.saklandi(t.id)}` }
        const set = await kur($, t, dil)
        return { text: set.isDrawn ? bilgi : m.cizilmiyor(ad) }
      }
      return { text: m.kullanim(t.id), exitCode: 2 }
    })
  }

  // Kullanıcı `/custom-theme` yazınca Anthropic'in seçimini kaydet (kart düğmeleri komut çalıştırmadığı için
  // karttan seçim kaydedilmez: kalıcı seçim için `/custom-theme <ad>` yaz).
  on('command.run', { command: 'custom-theme' }, async ($, e, next) => {
    const result = await next(e)
    if (e.origin.kind !== 'plugin' && !result.exitCode) {
      try {
        await customThemeIsle($, e.args, result.text)
      } catch {
        // Kayıt tutma kullanıcının komutunu bozmaz.
      }
    }
    return result
  })

  // `rainy-window` açılınca seçimimiz kapanır; kapanınca varsayılan tema geri gelir.
  on('command.run', { command: 'rainy-window' }, async ($, e, next) => {
    const result = await next(e)
    if (e.origin.kind !== 'plugin' && !result.exitCode) {
      try {
        const arg = sade(e.args)
        const t = temalar.find(x => x.id === varsayilan)
        if (ac.has(arg)) {
          await secimYaz($, YOK)
          await iddiaYaz($, RAINY, true)
        } else if (kapat.has(arg) && t !== undefined) {
          await iddiaYaz($, RAINY, false)
          await secimYaz($, t.id)
          await kur($, t, await dilBul($, options))
        }
      } catch {
        // Geçiş başarısızsa rainy-window kendi komutuyla çalışmaya devam eder.
      }
    }
    return result
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.props.plugin !== $.plugin.name || (e.surface !== 'desktop' && e.surface !== 'mobile')) return next(e)
    for (const t of temalar) {
      const g = GORUNUMLER.find(x => sahneAdi(t, x) === e.props.scene)
      if (g === undefined) continue
      const { Svg } = $.ui.resolve(e)
      // Hareketsiz kopya: boş pencere ya da kullanıcının "hareketi azalt" ayarı (aynı sahne, hareket yok).
      const still = bosta() || (await azaltilmis($))
      return Svg({ source: t.ciz(still, g), alt: t.alt[await dilBul($, options)], isInteractive: true })
    }
    return next(e)
  })
}
