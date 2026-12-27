// Yörünge: koyu bir gökte ortada parlayan düzenli bir güneş; çevresinde eğik üç yörünge
// halkası; halkalarda dönen piksel yengeçler ve parıldayan yıldızlar.
//
// Masaüstü uygulaması arka planı ancak kendi denetiminden geçerse oynatır: kısa
// bir SVG öğe listesi, betik yok, dışarıdan yükleme yok. Bu yüzden her hareket
// SMIL ile (animateMotion, animateTransform, animate) çizilir ve kullanılan
// öğeler yalnız rect, circle, ellipse, polygon, path, g ve gradyanlardır.
//
// Sahne 1600x900'lük bir kutuya çizilir ve `slice` ile her pencereyi doldurur.
// Merkez her zaman pencerenin ortasındadır.
//
// Güneş de yengeç de özgün çizimdir (düzenli 24 ışınlı güneş; gözleri sapta, kıskaçlı, altı bacaklı yengeç).

import type { Gorunum } from './cekirdek'

const W = 1600
const H = 900
const CX = W / 2
const CY = H / 2
const TILT = -14 // halkaların eğimi (derece); yengeçler bu eğimi tersine döndürülerek dik durur

// Küçük bir deterministik sayı üreteci: yıldızlar her açılışta aynı yerde durur.
function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

// ——— Renkler: gece ve gün doğumu. İki palet aynı çizimi boyar ———
// Güneş, arkasında yazı okunabilsin diye bilerek kısık tutulur: cam örtünün altında bile metin sınırın üstünde kalır.
const GECE = {
  gok1: '#2A1A14', gok2: '#17110E', gok3: '#0A0807', hale1: '#B85F38', hale2: '#8A4229',
  disk1: '#C98A5E', disk2: '#AD6440', disk3: '#87432B', cember: '#D9A77E', uzunIsin: '#A35A3A', kisaIsin: '#7F402B',
  govde: '#C9694B', omuz: '#DD8461', golge: '#A4503A', goz: '#F3E8D6', bebek: '#1B1411', ifade: '#F3E8D6',
  camSiyah: '#26262B', camIsik: '#E8E8EE', yildiz: '#F3E8D6', halka: '#F0DCC4',
  parilti1: '#FFE2BD', parilti2: '#F0DCC4', parilti3: '#F6C96E',
  gezegen1: '#6E5A78', gezegen1a: '#8A7192', gezegenHalka: '#B79A7C', gezegen2: '#8C7F72', gezegen2a: '#6B6058', takim: '#F6E6CC',
} as const
type Ad = keyof typeof GECE
const GUNDOGUMU: Record<Ad, string> = {
  gok1: '#FFF3DF', gok2: '#FBEBD6', gok3: '#F1DCC6', hale1: '#FFC98F', hale2: '#FFDDB5',
  disk1: '#FFF0CF', disk2: '#FBD095', disk3: '#F3B277', cember: '#FFF8E8', uzunIsin: '#F5BE8A', kisaIsin: '#F9D3A8',
  govde: '#CB6A4B', omuz: '#DE8767', golge: '#A9543A', goz: '#FFFDF8', bebek: '#2A1C14', ifade: '#5A2A1A',
  camSiyah: '#3A3438', camIsik: '#FFFFFF', yildiz: '#D9A05F', halka: '#A8693F',
  parilti1: '#E9A24C', parilti2: '#DE8E5E', parilti3: '#E8B03E',
  gezegen1: '#D9B7D3', gezegen1a: '#C79FC2', gezegenHalka: '#D9A878', gezegen2: '#E3CFB8', gezegen2a: '#D2B99E', takim: '#C98A4C',
}
let GORUNUM: Gorunum = 'koyu'

/** Bir rengi öznitelik olarak yazar; `otomatik` görünümde sınıf adı yazar, rengi `<style>` verir. */
function rk(ad: Ad, oznitelik: 'fill' | 'stroke' | 'stop-color' = 'fill'): string {
  if (GORUNUM === 'otomatik') return `class="${oznitelik.charAt(0) + oznitelik.charAt(2)}-${ad}"`
  return `${oznitelik}="${(GORUNUM === 'acik' ? GUNDOGUMU : GECE)[ad]}"`
}

