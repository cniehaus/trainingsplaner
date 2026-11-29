#!/usr/bin/env python3
"""Erzeugt die Obsidian-Vorlagen und Training.base aus uebungen.js.

Aufruf: python3 generate_vault.py /Pfad/zum/Vault
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).parent
raw = (HERE / "uebungen.js").read_text(encoding="utf-8")
DATA = json.loads(raw[raw.index("{"):raw.rindex("}") + 1])

EX = {e["key"]: e for e in DATA["uebungen"]}
GRUPPEN = {g: [e["key"] for e in DATA["uebungen"] if e["gruppe"] == g] for g in DATA["gruppen"]}
PLAENE = DATA["plaene"]

INFO = """Alles wird in den **Eigenschaften** oben eingetragen, die Tabelle ist nur die Übersicht.

- `…_kg`: Last als Zahl mit Punkt (`28.7`). Kurzhanteln pro Hand, Langhantel inklusive Stange, Körpergewicht `0`.
- `…_wdh`: Wiederholungen je Satz mit `/` getrennt, z. B. `10/10/9`, `L10/R9` oder bei Halteübungen `30s/25s`. Abweichende Last: `10@16/8`.
- Nicht gemachte Übungen und nicht genutzte Alternativen leer lassen – leer heißt „nicht gemacht“."""
NOTIZEN = "## Notizen\n\n- Tagesform und Anstrengung\n- Anpassung fürs nächste Mal\n"


def items_fuer_plan(p):
    out = []
    for it in PLAENE[p]["uebungen"]:
        e = dict(EX[it["key"]])
        e.update({k: v for k, v in it.items() if k in ("ziel", "aufbau", "haupt", "slot")})
        out.append(e)
    return out


def vorlage(plan, items, titel, intro):
    fm = ["---", 'created: "{{date:YYYY-MM-DD}}"', f"plan: {plan}", "abgeschlossen: false",
          "dauer_min:", "tags:", "  - training"]
    rows = ["| Übung | Gerät | Ziel | Start / Aufbau | Eigenschaften |", "|---|---|---|---|---|"]
    for e in items:
        k = e["key"]
        if e["kg"]:
            fm.append(f"{k}_kg:")
        fm.append(f"{k}_wdh:")
        props = (f"`{k}_kg` · " if e["kg"] else "") + f"`{k}_wdh`"
        name = f"**{e['name']}**" if e.get("haupt") else e["name"]
        rows.append(f"| {name} | {e['geraet']} | {e['ziel']} | {e['aufbau']} | {props} |")
    fm.append("---")
    body = (f"# {titel}\n\n[[Dashboards/Sport|Zum Dashboard]]\n\n{intro}{INFO}\n\n"
            + "\n".join(rows) + "\n\n" + NOTIZEN)
    for e in items:
        if e["key"] in DATA["hinweise"]:
            body += "\n" + DATA["hinweise"][e["key"]] + "\n"
    return "\n".join(fm) + "\n" + body


def q(s):
    return "'" + s.replace("'", "''") + "'"


def filled(k):
    return f"!note.{k}_wdh.isEmpty()"


def count_plan(p):
    slots = {}
    for it in PLAENE[p]["uebungen"]:
        slots.setdefault(it["slot"], []).append(it["key"])
    expr = " + ".join(f"if({' || '.join(filled(k) for k in ks)}, 1, 0)" for ks in slots.values())
    return expr, len(slots)


def base():
    erledigt = "(" + " + ".join(f"if({filled(k)}, 1, 0)" for k in EX) + ").toString()"
    for p in reversed(list(PLAENE)):
        expr, n = count_plan(p)
        erledigt = f'if(note.plan == "{p}", ({expr}).toString() + " / {n}", {erledigt})'
    muskeln = ("[" + ", ".join(f'if({" || ".join(filled(k) for k in ks)}, "{g}", "")'
                               for g, ks in GRUPPEN.items()) + '].filter(value != "").join(", ")')
    out = ["# Generiert von trainings-editor/generate_vault.py – Änderungen dort in uebungen.js vornehmen",
           "filters:", "  and:", "    - 'file.ext == \"md\"'", "    - 'file.inFolder(\"privat/Sport/Einheiten\")'",
           "    - 'note.abgeschlossen == true'", "    - '!note.created.isEmpty()'",
           "formulas:", f"  Erledigt: {q(erledigt)}", f"  Muskelgruppen: {q(muskeln)}",
           "properties:", "  file.name:", "    displayName: 'Einheit'", "  note.created:", "    displayName: 'Datum'",
           "  note.plan:", "    displayName: 'Plan'", "  note.dauer_min:", "    displayName: 'Dauer (min)'",
           "  formula.Erledigt:", "    displayName: 'Übungen erledigt'",
           "  formula.Muskelgruppen:", "    displayName: 'Muskelgruppen'"]
    for k, e in EX.items():
        if e["kg"]:
            out += [f"  note.{k}_kg:", f"    displayName: {q(e['name'] + ' kg')}"]
        out += [f"  note.{k}_wdh:", f"    displayName: {q(e['name'] + ' Wdh.' if e['kg'] else e['name'])}"]
    out.append("views:")

    def view(name, flt, cols, summ, limit=None, mode="and"):
        v = ["  - type: 'table'", f"    name: {q(name)}"]
        if limit:
            v.append(f"    limit: {limit}")
        if flt:
            v += ["    filters:", f"      {mode}:"] + [f"        - {q(f)}" for f in flt]
        v += ["    order:"] + [f"      - '{c}'" for c in cols]
        v += ["    sort:", "      - property: 'note.created'", "        direction: 'DESC'"]
        if summ:
            v += ["    summaries:"] + [f"      {c}: '{s}'" for c, s in summ]
        return v

    def excols(items):
        cols, summ = [], []
        for e in items:
            k = e["key"]
            if e["kg"]:
                cols.append(f"note.{k}_kg")
                summ.append((f"note.{k}_kg", "Max"))
            cols.append(f"note.{k}_wdh")
            if not e["kg"]:
                summ.append((f"note.{k}_wdh", "Filled"))
        return cols, summ

    out += view("Verlauf", [], ["file.name", "note.created", "note.plan", "formula.Muskelgruppen",
                                "formula.Erledigt", "note.dauer_min"], [("note.dauer_min", "Average")], limit=12)
    for p in PLAENE:
        items = items_fuer_plan(p)
        c, s = excols([e for e in items if e.get("haupt")])
        out += view(f"Plan {p}", [f'note.plan == "{p}"'], ["note.created", "formula.Erledigt"] + c, s)
        c, s = excols([e for e in items if not e.get("haupt")])
        out += view(f"Plan {p} · Zusatz", [f'note.plan == "{p}"'], ["note.created"] + c, s)
    for g, ks in GRUPPEN.items():
        c, s = excols([EX[k] for k in ks])
        out += view(g, [filled(k) for k in ks], ["note.created", "note.plan"] + c, s, mode="or")
    return "\n".join(out) + "\n"


def main():
    vault = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
    vorl = vault / "Dashboards" / "Vorlagen"
    for p, plan in PLAENE.items():
        (vorl / f"Training {p}.md").write_text(
            vorlage(p, items_fuer_plan(p), f"Training {p} · {plan['titel']}", "Hauptübungen sind fett. "),
            encoding="utf-8")
    for g, ks in GRUPPEN.items():
        intro = ("Baustein für einen freien Tag. Kombinierbar: Eine zweite Vorlage (z. B. „Training Rumpf“) "
                 "in dieselbe Notiz einfügen – Obsidian führt die Eigenschaften zusammen. "
                 "Ziele und Satzzahlen wie in den Plänen A–C. ")
        (vorl / f"Training {g}.md").write_text(
            vorlage("frei", [EX[k] for k in ks], f"Training · {g}", intro), encoding="utf-8")
    (vault / "Dashboards" / "Bases" / "Training.base").write_text(base(), encoding="utf-8")
    print("Vorlagen und Training.base geschrieben nach", vault)


if __name__ == "__main__":
    main()
