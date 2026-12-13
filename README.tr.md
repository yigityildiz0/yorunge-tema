[English](README.md) · **Türkçe**

# Yörünge

Claude masaüstü uygulamasının Code sekmesi için koyu bir tema. Pencerenin ortasında 24 ışınlı bir güneş durur, çevresinde eğik üç halka döner; halkalarda piksel yengeçlerle parıltılar ilerler, arkada yıldızlar yanıp söner. Sahne konuşmanın arkasında, buzlu cam panellerin altında kalır.

Bir Claude Code modudur (kanca modülü olan bir eklenti). Code sekmesini koyu pencerede kullanan, sakin ve hareketli bir arka plan isteyen, ama başka tema eklentileriyle kavga etmeyen bir tema arayanlar için.

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/yorunge-durgun.svg">
    <img src="docs/img/yorunge-canli.svg" alt="Yörünge: 24 ışınlı güneş, kesik çizgili üç eğik halka, halkalarda üç piksel yengeç ve üç parıltı, koyu gökte yıldızlar" width="100%">
  </picture>
</p>

Yukarıdaki görsel, `themes/yorunge/hooks/sahne.ts` dosyasının ürettiği sahne SVG'sinin kendisidir (tarayıcında hareket eder; "hareketi azalt" açıksa hareketsiz kopya görünür). Masaüstü uygulamasının ekran görüntüsü değildir.

1. **Güneş:** 12 uzun ve 12 kısa ışın, iki katman halinde ters yönde döner (tur başına 240 sn ve 360 sn); ışıklı bir disk ve nabız gibi atan bir hale.
2. **Halkalar:** kesik çizgili üç elips, 14 derece eğik.
3. **Yengeçler:** her halkada bir tane, 16x9 piksel, üç yüz: normal (7 sn'de bir göz kırpar), `> <` ve güneş gözlüklü.
4. **Parıltılar:** her halkada dört köşeli bir parıltı.
5. **Yıldızlar:** 6 küme halinde parıldayan 90 yıldız.

## Özellikler

- **Eğik halkada dik yengeç:** yengeç gövdesi halkanın eğimine karşı ters döndürülür, piksel ızgarası düz kalır. Bacaklar sürekli yan yürür.
- **Derinlik:** halkanın ön yarısındaki nesne büyük ve belirgin, arka yarısındaki küçük ve sönüktür. Ölçek beş sabit basamakla değişir, piksel kenarları titremez. İç halkada nesne güneşin arkasından geçerken kaybolur.
- **Tek sahnenin iki kopyası:** 34 SMIL animasyonlu canlı kopya ve hiç animasyonu olmayan hareketsiz kopya. Claude Code'da "hareketi azalt" (`prefersReducedMotion`) açıksa ya da yaklaşık 15 dakika boyunca istem veya tur olmazsa hareketsiz kopya çizilir; sonraki istem canlıyı geri getirir. Geçiş yalnız yeniden çizimdir, tema yeniden kurulmaz.
- **Okunur metin:** cam paneller oldukça opaktır (`blur 14`, `opacity 0.56`). Renkler `makeColors` ile üretilir; kontrast denetimi masaüstünün temayı boyamayacağını bildirirse mod oturum başında uyarı bildirimi gösterir.
- **Masaüstüne uygun SVG:** sahne yalnız `rect`, `circle`, `ellipse`, `polygon`, `path`, `g`, radyal gradyan ve SMIL kullanır. Betik yok, dış kaynak yok. Testler bu öğe listesini denetler, canlı sahneyi en çok 36 animasyonla ve belli bir boyutla sınırlar.
- **Kare süresi:** gerçek masaüstünde ya da telefonda ölçülmedi.
- **Dil:** mesajlar Türkçe (varsayılan) ya da İngilizce; `dil` seçeneğiyle (`tr`, `en`, `otomatik`).

## Kurulum

Gereken: Claude masaüstü uygulaması (Code sekmesi). Claude Code 2.1.345 ile denendi; daha eski sürümler denenmedi (modun kullandığı `backdrop.scene` alanı belgelerde 2.1.323 ve sonrası için geçer).

```
/plugin marketplace add yigityildiz0/yorunge-tema
/plugin install yorunge-tema@yorunge
```

Kabukta tek adımlı seçenek (pazar henüz eklenmemişse önce ekler):

```
claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema
```

Tema yalnız koyu görünüm için yapıldı. Uygulama penceresi açık renkteyse görünümü koyuya al.

Kabuktaki komut `dil` seçeneğini sormaz; sen ayarlayana kadar varsayılan `tr` kalır. Kurarken `--config dil=en` ver ya da sonradan değiştir:

- Oturum içinde: `/plugin configure yorunge-tema@yorunge` seçenek penceresini açar.
- Kabukta: `claude plugin configure yorunge-tema@yorunge` yalnız seçenekleri ve ayarlı olup olmadıklarını listeler. Değer kaydetmek için stdin'den ver: `echo '{"dil":"en"}' | claude plugin configure yorunge-tema@yorunge --values-stdin` (Claude Code 2.1.285 ya da üstü gerekir; uygulamak için Claude Code'u yeniden başlat).