/** `otomatik`: uygulamanın açık/koyu ayarı değişince sahne yeniden kurulmadan renk değiştirir. */
function stil(): string {
  const kurallar = (p: Record<Ad, string>) =>
    (Object.keys(GECE) as Ad[])
      .map(ad => (['fill', 'stroke', 'stop-color'] as const).map(o => `.${o.charAt(0) + o.charAt(2)}-${ad}{${o}:${p[ad]}}`).join(''))
      .join('')
  return `<style>${kurallar(GUNDOGUMU)}@media (prefers-color-scheme: dark){${kurallar(GECE)}}</style>`
}

const f = (n: number) => String(Math.round(n * 10) / 10)
const f3 = (n: number) => String(Math.round(n * 1000) / 1000)

// ——— Piksel yengeç: 16x9'luk ızgara ———
// e göz (yüze göre çizilir), s göz sapı, l açık omuz, # gövde ve kıskaç, d gölge, g bacak.
const CRAB = [
  '#.#..e....e..#.#',
  '###..s....s..###',
  '.##.llllllll.##.',
  '..############..',
  '...##########...',
  '...##########...',
  '...dddddddddd...',
  '.g.g.g....g.g.g.',
  'g.g.g......g.g.g',
] as const
const PX = 4
const PIKSEL: Record<string, Ad> = { '#': 'govde', s: 'govde', l: 'omuz', d: 'golge', g: 'golge' }
const EYE_COLS = [5, 10] as const

// Hareketsiz kopya (kaynak koruma): aynı sahne, SMIL'siz, ilk karede donmuş. Pencere boştayken ya da kullanıcı
// "hareketi azalt" dediğinde çizilir (hooks/hareket.ts); hareketli kopya her karede pencereyi baştan boyar.
let STILL = false

function crab(face: 'normal' | 'happy' | 'shades', evre: number): string {
  const w = CRAB[0].length * PX
  const h = CRAB.length * PX
  const X = (c: number) => c * PX - w / 2
  const ey = -h / 2
  // Bir satırın [from, to) sütunları: aynı renkli ardışık pikseller tek dikdörtgen olur.
  const row = (r: number, from: number, to: number) => {
    const line = CRAB[r] as string
    let o = ''
    let c = from
    while (c < to) {
      const k = line.charAt(c)
      if (k === '.' || k === 'e') {
        c++
        continue
      }
      let end = c + 1
      while (end < to && line.charAt(end) === k) end++
      o += `<rect x="${f(X(c))}" y="${f(r * PX - h / 2)}" width="${(end - c) * PX + 0.5}" height="${PX + 0.5}" ${rk(PIKSEL[k] as Ad)}/>`
      c = end
    }
    return o
  }
  const rows = (a: number, b: number, from: number, to: number) => Array.from({ length: b - a }, (_, i) => row(a + i, from, to)).join('')
  // Bacaklar iki grup: sol ve sağ, yarım piksel karşılıklı oynar (yan yürüyüş).
  const leg = (from: number, to: number, values: string, delay: number) =>
    '<g>' +
    (STILL ? '' : `<animateTransform attributeName="transform" type="translate" values="${values}" calcMode="discrete" dur=".7s" begin="${f(-delay)}s" repeatCount="indefinite"/>`) +
    rows(7, 9, from, to) +
    '</g>'

  let o = rows(0, 7, 0, 16) + leg(0, 8, '-1.6 0;1.6 0', evre) + leg(8, 16, '1.6 0;-1.6 0', evre)

  const eye = (c: number) => `<rect x="${f(X(c))}" y="${f(ey)}" width="${PX}" height="${PX}" ${rk('goz')}/>`
  if (face === 'normal') {
    for (const c of EYE_COLS) {
      o += eye(c) + `<rect x="${f(X(c) + PX * 0.3)}" y="${f(ey + PX * 0.35)}" width="${f(PX * 0.5)}" height="${f(PX * 0.55)}" ${rk('bebek')}/>`
    }
    if (!STILL) {
      // Göz kırpma: 7 sn'de bir, gözler bir an sap rengine döner (tek animasyon).
      o +=
        '<g opacity="0">' +
        `<animate attributeName="opacity" values="0;1;0" keyTimes="0;.94;.97" calcMode="discrete" dur="7s" begin="${f(-evre)}s" repeatCount="indefinite"/>` +
        EYE_COLS.map(c => `<rect x="${f(X(c))}" y="${f(ey)}" width="${PX}" height="${PX}" ${rk('govde')}/>`).join('') +
        '</g>'
    }
  } else if (face === 'happy') {
    // > < : krem renkli, gökyüzüne karşı okunur
    const chev = (x: number, dir: 1 | -1) =>
      `<path d="M${f(x)} ${f(ey)}L${f(x + dir * PX * 0.9)} ${f(ey + PX * 0.5)}L${f(x)} ${f(ey + PX)}" fill="none" ${rk('ifade', 'stroke')} stroke-width="1.7" stroke-linecap="square"/>`
    o += chev(X(5) + PX * 0.05, 1) + chev(X(10) + PX * 0.95, -1)
  } else {
    // piksel güneş gözlüğü: iki camı bir köprü bağlar, camlarda birer ışık noktası
    const lens = (c: number) =>
      `<rect x="${f(X(c) - PX * 0.35)}" y="${f(ey - PX * 0.1)}" width="${f(PX * 1.7)}" height="${f(PX * 1.1)}" ${rk('camSiyah')}/>` +
      `<rect x="${f(X(c) - PX * 0.15)}" y="${f(ey + PX * 0.05)}" width="${f(PX * 0.4)}" height="${f(PX * 0.3)}" ${rk('camIsik')}/>`
    // Altın çerçeve: koyu camlar gece göğünde kaybolmasın.
    const cerceve = (c: number) =>
      `<rect x="${f(X(c) - PX * 0.6)}" y="${f(ey - PX * 0.35)}" width="${f(PX * 2.2)}" height="${f(PX * 1.6)}" ${rk('parilti3')}/>`
    o += cerceve(5) + cerceve(10) + lens(5) + lens(10) + `<rect x="${f(X(5) + PX * 1.6)}" y="${f(ey + PX * 0.2)}" width="${f(PX * 2.8)}" height="${f(PX * 0.4)}" ${rk('parilti3')}/>`
  }
  return o
}

