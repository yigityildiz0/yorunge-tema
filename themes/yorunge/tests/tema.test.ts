import { expect, mock, test, type Engine } from 'claude-code/testing'
import type { CommandRunInput, On, ThemeSetArgs } from 'claude-code'

function invoke(command: string, args: string, kind: 'composer' | 'plugin' = 'composer'): CommandRunInput {
  const origin = (kind === 'composer' ? { kind } : { kind, name: 'baska-eklenti' }) as CommandRunInput['origin']
  return { command, args, origin, presentation: { columns: 80, isFullscreen: false } }
}

/** Bellekte bir `$.store`: testin içinden okunabilir. */
function depo(on: On, ilk: Record<string, unknown> = {}) {
  const veri = new Map<string, unknown>(Object.entries(ilk))
  on('store.get', (_, e) => ({ value: veri.get(e.key) }))
  on('store.set', (_, e) => {
    veri.set(e.key, e.value)
    return { value: undefined }
  })
  on('store.delete', (_, e) => {
    veri.delete(e.key)
    return { value: undefined }
  })
  return veri
}

/** Oturum açılışı için ortak sahte dünya: klasör, oturum kimliği, komut kaydı, tema ve bildirim. */
function dunya(on: On, kayit: string[]) {
  on('session.cwd', () => ({ value: '/proje' }))
  on('session.id', () => ({ value: 'oturum-1' }))
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('session.start', () => ({ cwd: '.' }))
  on('ui.toast', () => ({ value: undefined }))
  on('theme.set', (_, e) => {
    const b = e.backdrop
    kayit.push('tema:' + (b && 'scene' in b ? (b.scene ?? '?') : '?'))
    return { value: { isDrawn: true, requestId: 'r' + kayit.length } }
  })
  on('theme.clear', () => {
    kayit.push('temizlendi')
    return { value: { isDrawn: false, reason: 'test' } }
  })
}

const baslat = ($: Engine) => $.session.start({ cwd: '.', surface: null, isInteractive: false })

test('bilinmeyen argüman kullanım metnini verir ve hata kodu döndürür', async $ => {
  const sonuc = await $.command.run(invoke('yorunge', 'orbiting'))
  expect(sonuc.exitCode).toBe(2)
  expect(sonuc.text).toContain('/yorunge')
})

test('oturum seçimi kalıcı hiçbir şeye dokunmaz ve koyu pencere ister', async ($, on) => {
  let yazim = 0
  on('store.set', () => { yazim++; return { value: undefined } })
  on('store.delete', () => { yazim++; return { value: undefined } })
  let ayar: ThemeSetArgs | undefined
  on('theme.set', (_, e) => {
    ayar = e
    return { value: { isDrawn: false, reason: 'no attached client' } }
  })
  const sonuc = await $.command.run(invoke('yorunge', 'oturum'))
  expect(sonuc.text).toContain('Bu yüzeyde tema çizilemiyor.')
  expect(sonuc.text).not.toContain('no attached client')
  expect(ayar?.overrideColorScheme).toBe('dark')
  expect(yazim).toBe(0)
})

test('kapat: kalıcı olarak kapatır ve temayı temizler', async ($, on) => {
  const veri = depo(on)
  const kayit: string[] = []
  dunya(on, kayit)
  await baslat($)
  const sonuc = await $.command.run(invoke('yorunge', 'kapat'))
  expect(sonuc.text).toContain('kapandı')
  expect(veri.get('tema')).toBe('yok')
  expect(kayit).toEqual(['tema:yorunge', 'temizlendi'])
})

test('aç: Yörünge kurulur, kapalı bayrağı ve bu projenin iddiası silinir; başka eklentiye komut gönderilmez', async ($, on) => {
  const veri = depo(on, { off: true, iddia: ['p:/proje', 'p:/baska', 's:oturum-1'] })
  const kayit: string[] = []
  dunya(on, kayit)
  on('command.run', (_, e) => { kayit.push(e.command + ' ' + e.args); return {} })
  const sonuc = await $.command.run(invoke('yorunge', 'aç'))
  expect(kayit).toEqual(['tema:yorunge'])
  // Anthropic'in seçimi silinmez, kullanıcıya nasıl sileceği söylenir
  expect(sonuc.text).toContain('/custom-theme off')
  expect(veri.has('off')).toBe(false)
  expect(veri.get('iddia')).toEqual(['p:/baska'])
})

