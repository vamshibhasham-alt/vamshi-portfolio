# Vamshi Kiran Bhasham — Portfolio

Personal portfolio of Vamshi Kiran Bhasham, a photographer turned product designer based in Hyderabad.

A static site: plain HTML, CSS and a little JavaScript. No build step or dependencies.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Case studies | `case-studies.html` |
| Mavic (Tata Consumer Products) | `case-study-tata.html` |
| GIIS behavioural counselling | `case-study-giis.html` |
| Efftronics website redesign | `case-study-efftronics.html` |
| Blazeup | `case-study-blazeup.html` |
| Gallery | `gallery.html` |

## Structure

```
.
├── index.html, *.html   pages
├── css/                 shared styles (site.css, case.css) and per-page styles
├── js/                  small per-page scripts
├── images/              photos, artwork, screens and client logos
└── favicon.svg
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Deploy on Vercel

1. Import this repository at vercel.com/new.
2. Framework preset: **Other**. Leave the build command and output directory empty (the root folder is served as is).
3. Deploy.
