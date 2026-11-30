# vicentlozano.dev

Portfolio personal de Vicent Lozano, desarrollador full stack.

**→ [vicentlozano.dev](https://vicentlozano.dev)**

[![Vista previa del portfolio](public/og.png)](https://vicentlozano.dev)

## Qué tiene

- **Una sola página en rejilla bento**, adaptada de escritorio a móvil con CSS Grid y container queries.
- **Castellano e inglés** con vue-i18n. TypeScript comprueba que los dos idiomas tienen las mismas claves.
- **Tema claro, oscuro o del sistema**, con todos los colores definidos en el tema de Vuetify.
- **Ilustraciones hechas con SVG y CSS**, sin imágenes, que usan los colores del tema.
- **Accesible**: se usa con teclado, respeta `prefers-reduced-motion` y las partes visuales (carrusel, cinta del stack, diagramas) tienen su alternativa para lectores de pantalla.
- **CI en GitHub Actions** (tipos, lint, formato y build) y despliegue continuo en Vercel.

## Stack

Vue 3 · TypeScript · Vite · Vuetify 4 · vue-i18n · Vercel · GitHub Actions

## Desarrollo

```bash
nvm use        # Node 24
npm install
npm run dev
```

`npm run check` lanza lo mismo que la CI: tipos, lint y formato. Más detalle en [AGENTS.md](AGENTS.md).

## Licencia

El código se puede consultar libremente. La foto, el CV y los textos son personales y no se pueden reutilizar.