test('açılışta Yörünge kendi temasını kurar; kapalıysa kurmaz', async ($, on) => {
  const veri = depo(on)
  const kayit: string[] = []
  dunya(on, kayit)
  await baslat($)
  expect(kayit).toEqual(['tema:yorunge'])
  veri.set('off', true)
  await baslat($)
  expect(kayit).toEqual(['tema:yorunge'])
})

test('Anthropic bu proje ya da oturum için sahne seçtiyse açılışta Yörünge kurmaz', async ($, on) => {
  const veri = depo(on, { iddia: ['p:/proje'] })
  const kayit: string[] = []
  dunya(on, kayit)
  await baslat($)
  expect(kayit).toEqual([])
  veri.set('iddia', ['p:/baska-proje', 's:oturum-1'])
  await baslat($)
  expect(kayit).toEqual([])
  veri.set('iddia', ['p:/baska-proje'])
  await baslat($)
  expect(kayit).toEqual(['tema:yorunge'])
})

test('/custom-theme komutu iddiayı kaydeder: ad ekler, off siler, oturum eki oturumu ayırır', async ($, on) => {
  const veri = depo(on)
  const kayit: string[] = []
  dunya(on, kayit)
  on('command.run', { command: 'custom-theme' }, (_, e) => ({ text: e.args.startsWith('yok') ? 'No theme named yok' : 'ok' }))
  await baslat($)
  await $.command.run(invoke('custom-theme', 'night-reef'))
  expect(veri.get('iddia')).toEqual(['p:/proje'])
  await $.command.run(invoke('custom-theme', 'koi-pond session'))
  expect(veri.get('iddia')).toEqual(['p:/proje', 's:oturum-1'])
  // liste, boş çağrı, bilinmeyen ad ve eklentinin kendi çağrısı kaydı değiştirmez
  for (const [args, kind] of [['list', 'composer'], ['', 'composer'], ['yok-ad', 'composer'], ['off', 'plugin']] as const) {
    await $.command.run(invoke('custom-theme', args, kind))
  }
  expect(veri.get('iddia')).toEqual(['p:/proje', 's:oturum-1'])
  await $.command.run(invoke('custom-theme', 'off session'))
  expect(veri.get('iddia')).toEqual(['p:/proje'])
  await $.command.run(invoke('custom-theme', 'off'))
  expect(veri.get('iddia')).toEqual([])
})

test('iddia listesi sınırlıdır: en eskisi düşer', async ($, on) => {
  const eski = Array.from({ length: 200 }, (_, i) => 'p:/eski' + i)
  const veri = depo(on, { iddia: eski })
  dunya(on, [])
  on('command.run', { command: 'custom-theme' }, () => ({ text: 'ok' }))
  await $.command.run(invoke('custom-theme', 'night-reef'))
  const liste = veri.get('iddia') as string[]
  expect(liste.length).toBe(200)
  expect(liste.at(-1)).toBe('p:/proje')
  expect(liste[0]).toBe('p:/eski1')
})

test('rainy-window açılınca Yörünge varsayılanlıktan çıkar, kapanınca geri döner', async ($, on) => {
  const veri = depo(on)
  const kayit: string[] = []
  dunya(on, kayit)
  on('command.run', { command: 'rainy-window' }, () => ({ text: 'ok' }))
  await $.command.run(invoke('rainy-window', 'on'))
  expect(veri.get('tema')).toBe('yok')
  await $.command.run(invoke('rainy-window', 'off'))
  expect(veri.get('tema')).toBe('yorunge')
  expect(kayit).toEqual(['tema:yorunge'])
  // eklentinin kendi (komutla verilmiş) çağrısı Yörünge'nin durumunu değiştirmez
  await $.command.run(invoke('rainy-window', 'on', 'plugin'))
  expect(veri.get('tema')).toBe('yorunge')
})

test('arka plan masaüstü ve mobilde geçerli SVG elemanı verir', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    const drawn = await $.ui.mount({
      plugin: 'yorunge-tema', component: 'Backdrop', surface,
      viewport: { columns: surface === 'mobile' ? 40 : 120, rows: 30 },
      props: { plugin: 'yorunge-tema', scene: 'yorunge', glass: false },
    })
    const tree = JSON.stringify(await drawn.drawn())
    expect(tree).toContain('<svg')
    expect(tree).toContain('piksel yengeçler')
  }
})

// ——— Sahne: yalnız izinli SVG öğeleri, animasyon bütçesi, hareketsiz kopya ———

