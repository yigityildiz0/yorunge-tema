[English](README.md) · **Türkçe**

# Yörünge

Claude masaüstü uygulamasının Code sekmesi için koyu ve sakin hareket eden bir arka plan: buzlu cam panellerin ardında bir güneş, eğik üç halka ve piksel yengeçler.

[![Son sürüm](https://img.shields.io/github/v/release/yigityildiz0/yorunge-tema?label=s%C3%BCr%C3%BCm)](https://github.com/yigityildiz0/yorunge-tema/releases/latest)
[![Lisans: MIT](https://img.shields.io/github/license/yigityildiz0/yorunge-tema?label=lisans)](LICENSE)
[![Çalıştığı yer: Claude masaüstü Code sekmesi](https://img.shields.io/badge/%C3%A7al%C4%B1%C5%9Ft%C4%B1%C4%9F%C4%B1_yer-Claude_masa%C3%BCst%C3%BC_·_Code_sekmesi-E0805C)](#kurulum)
[![Dil: EN | TR](https://img.shields.io/badge/dil-EN_%7C_TR-555)](#ayarların-ayrıntısı)

<p align="center">
  <a href="https://github.com/yigityildiz0/yorunge-tema/releases/latest/download/yorunge-tema.zip"><img src="https://img.shields.io/badge/%C4%B0ndir-yorunge--tema.zip-E0805C?style=for-the-badge&logo=github" alt="yorunge-tema.zip dosyasını indir (son sürüm)"></a>
  <a href="#kurulum"><img src="https://img.shields.io/badge/Kur-claude_plugin_install-7FB77E?style=for-the-badge&logo=anthropic" alt="claude plugin install ile kur"></a>
  <a href="https://github.com/yigityildiz0/yorunge-tema/releases"><img src="https://img.shields.io/badge/S%C3%BCr%C3%BCmler-t%C3%BCm%C3%BC-B48AD6?style=for-the-badge" alt="Tüm sürümler"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/De%C4%9Fi%C5%9Fiklik_g%C3%BCnl%C3%BC%C4%9F%C3%BC-yenilikler-E3A93C?style=for-the-badge" alt="Değişiklik günlüğü"></a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/yorunge-durgun.svg">
    <img src="docs/img/yorunge-canli.svg" alt="Yörünge: 24 ışınlı güneş, kesik çizgili üç eğik halka, halkalarda üç piksel yengeç ve üç parıltı, koyu gökte yıldızlar" width="100%">
  </picture>
</p>

Yukarıdaki görsel, `themes/yorunge/hooks/sahne.ts` dosyasının ürettiği sahne SVG'sinin kendisidir (tarayıcında hareket eder; "hareketi azalt" açıksa hareketsiz kopya görünür). Masaüstü uygulamasının ekran görüntüsü değildir.

Bir Claude Code modudur (kanca modülü olan bir eklenti). Code sekmesini koyu pencerede kullanan, sakin ve hareketli bir arka plan isteyen, ama başka tema eklentileriyle kavga etmeyen bir tema arayanlar için.

## İçindekiler

| Başla | Kullan | Anla | Başvuru |
|---|---|---|---|
| [Ne görürsün](#ne-görürsün) | [Kullanım](#kullanım) | [Nasıl çalışır](#nasıl-çalışır) | [Yardım ve ayrıntılar](#yardım-ve-ayrıntılar) |
| [Özellikler](#özellikler) | [Güncelleme](#güncelleme) | [Geliştirme](#geliştirme) | [Bilinen sınırlar](#bilinen-sınırlar) |
| [Kurulum](#kurulum) | | | [Lisans](#lisans) |

## Ne görürsün

| Parça | Ayrıntı |
|---|---|
| **Güneş** | 12 uzun ve 12 kısa ışın, iki katman hâlinde ters yönde döner (tur başına 240 sn ve 360 sn); ışıklı bir disk ve nabız gibi atan bir hale. |
| **Halkalar** | Kesik çizgili üç elips, 14 derece eğik. |
| **Yengeçler** | Her halkada bir tane, 16x9 piksel, üç yüz: normal (7 sn'de bir göz kırpar), `> <` ve güneş gözlüklü. |
| **Parıltılar** | Her halkada dört köşeli bir parıltı. |
| **Yıldızlar** | 6 küme hâlinde parıldayan 90 yıldız. |

<details>
<summary><b>Hareketsiz görsel (PNG)</b></summary>

<p align="center">
  <img src="assets/yorunge.png" alt="Yörünge sahnesinden hareketsiz bir kare: ortada turuncu, 24 ışınlı güneş, noktalı üç eğik halka, koyu ve yıldızlı zeminde üç piksel yengeç ve iki parıltı" width="100%">
</p>

Aynı sahneden hareketsiz bir kare; hareketli SVG'nin oynamadığı görüntüleyiciler için.

</details>

## Özellikler

- **Eğik halkada dik yengeç:** yengeç gövdesi halkanın eğimine karşı ters döndürülür, piksel ızgarası düz kalır. Bacaklar sürekli yan yürür.
- **Derinlik:** halkanın ön yarısındaki nesne büyük ve belirgin, arka yarısındaki küçük ve sönüktür. Ölçek beş sabit basamakla değişir, piksel kenarları titremez. İç halkada nesne güneşin arkasından geçerken kaybolur.
- **Tek sahnenin iki kopyası:** 34 SMIL animasyonlu canlı kopya ve hiç animasyonu olmayan hareketsiz kopya. Claude Code'da "hareketi azalt" (`prefersReducedMotion`) açıksa ya da yaklaşık 15 dakika boyunca istem veya tur olmazsa hareketsiz kopya çizilir; sonraki istem, tur ya da bağlanan istemci canlıyı geri getirir. Geçiş yalnız yeniden çizimdir, tema yeniden kurulmaz.
- **Okunur metin:** cam paneller oldukça opaktır (`blur 14`, `opacity 0.56`). Renkler `makeColors` ile üretilir; kontrast denetimi masaüstünün temayı boyamayacağını bildirirse mod oturum başında uyarı bildirimi gösterir.
- **Masaüstüne uygun SVG:** sahne yalnız `rect`, `circle`, `ellipse`, `polygon`, `path`, `g`, radyal gradyan ve SMIL kullanır. Betik yok, dış kaynak yok. Testler bu öğe listesini denetler, canlı sahneyi en çok 36 animasyonla ve belli bir boyutla sınırlar.
- **Öteki temalarla geçinir:** Anthropic'in `/custom-theme` ve `rainy-window` eklentilerine yer bırakır (bkz. [Nasıl çalışır](#nasıl-çalışır)).
- **Kare süresi:** gerçek masaüstünde ya da telefonda ölçülmedi.
- **Dil:** mesajlar Türkçe (varsayılan) ya da İngilizce; `dil` seçeneğiyle (`tr`, `en`, `otomatik`).

## Kurulum

Gereken: Claude masaüstü uygulaması (Code sekmesi). Claude Code 2.1.345 ile denendi; daha eski sürümler denenmedi (modun kullandığı `backdrop.scene` alanı belgelerde 2.1.323 ve sonrası için geçer).

**Claude Code oturumunda:**

```
/plugin marketplace add yigityildiz0/yorunge-tema
/plugin install yorunge-tema@yorunge
```

**Kabukta tek adımda** (pazar henüz eklenmemişse önce ekler):

```
claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema
```

İngilizce mesajlar için bu komuta `--config dil=en` ekle. Tema yalnız koyu görünüm için yapıldı; uygulama penceresi açık renkteyse görünümü koyuya al.

<details>
<summary><b>İndirilen zip'ten kurulum (çevrim dışı)</b></summary>

1. [`yorunge-tema.zip`](https://github.com/yigityildiz0/yorunge-tema/releases/latest/download/yorunge-tema.zip) dosyasını indir ve aç.
2. Açılan klasörü yerel pazar olarak ekle. İçinde `.claude-plugin/marketplace.json` bulunan klasörü ver; göreli yolu `./` ya da `../` ile başlat (yalın `ad/ad` biçimi GitHub deposu sayılır):

   ```
   /plugin marketplace add ./yorunge-tema
   /plugin install yorunge-tema@yorunge
   ```

Yerel klasörden eklenen pazar GitHub'dan yeni sürüm çekmez. Güncellemek için yeni zip'i indir ya da yukarıdaki gibi GitHub'dan kur.

</details>

## Kullanım

| Komut | Ne yapar |
|---|---|
| `/yorunge aç` (ya da `/yorunge on`) | Temayı kalıcı açar. Önce `/rainy-window off` ve `/custom-theme off` çalıştırır, bu projenin kayıtlı Anthropic seçimini siler, sonra Yörünge'yi kurar. |
| `/yorunge oturum` (ya da `/yorunge session`) | Temayı yalnız bu oturum için kurar. Kalıcı hiçbir şey değişmez. |
| `/yorunge kapat` (ya da `/yorunge off`) | Temayı kalıcı kapatır ve temizler. |

Başka bir argüman kullanım satırını verir ve 2 çıkış koduyla döner.

<details>
<summary><b>Kabul edilen bütün sözcükler</b></summary>

Argümanlar küçük harfe çevrilip aksanları atılarak karşılaştırılır; `aç`, `AÇ` ve `ac` aynıdır.

| İşlem | Kabul edilen sözcükler |
|---|---|
| Aç (kalıcı) | *(boş)*, `aç`/`ac`, `on`, `open`, `enable`, `start`, `başlat`/`baslat` |
| Yalnız bu oturum | `oturum`, `session`, `sohbet`, `chat`, `this`, `only`, `sadece`, `yalnız`/`yalniz` |
| Kapat (kalıcı) | `kapat`, `kapa`, `off`, `close`, `disable`, `none`, `sil`, `kaldır`/`kaldir`, `stop` |

</details>

## Nasıl çalışır

### Oturum başında temayı kim kurar

Bir oturumda tek tema durur ve hangi eklenti çağırmış olursa olsun son `$.theme.set` kazanır. Yörünge bu yüzden kendini kurmadan önce iki şeye bakar:

```mermaid
flowchart TD
    A["session.start"] --> B["/yorunge komutunu kaydet<br/>boşta sayacını başlat"]
    B --> C{"Depoda off = true mu?<br/>/yorunge kapat ya da /rainy-window on yazar"}
    C -- "evet" --> X["Tema kurma<br/>öteki sahip temayı tutar"]
    C -- "hayır" --> D{"Bu klasör p:cwd<br/>ya da bu oturum s:id için<br/>Anthropic seçimi kayıtlı mı?"}
    D -- "evet" --> X
    D -- "hayır" --> E{"makeColors: masaüstü<br/>boyamayacak mı?"}
    E -- "evet" --> F["Kontrast bildirimi göster"]
    E -- "hayır" --> G["$.theme.set: Yörünge renkleri<br/>ve arka plan sahnesi"]
    F --> G
```

Yörünge kapatıldıysa ya da bu klasör veya oturum için Anthropic'in `/custom-theme` seçimi yapıldıysa kenara çekilir. Aksi hâlde kendi renklerini ve arka planını kurar.

Kayıtlar kullanıcının yazdığı komutlardan gelir:

- **Anthropic `theme-examples`:** `/custom-theme <ad>` bu klasör için bir iddia kaydeder; sonunda `session` varsa yalnız bu oturum için. `/custom-theme off` iddiayı siler. Bilinmeyen bir ad kaydedilmez. Karttaki düğmelerle yapılan seçim komut çalıştırmadığı için kaydedilemez: kalıcı seçim için komutu yaz.
- **`rainy-window`:** `/rainy-window on` Yörünge'nin `off` bayrağını koyar; `/rainy-window off` bayrağı siler ve Yörünge'yi yeniden kurar.
- Başka eklentilerin çalıştırdığı komutlar dikkate alınmaz. Bu eklentiler kurulu değilse Yörünge tek başına, hata vermeden çalışır.

### `/yorunge` komutu

```mermaid
flowchart TD
    A["/yorunge argüman"] --> N["Sadeleştir: küçük harf,<br/>aksansız"]
    N --> K{"Hangi sözcük?"}
    K -- "kapat, off ..." --> O1["Depoya off = true"] --> O2["$.theme.clear"] --> O3["Yanıt: tema kapandı"]
    K -- "oturum, session ..." --> S1["$.theme.set"] --> S2["Yanıt: bu oturum için açık<br/>ya da: bu yüzeyde çizilemiyor"]
    K -- "boş, aç, on ..." --> A1["Sonraki tike bırak<br/>clock.after 0"]
    A1 --> A2["/rainy-window off"] --> A3["/custom-theme off"] --> A4["Bu klasörün iddiasını sil<br/>off bayrağını sil"] --> A5["$.theme.set"] --> A6["Bildirim: tema açık"]
    K -- "başka bir şey" --> U["Kullanım metni, çıkış kodu 2"]
```

`aç` önce öteki sahipleri temizler, Yörünge'yi en son kurar; çünkü bir temayı temizlemek o an duran temayı siler. Başka eklentilerin komutları ancak onları başlatan kanca döndükten sonra çalışabildiği için bu iş bir sonraki tike bırakılır.

### Sahne katmanları

```mermaid
flowchart TB
    R["Masaüstü ya da mobilde Backdrop çizimi"] --> Q{"Hareketi azalt açık<br/>ya da yaklaşık 15 dk boşta mı?"}
    Q -- "hayır" --> L["Canlı kopya: 34 animasyon"]
    Q -- "evet" --> T["Hareketsiz kopya: SMIL yok,<br/>aynı sahnenin ilk karesi"]
    L --> S
    T --> S
    subgraph S["SVG 1600x900, pencereyi slice ile doldurur, arkadan öne"]
        direction TB
        S1["1 Arka plan: radyal gradyan"]
        S2["2 Yıldızlar: 6 kümede 90 yıldız"]
        S3["3 Güneş: hale, 12 kısa ışın, 12 uzun ışın, disk"]
        S4["4 14 derece eğik yörünge grubu:<br/>3 kesik halka, 3 yengeç, 3 parıltı"]
        S1 --> S2 --> S3 --> S4
    end
    S --> G["Masaüstü sahnenin üstüne cam paneller çizer<br/>blur 14, opacity 0.56"]
```

Canlı ve hareketsiz kopya birer kez kurulup bellekte tutulur. 34 animasyon şunlardır: 6 yörünge nesnesi x 3 (yol, ölçek, opaklık), 6 bacak grubu, 1 göz kırpma, 6 yıldız kümesi, 2 güneş dönüşü ve 1 hale nabzı.

### Boşta denetimi

```mermaid
flowchart LR
    P["prompt.submit<br/>turn.start<br/>session.attach"] --> W["Etkinliği işaretle<br/>hareketsizse canlıyı çiz"]
    T["60 sn'de bir sayaç"] --> C{"Art arda 15 denetimde<br/>etkinlik yok mu?"}
    C -- "evet" --> I["Boşta say<br/>hareketsiz kopyayı çiz"]
    C -- "hayır" --> T
```

Yeniden çizim `$.ui.invalidate` ile yapılır; tema hiç kurulmaz ya da temizlenmez. Bu yüzden kapattığın tema kendiliğinden geri gelmez.

## Güncelleme

[Claude Code belgelerine](https://code.claude.com/docs/en/plugins/loading#which-marketplaces-and-plugins-auto-update) göre otomatik güncelleme varsayılan olarak yalnız Anthropic'in resmî pazarlarında ve claude.ai'dan eklenen pazarlarda açıktır; bu pazarı elle güncellersin:

```
claude plugin marketplace update yorunge
claude plugin update yorunge-tema@yorunge
```

Ya da `/plugin` menüsünün Marketplaces sekmesinden bu pazar için otomatik güncellemeyi aç. Güncellemenin uygulanması için yeniden başlatma gerekir. Nelerin değiştiği [değişiklik günlüğünde](CHANGELOG.md).

## Yardım ve ayrıntılar

<details>
<summary><b>Sorun giderme</b></summary>

**Tema bir sohbette var, ötekinde yok.** Kök neden: oturumda tek tema durur ve Yörünge şu durumlarda oturum başında kendini kurmaz: (a) `off` bayrağı konmuşsa (`/yorunge kapat` ya da `/rainy-window on`), (b) o sohbetin klasörü ya da oturumu için Anthropic `/custom-theme` seçimi kayıtlıysa. Farklı klasörlerdeki sohbetler bu yüzden farklı davranabilir. Çözüm: o sohbette `/yorunge aç` (bayrağı ve klasörün iddiasını siler), yalnız o sohbet için `/yorunge oturum` ya da o klasörde `/custom-theme off`.

**"Bu yüzeyde tema çizilemiyor."** Tema kuruldu ama bulunduğun yüzey arka plan çizmiyor. Sahne yalnız masaüstü ve mobil yüzeylerde çizilir.

**Bir oturumda hiçbir şey görünmüyor.** Yukarıdaki ilk maddedeki iki nedene bak. Sonra `/yorunge oturum` çalıştır: temayı bu oturum için kurar, yüzey çizemiyorsa bunu söyler.

**Sahne durdu.** Ya Claude Code'da "hareketi azalt" açık ya da pencere yaklaşık 15 dakika boşta kaldı. Yeni bir istem animasyonu geri getirir.

**Oturum başında metin kontrastı uyarısı çıkıyor.** `makeColors` kontrast denetimi masaüstünün temayı boyamayacağını bildirdi: metin kontrastı masaüstü sınırının altında. Yörünge yine de `$.theme.set` çağırır, ama masaüstü temayı boyamayabilir. Bunu görürsen Claude Code sürümünle birlikte bir issue aç.

</details>

<details>
<summary><b>SSS</b></summary>

**Terminalde (CLI) çalışır mı?** Orada arka plan çizilmez. Sahne yalnız masaüstü ve mobil yüzeylerde çizilir; başka yerde `/yorunge oturum` yüzeyin çizemediğini söyler.

**Açık renkli pencerede çalışır mı?** Yalnız koyu görünüm için yapıldı (`makeColors` içinde `only: 'dark'`). Uygulamanın görünümünü koyuya al.

**Öteki tema eklentilerimle çakışır mı?** Anthropic'in `/custom-theme` ve `rainy-window` eklentilerine [Nasıl çalışır](#nasıl-çalışır) bölümünde anlatıldığı gibi yer bırakır. Başka tema eklentileri izlenmez: oturumdaki son `$.theme.set` kazanır.

**Animasyon ne kadar yük getirir?** Kare süresi ölçülmedi. Testler canlı sahneyi en çok 36 animasyonla sınırlar (34 tane var); yaklaşık 15 dakika boşta kalınca animasyonsuz hareketsiz kopya çizilir.

**`theme-examples` ya da `rainy-window` gerekli mi?** Hayır. İsteğe bağlıdırlar; onlar olmadan Yörünge tek başına çalışır.

</details>

<a id="ayarların-ayrıntısı"></a>
<details>
<summary><b>Ayarların ayrıntısı</b></summary>

| Seçenek | Değerler | Varsayılan | Etkisi |
|---|---|---|---|
| `dil` | `tr`, `en`, `otomatik` | `tr` | Tema adının (Yörünge ya da Orbit), yanıtların, bildirimlerin, komut açıklamasının ve sahnenin alt metninin dili. `otomatik` önce `language` ayarına, sonra `LC_ALL`, `LC_MESSAGES`, `LANG` değişkenlerine, en son sistem yerel ayarına bakarak İngilizce ya da Türkçeyi seçer; hiçbiri uymazsa Türkçe. |

Kabuktaki kurulum komutu `dil` seçeneğini sormaz; sen ayarlayana kadar `tr` kalır:

- Kurarken: `claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema --config dil=en`
- Oturum içinde: `/plugin configure yorunge-tema@yorunge` seçenek penceresini açar.
- Kabukta: `claude plugin configure yorunge-tema@yorunge` yalnız seçenekleri ve ayarlı olup olmadıklarını listeler. Değer kaydetmek için stdin'den ver (Claude Code 2.1.285 ya da üstü gerekir; uygulamak için Claude Code'u yeniden başlat):

  ```
  echo '{"dil":"en"}' | claude plugin configure yorunge-tema@yorunge --values-stdin
  ```

Bkz. [eklenti CLI başvurusu](https://code.claude.com/docs/en/plugins/cli-reference#plugin-configure).

Sabit değerler (seçenek değil): cam paneller `blur 14`, `opacity 0.56`; boşta eşiği yaklaşık 15 dakika, 60 sn'de bir denetlenir.

</details>

<details>
<summary><b>Kaldırma</b></summary>

Eklentiyi tutup temayı kapatmak için `/yorunge kapat` yeter.

Eklentiyi kaldırmak için:

```
claude plugin uninstall yorunge-tema@yorunge
```

Pazarı da kaldırmak için (bu, ondan kurulan bütün eklentileri de kaldırır):

```
claude plugin marketplace remove yorunge
```

Ardından açık oturumları yeniden başlat; o zamana kadar eklentiyi çalıştırmaya devam ederler. Kaldırmanın neyi silip neyi tuttuğu için bkz. [eklenti CLI başvurusu](https://code.claude.com/docs/en/plugins/cli-reference#plugin-uninstall).

</details>

<details>
<summary><b>Gizlilik ve ağ</b></summary>

- `plugin.json` hiçbir `network.hosts` bildirmez; doğrulayıcının modül için çıkardığı motor çağrıları listesinde ağ API'si yoktur. Mod hiçbir yere veri göndermez.
- Bilgisayarındaki kendi eklenti deposunda iki anahtar tutar: `off` (true ya da yok) ve `iddia`; Anthropic temasının nerede seçildiğini kaydeden, `p:<klasör yolu>` ya da `s:<oturum kimliği>` biçiminde en çok 200 girdilik bir liste. Dosyaya ya da ortam değişkenine hiçbir şey yazılmaz.
- `LANG`, `LC_ALL`, `LC_MESSAGES`, `language` ayarını ve sistem yerel ayarını (`Intl` ile, `themes/yorunge/hooks/dil.ts` içinde) yalnız `dil` `otomatik` iken, İngilizce ya da Türkçeyi seçmek için okur; okuduğu hiçbir yere gönderilmez. Hareketsiz kopya için `prefersReducedMotion` ayarını okur.

</details>

## Geliştirme

Eklenti `themes/yorunge` klasöründedir. Testler Claude Code'un kendi mod test aracıyla çalışır (19 test):

```
claude plugin validate themes/yorunge
claude plugin test themes/yorunge
```

| Dosya | Görevi |
|---|---|
| `hooks/register.ts` | Tema kurulumu, `/yorunge` komutu, öteki tema eklentileriyle devir |
| `hooks/sahne.ts` | Arka plan sahnesi (düz SVG + SMIL) |
| `hooks/hareket.ts` | Boştayken ya da "hareketi azalt" açıkken hareketsiz kopya |
| `hooks/dil.ts` | Türkçe ve İngilizce mesajlar, dil seçimi |
| `hooks/make-colors.js` | Claude'un mod belgelerindeki renk yardımcısı, değiştirilmeden |
| `tests/tema.test.ts` | 19 eklenti testi |

`docs/img/` içindeki önizleme SVG'leri, `themes/yorunge/hooks/sahne.ts` içindeki `sceneSvg(false)` ve `sceneSvg(true)` çıktısıdır.

## Bilinen sınırlar

- Claude Code'un mod ve tema arayüzü erken erişimdedir, değişebilir.
- Gerçek masaüstünde ya da telefonda görsel deneme yapılmadı; yalnız mod test aracı ve tarayıcıda SVG önizlemesi kullanıldı.

## Bağlantılı projeler

- Anthropic'in `theme-examples` (`/custom-theme`) ve `rainy-window` eklentileri: Yörünge ikisine de yukarıda anlatıldığı gibi yer bırakır. Ayrı eklentilerdir, kurulu olmaları gerekmez.

## Lisans

MIT, [`LICENSE`](LICENSE) dosyasına bak. `themes/yorunge/hooks/make-colors.js`, Claude'un mod belgelerinin yazarlardan kendi eklentilerine değiştirmeden kopyalamasını istediği bir yardımcı dosyadır. Ayrı bir lisans metni yoktur ve burada değiştirilmeden tutulur.

Güneş ve yengeç özgün çizimlerdir. Bu proje Anthropic ile bağlantılı değildir ve Anthropic tarafından onaylanmamıştır; "Claude", Anthropic'in ticari markasıdır.
