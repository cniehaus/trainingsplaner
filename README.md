# Trainingsplaner

Kleiner Editor für Homegym-Einheiten. Man wählt eine Vorlage (Plan A/B/C oder eine Muskelgruppe), passt die Übungen per Dropdown an und legt die Notiz per `obsidian://new` direkt im Obsidian-Vault an.

- `uebungen.js` – einzige Quelle für Übungen, Pläne und Muskelgruppen
- `index.html` – der Editor (läuft ohne Build, auch lokal per Doppelklick)
- `bogen.html` – A4-Trainingsbogen zum Ausdrucken (Papier-Protokoll)
- `generate_vault.py` – erzeugt daraus die Obsidian-Vorlagen und `Training.base`:

```sh
python3 generate_vault.py ~/Documents/obsidian
```

Property-Namen (`key` in `uebungen.js`) nicht umbenennen, sonst passen alte Einheiten nicht mehr zu den Ansichten.