import { KONTROL_MS, SAKIN_MS } from '../hooks/hareket'
import { sceneSvg } from '../hooks/sahne'

const sayi = (metin: string, desen: RegExp) => (metin.match(desen) ?? []).length

test('sahne yalnız izinli SVG öğelerini kullanır, betik ve dış kaynak yok', () => {
  const izinli = new Set(['svg', 'defs', 'radialGradient', 'stop', 'rect', 'circle', 'ellipse', 'polygon', 'path', 'g', 'animate', 'animateMotion', 'animateTransform'])
  for (const kopya of [sceneSvg(), sceneSvg(true)]) {
    const kullanilan = new Set([...kopya.matchAll(/<([a-zA-Z]+)[\s>/]/g)].map(m => m[1] as string))
    expect([...kullanilan].filter(ad => !izinli.has(ad))).toEqual([])
    expect(kopya.replace('xmlns="http://www.w3.org/2000/svg"', '')).not.toMatch(/https?:|<script|href=|\bon[a-z]+=/i)
  }
})

test('canlı sahne animasyon bütçesini aşmaz, hareketsiz kopya hiç SMIL içermez', () => {
  const canli = sceneSvg()
  const sakin = sceneSvg(true)
  // 6 yörünge nesnesi x 3 + 6 bacak + 1 göz kırpma + 6 yıldız kümesi + güneş (2 dönüş + 1 hale) + kayan yıldız 2 = 36
  expect(sayi(canli, /<animate/g)).toBeLessThanOrEqual(36)
  expect(sayi(canli, /<animateMotion/g)).toBe(6)
  expect(sayi(canli, /<circle[^>]*r="[\d.]+" fill="#F3E8D6"/g)).toBe(90)
  expect(sayi(sakin, /<animate/g)).toBe(0)
  expect(sayi(sakin, /<circle[^>]*r="[\d.]+" fill="#F3E8D6"/g)).toBe(90)
  // Svg kaynağı en çok 131072 karakter; iki kopya da bunun çok altında
  expect(canli.length).toBeLessThan(60_000)
  expect(sakin.length).toBeLessThan(40_000)
  // iki kopya bellekte bir kez kurulur (aynı dize)
  expect(sceneSvg()).toBe(canli)
  expect(sceneSvg(true)).toBe(sakin)
})

test('yengeçler dik durur: halkanın eğimi gövdede tersine döndürülür', () => {
  expect(sayi(sceneSvg(), /<g transform="rotate\(14\)">/g)).toBe(6)
  expect(sayi(sceneSvg(true), /<g transform="rotate\(14\)">/g)).toBeGreaterThanOrEqual(4)
})

test('hareketsiz kopyadaki yörünge noktası ilk karedeki yerle uyuşur', () => {
  // evresiz (phase 0) iç halkadaki yengeç sağ uçta (800 + 300), ön yarının başında: ölçek 1
  expect(sceneSvg(true)).toContain('translate(1100 450) scale(1)')
})

test('iç halkadaki nesne güneşin arkasından geçerken görünmez olur, dış halkalarda hiç gizlenmez', () => {
  const canli = sceneSvg()
  const opaklar = [...canli.matchAll(/<animate attributeName="opacity" values="([^"]+)" keyTimes/g)].map(m => (m[1] as string).split(';').map(Number)).filter(v => v.length > 10)
  expect(opaklar.length).toBe(6)
  const gizli = opaklar.map(v => v.filter(x => x === 0).length)
  // yengeç ve parıltı iç halkada (ilk ve dördüncü), öbürleri hiç gizlenmez
  expect(gizli.filter(n => n > 0).length).toBe(2)
  expect(gizli[0]).toBeGreaterThan(0)
  expect(gizli[3]).toBeGreaterThan(0)
  expect(Math.min(...opaklar.flat())).toBe(0)
})

test('"hareketi azalt" açıkken Backdrop hareketsiz kopyayı, kapalıyken canlıyı çizer', async ($, on) => {
  let azalt: unknown = true
  on('settings.read', () => ({ value: { prefersReducedMotion: azalt } }))
  const cizim = async () => {
    const drawn = await $.ui.mount({
      plugin: 'yorunge-tema', component: 'Backdrop', surface: 'desktop',
      viewport: { columns: 120, rows: 30 },
      props: { plugin: 'yorunge-tema', scene: 'yorunge', glass: false },
    })
    return JSON.stringify(await drawn.drawn())
  }
  expect(sayi(await cizim(), /<animate/g)).toBe(0)
  azalt = false
  expect(sayi(await cizim(), /<animate/g)).toBeGreaterThan(10)
})

