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
  const sonuc = await $.command.run(invoke('yorunge', 'kapat'))
  expect(sonuc.text).toContain('kapandı')
  expect(veri.get('off')).toBe(true)
  expect(kayit).toEqual(['temizlendi'])
})

test('aç: önce rainy-window ve Anthropic seçimi temizlenir, sonra Yörünge kurulur; kapalı bayrağı ve proje iddiası silinir', async ($, on) => {
  const veri = depo(on, { off: true, iddia: ['p:/proje', 'p:/baska', 's:oturum-1'] })
  const saat = mock.clock(on)
  const kayit: string[] = []
  dunya(on, kayit)
  on('command.run', { command: 'rainy-window' }, (_, e) => { kayit.push('rainy-window ' + e.args); return {} })
  on('command.run', { command: 'custom-theme' }, (_, e) => { kayit.push('custom-theme ' + e.args); return { text: 'ok' } })
  await $.command.run(invoke('yorunge', 'aç'))
  await saat.advance(1)
  expect(kayit).toEqual(['rainy-window off', 'custom-theme off', 'tema:yorunge'])
  expect(veri.has('off')).toBe(false)
  // yalnız bu klasörün iddiası gider; başka klasör ve oturum iddiası kalır
  expect(veri.get('iddia')).toEqual(['p:/baska', 's:oturum-1'])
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
  expect(veri.get('off')).toBe(true)
  await $.command.run(invoke('rainy-window', 'off'))
  expect(veri.has('off')).toBe(false)
  expect(kayit).toEqual(['tema:yorunge'])
  // eklentinin kendi (komutla verilmiş) çağrısı Yörünge'nin durumunu değiştirmez
  await $.command.run(invoke('rainy-window', 'on', 'plugin'))
  expect(veri.has('off')).toBe(false)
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
  // 6 yörünge nesnesi x 3 + 6 bacak + 1 göz kırpma + 6 yıldız kümesi + güneş (2 dönüş + 1 hale) = 34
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
