// Gemeinsame Übungsliste für Editor (index.html) und Obsidian-Vorlagen (generate_vault.py)
window.UEBUNGEN = {
  "gruppen": [
    "Beine",
    "Oberkörper",
    "Arme",
    "Rumpf"
  ],
  "uebungen": [
    {
      "key": "goblet_squat",
      "name": "Goblet Squat, tief",
      "geraet": "Kettlebell oder Kurzhantel",
      "ziel": "2 × 6–10",
      "aufbau": "20-kg-Kettlebell; wenn zu leicht: Kurzhantel mit Scheiben",
      "kg": true,
      "gruppe": "Beine"
    },
    {
      "key": "split_squat",
      "name": "Bulgarian Split Squat",
      "geraet": "FB90, ggf. Kurzhanteln",
      "ziel": "2 × 8–12 pro Bein",
      "aufbau": "Hinterer Fuß auf der FB90; Einstieg: Split Squat mit beiden Füßen am Boden",
      "kg": true,
      "gruppe": "Beine"
    },
    {
      "key": "rdl_lh",
      "name": "Rumänisches Kreuzheben mit Langhantel",
      "geraet": "Langhantel",
      "ziel": "2 × 6–10",
      "aufbau": "",
      "kg": true,
      "gruppe": "Beine"
    },
    {
      "key": "rdl_kb",
      "name": "Rumänisches Kreuzheben mit Kettlebell",
      "geraet": "Kettlebell",
      "ziel": "2 × 6–10",
      "aufbau": "Alternative; 20 kg wird schnell zu leicht",
      "kg": true,
      "gruppe": "Beine"
    },
    {
      "key": "beincurl_fb90",
      "name": "Beincurl an der FB90",
      "geraet": "FB90 + Beinmodul",
      "ziel": "2 × 10–15",
      "aufbau": "",
      "kg": true,
      "gruppe": "Beine"
    },
    {
      "key": "beincurl_handtuch",
      "name": "Handtuch-Beincurl",
      "geraet": "Handtuch",
      "ziel": "2 × 10–15",
      "aufbau": "Alternative, bis der Verschluss fest sitzt",
      "kg": false,
      "gruppe": "Beine"
    },
    {
      "key": "beinstrecken_fb90",
      "name": "Beinstrecken an der FB90",
      "geraet": "FB90 + Beinmodul",
      "ziel": "2 × 10–15",
      "aufbau": "Ersatz für Beinpresse",
      "kg": true,
      "gruppe": "Beine"
    },
    {
      "key": "wadenheben_stehend",
      "name": "Wadenheben stehend, einbeinig",
      "geraet": "Kurzhantel + Hantelscheibe",
      "ziel": "2 × 10–15 pro Bein",
      "aufbau": "Vorfuß auf der Scheibe, 2 s Pause unten in der Dehnung",
      "kg": true,
      "gruppe": "Beine"
    },
    {
      "key": "wadenheben_sitzend",
      "name": "Wadenheben sitzend",
      "geraet": "Kurzhanteln + Flachbank + Hantelscheibe",
      "ziel": "2 × 10–15",
      "aufbau": "Hanteln auf den Knien, Vorfuß auf der Scheibe",
      "kg": true,
      "gruppe": "Beine"
    },
    {
      "key": "schraegbank_kh",
      "name": "Schrägbankdrücken mit Kurzhanteln",
      "geraet": "Kurzhanteln + FB90",
      "ziel": "4 × 8–12",
      "aufbau": "",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "bankdruecken_lh",
      "name": "Flachbankdrücken mit Langhantel",
      "geraet": "Langhantel + Flachbank",
      "ziel": "3 × 8–12",
      "aufbau": "28,7 kg bei sicherer Ablage",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "bankdruecken_kh",
      "name": "Flachbankdrücken mit Kurzhanteln",
      "geraet": "Kurzhanteln + Flachbank",
      "ziel": "3 × 8–12",
      "aufbau": "Alternative zur Langhantel",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "schulterdruecken_kh",
      "name": "Schulterdrücken mit Kurzhanteln, sitzend",
      "geraet": "Kurzhanteln + FB90",
      "ziel": "3 × 8–12",
      "aufbau": "Lehne der FB90 senkrecht",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "rudern_brust",
      "name": "Brustgestütztes Rudern mit Kurzhanteln",
      "geraet": "Kurzhanteln + FB90",
      "ziel": "4 × 8–12",
      "aufbau": "",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "rudern_einarmig",
      "name": "Einarmiges Kurzhantelrudern, Ellbogen eng",
      "geraet": "Kurzhantel + Flachbank",
      "ziel": "3 × 8–12 pro Seite",
      "aufbau": "Ersatz für Latziehen: Zug zur Hüfte",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "rudern_lh",
      "name": "Langhantelrudern vorgebeugt",
      "geraet": "Langhantel",
      "ziel": "3 × 6–12",
      "aufbau": "Ersatz für Klimmzüge",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "tbar_rudern",
      "name": "T-Bar-Rudern",
      "geraet": "Langhantel + Landmine + T-Bar-Griff",
      "ziel": "3 × 6–12",
      "aufbau": "Alternative, wenn der Aufbau passt",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "seitheben",
      "name": "Seitheben",
      "geraet": "3-kg-Hanteln",
      "ziel": "3 × 12–20",
      "aufbau": "3 kg je Hand",
      "kg": true,
      "gruppe": "Oberkörper"
    },
    {
      "key": "trizeps_ueberkopf",
      "name": "Trizepsstrecken über Kopf",
      "geraet": "Kurzhantel + FB90",
      "ziel": "2 × 10–15",
      "aufbau": "Im Wechsel mit Schrägbank-Curls",
      "kg": true,
      "gruppe": "Arme"
    },
    {
      "key": "trizeps_liegend",
      "name": "Trizepsstrecken im Liegen",
      "geraet": "Kurzhanteln + Flachbank",
      "ziel": "2 × 10–15",
      "aufbau": "Im Wechsel mit Hammer-Curls",
      "kg": true,
      "gruppe": "Arme"
    },
    {
      "key": "schraegbank_curls",
      "name": "Schrägbank-Curls",
      "geraet": "Kurzhanteln + FB90",
      "ziel": "2 × 10–15",
      "aufbau": "Im Wechsel mit Trizepsstrecken",
      "kg": true,
      "gruppe": "Arme"
    },
    {
      "key": "hammer_curls",
      "name": "Hammer-Curls",
      "geraet": "Kurzhanteln",
      "ziel": "2 × 10–15",
      "aufbau": "Im Wechsel mit Trizepsstrecken",
      "kg": true,
      "gruppe": "Arme"
    },
    {
      "key": "curls_pult",
      "name": "Curls am Curlpult",
      "geraet": "Kurzhanteln + FB90 + Curlpult",
      "ziel": "2 × 10–15",
      "aufbau": "Im Wechsel mit Trizepsstrecken",
      "kg": true,
      "gruppe": "Arme"
    },
    {
      "key": "reverse_crunch",
      "name": "Reverse Crunch auf der Bank",
      "geraet": "FB90",
      "ziel": "2 × 10–15",
      "aufbau": "Ersatz für hängendes Knieheben",
      "kg": false,
      "gruppe": "Rumpf"
    },
    {
      "key": "crunch",
      "name": "Crunch mit Zusatzgewicht",
      "geraet": "Hantelscheibe",
      "ziel": "2 × 10–15",
      "aufbau": "Ersatz für Kabel-Crunch",
      "kg": true,
      "gruppe": "Rumpf"
    },
    {
      "key": "situps",
      "name": "Sit-ups",
      "geraet": "",
      "ziel": "2 × 10–15",
      "aufbau": "Körpergewicht",
      "kg": false,
      "gruppe": "Rumpf"
    },
    {
      "key": "unterarmstuetz",
      "name": "Unterarmstütz",
      "geraet": "",
      "ziel": "2 × 30–60 Sek.",
      "aufbau": "Körpergewicht",
      "kg": false,
      "gruppe": "Rumpf"
    }
  ],
  "plaene": {
    "A": {
      "titel": "Kniebeuge",
      "uebungen": [
        {
          "key": "goblet_squat",
          "slot": 1,
          "haupt": true
        },
        {
          "key": "schraegbank_kh",
          "slot": 2,
          "haupt": true
        },
        {
          "key": "rudern_brust",
          "slot": 3,
          "haupt": true
        },
        {
          "key": "beincurl_fb90",
          "slot": 4
        },
        {
          "key": "beincurl_handtuch",
          "slot": 4
        },
        {
          "key": "seitheben",
          "slot": 5
        },
        {
          "key": "wadenheben_stehend",
          "slot": 6
        },
        {
          "key": "trizeps_ueberkopf",
          "slot": 7
        },
        {
          "key": "schraegbank_curls",
          "slot": 8
        },
        {
          "key": "reverse_crunch",
          "slot": 9
        }
      ]
    },
    "B": {
      "titel": "Hüftbeuge",
      "uebungen": [
        {
          "key": "rdl_lh",
          "slot": 1,
          "haupt": true
        },
        {
          "key": "rdl_kb",
          "slot": 1,
          "haupt": true
        },
        {
          "key": "rudern_einarmig",
          "slot": 2,
          "haupt": true
        },
        {
          "key": "bankdruecken_lh",
          "slot": 3,
          "haupt": true
        },
        {
          "key": "bankdruecken_kh",
          "slot": 3,
          "haupt": true
        },
        {
          "key": "beinstrecken_fb90",
          "slot": 4
        },
        {
          "key": "seitheben",
          "slot": 5,
          "ziel": "4 × 12–20"
        },
        {
          "key": "wadenheben_sitzend",
          "slot": 6
        },
        {
          "key": "trizeps_liegend",
          "slot": 7
        },
        {
          "key": "hammer_curls",
          "slot": 8
        },
        {
          "key": "crunch",
          "slot": 9
        }
      ]
    },
    "C": {
      "titel": "Einbeinig",
      "uebungen": [
        {
          "key": "split_squat",
          "slot": 1,
          "haupt": true
        },
        {
          "key": "bankdruecken_kh",
          "slot": 2,
          "haupt": true,
          "aufbau": ""
        },
        {
          "key": "rudern_lh",
          "slot": 3,
          "haupt": true
        },
        {
          "key": "tbar_rudern",
          "slot": 3,
          "haupt": true
        },
        {
          "key": "beincurl_fb90",
          "slot": 4
        },
        {
          "key": "beincurl_handtuch",
          "slot": 4
        },
        {
          "key": "seitheben",
          "slot": 5
        },
        {
          "key": "wadenheben_stehend",
          "slot": 6,
          "aufbau": "Vorfuß auf der Scheibe"
        },
        {
          "key": "curls_pult",
          "slot": 7
        },
        {
          "key": "trizeps_ueberkopf",
          "slot": 8,
          "aufbau": "Im Wechsel mit Curls"
        },
        {
          "key": "unterarmstuetz",
          "slot": 9
        }
      ]
    }
  },
  "hinweise": {
    "beincurl_fb90": "Beincurl erst mit fest sitzendem Verschluss beladen. Bis dahin kannst du auf glattem Boden Beincurls mit einem Handtuch machen."
  }
};