// ——— Halkalar ve yörüngedeki nesneler ———

// Halka yolu: merkez (CX, CY), yarıçaplar rx, ry; sağdan başlar. Saat yönünde (alt yarıdan) ya da tersi.
const ellipsePath = (rx: number, ry: number, ters: boolean) => {
  const sweep = ters ? 0 : 1
  return `M${f(CX + rx)} ${f(CY)}A${rx} ${ry} 0 1 ${sweep} ${f(CX - rx)} ${f(CY)}A${rx} ${ry} 0 1 ${sweep} ${f(CX + rx)} ${f(CY)}Z`
}

// animateMotion yol uzunluğuna göre sabit hızda gider (paced): bu yüzden elipsin yay uzunluğu örneklenir.
// frac 0 sağ uç; 0,25 alt (ön); 0,5 sol uç; 0,75 üst (arka). Hem hareketsiz kopya hem de animasyonun anahtar
// kareleri bu işlevden çıkar, ikisi hep aynı yeri gösterir.
function ellipsePoint(rx: number, ry: number, frac: number): [number, number] {
  const N = 360
  const pts: [number, number][] = []
  const cum: number[] = [0]
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2
    pts.push([rx * Math.cos(a), ry * Math.sin(a)])
    if (i > 0) {
      const p = pts[i - 1] as [number, number]
      const q = pts[i] as [number, number]
      cum.push((cum[i - 1] as number) + Math.hypot(q[0] - p[0], q[1] - p[1]))
    }
  }
  const goal = (((frac % 1) + 1) % 1) * (cum[N] as number)
  let i = 1
  while (i < N && (cum[i] as number) < goal) i++
  const span = (cum[i] as number) - (cum[i - 1] as number) || 1
  const k = (goal - (cum[i - 1] as number)) / span
  const p = pts[i - 1] as [number, number]
  const q = pts[i] as [number, number]

  return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]
}

// Derinlik: önde (halkanın alt yarısı) büyük, arkada küçük. Nesneler hep opaktır: saydam olunca
// halka çizgisi gövdenin içinden görünüyordu. Ölçek beş basamaklıdır
// (sürekli ölçek piksel kenarlarını titretir). Güneşin önünden geçemeyen arka yarıda nesne güneşin
// yakınında tamamen kaybolur: güneşin arkasından geçiyor gibi görünür.
const SEVIYE = [0.8, 0.9, 1, 1.1, 1.2]
const yakin = (v: number) => SEVIYE.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a))

type Durum = { x: number; y: number; s: number; o: number }

function durum(rx: number, ry: number, ters: boolean, t: number, gizle: number): Durum {
  const [x, y0] = ellipsePoint(rx, ry, t)
  const y = ters ? -y0 : y0
  const d = y / ry
  const gizli = gizle > 0 && y < 0 && Math.hypot(x, y) < gizle

  return { x, y, s: yakin(1 + 0.2 * d), o: gizli ? 0 : 1 }
}