// Oturumu başlatır (boş pencere denetimi zamanlayıcısı kurulur), Backdrop'ı açar; kurulan sahne adlarını kaydeder.
async function boslukKur($: Engine, on: On) {
  depo(on)
  const saat = mock.clock(on)
  const sahneler: string[] = []
  dunya(on, sahneler)
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  await baslat($)
  await saat.settle()
  const cizim = await $.ui.mount({
    plugin: 'yorunge-tema', component: 'Backdrop', surface: 'desktop',
    viewport: { columns: 120, rows: 30 },
    props: { plugin: 'yorunge-tema', scene: 'yorunge', glass: false },
  })
  const anim = async () => sayi(JSON.stringify(await cizim.drawn()), /<animate/g)

  return { saat, sahneler, anim }
}

test('boş pencerede sahne hareketsiz çizilir, turla canlıya döner; tema hiç yeniden kurulmaz', { timeoutMs: 60_000 }, async ($, on) => {
  const { saat, sahneler, anim } = await boslukKur($, on)
  expect(sahneler).toEqual(['tema:yorunge'])
  expect(await anim()).toBeGreaterThan(10)

  // eşikten önce canlı
  await saat.advance(SAKIN_MS - 2 * KONTROL_MS)
  expect(await anim()).toBeGreaterThan(10)
  // eşik aşılınca hareketsiz kopya
  await saat.advance(4 * KONTROL_MS)
  expect(await anim()).toBe(0)
  // uzun sessizlik: hâlâ hareketsiz, tema yine kurulmadı
  await saat.advance(10 * KONTROL_MS)
  expect(await anim()).toBe(0)

  // bir tur başlayınca canlıya döner
  await $.turn.start({ text: 'merhaba', turnId: 't1' })
  await saat.settle()
  expect(await anim()).toBeGreaterThan(10)

  // etkinlik sayacı sıfırlanır: yeniden eşik kadar sessizlik gerekir
  await saat.advance(SAKIN_MS - 3 * KONTROL_MS)
  expect(await anim()).toBeGreaterThan(10)
  await saat.advance(5 * KONTROL_MS)
  expect(await anim()).toBe(0)

  // boş pencere denetimi temayı ne kurdu ne temizledi: yalnız açılıştaki tek theme.set
  expect(sahneler).toEqual(['tema:yorunge'])
})

test('etkin pencerede (aralıklı istem/tur) hareketsiz kopyaya hiç geçmez', { timeoutMs: 60_000 }, async ($, on) => {
  const { saat, anim } = await boslukKur($, on)
  for (let i = 0; i < 12; i++) {
    await saat.advance(10 * KONTROL_MS)
    await $.turn.start({ text: 'x', turnId: 'a' + i })
    expect(await anim()).toBeGreaterThan(10)
  }
})

test('kapatılmış tema boş pencere denetimiyle geri gelmez', { timeoutMs: 60_000 }, async ($, on) => {
  const { saat, sahneler } = await boslukKur($, on)
  await $.command.run(invoke('yorunge', 'kapat'))
  await saat.advance(KONTROL_MS)
  expect(sahneler.at(-1)).toBe('temizlendi')
  await saat.advance(SAKIN_MS + 5 * KONTROL_MS)
  await $.turn.start({ text: 'x', turnId: 'k1' })
  await saat.advance(SAKIN_MS + 5 * KONTROL_MS)
  expect(sahneler.filter(s => s !== 'temizlendi')).toEqual(['tema:yorunge'])
})

// ——— Seçim, sohbet sessizliği, kenarlık ve renk sınamaları ———

import { renkler } from '../hooks/palet'
import { makeColors } from '../hooks/make-colors.js'

const KOMUTLAR = ['yorunge'] as const
const PALETLER = [renkler]

/**
 * Bellekte kayıt ve sahte uygulama. `cagrilan`: modun `$.command.run` ile kendi başına çalıştırdığı her komut.
 * Motor böyle bir çağrıyı "kişi yazmış gibi" sohbete düşürür; bu yüzden liste HEP boş kalmalıdır.
 */
