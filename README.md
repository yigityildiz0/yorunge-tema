**English** · [Türkçe](README.tr.md)

# Orbit (Yörünge)

A dark theme for the Code tab of the Claude desktop app. A 24-ray sun sits in the middle of the window, three tilted rings circle it, and pixel-art crabs and sparkles travel along the rings while stars twinkle behind. The scene stays behind the conversation, under frosted-glass panels.

It is a Claude Code mod (a plugin with a hooks module). It is for people who use the Code tab in a dark window and want a calm, moving backdrop that steps aside for other theme plugins instead of fighting them.

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/yorunge-durgun.svg">
    <img src="docs/img/yorunge-canli.svg" alt="Orbit: a 24-ray sun, three dashed tilted rings, three pixel crabs and three sparkles on the rings, stars in a dark sky" width="100%">
  </picture>
</p>

The image above is the scene SVG produced by `themes/yorunge/hooks/sahne.ts` itself (animated in your browser; with reduced motion on, the still copy is shown). It is not a screenshot of the desktop app.

1. **Sun:** 12 long and 12 short rays in two layers that turn in opposite directions (240 s and 360 s per turn), a lit disc and a pulsing halo.
2. **Rings:** three dashed ellipses, tilted by 14 degrees.
3. **Crabs:** one per ring, 16x9 pixels, with three faces: normal (blinks every 7 s), `> <` and sunglasses.
4. **Sparkles:** one four-pointed sparkle per ring.
5. **Stars:** 90 stars that twinkle in 6 groups.

## Features

- **Upright crabs on tilted rings:** the crab body is counter-rotated against the ring tilt, so the pixel grid stays straight. The legs step sideways all the time.
- **Depth:** an object on the front half of a ring is larger and brighter, on the back half smaller and dimmer. Scale moves in five fixed steps so the pixel edges do not shimmer. On the inner ring, an object disappears while it passes behind the sun.
- **Two copies of one scene:** a live copy with 34 SMIL animations and a still copy with none. The still copy is drawn when Claude Code's "reduce motion" setting (`prefersReducedMotion`) is on, or after about 15 minutes without a prompt or turn. The next prompt brings the live copy back. The swap is a redraw only; the theme is never set again.
- **Readable text:** the glass panels are fairly opaque (`blur 14`, `opacity 0.56`). The colors come from `makeColors`; if its contrast check reports that the desktop will not paint the theme, the mod shows a warning toast at session start.
- **Desktop-safe SVG:** the scene uses only `rect`, `circle`, `ellipse`, `polygon`, `path`, `g`, radial gradients and SMIL. No script, no external resources. The tests check this element list, cap the live scene at 36 animations and limit its size.
- **Frame time:** not measured on a real desktop or phone.
- **Language:** messages in Turkish (default) or English, set with the `dil` option (`tr`, `en`, `otomatik`).

## Installation

Requires the Claude desktop app (Code tab). Tested with Claude Code 2.1.345; older versions were not tried (the `backdrop.scene` field the mod uses is documented for 2.1.323 or later).

```
/plugin marketplace add yigityildiz0/yorunge-tema
/plugin install yorunge-tema@yorunge
```

One-step alternative in a shell (adds the marketplace first if it is not added yet):

```
claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema
```

The theme is made for dark mode only. If the app window is light, switch its appearance to dark.

The shell command does not ask for the `dil` (language) option, so it stays at its default `tr` until you set it. Pass `--config dil=en` when installing, or change it later:

- In a session: `/plugin configure yorunge-tema@yorunge` opens the options dialog.
- In a shell: `claude plugin configure yorunge-tema@yorunge` only lists the options and whether they are set. To save a value, pipe it in: `echo '{"dil":"en"}' | claude plugin configure yorunge-tema@yorunge --values-stdin` (needs Claude Code 2.1.285 or later; restart Claude Code to apply it).

See the [plugin CLI reference](https://code.claude.com/docs/en/plugins/cli-reference#plugin-configure).

## Usage

| Command | What it does |
|---|---|
| `/yorunge on` (or `/yorunge aç`) | Turns the theme on persistently. First runs `/rainy-window off` and `/custom-theme off`, removes this project's recorded Anthropic choice, then sets Orbit. |
| `/yorunge session` (or `/yorunge oturum`) | Sets the theme for this session only. Nothing persistent changes. |
| `/yorunge off` (or `/yorunge kapat`) | Turns the theme off persistently and clears it. |

Any other argument prints the usage line and returns exit code 2.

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

## Updating

According to the [Claude Code docs](https://code.claude.com/docs/en/plugins/loading#which-marketplaces-and-plugins-auto-update), auto-update is on by default only for Anthropic's official marketplaces and those added from claude.ai, so for this one you update by hand:

```
claude plugin marketplace update yorunge
claude plugin update yorunge-tema@yorunge
```

Or turn on auto-update for the marketplace in the Marketplaces tab of the `/plugin` menu. A restart is needed to apply an update.

## Troubleshooting

**The theme shows in one chat but not in another.** Root cause: one theme per session, and Orbit does not set itself at session start when (a) its `off` flag is set (`/yorunge off` or `/rainy-window on`), or (b) an Anthropic `/custom-theme` choice is recorded for that chat's folder or session. Chats in different folders can therefore differ. Fix: run `/yorunge on` in that chat (clears the flag and the folder's claim), or `/yorunge session` for that chat only, or `/custom-theme off` in that folder.

**"This surface cannot draw it."** The theme was set, but the current surface does not draw backdrops. The scene is drawn only on the desktop and mobile surfaces.

**Nothing appears in a session.** Check the two causes in the first entry above. Then run `/yorunge session`: it sets the theme for this session and tells you if the surface cannot draw it.

**The scene stopped moving.** Either reduce motion is on in Claude Code, or the window was idle for about 15 minutes. A new prompt brings the animation back.

## Privacy and network

- `plugin.json` declares no `network.hosts`, and the validator's list of engine calls for the module contains no network API. The mod sends nothing anywhere.
- It keeps two keys in its own plugin store on your machine: `off` (true or absent) and `iddia`, a list of at most 200 entries of the form `p:<folder path>` or `s:<session id>` recording where an Anthropic theme was chosen. Nothing is written to files or environment variables.
- It reads `LANG`, `LC_ALL`, `LC_MESSAGES`, the `language` setting and the system locale (through `Intl`, in `themes/yorunge/hooks/dil.ts`) only when `dil` is `otomatik`, to pick English or Turkish; what it reads is sent nowhere. For the still copy it reads the `prefersReducedMotion` setting.

## Development

The plugin lives in `themes/yorunge`. Tests use Claude Code's own mod test runner (19 tests):

```
claude plugin validate themes/yorunge
claude plugin test themes/yorunge
```

The preview SVGs in `docs/img/` are the output of `sceneSvg(false)` and `sceneSvg(true)` from `themes/yorunge/hooks/sahne.ts`.

## Known limits

- The mod and theme API of Claude Code is early access and may change.
- No visual test was done on a real desktop or phone; only the mod test runner and an SVG preview in a browser were used.

## Related projects

- Anthropic's `theme-examples` (`/custom-theme`) and `rainy-window`: Orbit hands over to both as described above. They are separate plugins and not required.

## License

MIT, see [`LICENSE`](LICENSE). `themes/yorunge/hooks/make-colors.js` is a helper file that Claude's mod documentation asks authors to copy unchanged into their own plugins. It has no separate licence text, and it is kept unmodified here.

The sun and the crab are original drawings. This project is not affiliated with or endorsed by Anthropic; "Claude" is a trademark of Anthropic.