const ORNEK = 36 // bir turdaki anahtar kare sayısı

/** Yolda dönen bir nesne. `gizle`: güneşin bu yarıçapı içinde (arka yarıda) görünmez. */
function orbiter(body: string, rx: number, ry: number, dur: number, phase: number, ters = false, gizle = 0): string {
  // Yengeç gövdesi halkaların eğimini tersine döndürülür: piksel ızgarası dik kalır.
  const dik = `<g transform="rotate(${-TILT})">${body}</g>`
  if (STILL) {
    const p = durum(rx, ry, ters, (((phase / dur) % 1) + 1) % 1, gizle)
    if (p.o === 0) return ''

    return `<g transform="translate(${f(CX + p.x)} ${f(CY + p.y)}) scale(${p.s})" opacity="${p.o}">${dik}</g>`
  }
  const kareler = Array.from({ length: ORNEK + 1 }, (_, i) => durum(rx, ry, ters, i / ORNEK, gizle))
  const keyTimes = kareler.map((_, i) => f3(i / ORNEK)).join(';')
  const begin = `${-phase}s`
  return (
    '<g>' +
    `<animateMotion path="${ellipsePath(rx, ry, ters)}" dur="${dur}s" begin="${begin}" repeatCount="indefinite"/>` +
    '<g>' +
    `<animateTransform attributeName="transform" type="scale" values="${kareler.map(p => p.s).join(';')}" keyTimes="${keyTimes}" calcMode="discrete" dur="${dur}s" begin="${begin}" repeatCount="indefinite"/>` +
    `<animate attributeName="opacity" values="${kareler.map(p => p.o).join(';')}" keyTimes="${keyTimes}" dur="${dur}s" begin="${begin}" repeatCount="indefinite"/>` +
    dik +
    '</g></g>'
  )
}

// Dört köşeli parıltı.
const sparkle = (r: number, renk: Ad) =>
  `<polygon points="0,${-r} ${f(r * 0.22)},${f(-r * 0.22)} ${r},0 ${f(r * 0.22)},${f(r * 0.22)} 0,${r} ${f(-r * 0.22)},${f(r * 0.22)} ${-r},0 ${f(-r * 0.22)},${f(-r * 0.22)}" ${rk(renk)}/>`

// Yıldız sayısı ve kümeleri: 90 yıldız tek tek parıldamak yerine 6 kümede parıldar (6 animasyon, 90 değil);
// her küme kendi süresi ve evresiyle değişir, yıldızların yerleri ve parlaklıkları aynı kalır.
const STAR_COUNT = 90
const STAR_GROUPS = 6

function stars(): string {
  const r = rng(7)
  const groups: string[] = Array.from({ length: STAR_GROUPS }, () => '')
  let still = ''
  for (let i = 0; i < STAR_COUNT; i++) {
    const x = r() * W
    const y = r() * H
    const rad = 0.7 + r() * 1.5
    r() // süre (eski tek tek parıltı); aynı rastgele dizi için çekilir
    const lo = 0.15 + r() * 0.25
    const hi = 0.55 + r() * 0.4
    r() // evre
    const at = `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" ${rk('yildiz')}`
    if (STILL) still += `${at} opacity="${f((lo + hi) / 2)}"/>`
    else groups[i % STAR_GROUPS] += `${at} opacity="${f(hi)}"/>`
  }
  if (STILL) return still

  return groups
    .map((g, j) => `<g opacity=".45"><animate attributeName="opacity" values=".45;1;.45" dur="${f(3 + j * 0.8)}s" begin="${f(-j * 1.7)}s" repeatCount="indefinite"/>${g}</g>`)
    .join('')
}

/** Halkaların arka (üst) ya da ön (alt) yarısı: arka yarı güneşin arkasında kalır, ön yarı önünden geçer. */
function rings(on: boolean): string {
  const set: [number, number, string][] = [
    [300, 98, '.4'],
    [470, 156, '.32'],
    [650, 214, '.26'],
  ]
  const yaylar = set
    .map(([rx, ry, op]) => `<path d="M${CX - rx} ${CY}A${rx} ${ry} 0 0 ${on ? 0 : 1} ${CX + rx} ${CY}" fill="none" ${rk('halka', 'stroke')} stroke-opacity="${op}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="3 11"/>`)
    .join('')
  return `<g transform="rotate(${TILT} ${CX} ${CY})">${yaylar}</g>`
}

