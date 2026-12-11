# Playwright Framework Demo

[![Tests](https://github.com/adrimartineztorres/playwright-framework-demo/actions/workflows/tests.yml/badge.svg)](https://github.com/adrimartineztorres/playwright-framework-demo/actions/workflows/tests.yml)
[![Reporte](https://img.shields.io/badge/reporte-HTML-4f46e5)](https://adrimartineztorres.github.io/playwright-framework-demo/)

Framework de ejemplo de automatización con **Playwright** y JavaScript: pruebas de UI con **Page Object Model**, pruebas de API, CI en GitHub Actions y reporte HTML publicado en GitHub Pages.

## Qué cubre

| Proyecto | Objetivo | Sitio de pruebas |
|---|---|---|
| `ui` | Login (válido, inválido, usuario bloqueado) y carrito | [saucedemo.com](https://www.saucedemo.com) |
| `api` | GET lista y por id, 404, POST y validación de esquema | [jsonplaceholder](https://jsonplaceholder.typicode.com) |

## Estructura

```
pages/            Page Objects (LoginPage, InventoryPage)
tests/ui/         Specs de interfaz
tests/api/        Specs de API
playwright.config.js   Proyectos ui y api, reporte HTML, trazas en reintento
.github/workflows/     CI: instala, ejecuta y publica el reporte
```

## Ejecutarlo

```bash
npm install
npx playwright install chromium
npm test            # todo
npm run test:ui     # solo UI
npm run test:api    # solo API
npm run report      # abre el reporte HTML
```

## Decisiones

- **Page Object Model:** los selectores viven en `pages/`; los tests solo describen el comportamiento.
- **Selectores por rol, texto y `data-test`,** no por CSS frágil.
- **Un reintento solo en CI,** con traza y captura para depurar los fallos.
- **Dos proyectos** para poder lanzar UI y API por separado.
