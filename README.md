# Yörünge

Claude masaüstü uygulamasının Code sekmesi için koyu bir tema. Ortada düzenli bir güneş var, çevresinde eğik üç halka. Halkalarda piksel yengeçlerle parıltılar dönüyor, arkada yıldızlar yanıp sönüyor. Sahne konuşmanın arkasında, buzlu cam panellerin altında durur.

![Yörünge: güneş, üç halka ve piksel yengeçler](assets/yorunge.png)

## Neler var

- **Güneş:** 12 uzun ve 12 kısa ışın, iki katman halinde ters yönde yavaşça döner (240 ve 360 saniye). Ortadaki disk ışıklıdır.
- **Yengeçler:** 16x9 pikselden çizilmiş, göz saplı, kıskaçlı, altı bacaklı. Üç yüzü var: normal (7 saniyede bir göz kırpar), `> <` ve güneş gözlüklü. Bacaklar sürekli yan yürür.
- **Derinlik:** Halkanın önünden geçen yengeç büyük ve belirgin, arkadan geçen küçük ve sönüktür. Ölçek beş basamaklıdır, bu yüzden piksel kenarları titremez. İç halkada arkadan geçen nesne güneşin yakınında tamamen kaybolur; güneşin arkasından geçiyor gibi görünür.
- **Okunurluk:** Cam panellerin opaklığı yüksek tutuldu (`blur 14`, `opacity 0.56`). Güneşin en parlak noktasının arkasında bile metin kontrastı kaba hesapla en az 4,5:1'dir (ekranda ölçülmedi).
- **Kaynak koruma:** Hareketli arka plan pencereyi her karede yeniden boyar. Pencere 15 dakika boş kalırsa ya da Claude Code'da "hareketi azalt" (`prefersReducedMotion`) açıksa aynı sahne hareketsiz kopyayla gösterilir; yeni bir istem canlıya döndürür. Canlı sahnede toplam 34 animasyon var.

## Kurulum

Gerekenler: Claude masaüstü uygulaması (Code sekmesi) ve Claude Code 2.1.275 ya da üstü.

```
/plugin marketplace add <github-kullanici-adi>/yorunge-tema
/plugin install yorunge-tema@yorunge
```

Tema, oturumdaki ilk mesajla birlikte görünür (Claude'un sınırı: yeni oturumda ve `/clear` sonrasında tema ilk mesaja kadar çizilmez). Pencere koyu görünümde olmalı: Ayarlar, Genel, Görünüm. `overrideColorScheme` şimdilik masaüstünde yok sayılıyor.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `/yorunge aç` | Temayı kalıcı açar. `rainy-window` ile Anthropic'in proje seçimini kapatıp kendi temasını kurar. |
| `/yorunge oturum` | Yalnız bu oturum için açar; kalıcı hiçbir şeye dokunmaz. |
| `/yorunge kapat` | Kalıcı olarak kapatır ve temayı temizler. |

Mod ayarındaki `dil` seçeneği `tr` (varsayılan), `en` ya da `otomatik` olabilir.

## Başka temalarla birlikte kullanım

Bir oturumda tek tema durur ve en son `$.theme.set` çağıran kazanır. İki tema eklentisi aynı anda otomatik tema kurarsa bir sohbette tema görünür, ötekinde görünmez. Yörünge bunu şöyle çözer:

- **Anthropic `theme-examples`:** `/custom-theme <ad>` yazdığında Yörünge bu seçimi kaydeder ve o proje (ya da `session` eki varsa o oturum) için açılışta kendi temasını kurmaz. `/custom-theme off` kaydı siler. Karttaki düğmelerle yapılan seçim komut çalıştırmadığı için kaydedilemez; kalıcı seçim için komutu yaz.
- **`rainy-window`:** Yörünge ile `rainy-window` birbirinin yerine geçen iki varsayılandır. `/rainy-window on` Yörünge'yi kapalı konuma alır, `/rainy-window off` Yörünge'yi geri getirir.
- Bu mantık yalnız o eklentiler kuruluysa çalışır. Kurulu değilse Yörünge tek başına çalışır, hata vermez.

## Güncelleme

Üçüncü taraf pazarlarda otomatik güncelleme varsayılan olarak kapalıdır. Elle: `claude plugin marketplace update yorunge`, sonra `claude plugin update yorunge-tema@yorunge`. Ya da `/plugin` menüsündeki Marketplaces sekmesinden otomatik güncellemeyi aç.

## Geliştirme

Eklenti `themes/yorunge` klasöründedir. Testler Claude Code'un kendi mod test aracıyla çalışır:

```
claude plugin test themes/yorunge
claude plugin validate themes/yorunge
```

Sahne tek dosyada (`hooks/sahne.ts`) saf SVG olarak üretilir. Masaüstü uygulaması bir arka planı yalnız kısa bir SVG öğe listesiyle (`rect`, `circle`, `ellipse`, `polygon`, `path`, `g`, gradyanlar, SMIL animasyonları) ve kare başına yaklaşık 5,6 ms bütçesiyle oynatır; testler bu öğe listesini ve animasyon sayısını denetler. Kare süresi gerçek masaüstünde ölçülmedi; uygulama sahneyi ağır bulursa hareketsiz çizer.

## Bilinen sınırlar

- Modlar Claude Code'da erken erişim aşamasında; arayüz değişebilir.
- Sahne masaüstü ve mobil yüzeyler için çizilir. Gerçek masaüstünde ya da telefonda görsel deneme yapılmadı; yalnız modun test aracı ve tarayıcıda SVG önizlemesi kullanıldı.
- Yengeç ve güneş özgün çizimlerdir; bu proje Anthropic ile bağlantılı değildir.

## Lisans

MIT, `LICENSE` dosyasına bak. `hooks/make-colors.js`, Claude'un mod belgelerinde yazarların kendi eklentilerine kopyalaması için verilen yardımcıdır ("olduğu gibi bırak"); kendi koşullarıyla gelir ve değiştirilmemiştir.

---

# Orbit (short English summary)

A dark theme for the Code tab of the Claude desktop app: a regular 24-ray sun at the center, three tilted rings, pixel-art crabs and sparkles circling on them, twinkling stars behind frosted glass.

- Install: `/plugin marketplace add <github-user>/yorunge-tema`, then `/plugin install yorunge-tema@yorunge`. Needs Claude Code 2.1.275 or later and the desktop app in a dark window.
- Commands: `/yorunge on` (persistent, turns off `rainy-window` and Anthropic's project choice first), `/yorunge session` (this session only), `/yorunge off`.
- One theme stands per session and the latest `$.theme.set` wins. Orbit records what you pick with Anthropic's `/custom-theme <name>` and does not set itself at session start in that project or session; `/rainy-window on|off` and Orbit hand over to each other. A pick made with the card buttons runs no command and is not recorded.
- The live scene has 34 animations; after 15 idle minutes or with reduced motion on, a still copy of the same scene is drawn.
- The theme API for mods is early access and may change. The frame time was not measured on a real desktop.
- MIT licensed. Not affiliated with Anthropic.