// ——— Uzak gökyüzü: merkeze göre karşılıklı iki gezegen, iki küçük takımyıldız, seyrek bir kayan yıldız ———
const UZAK_X = 556 // merkezden yatay uzaklık (900 yüksekliğe altın oran: 900 / 1,618)
const UZAK_Y = 278 // dikey uzaklık (450 / 1,618)

function uzakGok(): string {
  const [x1, y1, x2, y2] = [CX - UZAK_X, CY + UZAK_Y, CX + UZAK_X, CY - UZAK_Y]
  // Halkalı gezegen: arka yay, gövde ve bulut kuşakları, ön yay.
  const yay = (on: 0 | 1) => `<path d="M-46 0A46 13 0 0 ${on ? 0 : 1} 46 0" fill="none" ${rk('gezegenHalka', 'stroke')} stroke-width="4"/>`
  const halkali =
    `<g transform="translate(${f(x1)} ${f(y1)}) rotate(${TILT})">${yay(0)}<circle r="25" ${rk('gezegen1')}/>` +
    `<path d="M-23.5 -8.5Q0 -3 23.5 -8.5L25 0Q0 5.5 -25 0Z" ${rk('gezegen1a')}/><path d="M-22.6 10.5Q0 16 22.6 10.5L18 17.3Q0 21.5 -18 17.3Z" ${rk('gezegen1a')}/>${yay(1)}</g>`
  // Kraterli ay: gövde, gölge hilali, üç krater.
  const ay =
    `<g transform="translate(${f(x2)} ${f(y2)})"><circle r="25" ${rk('gezegen2')}/>` +
    `<path d="M10 -22.9A25 25 0 1 1 -17.7 17.7A27 27 0 0 0 10 -22.9Z" ${rk('gezegen2a')}/>` +
    `<circle cx="-9" cy="-8" r="5" ${rk('gezegen2a')}/><circle cx="3" cy="4" r="3.2" ${rk('gezegen2a')}/><circle cx="-13" cy="6" r="2.4" ${rk('gezegen2a')}/></g>`
  // Takımyıldızlar da merkeze göre karşılıklı: biri öbürünün yarım tur dönmüş hâli.
  const nokta = [[-96, 18], [-52, -10], [-8, 6], [34, -22], [78, -8]] as const
  const takim = (x: number, y: number, yon: 1 | -1) =>
    `<g transform="translate(${f(x)} ${f(y)}) scale(${yon})"><path d="M${nokta.map(p => p.join(' ')).join('L')}" fill="none" ${rk('halka', 'stroke')} stroke-opacity=".3" stroke-width="1.2"/>` +
    nokta.map(([x0, y0], i) => `<circle cx="${x0}" cy="${y0}" r="${i % 2 ? 3.2 : 2.4}" ${rk('takim')}/>`).join('') + '</g>'
  const takimlar = takim(x1, y2, 1) + takim(x2, y1, -1)
  if (STILL) return halkali + ay + takimlar
  // 18 saniyede bir, bir saniyeden kısa süren kayan yıldız.
  const kayan =
    `<g opacity="0"><animate attributeName="opacity" values="0;0;.9;0;0" keyTimes="0;.9;.915;.945;1" dur="18s" repeatCount="indefinite"/>` +
    `<animateTransform attributeName="transform" type="translate" values="0 0;0 0;190 74;190 74" keyTimes="0;.9;.945;1" dur="18s" repeatCount="indefinite"/>` +
    `<path d="M420 96L486 121.7" fill="none" ${rk('halka', 'stroke')} stroke-width="2" stroke-linecap="round"/><circle cx="486" cy="121.7" r="2.6" ${rk('takim')}/></g>`
  return halkali + ay + takimlar + kayan
}

// ——— Güneş: düzenli, 12 uzun ve 12 kısa ışın, ışıklı bir disk ———
const SUN_R = 54
const LONG = 152
const SHORT = 104

function ray(deg: number, len: number, wb: number, wt: number, renk: Ad): string {
  const a = (deg * Math.PI) / 180
  const pts = ([[SUN_R - 8, -wb], [len, -wt], [len, wt], [SUN_R - 8, wb]] as const)
    .map(([dx, dy]) => `${f(CX + dx * Math.cos(a) - dy * Math.sin(a))},${f(CY + dx * Math.sin(a) + dy * Math.cos(a))}`)
    .join(' ')

  return `<polygon points="${pts}" ${rk(renk)}/>`
}

