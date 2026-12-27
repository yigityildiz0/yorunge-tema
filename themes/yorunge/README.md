# Yörünge / Orbit (plugin)

Dark and light theme for the Claude desktop Code tab. See the repository [README](../../README.md) ([Türkçe](../../README.tr.md)) for the overview, diagrams and commands.

```
claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema
```

- `hooks/register.ts`: entry point
- `hooks/cekirdek.ts`: the `/yorunge` command, the saved choice and when the theme is set
- `hooks/yorunge.ts`, `hooks/palet.ts`: theme definition and colors
- `hooks/sahne.ts`: backdrop scene (plain SVG + SMIL)
- `hooks/hareket.ts`: still copy while idle or with reduced motion on
- `hooks/dil.ts`: Turkish and English messages
- `themes/`: two color themes for the terminal
- `tests/`: `claude plugin test themes/yorunge`