function ortam(on: On, ilk: Record<string, unknown> = {}) {
  const veri = new Map<string, unknown>(Object.entries(ilk))
  const olay: string[] = []
  const temalar: ThemeSetArgs[] = []
  const cagrilan: string[] = []
  on('store.get', (_, e) => ({ value: veri.get(e.key) }))
  on('store.set', (_, e) => { veri.set(e.key, e.value); return { value: undefined } })
  on('store.delete', (_, e) => { veri.delete(e.key); return { value: undefined } })
  on('session.cwd', () => ({ value: '/proje' }))
  on('session.id', () => ({ value: 'oturum-1' }))
  on('session.start', () => ({ cwd: '.' }))
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('ui.toast', () => ({ value: undefined }))
  on('theme.set', (_, e) => {
    temalar.push(e)
    olay.push(String(e.colors?.label))
    return { value: { isDrawn: true, requestId: 't' + temalar.length } }
  })
  on('theme.clear', () => { olay.push('varsayılan'); return { value: { isDrawn: false, reason: 'test' } } })
  on('command.run', (_, e) => { cagrilan.push(`/${e.command} ${e.args}`); return {} })
  return { veri, olay, temalar, cagrilan }
}
const yaz = (command: string, args = ''): CommandRunInput => ({
  command, args, origin: { kind: 'composer' }, presentation: { columns: 80, isFullscreen: false },
})
const acilis = { cwd: '.', surface: null, isInteractive: false }

test('bir tema komutu sohbete başka komut düşürmez: mod hiçbir argümanda kendi başına komut çalıştırmaz', async ($, on) => {
  const saat = mock.clock(on)
  const { cagrilan } = ortam(on, { iddia: ['p:/proje', 'r:rainy-window'] })
  await $.session.start(acilis)
  for (const k of KOMUTLAR) {
    for (const arg of ['', 'aç', 'oturum', 'açık', 'canlı', 'koyu', 'dengeli', 'kapat', 'saçma']) {
      await $.command.run(yaz(k, arg))
      await saat.advance(5_000)
    }
  }
  expect(cagrilan).toEqual([])
})

test('komutsuz yazılan tema komutu açar, tek satır yanıt verir ve seçimi saklar', async ($, on) => {
  const { veri, olay } = ortam(on, { tema: 'yok' })
  for (const k of KOMUTLAR) {
    const sonuc = await $.command.run(yaz(k))
    expect(sonuc.exitCode ?? 0).toBe(0)
    expect(sonuc.text).toContain('teması açık.')
    expect((sonuc.text ?? '').split('\n')).toHaveLength(1)
    expect(veri.get('tema')).toBe(k)
  }
  expect(olay).toHaveLength(KOMUTLAR.length)
})

test('kapat Claude\'un kendi görünümünü geri getirir; ikinci kez yazınca ekrana dokunmaz', async ($, on) => {
  const { veri, olay } = ortam(on)
  await $.session.start(acilis)
  await $.command.run(yaz('yorunge', 'kapat'))
  expect(olay).toEqual(['Yörünge', 'varsayılan'])
  expect(veri.get('tema')).toBe('yok')
  await $.command.run(yaz('yorunge', 'kapat'))
  await $.session.start(acilis)
  expect(olay).toEqual(['Yörünge', 'varsayılan'])
})

test('ekranda başka bir eklentinin teması varken kapat onu silmez, yalnız kendi seçimini kapatır', async ($, on) => {
  mock.clock(on)
  // Anthropic bu klasör için sahne seçmiş: bizimki açılışta kurulmaz, ekrandaki onundur
  const { veri, olay } = ortam(on, { iddia: ['p:/proje'] })
  await $.session.start(acilis)
  const sonuc = await $.command.run(yaz('yorunge', 'kapat'))
  expect(sonuc.text).toContain('dokunulmadı')
  expect(veri.get('tema')).toBe('yok')
  expect(olay).toEqual([])
})

test('0.3.x kaydı okunur: `off` bayrağı kapalı sayılır, /yorunge onu siler', async ($, on) => {
  const { veri, olay } = ortam(on, { off: true })
  await $.session.start(acilis)
  expect(olay).toEqual([])
  await $.command.run(yaz('yorunge'))
  expect(veri.has('off')).toBe(false)
  expect(olay).toEqual(['Yörünge'])
})

