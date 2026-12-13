# Değişiklik günlüğü

## 0.3.0 (2026-12-13)

- Güneş özgün, düzenli 24 ışınlı bir tasarımla değişti (iki katman, ters yönde dönüş, ışıklı disk).
- Yengeç sıfırdan çizildi: 16x9 piksel, göz saplı, kıskaçlı, altı bacaklı. Üç yüz; normal yüz göz kırpar, bacaklar yan yürür.
- Yengeçler halkanın eğiminden kurtarıldı (dik duruyor); ölçek beş basamaklı, piksel kenarları titremiyor.
- İç halkadaki nesneler güneşin arkasından geçerken kayboluyor.
- Cam paneller daha opak (`blur 14`, `opacity 0.56`) ve güneş diski daha az parlak: metin okunurluğu için.
- Tema sahipleri arasındaki çakışma giderildi: Anthropic `/custom-theme` seçimi kaydediliyor, Yörünge o proje ya da oturumda açılışta kendini kurmuyor; `rainy-window` ile karşılıklı geçiş.
- `/tema`, `/temalar` ve `istanbul`/`yagmur` yönlendirmesi kaldırıldı (Anthropic'in `/custom-theme` komutuyla yinelenen işlerdi). Yalnız `/yorunge` kaldı.
- Yıldız kümeleri 9'dan 6'ya indi; canlı sahnede toplam 34 animasyon.
- Eklenti testleri sahne ve çakışma mantığı için yeniden yazıldı (19 test).

## 0.2.0 ve öncesi

Yalnız yerel kullanım içindi, yayımlanmadı.
