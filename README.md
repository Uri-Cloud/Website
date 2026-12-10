# Uri Cloud

Interaktive Projektwebsite der Uri Cloud. Erstellt mit Hugo, HTML, CSS und JavaScript. Dies ist ledglich ein erster konzetioneller Entwurf für eine mögliche Aussenpräsentation des NRP-Projektes Uri Cloud. 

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
