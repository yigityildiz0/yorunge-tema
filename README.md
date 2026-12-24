<a id="english"></a>

**English** · [Türkçe](#turkce)

# Orbit (Yörünge)

<p align="center">
  <img src="assets/logo.svg" width="112" height="112" alt="Orbit (Yörünge) logo">
</p>

A dark, calmly moving backdrop for the Code tab of the Claude desktop app: a sun, three tilted rings and pixel-art crabs, behind frosted-glass panels.

[![Latest release](https://img.shields.io/github/v/release/yigityildiz0/yorunge-tema?label=release)](https://github.com/yigityildiz0/yorunge-tema/releases/latest)
[![License: MIT](https://img.shields.io/github/license/yigityildiz0/yorunge-tema)](LICENSE)
[![Runs in: Claude desktop Code tab](https://img.shields.io/badge/runs_in-Claude_desktop_·_Code_tab-E0805C)](#installation)
[![Languages: EN | TR](https://img.shields.io/badge/lang-EN_%7C_TR-555)](#settings-in-detail)

<p align="center">
  <a href="https://github.com/yigityildiz0/yorunge-tema/releases/latest/download/yorunge-tema.zip"><img src="https://img.shields.io/badge/Download-yorunge--tema.zip-E0805C?style=for-the-badge&logo=github" alt="Download yorunge-tema.zip (latest release)"></a>
  <a href="#installation"><img src="https://img.shields.io/badge/Install-claude_plugin_install-7FB77E?style=for-the-badge&logo=anthropic" alt="Install with claude plugin install"></a>
  <a href="https://github.com/yigityildiz0/yorunge-tema/releases"><img src="https://img.shields.io/badge/Releases-all_versions-B48AD6?style=for-the-badge" alt="All releases"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/Changelog-what's_new-E3A93C?style=for-the-badge" alt="Changelog"></a>
</p>

Orbit adds a dark, gently moving background to the Code tab in Claude’s desktop app.  
Behind the glass panels, pixel crabs circle a sun along three tilted rings.  
The scene stays still when reduced motion is on and pauses after about 15 minutes of inactivity.

```mermaid
flowchart LR
    A["Start a Code session"] --> B{"Another supported theme<br/>takes over?"}
    B -->|Yes| C["Let that theme run"]
    B -->|No| D{"Reduced motion on?"}
    D -->|Yes| E["Show the still scene"]
    D -->|No| F["Show the moving scene"]
    F -->|Idle for about 15 minutes| E
    E -->|New prompt or turn| D
```

<p align="center">
  <a href="#installation"><img src="https://img.shields.io/badge/Install-7FB77E?style=for-the-badge" alt="Install"></a>
  <a href="#usage"><img src="https://img.shields.io/badge/Usage-E0805C?style=for-the-badge" alt="Usage"></a>
  <a href="#how-it-works"><img src="https://img.shields.io/badge/How%20it%20works-B48AD6?style=for-the-badge" alt="How it works"></a>
  <a href="#help-and-details"><img src="https://img.shields.io/badge/Help-E3A93C?style=for-the-badge" alt="Help"></a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/yorunge-durgun.svg">
    <img src="docs/img/yorunge-canli.svg" alt="Orbit: a 24-ray sun, three dashed tilted rings, three pixel crabs and three sparkles on the rings, stars in a dark sky" width="100%">
  </picture>
</p>

The image above is the scene SVG produced by `themes/yorunge/hooks/sahne.ts` itself (animated in your browser; with reduced motion on, the still copy is shown). It is not a screenshot of the desktop app.

It is a Claude Code mod (a plugin with a hooks module). It is for people who use the Code tab in a dark window and want a calm, moving backdrop that steps aside for other theme plugins instead of fighting them.

## Contents

| Start | Use | Understand | Reference |
|---|---|---|---|
| [What you see](#what-you-see) | [Usage](#usage) | [How it works](#how-it-works) | [Help and details](#help-and-details) |
| [Features](#features) | [Updating](#updating) | [Development](#development) | [Known limits](#known-limits) |
| [Installation](#installation) | | | [License](#license) |

## What you see

| Part | Details |
|---|---|
| **Sun** | 12 long and 12 short rays in two layers that turn in opposite directions (240 s and 360 s per turn), a lit disc and a pulsing halo. |
| **Rings** | Three dashed ellipses, tilted by 14 degrees. |
| **Crabs** | One per ring, 16x9 pixels, with three faces: normal (blinks every 7 s), `> <` and sunglasses. |
| **Sparkles** | One four-pointed sparkle per ring. |
| **Stars** | 90 stars that twinkle in 6 groups. |

<details>
<summary><b>Still image (PNG)</b></summary>

<p align="center">
  <img src="assets/yorunge.png" alt="Still frame of the Orbit scene: an orange 24-ray sun in the centre, three dotted tilted rings, three pixel crabs and two sparkles on a dark, starry background" width="100%">
</p>

A still frame of the same scene, for viewers where the animated SVG does not play.

</details>

## Features

- **Upright crabs on tilted rings:** the crab body is counter-rotated against the ring tilt, so the pixel grid stays straight. The legs step sideways all the time.
- **Depth:** an object on the front half of a ring is larger and brighter, on the back half smaller and dimmer. Scale moves in five fixed steps so the pixel edges do not shimmer. On the inner ring, an object disappears while it passes behind the sun.
- **Two copies of one scene:** a live copy with 34 SMIL animations and a still copy with none. The still copy is drawn when Claude Code's "reduce motion" setting (`prefersReducedMotion`) is on, or after about 15 minutes without a prompt or turn. The next prompt, turn or attached client brings the live copy back. The swap is a redraw only; the theme is never set again.
- **Readable text:** the glass panels are fairly opaque (`blur 14`, `opacity 0.56`). The colors come from `makeColors`; if its contrast check reports that the desktop will not paint the theme, the mod shows a warning toast at session start.
- **Desktop-safe SVG:** the scene uses only `rect`, `circle`, `ellipse`, `polygon`, `path`, `g`, radial gradients and SMIL. No script, no external resources. The tests check this element list, cap the live scene at 36 animations and limit its size.
- **Plays well with other themes:** it hands over to Anthropic's `/custom-theme` and `rainy-window` (see [How it works](#how-it-works)).
- **Frame time:** not measured on a real desktop or phone.
- **Language:** messages in Turkish (default) or English, set with the `dil` option (`tr`, `en`, `otomatik`).

## Installation

Requires the Claude desktop app (Code tab). Tested with Claude Code 2.1.345; older versions were not tried (the `backdrop.scene` field the mod uses is documented for 2.1.323 or later).

**In a Claude Code session:**

```
/plugin marketplace add yigityildiz0/yorunge-tema
/plugin install yorunge-tema@yorunge
```

**One step in a shell** (adds the marketplace first if it is not added yet):

```
claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema
```

Add `--config dil=en` to that command for English messages. The theme is made for dark mode only; if the app window is light, switch its appearance to dark.

<details>
<summary><b>Install from the downloaded zip (offline)</b></summary>

1. Download [`yorunge-tema.zip`](https://github.com/yigityildiz0/yorunge-tema/releases/latest/download/yorunge-tema.zip) and unzip it.
2. Add the unzipped folder as a local marketplace. Use the folder that contains `.claude-plugin/marketplace.json`, and start a relative path with `./` or `../` (a bare `name/name` is read as a GitHub repository):

   ```
   /plugin marketplace add ./yorunge-tema
   /plugin install yorunge-tema@yorunge
   ```

A marketplace added from a local folder does not pull new versions from GitHub. To update, download the new zip, or install from GitHub as shown above.

</details>

## Usage

| Command | What it does |
|---|---|
| `/yorunge on` (or `/yorunge aç`) | Turns the theme on persistently. First runs `/rainy-window off` and `/custom-theme off`, removes this project's recorded Anthropic choice, then sets Orbit. |
| `/yorunge session` (or `/yorunge oturum`) | Sets the theme for this session only. Nothing persistent changes. |
| `/yorunge off` (or `/yorunge kapat`) | Turns the theme off persistently and clears it. |

Any other argument prints the usage line and returns exit code 2.

<details>
<summary><b>All accepted words</b></summary>

Arguments are compared in lower case and without diacritics, so `aç`, `AÇ` and `ac` are the same.

| Action | Accepted words |
|---|---|
| On (persistent) | *(empty)*, `on`, `ac`/`aç`, `open`, `enable`, `start`, `baslat`/`başlat` |
| This session only | `session`, `oturum`, `sohbet`, `chat`, `this`, `only`, `sadece`, `yalniz`/`yalnız` |
| Off (persistent) | `off`, `kapa`, `kapat`, `close`, `disable`, `none`, `sil`, `kaldir`/`kaldır`, `stop` |

</details>

## How it works

### Who owns the theme at session start

Only one theme stands in a session, and the last `$.theme.set` call wins, whichever plugin made it. Orbit therefore checks two things before it sets itself:

```mermaid
flowchart TD
    A["session.start"] --> B["Register the /yorunge command<br/>start the idle timer"]
    B --> C{"Store flag off = true?<br/>set by /yorunge off or /rainy-window on"}
    C -- "yes" --> X["Do not set a theme<br/>the other owner keeps it"]
    C -- "no" --> D{"Anthropic choice recorded<br/>for this folder p:cwd<br/>or this session s:id?"}
    D -- "yes" --> X
    D -- "no" --> E{"makeColors reports<br/>desktop will not paint?"}
    E -- "yes" --> F["Show contrast toast"]
    E -- "no" --> G["$.theme.set: Orbit colors<br/>and backdrop scene"]
    F --> G
```

Orbit stays out of the way when it has been switched off or when Anthropic's `/custom-theme` was chosen for this folder or session. Otherwise it sets its own colors and backdrop.

The records come from commands the user types:

- **Anthropic `theme-examples`:** `/custom-theme <name>` records a claim for this folder; with a trailing `session` it records it for this session only. `/custom-theme off` removes the claim. An unknown name is not recorded. A pick made with the card buttons runs no command, so it cannot be recorded: type the command for a lasting choice.
- **`rainy-window`:** `/rainy-window on` sets Orbit's `off` flag; `/rainy-window off` removes it and sets Orbit again.
- Commands run by other plugins are ignored. If these plugins are not installed, Orbit works on its own without errors.

### The `/yorunge` command

```mermaid
flowchart TD
    A["/yorunge argument"] --> N["Normalize: lower case,<br/>no diacritics"]
    N --> K{"Which word?"}
    K -- "off, kapat ..." --> O1["Store off = true"] --> O2["$.theme.clear"] --> O3["Reply: theme is off"]
    K -- "session, oturum ..." --> S1["$.theme.set"] --> S2["Reply: on for this session<br/>or: this surface cannot draw it"]
    K -- "empty, on, aç ..." --> A1["Queue for the next tick<br/>clock.after 0"]
    A1 --> A2["/rainy-window off"] --> A3["/custom-theme off"] --> A4["Remove this folder's claim<br/>delete the off flag"] --> A5["$.theme.set"] --> A6["Toast: theme is on"]
    K -- "anything else" --> U["Usage text, exit code 2"]
```

`on` clears the other owners first and sets Orbit last, because clearing a theme removes whichever theme is standing. Commands of other plugins can only run after the hook that started them returns, so that work is moved to the next tick.

### Scene layers

```mermaid
flowchart TB
    R["Backdrop render on desktop or mobile"] --> Q{"Reduce motion on<br/>or about 15 min idle?"}
    Q -- "no" --> L["Live copy: 34 animations"]
    Q -- "yes" --> T["Still copy: no SMIL,<br/>first frame of the same scene"]
    L --> S
    T --> S
    subgraph S["SVG 1600x900, slice to fill the window, back to front"]
        direction TB
        S1["1 Background: radial gradient"]
        S2["2 Stars: 90 in 6 twinkle groups"]
        S3["3 Sun: halo, 12 short rays, 12 long rays, disc"]
        S4["4 Orbit group tilted by 14 degrees:<br/>3 dashed rings, 3 crabs, 3 sparkles"]
        S1 --> S2 --> S3 --> S4
    end
    S --> G["Desktop draws glass panels<br/>blur 14, opacity 0.56 over the scene"]
```

The live and still copies are built once and cached. The 34 animations are: 6 orbiting objects x 3 (path, scale, opacity), 6 leg groups, 1 blink, 6 star groups, 2 sun spins and 1 halo pulse.

### Idle check

```mermaid
flowchart LR
    P["prompt.submit<br/>turn.start<br/>session.attach"] --> W["Mark activity<br/>if still: redraw live"]
    T["Timer every 60 s"] --> C{"No activity for<br/>15 checks in a row?"}
    C -- "yes" --> I["Mark idle<br/>redraw still copy"]
    C -- "no" --> T
```

The redraw uses `$.ui.invalidate`; it never sets or clears a theme, so a theme you switched off does not come back on its own.

## Updating

Tell your AI assistant **“update”**: the copy you downloaded carries [UPDATE.md](UPDATE.md), which gives it the repository, your version and the safe steps.

According to the [Claude Code docs](https://code.claude.com/docs/en/plugins/loading#which-marketplaces-and-plugins-auto-update), auto-update is on by default only for Anthropic's official marketplaces and those added from claude.ai, so for this one you update by hand:

```
claude plugin marketplace update yorunge
claude plugin update yorunge-tema@yorunge
```

Or turn on auto-update for the marketplace in the Marketplaces tab of the `/plugin` menu. A restart is needed to apply an update. See the [changelog](CHANGELOG.md) for what changed.

## Help and details

<details>
<summary><b>Troubleshooting</b></summary>

**The theme shows in one chat but not in another.** Root cause: one theme per session, and Orbit does not set itself at session start when (a) its `off` flag is set (`/yorunge off` or `/rainy-window on`), or (b) an Anthropic `/custom-theme` choice is recorded for that chat's folder or session. Chats in different folders can therefore differ. Fix: run `/yorunge on` in that chat (clears the flag and the folder's claim), or `/yorunge session` for that chat only, or `/custom-theme off` in that folder.

**"This surface cannot draw it."** The theme was set, but the current surface does not draw backdrops. The scene is drawn only on the desktop and mobile surfaces.

**Nothing appears in a session.** Check the two causes in the first entry above. Then run `/yorunge session`: it sets the theme for this session and tells you if the surface cannot draw it.

**The scene stopped moving.** Either reduce motion is on in Claude Code, or the window was idle for about 15 minutes. A new prompt brings the animation back.

**A warning about text contrast appears at session start.** The `makeColors` contrast check reported that the desktop will not paint the theme. The text contrast is below the desktop threshold; Orbit still calls `$.theme.set`, but the desktop may not paint it. If you see this, open an issue with your Claude Code version.

</details>

<details>
<summary><b>FAQ</b></summary>

**Does it work in the terminal (CLI)?** No backdrop is drawn there. The scene is drawn only on the desktop and mobile surfaces; elsewhere `/yorunge session` tells you the surface cannot draw it.

**Does it work with a light window?** It is made for dark mode only (`only: 'dark'` in `makeColors`). Switch the app appearance to dark.

**Will it fight my other theme plugins?** It hands over to Anthropic's `/custom-theme` and `rainy-window` as described in [How it works](#how-it-works). Other theme plugins are not tracked: the last `$.theme.set` in a session wins.

**How heavy is the animation?** Frame time was not measured. The live scene is capped at 36 animations by the tests (it has 34), and after about 15 idle minutes the still copy with no animation is drawn.

**Do I need `theme-examples` or `rainy-window`?** No. They are optional; without them Orbit works on its own.

</details>

<a id="settings-in-detail"></a>
<details>
<summary><b>Settings in detail</b></summary>

| Option | Values | Default | Effect |
|---|---|---|---|
| `dil` | `tr`, `en`, `otomatik` | `tr` | Language of the theme name (Yörünge or Orbit), replies, toasts, the command description and the scene's alt text. `otomatik` picks English or Turkish from the `language` setting, then `LC_ALL`, `LC_MESSAGES`, `LANG`, then the system locale; if none matches, Turkish. |

The shell install command does not ask for `dil`, so it stays `tr` until you set it:

- At install time: `claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema --config dil=en`
- In a session: `/plugin configure yorunge-tema@yorunge` opens the options dialog.
- In a shell: `claude plugin configure yorunge-tema@yorunge` only lists the options and whether they are set. To save a value, pipe it in (needs Claude Code 2.1.285 or later; restart Claude Code to apply it):

  ```
  echo '{"dil":"en"}' | claude plugin configure yorunge-tema@yorunge --values-stdin
  ```

See the [plugin CLI reference](https://code.claude.com/docs/en/plugins/cli-reference#plugin-configure).

Fixed values (not options): glass panels `blur 14`, `opacity 0.56`; idle threshold about 15 minutes, checked every 60 s.

</details>

<details>
<summary><b>Uninstall</b></summary>

To turn the theme off but keep the plugin, run `/yorunge off`.

To remove the plugin:

```
claude plugin uninstall yorunge-tema@yorunge
```

To remove the marketplace too (this also uninstalls every plugin installed from it):

```
claude plugin marketplace remove yorunge
```

Restart open sessions afterwards; they keep running the plugin until then. See the [plugin CLI reference](https://code.claude.com/docs/en/plugins/cli-reference#plugin-uninstall) for what an uninstall deletes and keeps.

</details>

<details>
<summary><b>Privacy and network</b></summary>

- `plugin.json` declares no `network.hosts`, and the validator's list of engine calls for the module contains no network API. The mod sends nothing anywhere.
- It keeps two keys in its own plugin store on your machine: `off` (true or absent) and `iddia`, a list of at most 200 entries of the form `p:<folder path>` or `s:<session id>` recording where an Anthropic theme was chosen. Nothing is written to files or environment variables.
- It reads `LANG`, `LC_ALL`, `LC_MESSAGES`, the `language` setting and the system locale (through `Intl`, in `themes/yorunge/hooks/dil.ts`) only when `dil` is `otomatik`, to pick English or Turkish; what it reads is sent nowhere. For the still copy it reads the `prefersReducedMotion` setting.

</details>

## Development

The plugin lives in `themes/yorunge`. Tests use Claude Code's own mod test runner (19 tests):

```
claude plugin validate themes/yorunge
claude plugin test themes/yorunge
```

| File | Role |
|---|---|
| `hooks/register.ts` | Theme setup, the `/yorunge` command, hand-over with other theme plugins |
| `hooks/sahne.ts` | Backdrop scene (plain SVG + SMIL) |
| `hooks/hareket.ts` | Still copy while idle or with reduced motion on |
| `hooks/dil.ts` | Turkish and English messages, language choice |
| `hooks/make-colors.js` | Color helper from Claude's mod documentation, unmodified |
| `tests/tema.test.ts` | The 19 plugin tests |

The preview SVGs in `docs/img/` are the output of `sceneSvg(false)` and `sceneSvg(true)` from `themes/yorunge/hooks/sahne.ts`.

## Known limits

- The mod and theme API of Claude Code is early access and may change.
- No visual test was done on a real desktop or phone; only the mod test runner and an SVG preview in a browser were used.

## Related projects

- Anthropic's `theme-examples` (`/custom-theme`) and `rainy-window`: Orbit hands over to both as described above. They are separate plugins and not required.

## License

MIT, see [`LICENSE`](LICENSE). `themes/yorunge/hooks/make-colors.js` is a helper file that Claude's mod documentation asks authors to copy unchanged into their own plugins. It has no separate licence text, and it is kept unmodified here.

The sun and the crab are original drawings. This project is not affiliated with or endorsed by Anthropic; "Claude" is a trademark of Anthropic.

---

<a id="turkce"></a>

[English](#english) · **Türkçe**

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

Yörünge, Claude masaüstü uygulamasındaki Code sekmesine koyu renkli, yavaşça hareket eden bir arka plan ekler.  
Cam panellerin ardında piksel yengeçler, üç eğik halka boyunca güneşin etrafında dolaşır.  
Hareketi azaltma ayarı açıksa sahne sabit kalır. Yaklaşık 15 dakika işlem yapılmazsa hareket durur.

```mermaid
flowchart LR
    A["Code oturumu başlar"] --> B{"Desteklenen başka bir tema<br/>devreye giriyor mu?"}
    B -->|Evet| C["Diğer tema kullanılır"]
    B -->|Hayır| D{"Hareketi azaltma<br/>ayarı açık mı?"}
    D -->|Evet| E["Sabit sahne görünür"]
    D -->|Hayır| F["Hareketli sahne görünür"]
    F -->|Yaklaşık 15 dakika işlem yoksa| E
    E -->|Yeni istem veya konuşma turu| D
```

<p align="center">
  <a href="#kurulum"><img src="https://img.shields.io/badge/Kurulum-7FB77E?style=for-the-badge" alt="Kurulum"></a>
  <a href="#kullanım"><img src="https://img.shields.io/badge/Kullan%C4%B1m-E0805C?style=for-the-badge" alt="Kullanım"></a>
  <a href="#nasıl-çalışır"><img src="https://img.shields.io/badge/Nas%C4%B1l%20%C3%A7al%C4%B1%C5%9F%C4%B1r-B48AD6?style=for-the-badge" alt="Nasıl çalışır"></a>
  <a href="#yardım-ve-ayrıntılar"><img src="https://img.shields.io/badge/Yard%C4%B1m-E3A93C?style=for-the-badge" alt="Yardım"></a>
</p>

<p align="center">
  <picture>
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

Yapay zekâ asistanına **“güncelle”** demek yeterli: indirilen klasördeki [UPDATE.md](UPDATE.md) ona depoyu, kurulu sürümü ve güvenli adımları söyler.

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