function rays(count: number, offset: number, len: number, wb: number, wt: number, renk: Ad): string {
  return Array.from({ length: count }, (_, i) => ray(offset + (i * 360) / count, len, wb, wt, renk)).join('')
}

function sun(): string {
  const longRays = rays(12, 0, LONG, 13, 2.5, 'uzunIsin')
  const shortRays = rays(12, 15, SHORT, 9, 2, 'kisaIsin')
  const disc =
    `<circle cx="${CX}" cy="${CY}" r="${SUN_R}" fill="url(#gDisc)"/>` +
    `<circle cx="${CX}" cy="${CY}" r="${SUN_R}" fill="none" ${rk('cember', 'stroke')} stroke-opacity=".4" stroke-width="2"/>`
  if (STILL) return `<circle cx="${CX}" cy="${CY}" r="270" fill="url(#gHalo)" opacity=".82"/><g>${shortRays}</g><g>${longRays}</g>${disc}`

  const spin = (from: number, to: number, dur: number) =>
    `<animateTransform attributeName="transform" type="rotate" from="${from} ${CX} ${CY}" to="${to} ${CX} ${CY}" dur="${dur}s" repeatCount="indefinite"/>`

  return (
    `<circle cx="${CX}" cy="${CY}" r="270" fill="url(#gHalo)"><animate attributeName="opacity" values=".65;1;.65" dur="8s" repeatCount="indefinite"/></circle>` +
    `<g>${spin(360, 0, 360)}${shortRays}</g>` +
    `<g>${spin(0, 360, 240)}${longRays}</g>` +
    disc
  )
}

// İki kopya (canlı, hareketsiz) bir kez kurulur ve bellekte tutulur; her görünüm için en çok iki dize.
const SCENES = new Map<string, string>()

/** `still`: aynı sahnenin hareketsiz kopyası (boş pencere, "hareketi azalt"); varsayılan canlı kopya. */
export function sceneSvg(still = false, gorunum: Gorunum = 'koyu'): string {
  const key = `${gorunum}-${still ? 'still' : 'live'}`
  const cached = SCENES.get(key)
  if (cached) return cached
  STILL = still
  GORUNUM = gorunum
  try {
    const svg = build()
    SCENES.set(key, svg)
    return svg
  } finally {
    STILL = false
    GORUNUM = 'koyu'
  }
}

function build(): string {
  const defs =
    '<defs>' +
    `<radialGradient id="gBg" cx="50%" cy="50%" r="75%"><stop offset="0" ${rk('gok1', 'stop-color')}/><stop offset=".45" ${rk('gok2', 'stop-color')}/><stop offset="1" ${rk('gok3', 'stop-color')}/></radialGradient>` +
    `<radialGradient id="gHalo"><stop offset="0" ${rk('hale1', 'stop-color')} stop-opacity=".55"/><stop offset=".5" ${rk('hale2', 'stop-color')} stop-opacity=".2"/><stop offset="1" ${rk('hale2', 'stop-color')} stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="gDisc" cx="45%" cy="40%" r="70%"><stop offset="0" ${rk('disk1', 'stop-color')}/><stop offset=".55" ${rk('disk2', 'stop-color')}/><stop offset="1" ${rk('disk3', 'stop-color')}/></radialGradient>` +
    '</defs>'

  // Halkalar eğik bir grupta; yengeçler ve yıldızlar aynı eğimle döner, kendileri dik kalır.
  // İç halka güneşin önünden geçer: arka yarıda güneşin 135 birim yakınında nesneler görünmez olur.
  const orbit =
    `<g transform="rotate(${TILT} ${CX} ${CY})">` +
    orbiter(crab('normal', 0), 300, 98, 34, 0, false, 135) +
    orbiter(crab('happy', 0.3), 470, 156, 52, 20, true) +
    orbiter(crab('shades', 0.5), 650, 214, 70, 41) +
    orbiter(sparkle(15, 'parilti1'), 300, 98, 34, 17, false, 135) +
    orbiter(sparkle(12, 'parilti2'), 470, 156, 52, 46, true) +
    orbiter(sparkle(17, 'parilti3'), 650, 214, 70, 6) +
    '</g>'

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">` +
    (GORUNUM === 'otomatik' ? stil() : '') +
    defs +
    `<rect width="${W}" height="${H}" fill="url(#gBg)"/>` +
    stars() +
    uzakGok() +
    rings(false) +
    sun() +
    rings(true) +
    orbit +
    '</svg>'
  )
}