test('görünüm ve sahne kademesi saklanır, hemen uygulanır, sonraki oturumda sürer; ekranda değilken yalnız saklanır', async ($, on) => {
  const { veri, temalar } = ortam(on)
  const cam = () => {
    const b = temalar.at(-1)?.backdrop
    return b && 'glass' in b && b.glass ? (b.glass.opacity ?? 0) : 0
  }
  for (const k of KOMUTLAR) {
    await $.command.run(yaz(k))
    await $.command.run(yaz(k, 'açık'))
    expect(temalar.at(-1)?.overrideColorScheme).toBe('light')
    await $.command.run(yaz(k, 'koyu'))
    expect(temalar.at(-1)?.overrideColorScheme).toBe('dark')
    await $.command.run(yaz(k, 'otomatik'))
    expect(temalar.at(-1)?.overrideColorScheme).toBe(undefined)
    await $.command.run(yaz(k, 'canlı'))
    const canli = cam()
    await $.command.run(yaz(k, 'sakin'))
    expect(cam()).toBeGreaterThan(canli)
    const once = cam()
    await $.session.start(acilis)
    expect(cam()).toBe(once)
    await $.command.run(yaz(k, 'kapat'))
    const sayi = temalar.length
    await $.command.run(yaz(k, 'canlı'))
    expect(temalar).toHaveLength(sayi)
    expect(veri.get('kademe:' + k)).toBe('canli')
  }
})

const kanal = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const isik = (c: number[]) =>
  c.map(x => x / 255).map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((t, x, i) => t + x * ([0.2126, 0.7152, 0.0722][i] as number), 0)
/** İnce kenarlığın zemine göre kontrastı: uygulama çizgiyi en koyu/açık griden %10 opaklıkla boyar. */
function cizgi(girdi: Record<string, string>, koyu: boolean) {
  const zemin = kanal(girdi[koyu ? 'gray-900' : 'gray-20'] as string)
  const murekkep = kanal(girdi[koyu ? 'gray-0' : 'gray-900'] as string)
  const [a, b] = [isik(zemin.map((x, i) => x + ((murekkep[i] as number) - x) * 0.1)), isik(zemin)].sort((x, y) => y - x) as [number, number]
  return (a + 0.05) / (b + 0.05)
}

test('kenarlıklar Claude\'un varsayılanı kadar siliktir: yüksek kontrast kipi istenmez', () => {
  const claude = makeColors({ label: 'Claude', roles: { accent: '#2a78d6' } }).theme.inputs as Record<'light' | 'dark', Record<string, string>>
  for (const renkler of PALETLER) {
    for (const g of ['koyu', 'acik', 'otomatik'] as const) expect(renkler(g).theme.contrast).toBe(undefined)
    const girdi = renkler('otomatik').theme.inputs as Record<'light' | 'dark', Record<string, string>>
    for (const kip of ['dark', 'light'] as const) {
      expect(Math.abs(cizgi(girdi[kip], kip === 'dark') - cizgi(claude[kip], kip === 'dark'))).toBeLessThan(0.06)
    }
  }
})

test('metin, düğme, uyarı, diff ve seçim renkleri uygulamanın denetiminden sorunsuz geçer', () => {
  for (const renkler of PALETLER) {
    for (const g of ['koyu', 'acik', 'otomatik'] as const) {
      // Yalnız çizgi, anahtar ve kaydırıcı satırları kalabilir: onlar bilerek varsayılan kadar silik.
      expect(renkler(g).problems.filter(p => !/^(border|switch|slider)/.test(p))).toEqual([])
    }
  }
})

test('üç görünümün sahnesi aynı çizimdir; otomatik görünüm rengini uygulamanın açık/koyu ayarından alır', async $ => {
  const [koyu, acik, oto] = (['koyu', 'acik', 'otomatik'] as const).map(g => sceneSvg(false, g)) as [string, string, string]
  const iskelet = (s: string) => s.replace(/<style>.*?<\/style>/, '').replace(/ (?:fill|stroke|stop-color)="#[0-9A-F]{6}"| class="[^"]*"/gi, '')
  expect(iskelet(acik)).toBe(iskelet(koyu))
  expect(iskelet(oto)).toBe(iskelet(koyu))
  expect(oto).toContain('prefers-color-scheme: dark')
  expect(koyu + acik).not.toContain('<style')
  for (const scene of ['yorunge', 'yorunge-acik', 'yorunge-otomatik']) {
    const drawn = await $.ui.mount({
      plugin: 'yorunge-tema', component: 'Backdrop', surface: 'desktop', viewport: { columns: 120, rows: 30 },
      props: { plugin: 'yorunge-tema', scene, glass: false },
    })
    expect(JSON.stringify(await drawn.drawn())).toContain('<svg')
  }
})
