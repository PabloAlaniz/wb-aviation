# Cómo contribuir a CheckCG

[English](CONTRIBUTING.md) · **Español**

¡Gracias por tu interés! Esta guía cubre lo básico para correr el proyecto,
mantener la calidad y, sobre todo, **agregar aeronaves de forma segura**.

## Requisitos

- Node.js 22.23+ (recomendado 26 LTS, ver `.nvmrc`)
- npm

## Puesta en marcha

```bash
git clone https://github.com/PabloAlaniz/wb-aviation.git
cd wb-aviation
npm install
npm run dev          # http://localhost:4321
```

## Scripts útiles

```bash
npm run dev           # servidor de desarrollo
npm run build         # build de producción (dist/)
npm run preview       # previsualizar el build
npm test              # tests una vez
npm run test:watch    # tests en modo watch
npm run test:coverage # tests con cobertura y umbrales (lo que corre CI)
npm run lint          # ESLint
npm run format        # formatear con Prettier
npm run format:check  # verificar formato (lo que corre CI)
```

## Antes de abrir un PR

La CI ejecuta, en este orden: `format:check`, `lint`, `typecheck`, `test:coverage` y `build`.
Para no fallar en CI, corré localmente:

```bash
npm run format && npm run lint && npm run typecheck && npm run test:coverage && npm run build
```

- Mantené o subí la cobertura de tests. `test:coverage` falla por debajo de los umbrales de
  `vitest.config.js`; el más alto es el de `src/utils/calculations.js`, que es crítico para
  la seguridad y debe tener tests.
- Commits descriptivos (estilo `tipo: resumen`, p. ej. `feat:`, `fix:`, `docs:`).

## Agregar una aeronave

La app es **data-driven**: agregar una aeronave normalmente **no requiere tocar
componentes**, solo datos. Seguí la guía completa en
[docs/aircraft-data.md](docs/aircraft-data.md). En resumen:

1. Conseguir el TCDS oficial (FAA) y, si es posible, el POH/AFM.
2. Crear la entrada en `src/data/aircraft.js` siguiendo la estructura documentada.
3. Usar **lbs y pulgadas**. Si la fuente usa kg/mm, convertir y documentarlo. Los límites de peso certificados en kg se cargan con `kg()` (conversión exacta, p. ej. `maxWeight: kg(630)`), no en lbs redondeadas.
4. Declarar `metadata.dataReliability` con honestidad
   (`verified-complete` / `verified-partial` / `estimated`) y listar lo no
   verificado en `dataValidation.pendingVerification` (se muestra al usuario).
5. Agregar un test que valide un cálculo de ejemplo del POH contra
   `calculateWeightBalance` (ver `src/utils/calculations.test.js`).
6. Probar en la UI (`npm run dev`): formulario, alertas y envolvente de CG.

> ⚠️ **Seguridad primero:** los datos de W&B son críticos. Si no podés verificar
> un dato contra documentación oficial, marcalo como `estimated` y dejalo claro
> en `pendingVerification`. Nunca presentes datos estimados como verificados.

## Agregar una guía

Las guías viven en `src/content/guides/{es,en,pt,it,fr,de}/*.md` (colección `guides`,
`src/content.config.ts`); los slugs localizados están en
`src/content/guides/registry.js` (también alimenta los hreflang del sitemap).

1. Un `.md` por idioma con el mismo `translationKey`.
2. La entrada en el registry.
3. `npm test`: verifica frontmatter, links internos, largo (700–1100
   palabras) y el disclaimer final.

El ejemplo resuelto del Cessna 152 está en `src/content/guides/examples.js`;
`guides.test.js` lo pasa por `calculateWeightBalance`/`calculateFlightPhases`
y busca los resultados en las tres guías, así que si cambian los datos del 152
el test obliga a actualizar el texto.

## Agregar un idioma

Copiar `src/i18n/es.js` a `src/i18n/<locale>.js` y `src/i18n/site/es.js` a
`src/i18n/site/<locale>.js`, traducir los valores y registrarlos en
`src/i18n/index.js` y `src/i18n/site/index.js` (los mensajes de `site/` son
solo de build: las islas no deben importarlos). Después sumar el locale a
`ROUTE_LOCALES` en `src/utils/routes.js` con sus slugs localizados en
`GUIDES_DIR`, `GLOSSARY_SLUG` y `ABOUT_SLUG`, su slug de cada guía en
`src/content/guides/registry.js` y las traducciones en
`src/content/guides/<locale>/`.

No hay archivos de páginas para copiar: cada ruta de `src/pages/[lang]/`
(landing, aeronaves, guías, glosario, metodología, manifest) genera sus
páginas desde `ROUTE_LOCALES` en `getStaticPaths`. Varias comparten el patrón
`/{lang}/{segmento}/`, así que un slug no puede coincidir con el id de una
aeronave ni con otro slug del mismo idioma (lo verifica `routes.test.js`).

## Reportar problemas

Abrí un issue describiendo el comportamiento esperado vs. el observado. Para
bugs en cálculos, incluí la aeronave, los valores cargados y el resultado.
