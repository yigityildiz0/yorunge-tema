# Yörünge / Orbit (plugin)

Dark theme for the Claude desktop Code tab. See the repository [README](../../README.md) ([Türkçe](../../README.tr.md)) for the overview, diagrams and commands.

```
claude plugin install yorunge-tema --marketplace yigityildiz0/yorunge-tema
```

- `hooks/register.ts`: theme setup, the `/yorunge` command, hand-over with other theme plugins
- `hooks/sahne.ts`: backdrop scene (plain SVG + SMIL)
- `hooks/hareket.ts`: still copy while idle or with reduced motion on
- `hooks/dil.ts`: Turkish and English messages
- `tests/`: `claude plugin test themes/yorunge`
