# Uri Cloud

Interaktive Projektwebsite der Uri Cloud. Erstellt mit Hugo, HTML, CSS und JavaScript.

## Entwicklung

Voraussetzung: Hugo (im CI-Build: 0.141.0). Im Projektordner starten:

```bash
hugo server
```

Die lokale Website ist unter <http://localhost:1313/> erreichbar. Node.js und ein zusätzlicher CSS-Build sind nicht erforderlich.

## Build

```bash
hugo --minify
```

Die statische Website wird in `public/` erstellt. Die Basis-URL steht in `config.toml`.

## Struktur

- `content/de/` – Startseite und Einleitung
- `data/` – Texte und Einstellungen der einzelnen Abschnitte (YAML)
- `layouts/` – Hugo-Templates und Partials
- `static/` – CSS, JavaScript, Bilder und Logos

Die Formulare sind Demos ohne Backend. Grundlage der Einleitung: HSLU, *Chancen und Risiken der Digitalisierung im Kanton Uri* (2019), S. 5–6 ([HSLU-Artikel](https://www.hslu.ch/de-ch/wirtschaft/ueber-uns/news/2020/02/03/digitalisierungsstrategie-kanton-uri/)).