Bkz. [eklenti CLI başvurusu](https://code.claude.com/docs/en/plugins/cli-reference#plugin-configure).

## Kullanım

| Komut | Ne yapar |
|---|---|
| `/yorunge aç` (ya da `/yorunge on`) | Temayı kalıcı açar. Önce `/rainy-window off` ve `/custom-theme off` çalıştırır, bu projenin kayıtlı Anthropic seçimini siler, sonra Yörünge'yi kurar. |
| `/yorunge oturum` (ya da `/yorunge session`) | Temayı yalnız bu oturum için kurar. Kalıcı hiçbir şey değişmez. |
| `/yorunge kapat` (ya da `/yorunge off`) | Temayı kalıcı kapatır ve temizler. |

Başka bir argüman kullanım satırını verir ve 2 çıkış koduyla döner.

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

Yörünge kapatıldıysa ya da bu klasör veya oturum için Anthropic'in `/custom-theme` seçimi yapıldıysa kenara çekilir. Aksi halde kendi renklerini ve arka planını kurar.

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

## Güncelleme

[Claude Code belgelerine](https://code.claude.com/docs/en/plugins/loading#which-marketplaces-and-plugins-auto-update) göre otomatik güncelleme varsayılan olarak yalnız Anthropic'in resmî pazarlarında ve claude.ai'dan eklenen pazarlarda açıktır; bu pazarı elle güncellersin:

```
claude plugin marketplace update yorunge
claude plugin update yorunge-tema@yorunge
```

Ya da `/plugin` menüsünün Marketplaces sekmesinden bu pazar için otomatik güncellemeyi aç. Güncellemenin uygulanması için yeniden başlatma gerekir.

## Sorun giderme

**Tema bir sohbette var, ötekinde yok.** Kök neden: oturumda tek tema durur ve Yörünge şu durumlarda oturum başında kendini kurmaz: (a) `off` bayrağı konmuşsa (`/yorunge kapat` ya da `/rainy-window on`), (b) o sohbetin klasörü ya da oturumu için Anthropic `/custom-theme` seçimi kayıtlıysa. Farklı klasörlerdeki sohbetler bu yüzden farklı davranabilir. Çözüm: o sohbette `/yorunge aç` (bayrağı ve klasörün iddiasını siler), yalnız o sohbet için `/yorunge oturum` ya da o klasörde `/custom-theme off`.

**"Bu yüzeyde tema çizilemiyor."** Tema kuruldu ama bulunduğun yüzey arka plan çizmiyor. Sahne yalnız masaüstü ve mobil yüzeylerde çizilir.

**Bir oturumda hiçbir şey görünmüyor.** Yukarıdaki ilk maddedeki iki nedene bak. Sonra `/yorunge oturum` çalıştır: temayı bu oturum için kurar, yüzey çizemiyorsa bunu söyler.

**Sahne durdu.** Ya Claude Code'da "hareketi azalt" açık ya da pencere yaklaşık 15 dakika boşta kaldı. Yeni bir istem animasyonu geri getirir.

## Gizlilik ve ağ

- `plugin.json` hiçbir `network.hosts` bildirmez; doğrulayıcının modül için çıkardığı motor çağrıları listesinde ağ API'si yoktur. Mod hiçbir yere veri göndermez.
- Bilgisayarındaki kendi eklenti deposunda iki anahtar tutar: `off` (true ya da yok) ve `iddia`; Anthropic temasının nerede seçildiğini kaydeden, `p:<klasör yolu>` ya da `s:<oturum kimliği>` biçiminde en çok 200 girdilik bir liste. Dosyaya ya da ortam değişkenine hiçbir şey yazılmaz.
- `LANG`, `LC_ALL`, `LC_MESSAGES`, `language` ayarını ve sistem yerel ayarını (`Intl` ile, `themes/yorunge/hooks/dil.ts` içinde) yalnız `dil` `otomatik` iken, İngilizce ya da Türkçeyi seçmek için okur; okuduğu hiçbir yere gönderilmez. Hareketsiz kopya için `prefersReducedMotion` ayarını okur.

## Geliştirme

Eklenti `themes/yorunge` klasöründedir. Testler Claude Code'un kendi mod test aracıyla çalışır (19 test):

```
claude plugin validate themes/yorunge
claude plugin test themes/yorunge
```

`docs/img/` içindeki önizleme SVG'leri, `themes/yorunge/hooks/sahne.ts` içindeki `sceneSvg(false)` ve `sceneSvg(true)` çıktısıdır.

## Bilinen sınırlar

- Claude Code'un mod ve tema arayüzü erken erişimdedir, değişebilir.
- Gerçek masaüstünde ya da telefonda görsel deneme yapılmadı; yalnız mod test aracı ve tarayıcıda SVG önizlemesi kullanıldı.

## İlişkili projeler

- Anthropic'in `theme-examples` (`/custom-theme`) ve `rainy-window` eklentileri: Yörünge ikisine de yukarıda anlatıldığı gibi yer bırakır. Ayrı eklentilerdir, kurulu olmaları gerekmez.

## Lisans

MIT, [`LICENSE`](LICENSE) dosyasına bak. `themes/yorunge/hooks/make-colors.js`, Claude'un mod belgelerinin yazarlardan kendi eklentilerine değiştirmeden kopyalamasını istediği bir yardımcı dosyadır. Ayrı bir lisans metni yoktur ve burada değiştirilmeden tutulur.

Güneş ve yengeç özgün çizimlerdir. Bu proje Anthropic ile bağlantılı değildir ve Anthropic tarafından onaylanmamıştır; "Claude", Anthropic'in ticari markasıdır.
