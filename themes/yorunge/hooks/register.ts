// yorunge-tema: Claude masaüstü (Code sekmesi) için yörünge teması.
// Oturum başında tek `$.theme.set` çağrısıyla renkleri ve arka plan sahnesini
// kurar; sahneyi `Backdrop` için bir `ui.render` kancası çizer.
// Koyu pencere için yapıldı: sahne koyu bir gök, renkler sıcak siyah.
//
// Bir oturumda tek tema durur ve son `$.theme.set` kazanır (hangi eklenti çağırdıysa). Yörünge bu yüzden
// başka tema sahipleriyle şöyle anlaşır:
//  - Anthropic'in `theme-examples` eklentisi proje ya da oturum için sahne seçtiyse (`/custom-theme <ad>`),
//    bu seçim `iddia` olarak kaydedilir ve Yörünge o projede/oturumda açılışta kendi temasını kurmaz.
//  - `rainy-window` ve Yörünge birbirinin yerine geçen iki "varsayılan"dır: biri açılınca öbürü kapatılır.
//  - `/yorunge aç` her ikisini de önce kapatır, sonra kendi temasını kurar (bir temayı temizlemek hangisi
//    duruyorsa onu siler; bu yüzden temizleme hep kurmadan önce gelir).

import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { azaltilmis, bosta, hareketBaslat, hareketKur } from './hareket'
import { sceneSvg } from './sahne'
import { metinler, sade } from './dil'

const SCENE = 'yorunge'
/** Kayıtta tutulan en çok iddia sayısı: aşınca en eskisi gider. */
const IDDIA_SINIRI = 200

const { theme, problems } = makeColors({
  label: 'Yörünge',
  only: 'dark',
  roles: { accent: '#E0805C', danger: '#E5614F', success: '#7FB77E', warning: '#E3A93C', pro: '#B48AD6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#14110F',
        'surface-1': '#1B1714',
        'surface-2': '#221D19',
        'surface-3': '#221D19',
        'text-primary': '#F2E9DD',
        'text-secondary': '#D2C7B8',
        'text-muted': '#B0A596',
      },
    },
  },
})

const THEME: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: SCENE, glass: { blur: 14, opacity: 0.56 } },
}

type Metinler = Awaited<ReturnType<typeof metinler>>

function setTheme($: EngineInterface, m: Metinler) {
  return $.theme.set({ ...THEME, colors: { ...theme, label: m.ad } })
}

/** Başka bir eklentinin komutunu çalıştırır; yoksa ya da hata verirse `false`. */
async function dene($: EngineInterface, command: string, args: string) {
  try {
    const result = await $.command.run({ command, args })
    return !result.exitCode
  } catch {
    return false
  }
}

// ——— Anthropic seçimlerinin kaydı ("iddia"): `p:<klasör>` proje, `s:<oturum>` oturum ———

async function iddialar($: EngineInterface): Promise<string[]> {
  const kayit = await $.store.get('iddia')
  return Array.isArray(kayit) ? kayit.filter((x): x is string => typeof x === 'string') : []
}

async function iddiaAnahtari($: EngineInterface, oturumMu: boolean) {
  return oturumMu ? 's:' + (await $.session.id()) : 'p:' + (await $.session.cwd())
}

async function iddiaYaz($: EngineInterface, anahtar: string, ekle: boolean) {
  const liste = (await iddialar($)).filter(x => x !== anahtar)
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

// ——— Komut sözcükleri ———

const oturum = new Set(['oturum', 'session', 'sohbet', 'chat', 'this', 'only', 'sadece', 'yalniz'])
const kapat = new Set(['off', 'kapa', 'kapat', 'close', 'disable', 'none', 'sil', 'kaldir', 'stop'])
const ac = new Set(['', 'on', 'ac', 'open', 'enable', 'start', 'baslat'])

/** `command.run`, ancak onu başlatan komut kancası döndükten sonra çalıştırılabilir: iş bir sonraki tike bırakılır. */
function sirayaAl($: EngineInterface, m: Metinler, uygula: () => Promise<void>) {
  return $.clock.after(0, () => uygula().catch(() => $.ui.toast(m.basarisiz)))
}

export const register: Register = (on, options) => {
  // Boş pencerede ve prefersReducedMotion açıkken hareketsiz kopya (kaynak koruma, hareket.ts); istemde canlıya döner.
  hareketKur(on)

  on('session.start', async ($, e, next) => {
    hareketBaslat($)
    const m = await metinler($, options)
    await $.command.register({ name: 'yorunge', description: m.aciklama })
    // Kapalıysa ya da Anthropic bu proje/oturum için sahne seçtiyse kurma: o seçim zaten kendi kurulumunu yapar.
    if ((await $.store.get('off')) !== true && !(await baskasininMi($))) {
      if (problems.some(line => line.startsWith("Desktop won't paint"))) $.ui.toast(m.kontrast)
      await setTheme($, m)
    }
    return next(e)
  })

  on('command.run', { command: 'yorunge' }, async ($, e) => {
    const m = await metinler($, options)
    const arg = sade(e.args)
    if (kapat.has(arg)) {
      await $.store.set('off', true)
      await $.theme.clear()
      return { text: m.kapali }
    }
    if (oturum.has(arg)) {
      // Yalnız bu oturum: kalıcı hiçbir şeye dokunmaz.
      const set = await setTheme($, m)
      return { text: set.isDrawn ? m.oturum : m.cizilmiyor }
    }
    if (ac.has(arg)) {
      sirayaAl($, m, async () => {
        // Önce temizleyenler (rainy-window'u kapat, projenin Anthropic seçimini sil), en son kendi temamız.
        await dene($, 'rainy-window', 'off')
        await dene($, 'custom-theme', 'off')
        await iddiaYaz($, await iddiaAnahtari($, false), false)
        await $.store.delete('off')
        const set = await setTheme($, m)
        $.ui.toast(set.isDrawn ? m.acik : m.cizilmiyor)
      })
      return {}
    }
    return { text: m.kullanim, exitCode: 2 }
  })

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

  // rainy-window açılınca Yörünge varsayılan olmaktan çıkar; kapanınca Yörünge geri gelir.
  on('command.run', { command: 'rainy-window' }, async ($, e, next) => {
    const result = await next(e)
    if (e.origin.kind !== 'plugin' && !result.exitCode) {
      try {
        const arg = sade(e.args)
        if (ac.has(arg)) {
          await $.store.set('off', true)
        } else if (kapat.has(arg)) {
          await $.store.delete('off')
          await setTheme($, await metinler($, options))
        }
      } catch {
        // Geçiş başarısızsa rainy-window kendi komutuyla çalışmaya devam eder.
      }
    }
    return result
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.props.plugin !== $.plugin.name || e.props.scene !== SCENE) return next(e)
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const { Svg } = $.ui.resolve(e)
    // Hareketsiz kopya: boş pencere ya da kullanıcının "hareketi azalt" ayarı (aynı sahne, SMIL yok).
    const still = bosta() || (await azaltilmis($))
    return Svg({ source: sceneSvg(still), alt: (await metinler($, options)).alt, isInteractive: true })
  })
}
