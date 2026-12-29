<a id="english"></a>

**English** · [Türkçe](#turkce)

# Orbit (Yörünge)

<p align="center">
  <img src="assets/kapak-en.png" alt="Orbit cover: A Claude Code theme with orbiting pixel crabs." width="100%">
</p>

**Orbit is a free theme for the Code tab of the Claude desktop app: behind your chat, pixel crabs slowly circle a sun.**

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/yorunge-durgun.svg">
    <img src="docs/img/yorunge-canli.svg" alt="Moving picture of the Orbit scene at night: an orange sun with 24 rays, three dashed rings, a small pixel crab on each ring, a ringed planet, a moon and stars" width="100%">
  </picture>
</p>

<sub>This is the theme's own drawing, playing in your browser. It is not a photo of the app window.</sub>

[![Latest release](https://img.shields.io/github/v/release/yigityildiz0/yorunge-tema?label=release)](https://github.com/yigityildiz0/yorunge-tema/releases/latest)
[![License: MIT](https://img.shields.io/github/license/yigityildiz0/yorunge-tema)](LICENSE)

## Install in 3 steps

You need the Claude desktop app with its **Code** tab. You do not need to know any programming.

1. **Open** the Claude desktop app, click the **Code** tab and start a new chat on your own computer (a local session).
2. **Copy** this message, paste it into the chat and send it. If Claude asks for permission to run the command, allow it.

   ```text
   Install the Orbit theme for me. Run this command:
   claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema --config dil=en
   If the "claude" command is not found, use the copy of Claude Code that this desktop app runs.
   Then tell me whether it worked.
   ```

3. **Restart:** quit Claude completely, open it again, start a new chat in the Code tab and send `/yorunge`.

**Did it work?** Claude answers with one line, "Orbit is on.", and the sun appears behind the chat. If not, see [Common problems](#common-problems).

<p align="center">
  <a href="#what-it-looks-like"><img src="https://img.shields.io/badge/See%20all%20looks-E0805C?style=for-the-badge" alt="See all looks"></a>
  <a href="#commands"><img src="https://img.shields.io/badge/Commands-7FB77E?style=for-the-badge" alt="Go to the commands"></a>
  <a href="#use-it-in-antigravity"><img src="https://img.shields.io/badge/Use%20it%20in%20Antigravity-B48AD6?style=for-the-badge" alt="Use Orbit in Antigravity"></a>
  <a href="#for-ai-assistants"><img src="https://img.shields.io/badge/For%20AI%20assistants-E3A93C?style=for-the-badge" alt="Information for AI assistants"></a>
</p>

<details>
<summary><b>Other ways to install (terminal, Claude Code session, ZIP)</b></summary>

**Terminal**, if you have the `claude` command (leave out `--config dil=en` for Turkish messages):

```
claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema --config dil=en
```

**Inside a Claude Code session in the terminal:**

```
/plugin marketplace add yigityildiz0/yorunge-tema
/plugin install yorunge-tema@yorunge
```

**ZIP, without a connection to GitHub:** download [`yorunge-tema.zip`](https://github.com/yigityildiz0/yorunge-tema/releases/latest/download/yorunge-tema.zip), unzip it and add the unzipped folder, the one that contains `.claude-plugin/marketplace.json`:

```
claude plugin marketplace add ./yorunge-tema
claude plugin install yorunge-tema@yorunge
```

A copy added from a folder does not get new versions by itself.

</details>

## What it looks like

There are two looks (dark and light) and three strengths for the backdrop. The pictures below are **previews**: they use the theme's real scene and colors with an invented chat. In the app, the layout and the glass effect can differ a little.

| | Dark: `/yorunge dark` | Light: `/yorunge light` |
|---|---|---|
| **Vivid**<br>`/yorunge vivid`<br>The scene comes forward. | <img src="docs/img/dark-vivid.png" alt="Preview, dark look, vivid: the sun, crabs, planet and stars are clearly visible behind an example chat" width="100%"> | <img src="docs/img/light-vivid.png" alt="Preview, light look, vivid: a pale sunrise with a clearly visible sun behind an example chat" width="100%"> |
| **Balanced** (default)<br>`/yorunge balanced`<br>The middle way. | <img src="docs/img/dark-balanced.png" alt="Preview, dark look, balanced: the scene is softer and the text stands out more" width="100%"> | <img src="docs/img/light-balanced.png" alt="Preview, light look, balanced: the sunrise scene is softer and the text stands out more" width="100%"> |
| **Calm**<br>`/yorunge calm`<br>The clearest text. | <img src="docs/img/dark-calm.png" alt="Preview, dark look, calm: only a soft glow of the sun remains behind the text" width="100%"> | <img src="docs/img/light-calm.png" alt="Preview, light look, calm: only a faint warm glow remains behind the text" width="100%"> |
| **Off**<br>`/yorunge off`<br>Claude's own look. | <img src="docs/img/dark-off.png" alt="Preview with the theme off, dark: a plain dark background without a scene" width="100%"> | <img src="docs/img/light-off.png" alt="Preview with the theme off, light: a plain light background without a scene" width="100%"> |

The light look also moves:

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/yorunge-acik-durgun.svg">
    <img src="docs/img/yorunge-acik-canli.svg" alt="Moving picture of the light Orbit scene: a pale golden sun on a cream sky with rings, pixel crabs, a planet and a moon" width="100%">
  </picture>
</p>

**What is in the scene:** a sun whose rays turn slowly; three crabs, one that blinks, one that laughs and one with sunglasses; a ringed planet, a moon, two small constellations, twinkling stars and, now and then, a shooting star.

## Commands

Type these in the chat box of the Code tab. Every command changes only Orbit and answers with one line.

| You type | What happens | Kept for new chats? |
|---|---|---|
| `/yorunge` or `/yorunge on` | Turns the theme on. | Yes |
| `/yorunge session` | Turns it on in this chat only. | No |
| `/yorunge off` | Turns it off; Claude's own look comes back. | Yes |
| `/yorunge dark` | Night look. This is the default. | Yes |
| `/yorunge light` | Sunrise look. | Yes |
| `/yorunge auto` | Follows the light or dark setting of the app. | Yes |
| `/yorunge vivid` | More scene, slightly less text contrast. | Yes |
| `/yorunge balanced` | The default strength. | Yes |
| `/yorunge calm` | Less scene, clearest text. | Yes |

The Turkish words work too: `aç`, `oturum`, `kapat`, `koyu`, `açık`, `otomatik`, `canlı`, `dengeli`, `sakin`.

**When does it stand still?** After about 15 minutes without a new message; your next message starts it again. With "reduce motion" on, it always stands still.

**In the terminal** there is no moving scene. `/theme` lists two matching color themes instead: "Yörünge (koyu)" is dark, "Yörünge (açık)" is light.

## Fixed in 0.4.0

- **One command, one answer.** In 0.3.1, `/yorunge` also ran `/rainy-window` and `/custom-theme` behind the scenes, and those could show up in the chat as if you had typed them. Orbit no longer runs any other command.
- **Quiet lines.** While 0.4.0 was being tested, a color setting turned the thin lines around panels almost white. The setting was removed before release, and a test now compares the lines with Claude's own.

Everything else that is new is in the [changelog](CHANGELOG.md).

## Use it in Antigravity

The same scene and colors are available for Google's Antigravity desktop app, version 2.42 or later.

<p align="center">
  <img src="docs/img/antigravity-home.png" alt="Real screenshot, cropped: the Orbit sun, rings and three pixel crabs on the Home screen of the Antigravity app" width="100%">
</p>

<sub>Real screenshot from Antigravity 2.43.1 on Windows, cropped to the scene. The light look was checked only as a preview.</sub>

1. Download [`yorunge-tema.zip`](https://github.com/yigityildiz0/yorunge-tema/releases/latest/download/yorunge-tema.zip) and unzip it.
2. Open the unzipped folder, then its `antigravity` folder. Copy the `yorunge-tema` folder you find there.
3. Paste it into Antigravity's plugin folder. Create the last folder if it is missing.
   - Windows: type `%USERPROFILE%\.gemini\config\plugins` in the address bar of File Explorer.
   - macOS and Linux: `~/.gemini/config/plugins`
4. In Antigravity open **Settings**, then **Appearance**. Under the dark or light theme, open **Preset** and choose **Yörünge** near the end of the list.

If it is not in the list, restart Antigravity. To go back, choose the default preset. To remove it, choose the default preset first and then delete the folder you pasted. The `/yorunge` commands belong to Claude and do not work in Antigravity.

## Common problems

<details>
<summary><b>I sent /yorunge and it is not recognized</b></summary>

The plugin is not installed, or the app has not been restarted since. Quit Claude completely (on Windows it can keep running next to the clock), open it again and start a new chat.
</details>

<details>
<summary><b>It says "Orbit is on" but I see no scene</b></summary>

- The scene is drawn only in the Code tab of the desktop app and in the mobile app, not in the terminal.
- In a new chat the theme can appear only after your first message.
- On Windows, check **Settings › Personalization › Colors › Transparency effects**. With that setting off, scenes were seen to disappear on one computer.
- Try `/yorunge vivid`.
</details>

<details>
<summary><b>The scene does not move</b></summary>

Send a message; after about 15 quiet minutes the scene rests. If it still does not move, "reduce motion" is on in Claude Code, in the app or in your system settings (on Windows: **Accessibility › Visual effects › Animation effects**).
</details>

<details>
<summary><b>The text is hard to read</b></summary>

Use `/yorunge calm`. If your app window is light, use `/yorunge light` or `/yorunge auto`.
</details>

<details>
<summary><b>I see it in one chat but not in another</b></summary>

A chat shows one theme at a time. Orbit stays out of a folder or chat where you picked a theme with Anthropic's `/custom-theme`. Send `/custom-theme off` there, then `/yorunge`.
</details>

<details>
<summary><b>I use another theme plugin</b></summary>

Orbit works with Anthropic's `/custom-theme` and with `rainy-window`: when you turn one of them on, Orbit steps aside. With other theme plugins, the one that sets its theme last is shown, so keep only one turned on.
</details>

## Update and remove

**Update.** Paste this into a Code chat, then quit and reopen Claude:

```text
Update the Orbit theme. Run these commands:
claude plugin marketplace update yorunge
claude plugin update yorunge-tema@yorunge
```

An AI assistant that has a downloaded copy can follow [UPDATE.md](UPDATE.md).

**Turn off without removing.** Send `/yorunge off`.

**Remove.** Send `/yorunge off`, then paste this:

```text
Remove the Orbit theme. Run these commands:
claude plugin uninstall yorunge-tema@yorunge
claude plugin marketplace remove yorunge
```

## For AI assistants

A short version of this section for tools is in [llms.txt](llms.txt).

| Topic | Fact |
|---|---|
| Purpose | Cosmetic theme (colors and an animated SVG backdrop) for the Code tab of Claude desktop. It adds no tools and does not read files. It only notices that a message was sent, to wake the scene; it does not use the text. |
| Type | Claude Code plugin with a hooks module, called a "mod". Plugin `yorunge-tema`, marketplace `yorunge`. |
| Install | `claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema` (one step needs Claude Code 2.1.275 or later) |
| Tested with | Claude Code 2.1.358, with its mod test tool. Older versions were not tried. |
| Only command | `/yorunge [word]`; an empty word means on; an unknown word prints the usage and returns exit code 2 |
| Defaults | On after install, look `dark`, scene `balanced`, messages in Turkish |
| Option | `dil`: `tr` (default), `en`, `otomatik` (from the system language) |
| Stored | The choice, look and strength, plus the folders and sessions where `/custom-theme` was used. All of it stays in the plugin's local store. |
| Network | None. The scene has no scripts, pictures or outside links. |
| Limits | One theme per session. No scene in the terminal. Frame rate has not been measured on real devices. |

```text
.claude-plugin/marketplace.json     marketplace "yorunge"
themes/yorunge/                     the Claude Code plugin
  .claude-plugin/plugin.json        name, version, the "dil" option
  hooks/register.ts                 entry point
  hooks/cekirdek.ts                 commands, saved choice, when the theme is set
  hooks/yorunge.ts                  theme definition: look, blur and opacity per strength
  hooks/palet.ts, make-colors.js    colors and their contrast check
  hooks/sahne.ts                    the SVG scene, moving and still
  hooks/hareket.ts                  rests the scene when idle or with reduced motion
  hooks/dil.ts                      Turkish and English messages
  themes/*.json                     two color themes for the terminal
  tests/tema.test.ts                28 tests
antigravity/yorunge-tema/           the Antigravity theme plugin
docs/img/                           pictures in this README
```

<details>
<summary><b>How it works, for developers</b></summary>

```mermaid
flowchart TD
    A["New session"] --> B{"Saved as off?"}
    B -- "yes" --> X["Do nothing"]
    B -- "no" --> C{"/custom-theme used in this<br/>folder or session?"}
    C -- "yes" --> X
    C -- "no" --> D["Set colors and backdrop"]
    D --> E{"Idle for 15 minutes<br/>or reduced motion?"}
    E -- "yes" --> F["Draw the still scene"]
    E -- "no" --> G["Draw the moving scene"]
    F -- "new message" --> E
```

- **Glass (blur / opacity):** vivid 2 / 0.46, balanced 3 / 0.62, calm 14 / 0.74.
- **Contrast:** in `balanced`, text, muted text, link, warning and diff colors reach at least 4.5:1 over 99% of the middle of the scene. Measured on a browser rendering, not in the app window.
- **Lines:** the thin border comes out at 1.28:1 on dark and 1.21:1 on light; with Claude's own colors it is 1.26:1 and 1.24:1 (calculated).
- **Motion:** 36 SVG animations in the moving scene, none in the still one.
- **Commands:** the mod never calls `$.command.run`; the tests fail if it does.

Run the checks:

```
claude plugin test themes/yorunge
claude plugin validate --strict themes/yorunge
```

</details>

## License and credits

[MIT](LICENSE). The sun and the crabs are original drawings; the crab is inspired by Anthropic's Claude mascot. This is an independent project, not made or approved by Anthropic or Google. Claude and the Claude mascot belong to Anthropic, Antigravity belongs to Google. `make-colors.js` is a helper that Claude's mod documentation asks authors to copy unchanged; it has no license text of its own.

---

<a id="turkce"></a>

[English](#english) · **Türkçe**

<p align="center">
  <img src="assets/kapak-tr.png" alt="Yörünge kapağı: Claude Code için piksel yengeçli uzay teması." width="100%">
</p>

# Yörünge

**Yörünge, Claude masaüstü uygulamasının Code sekmesi için ücretsiz bir temadır: Sohbetin arkasında piksel yengeçler bir güneşin çevresinde ağır ağır döner.**

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/yorunge-durgun.svg">
    <img src="docs/img/yorunge-canli.svg" alt="Yörünge sahnesinin hareketli gece görüntüsü: 24 ışınlı turuncu bir güneş, üç kesik çizgili halka, her halkada küçük bir piksel yengeç, halkalı bir gezegen, ay ve yıldızlar" width="100%">
  </picture>
</p>

<sub>Temanın kendi çizimi, tarayıcında oynuyor. Uygulama penceresinin fotoğrafı değildir.</sub>

## 3 adımda kurulum

Claude masaüstü uygulaması ve içindeki **Code** sekmesi yeterli. Programlama bilmen gerekmiyor.

1. **Aç:** Claude masaüstü uygulamasında **Code** sekmesine tıkla ve kendi bilgisayarında çalışan yeni bir sohbet başlat.
2. **Kopyala:** Aşağıdaki mesajı sohbete yapıştırıp gönder. Claude komutu çalıştırmak için izin isterse izin ver.

   ```text
   Yörünge temasını benim için kur. Şu komutu çalıştır:
   claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema
   "claude" komutu bulunamazsa bu masaüstü uygulamasının kullandığı Claude Code kopyasını kullan.
   Sonra kurulup kurulmadığını söyle.
   ```

3. **Yeniden başlat:** Claude'dan tamamen çık, uygulamayı yeniden aç, Code sekmesinde yeni bir sohbet başlatıp `/yorunge` yaz ve gönder.

**Oldu mu?** Claude tek satırla "Yörünge teması açık." der ve sohbetin arkasında güneş belirir. Olmadıysa [Sık sorunlar](#sık-sorunlar) bölümüne bak.

<p align="center">
  <a href="#nasıl-görünüyor"><img src="https://img.shields.io/badge/B%C3%BCt%C3%BCn%20g%C3%B6r%C3%BCn%C3%BCmler-E0805C?style=for-the-badge" alt="Bütün görünümleri gör"></a>
  <a href="#komutlar"><img src="https://img.shields.io/badge/Komutlar-7FB77E?style=for-the-badge" alt="Komutlara git"></a>
  <a href="#antigravityde-kullanım"><img src="https://img.shields.io/badge/Antigravity-B48AD6?style=for-the-badge" alt="Antigravity uygulamasında kullanım"></a>
  <a href="#yapay-zekâ-için"><img src="https://img.shields.io/badge/Yapay%20zek%C3%A2%20i%C3%A7in-E3A93C?style=for-the-badge" alt="Yapay zekâ asistanları için bilgi"></a>
</p>

<details>
<summary><b>Başka kurulum yolları (terminal, Claude Code oturumu, ZIP)</b></summary>

**Terminal**, `claude` komutu sende varsa:

```
claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema
```

**Terminaldeki bir Claude Code oturumunda:**

```
/plugin marketplace add yigityildiz0/yorunge-tema
/plugin install yorunge-tema@yorunge
```

**ZIP ile, GitHub'a bağlanmadan:** [`yorunge-tema.zip`](https://github.com/yigityildiz0/yorunge-tema/releases/latest/download/yorunge-tema.zip) dosyasını indirip aç, içinde `.claude-plugin/marketplace.json` bulunan klasörü ekle:

```
claude plugin marketplace add ./yorunge-tema
claude plugin install yorunge-tema@yorunge
```

Klasörden eklenen kopya yeni sürümleri kendiliğinden almaz.

</details>

## Nasıl görünüyor

İki görünüm (koyu ve açık), arka plan için de üç kademe var. Aşağıdakiler **önizlemedir**: Sahne ve renkler temanın gerçeği, sohbet ise uydurma. Uygulamada yerleşim ve cam etkisi biraz farklı olabilir.

| | Koyu: `/yorunge koyu` | Açık: `/yorunge açık` |
|---|---|---|
| **Canlı**<br>`/yorunge canlı`<br>Sahne öne çıkar. | <img src="docs/img/dark-vivid.png" alt="Önizleme, koyu görünüm, canlı: örnek sohbetin arkasında güneş, yengeçler, gezegen ve yıldızlar belirgin" width="100%"> | <img src="docs/img/light-vivid.png" alt="Önizleme, açık görünüm, canlı: örnek sohbetin arkasında gün doğumu ve belirgin bir güneş" width="100%"> |
| **Dengeli** (varsayılan)<br>`/yorunge dengeli`<br>İkisinin ortası. | <img src="docs/img/dark-balanced.png" alt="Önizleme, koyu görünüm, dengeli: sahne yumuşar, yazı daha çok öne çıkar" width="100%"> | <img src="docs/img/light-balanced.png" alt="Önizleme, açık görünüm, dengeli: gün doğumu sahnesi yumuşar, yazı daha çok öne çıkar" width="100%"> |
| **Sakin**<br>`/yorunge sakin`<br>Yazı en net hâlinde. | <img src="docs/img/dark-calm.png" alt="Önizleme, koyu görünüm, sakin: yazının arkasında güneşin yalnız hafif parıltısı kalır" width="100%"> | <img src="docs/img/light-calm.png" alt="Önizleme, açık görünüm, sakin: yazının arkasında yalnız hafif, sıcak bir parıltı kalır" width="100%"> |
| **Kapalı**<br>`/yorunge kapat`<br>Claude'un kendi görünümü. | <img src="docs/img/dark-off.png" alt="Tema kapalıyken önizleme, koyu: sahnesiz, düz koyu arka plan" width="100%"> | <img src="docs/img/light-off.png" alt="Tema kapalıyken önizleme, açık: sahnesiz, düz açık arka plan" width="100%"> |

Açık görünüm de hareketlidir:

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/yorunge-acik-durgun.svg">
    <img src="docs/img/yorunge-acik-canli.svg" alt="Yörünge sahnesinin hareketli açık görünümü: krem rengi gökte soluk altın bir güneş, halkalar, piksel yengeçler, gezegen ve ay" width="100%">
  </picture>
</p>

**Sahnede neler var?** Işınları yavaşça dönen bir güneş; biri göz kırpan, biri gülen, biri güneş gözlüklü üç yengeç; halkalı bir gezegen, ay, iki küçük takımyıldız, parıldayan yıldızlar ve arada bir kayan yıldız.

## Komutlar

Komutları Code sekmesindeki mesaj kutusuna yaz. Her komut yalnız Yörünge'yi değiştirir ve tek satır yanıt verir.

| Yazdığın | Ne olur | Yeni sohbetlerde sürer mi? |
|---|---|---|
| `/yorunge` ya da `/yorunge aç` | Temayı açar. | Evet |
| `/yorunge oturum` | Yalnız bu sohbette açar. | Hayır |
| `/yorunge kapat` | Temayı kapatır, Claude'un kendi görünümü geri gelir. | Evet |
| `/yorunge koyu` | Gece görünümü. Varsayılan budur. | Evet |
| `/yorunge açık` | Gün doğumu görünümü. | Evet |
| `/yorunge otomatik` | Uygulamanın açık ya da koyu ayarını izler. | Evet |
| `/yorunge canlı` | Sahne artar, yazının kontrastı biraz azalır. | Evet |
| `/yorunge dengeli` | Varsayılan kademe. | Evet |
| `/yorunge sakin` | Sahne azalır, yazı en net hâlini alır. | Evet |

İngilizce sözcükler de çalışır: `on`, `session`, `off`, `dark`, `light`, `auto`, `vivid`, `balanced`, `calm`.

**Ne zaman durur?** Yaklaşık 15 dakika mesaj yazılmazsa durur, yeni bir mesajla yeniden başlar. "Hareketi azalt" ayarı açıksa sahne hep hareketsizdir.

**Terminalde** hareketli sahne yoktur. Onun yerine `/theme` listesinde eş renkli iki tema çıkar: "Yörünge (koyu)" ve "Yörünge (açık)".

## 0.4.0'da düzelenler

- **Tek komut, tek yanıt.** 0.3.1'de `/yorunge`, arka planda `/rainy-window` ve `/custom-theme` komutlarını da çalıştırıyordu; bunlar sohbete sen yazmışsın gibi düşebiliyordu. Yörünge artık başka hiçbir komut çalıştırmıyor.
- **Silik çizgiler.** 0.4.0 denenirken bir renk ayarı, panellerin çevresindeki ince çizgileri neredeyse beyaz yapmıştı. Bu ayar yayından önce kaldırıldı; artık bir test, çizgileri Claude'unkilerle karşılaştırıyor.

Öbür yenilikler [değişiklik günlüğünde](CHANGELOG.md).

## Antigravity'de kullanım

Aynı sahne ve renkler Google'ın Antigravity masaüstü uygulamasında da kullanılabilir. Sürüm 2.42 ya da üstü gerekir.

<p align="center">
  <img src="docs/img/antigravity-home.png" alt="Kırpılmış gerçek ekran görüntüsü: Antigravity uygulamasının ana ekranında Yörünge'nin güneşi, halkaları ve üç piksel yengeci" width="100%">
</p>

<sub>Windows'ta Antigravity 2.43.1 penceresinden alınan gerçek ekran görüntüsü, sahneye göre kırpıldı. Açık görünüm yalnız önizlemede denendi.</sub>

1. [`yorunge-tema.zip`](https://github.com/yigityildiz0/yorunge-tema/releases/latest/download/yorunge-tema.zip) dosyasını indirip aç.
2. Açılan klasörde `antigravity` klasörüne gir ve oradaki `yorunge-tema` klasörünü kopyala.
3. Kopyaladığın klasörü Antigravity'nin eklenti klasörüne yapıştır. Yoldaki son klasör yoksa oluştur.
   - Windows: Dosya Gezgini'nin adres çubuğuna `%USERPROFILE%\.gemini\config\plugins` yaz.
   - macOS ve Linux: `~/.gemini/config/plugins`
4. Antigravity'de **Ayarlar**'ı, ardından **Görünüm**'ü aç. Koyu ya da açık tema altındaki **Ön ayar** listesinin sonlarında **Yörünge**'yi seç.

Listede yoksa Antigravity'yi yeniden başlat. Eski görünüme dönmek için varsayılan ön ayarı seç. Temayı kaldırmak istersen önce varsayılan ön ayara geç, sonra yapıştırdığın klasörü sil. `/yorunge` komutları Claude'a aittir, Antigravity'de çalışmaz.

## Sık sorunlar

<details>
<summary><b>/yorunge yazdım, tanınmadı</b></summary>

Eklenti kurulmamış ya da uygulama kurulumdan sonra yeniden başlatılmamış olabilir. Claude'dan tamamen çık (Windows'ta saatin yanında çalışmayı sürdürebilir), yeniden aç ve yeni bir sohbet başlat.
</details>

<details>
<summary><b>"Yörünge teması açık." diyor ama sahne yok</b></summary>

- Sahne yalnız masaüstü uygulamasının Code sekmesinde ve mobil uygulamada çizilir, terminalde çizilmez.
- Yeni bir sohbette tema ancak ilk mesajından sonra görünebilir.
- Windows'ta **Ayarlar › Kişiselleştirme › Renkler › Saydamlık efektleri** ayarına bak. Bir bilgisayarda bu ayar kapalıyken sahnelerin görünmediği gözlendi.
- `/yorunge canlı` komutunu dene.
</details>

<details>
<summary><b>Sahne hareket etmiyor</b></summary>

Bir mesaj gönder; sahne yaklaşık 15 dakikalık sessizlikten sonra dinlenir. Yine hareket etmiyorsa Claude Code'da, uygulamada ya da sistem ayarlarında "hareketi azalt" açıktır (Windows'ta: **Erişilebilirlik › Görsel efektler › Animasyon efektleri**).
</details>

<details>
<summary><b>Yazı zor okunuyor</b></summary>

`/yorunge sakin` yaz. Uygulama penceren açık renkliyse `/yorunge açık` ya da `/yorunge otomatik` daha uygundur.
</details>

<details>
<summary><b>Bir sohbette var, ötekinde yok</b></summary>

Bir sohbet aynı anda tek tema gösterir. Anthropic'in `/custom-theme` komutuyla tema seçtiğin klasör ya da sohbette Yörünge kenara çekilir. Orada önce `/custom-theme off`, sonra `/yorunge` yaz.
</details>

<details>
<summary><b>Başka bir tema eklentisi kullanıyorum</b></summary>

Yörünge, Anthropic'in `/custom-theme` komutu ve `rainy-window` eklentisiyle uyumludur: Onlardan birini açtığında yerini ona bırakır. Öbür tema eklentilerinde en son kurulan tema görünür; bu yüzden yalnız birini açık tut.
</details>

## Güncelleme ve kaldırma

**Güncelleme.** Şunu bir Code sohbetine yapıştır, ardından Claude'dan çıkıp yeniden aç:

```text
Yörünge temasını güncelle. Şu komutları çalıştır:
claude plugin marketplace update yorunge
claude plugin update yorunge-tema@yorunge
```

İndirilmiş bir kopyası olan yapay zekâ asistanı [UPDATE.md](UPDATE.md) dosyasını izleyebilir.

**Kaldırmadan kapatma.** `/yorunge kapat` yaz.

**Kaldırma.** Önce `/yorunge kapat` yaz, sonra şunu yapıştır:

```text
Yörünge temasını kaldır. Şu komutları çalıştır:
claude plugin uninstall yorunge-tema@yorunge
claude plugin marketplace remove yorunge
```

## Yapay zekâ için

Bu bölümün araçlar için kısa hâli [llms.txt](llms.txt) dosyasındadır (İngilizce).

| Konu | Bilgi |
|---|---|
| Amaç | Claude masaüstünün Code sekmesi için görsel tema (renkler ve hareketli SVG arka plan). Araç eklemez, dosya okumaz. Yalnız mesaj gönderildiğini fark edip sahneyi uyandırır, mesajın metnini kullanmaz. |
| Tür | Kanca modülü olan bir Claude Code eklentisi ("mod"). Eklenti `yorunge-tema`, pazar `yorunge`. |
| Kurulum | `claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema` (tek adımlı kurulum Claude Code 2.1.275 ya da üstünü ister) |
| Denendiği sürüm | Claude Code 2.1.358, kendi mod sınama aracıyla. Daha eski sürümler denenmedi. |
| Tek komut | `/yorunge [sözcük]`; boş bırakılırsa açar, bilinmeyen sözcükte kullanım satırını yazar ve çıkış kodu 2 döner |
| Varsayılanlar | Kurulunca açık, görünüm `koyu`, sahne `dengeli`, mesajlar Türkçe |
| Seçenek | `dil`: `tr` (varsayılan), `en`, `otomatik` (sistem diline göre) |
| Saklanan | Seçim, görünüm ve kademe ile `/custom-theme` kullanılan klasör ve oturumlar. Hepsi eklentinin yerel deposunda kalır. |
| Ağ | Yok. Sahnede betik, resim ya da dış bağlantı bulunmaz. |
| Sınırlar | Oturum başına tek tema. Terminalde sahne yok. Kare hızı gerçek cihazlarda ölçülmedi. |

Dosya yapısı, çalışma şeması ve ölçümler İngilizce bölümde: [For AI assistants](#for-ai-assistants).

## Lisans ve kaynaklar

[MIT](LICENSE). Güneş ve yengeçler özgün çizimdir; yengeç, Anthropic'in Claude maskotundan esinlenmiştir. Proje bağımsızdır, Anthropic ya da Google tarafından yapılmamış ve onaylanmamıştır. Claude ve maskotu Anthropic'e, Antigravity Google'a aittir. `make-colors.js`, Claude'un mod belgelerinin değiştirilmeden kopyalanmasını istediği yardımcı dosyadır; ayrı bir lisans metni yoktur.
