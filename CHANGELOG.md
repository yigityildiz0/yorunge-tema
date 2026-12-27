# Changelog

## 0.4.0 (2026-12-27)

- Açık görünüm eklendi: `/yorunge açık` gün doğumu, `/yorunge koyu` gece (varsayılan), `/yorunge otomatik` uygulamanın açık/koyu ayarı.
- Sahne kademesi: `/yorunge canlı`, `dengeli` (varsayılan), `sakin`. Camın bulanıklığı 14'ten 3'e indi; yıldızlar, halkalar ve yengeçler artık camın arkasında seçiliyor. Okunurluğu opaklık (0.62) ve kısılan güneş sağlıyor.
- Renk üreticisi (`make-colors.js`) Claude Code 2.1.358 ile gelen sürüme yükseltildi. Metin, düğme, uyarı, diff ve seçim renkleri uygulamanın kontrast denetiminden sorunsuz geçiyor. Kenarlıklar Claude'un varsayılanı kadar silik.
- Yengeçler ve parıltılar opak: gövdenin içinden halka çizgisi görünmüyor. Güneş gözlüğüne altın çerçeve geldi. Halkaların arka yarısı güneşin arkasından geçiyor.
- Yeni ayrıntılar: halkalı gezegen, kraterli ay, karşılıklı iki takımyıldız ve seyrek bir kayan yıldız (canlı sahnede toplam 36 animasyon).
- Claude Code terminali için iki tema dosyası (`themes/`): `/theme` listesinde "Yörünge (koyu)" ve "Yörünge (açık)".
- `/yorunge` başka hiçbir komut çalıştırmaz. Önceki sürüm `/rainy-window off` ve `/custom-theme off` komutlarını kendisi çağırıyordu; bunlar sohbete ayrı mesajlar olarak düşüyordu. Artık başka tema eklentileri yalnız izlenir.
- `/yorunge kapat` yalnız ekrandaki tema Yörünge ise temizler; başka eklentinin temasına dokunmaz.
- Antigravity masaüstü (2.42 ve üstü) için tema eklentisi eklendi: `antigravity/yorunge-tema`.
- README baştan yazıldı: görüntülü görünümler, üç adımda kurulum, sık sorunlar. Yapay zekâ asistanları için `llms.txt` eklendi.
- Kayıt okunamazsa tema varsayılan ayarla yine kurulur. 28 test.

## 0.3.1 (2026-12-22)

- The download now carries `UPDATE.md`: tell your AI assistant "update" and it finds the repository, your version and the safe steps. Adds an `AGENTS.md` pointer, the `yorunge-tema-update` skill and the repository address in `plugin.json`. The theme itself is unchanged.

## 0.3.0 (2026-12-13)

First public release.

- New original sun: regular, 24 rays in two layers turning in opposite directions, lit disc.
- Crab redrawn from scratch: 16x9 pixels, eye stalks, claws, six legs. Three faces; the normal face blinks, the legs step sideways.
- Crabs stay upright on the tilted rings; scale moves in five steps so pixel edges do not shimmer.
- Objects on the inner ring disappear while passing behind the sun.
- More opaque glass panels (`blur 14`, `opacity 0.56`) and a dimmer sun disc, for readable text.
- Theme ownership conflicts fixed: Anthropic `/custom-theme` choices are recorded and Orbit does not set itself at session start in that folder or session; `rainy-window` and Orbit hand over to each other.
- Removed `/tema`, `/temalar` and the `istanbul`/`yagmur` routing (they duplicated Anthropic's `/custom-theme`). Only `/yorunge` remains.
- Star groups reduced from 9 to 6; 34 animations in the live scene.
- Plugin tests rewritten for the scene and the ownership logic (19 tests).
- Documentation: English and Turkish READMEs with diagrams; animated preview SVGs generated from `hooks/sahne.ts`.

## 0.2.0 and earlier

Local use only, not published.
