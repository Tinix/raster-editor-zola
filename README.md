# raster-editor.org

Source of [raster-editor.org](https://raster-editor.org), the website of the
[Raster](https://github.com/Tinix/raster) text editor, built with
[Zola](https://www.getzola.org).

## Layout

```
config.toml              site settings and footer/analytics values
content/_index.md        home page (rendered with templates/index.html)
templates/base.html      <head>, header, footer and scripts
templates/index.html     home page sections
templates/partials/      header, footer, analytics
static/                  css, js, images, og.png, CNAME (copied as is)
.github/workflows/       build and deploy to GitHub Pages on push to main
```

## Develop

```sh
zola serve      # http://127.0.0.1:1111 with live reload
zola build      # writes the site to public/
```

## License

Raster name and logo © 2026 Daniel Tinivella. All rights reserved.
