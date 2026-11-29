# YOVA

Knox Guard Bypass landing page — black / orange / white branding, your logo, and a direct APK download.

**Live site:** https://yova2flash.github.io/yovakg/
**Repository:** https://github.com/yova2flash/yovakg

## Features

- **Black / orange / white** palette (`#000000`, `#161616`, `#F78620`) with the YOVA logo
- **English only** interface
- **No distributor sections** — clean, focused flow
- **Download YOVA** button — downloads the real signed `yovakg.apk` directly (no license code)
- **Check Compatibility** — real device compatibility lookup against the live backend
- Steps: Disable Play Protect → Download & Install YOVA
- Support links: [t.me/Yova21f](https://t.me/Yova21f) and [t.me/yova2flash](https://t.me/yova2flash)

## Repository contents

| File | Description |
|------|-------------|
| `index.html` | Complete single-file site (HTML + CSS + JS) |
| `img/logo.jpeg` | YOVA logo |
| `yovakg.apk` | Signed Android app (v2 / 1.1, min SDK 30, target SDK 35) |

## Compatibility check

The modal calls:

```
GET /buscar.php?modelo=<device model>
```

and renders real data from the backend, e.g.:

```
SM-A075 → {"ok":true,"modelos":["SM-A075F","SM-A075M"],"versiones":["17","16","15"]}
```

Unknown devices correctly return: *"We don't have records for that model yet."*

> **Note:** GitHub Pages is static hosting, so `/buscar.php` is not executed there.
> Locally, the check works through a same-origin reverse proxy (`yova_site_server.py`)
> that forwards the request to the real backend. For a live check, deploy with a
> serverless function (e.g. Vercel) or any backend that exposes `/buscar.php`.

## Local development

Start the local proxy (serves the site **and** proxies the real backend):

```powershell
python C:\Users\Yuki1\Downloads\yova_site_server.py
```

Then open **http://127.0.0.1:8765/**

## Deployment

GitHub Pages is enabled from the `main` branch at the repository root. Push changes and Pages rebuilds automatically.

## Build origin

The APK was rebuilt from the decompiled app with the YOVA rebrand: no activation-code screen, Start button flow, YOVA palette and logo.

---

© TEAM APOCRYPHO · YOVA · KNOX//BREAK
