# Podcaster

Mini-aplicación (SPA) para descubrir y escuchar los **100 podcasts musicales más populares** de Apple, desarrollada como prueba técnica front-end.

- **Vista principal** (`/`): top 100 con filtrado inmediato por título y autor.
- **Detalle de podcast** (`/podcast/:podcastId`): barra lateral con la información del podcast y listado de episodios.
- **Detalle de episodio** (`/podcast/:podcastId/episode/:episodeId`): descripción (con HTML interpretado y saneado) y reproductor nativo HTML5.

---

## Índice

1. [Puesta en marcha](#puesta-en-marcha)
2. [Modos development y production](#modos-development-y-production)
3. [Scripts disponibles](#scripts-disponibles)
4. [Stack tecnológico y por qué](#stack-tecnológico-y-por-qué)
5. [Arquitectura](#arquitectura)
6. [Patrones de diseño y principios SOLID](#patrones-de-diseño-y-principios-solid)
7. [Componentes](#componentes)
8. [Gestión de estado y custom hooks](#gestión-de-estado-y-custom-hooks)
9. [Estrategia de caché](#estrategia-de-caché)
10. [Indicador de navegación](#indicador-de-navegación)
11. [CSS](#css)
12. [Testing](#testing)
13. [Calidad de código](#calidad-de-código)
14. [Flujo de trabajo Git](#flujo-de-trabajo-git)
15. [Despliegue](#despliegue)
16. [Decisiones y trade-offs](#decisiones-y-trade-offs)
17. [Posibles mejoras](#posibles-mejoras)

---

## Puesta en marcha

**Requisitos:** Node.js ≥ 22 (hay un `.nvmrc`; con nvm basta `nvm use`) y npm.

```bash
npm install
npm run dev        # http://localhost:5173
```

### Variables de entorno (opcional)

| Variable              | Descripción                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------- |
| `VITE_CORS_PROXY_URL` | Prefijo de un proxy CORS. Ej.: `https://api.allorigins.win/raw?url=`. Por defecto no se usa. |

Ver [Decisiones y trade-offs](#decisiones-y-trade-offs) para el motivo.

---

## Modos development y production

El enunciado pide un modo _development_ con assets sin minimizar y otro _production_ con assets concatenados y minimizados.

| Modo                   | Comando                                     | Resultado                                                                            |
| ---------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------ |
| Development (servidor) | `npm run dev`                               | Servidor Vite con HMR. Sirve los módulos ES **sin minimizar** y sin empaquetar.      |
| Development (build)    | `npm run build:dev` + `npm run preview:dev` | Bundle en `dist-dev/` **concatenado, sin minimizar** y con sourcemaps (~811 kB JS).  |
| Production             | `npm run build` + `npm run preview`         | Bundle en `dist/` **concatenado y minimizado** (JS y CSS), ~300 kB JS / ~98 kB gzip. |

La diferencia se controla en `vite.config.ts` en función del `mode` (`build.minify`, `build.cssMinify`, `build.sourcemap`).

> `npm run preview` sirve `dist/` en http://localhost:4173 con fallback a `index.html`, por lo que las URLs limpias funcionan también al recargar.

---

## Scripts disponibles

| Script                  | Descripción                                                      |
| ----------------------- | ---------------------------------------------------------------- |
| `npm run dev`           | Servidor de desarrollo.                                          |
| `npm run build`         | Type-check + build de producción (minimizado) en `dist/`.        |
| `npm run build:dev`     | Type-check + build de desarrollo (sin minimizar) en `dist-dev/`. |
| `npm run preview`       | Sirve el build de producción.                                    |
| `npm run preview:dev`   | Sirve el build de desarrollo.                                    |
| `npm run typecheck`     | Comprobación de tipos (`tsc -b`).                                |
| `npm run lint`          | Oxlint; **falla con cualquier warning** (`--deny-warnings`).     |
| `npm run format`        | Formatea con Prettier.                                           |
| `npm run format:check`  | Comprueba el formato.                                            |
| `npm test`              | Ejecuta los tests una vez.                                       |
| `npm run test:watch`    | Tests en modo watch.                                             |
| `npm run test:coverage` | Tests con informe de cobertura.                                  |
| `npm run validate`      | Typecheck + lint + formato + tests (lo mismo que ejecuta la CI). |

---

## Stack tecnológico y por qué

| Herramienta                          | Motivo                                                                                                                                        |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19**                         | Librería de UI basada en componentes; la guía la pide junto a Context API.                                                                    |
| **TypeScript (strict)**              | Tipado completo: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`. Sin `any` (regla de lint en error).                      |
| **Vite**                             | Bundler (equivalente moderno a Webpack/Parcel, permitido por el enunciado). Arranque instantáneo, HMR y build de producción con Rolldown.     |
| **React Router (modo declarativo)**  | Enrutado en cliente con History API → **URLs limpias sin `#`**.                                                                               |
| **DOMPurify**                        | Las descripciones de episodios traen HTML de terceros: se interpreta, pero **saneado** para evitar XSS.                                       |
| **CSS Modules + variables CSS**      | CSS escrito desde cero, con ámbito local por componente y design tokens. Sin librerías de componentes ni frameworks CSS.                      |
| **Vitest + Testing Library**         | Mismo pipeline de transformación que Vite (cero configuración duplicada). Testing Library fomenta testear comportamiento visible y accesible. |
| **Oxlint + Prettier**                | Linter (por defecto en las plantillas actuales de Vite, mucho más rápido que ESLint) y formatter.                                             |
| **Husky + lint-staged + commitlint** | Garantizan en cada commit el lint/formato y la nomenclatura Conventional Commits.                                                             |

**No se usa** ninguna librería de componentes (antd, MUI, reactstrap…) ni de estado (Redux, Zustand…): todos los componentes son propios y el estado compartido usa Context API.

---

## Arquitectura

Arquitectura **por capas** inspirada en _Clean/Hexagonal Architecture_. Las dependencias siempre apuntan hacia dentro: la UI conoce la aplicación, la aplicación conoce el dominio, y **el dominio no conoce a nadie**.

```
┌────────────────────────────────────────────────────────────────────┐
│  app/          Composición: rutas, App, providers                  │
├────────────────────────────────────────────────────────────────────┤
│  ui/           React: páginas, layouts, componentes, hooks, Context│
├────────────────────────────────────────────────────────────────────┤
│  application/  Casos de uso (PodcastService)                       │
├────────────────────────────────────────────────────────────────────┤
│  domain/       Modelos, puerto PodcastRepository, lógica pura      │
└────────────────────────────────────────────────────────────────────┘
        ▲ implementa el puerto
┌───────┴────────────────────────────────────────────────────────────┐
│  infrastructure/  HTTP, iTunes (DTOs + mappers), caché localStorage│
└────────────────────────────────────────────────────────────────────┘
```

```
src/
├── app/                      # Ensamblado de la app (sin lógica de negocio)
│   ├── App.tsx               # Providers + rutas, independiente del tipo de router
│   ├── AppRoutes.tsx         # Árbol de rutas (rutas anidadas)
│   └── routes.ts             # Constructores de URLs y patrones de ruta
├── domain/                   # TypeScript puro: sin React, sin fetch
│   ├── models.ts             # Podcast, Episode, PodcastDetail…
│   ├── PodcastRepository.ts  # Puerto (interfaz)
│   ├── filterPodcasts.ts     # Regla de filtrado (título/autor, sin acentos)
│   └── findEpisode.ts
├── application/
│   └── PodcastService.ts     # Casos de uso: getTopPodcasts, getPodcastDetail
├── infrastructure/
│   ├── http/HttpClient.ts    # fetch + proxy CORS opcional
│   ├── cache/                # Interfaz Cache + LocalStorageCache (TTL)
│   ├── itunes/               # DTOs, mappers y adaptador de la API de iTunes
│   ├── repositories/         # CachedPodcastRepository (decorator)
│   └── createServices.ts     # Composition root
├── ui/
│   ├── components/           # Componentes presentacionales reutilizables
│   ├── layout/               # AppLayout y PodcastLayout (rutas anidadas)
│   ├── pages/                # Una página por vista
│   ├── hooks/                # Custom hooks
│   ├── providers/            # Contextos (servicios, carga, podcast actual)
│   ├── utils/                # Formateadores y saneado de HTML
│   └── styles/               # Variables CSS y estilos globales
├── test/                     # Fixtures, helpers de render y setup
└── main.tsx                  # Punto de entrada: BrowserRouter + servicios reales
```

**¿Por qué esta arquitectura?**

- **Escalable y modular:** añadir otra fuente de datos (p. ej. Spotify) es crear un nuevo adaptador que implemente `PodcastRepository`; ni la UI ni los casos de uso cambian.
- **Testable:** el dominio y la aplicación se testean sin DOM ni red; la UI se testea inyectando un servicio falso por Context.
- **Aísla la API externa:** el formato de iTunes (claves como `im:name`, `im:image`…) solo existe en `infrastructure/itunes`. Si Apple cambia la respuesta, solo se toca el mapper.
- **Sin sobreingeniería:** es una app pequeña, así que no hay clases de casos de uso por cada operación ni contenedores de DI; un único servicio y un _composition root_ de 10 líneas.

---

## Patrones de diseño y principios SOLID

| Patrón / principio             | Dónde                                                                                                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| **Repository (puerto)**        | `domain/PodcastRepository.ts`: la aplicación pide datos sin saber de dónde vienen.                          |
| **Adapter + Mapper**           | `infrastructure/itunes/*`: traduce DTOs de iTunes a modelos de dominio.                                     |
| **Decorator**                  | `CachedPodcastRepository` añade caché a cualquier repositorio sin modificarlo.                              |
| **Composition Root**           | `createServices.ts`: único sitio donde se instancian implementaciones concretas.                            |
| **Inyección de dependencias**  | `ServicesContext`: la UI recibe el servicio por Context (en tests se inyecta uno falso).                    |
| **Container / Presentational** | Páginas y layouts obtienen datos vía hooks; los componentes solo reciben props.                             |
| **S**ingle Responsibility      | Cada módulo hace una cosa: mapper, caché, cliente HTTP, hook de filtrado, componente de tabla…              |
| **O**pen/Closed                | La caché se añade decorando, no editando el repositorio de iTunes.                                          |
| **L**iskov                     | `CachedPodcastRepository` e `ItunesPodcastRepository` son intercambiables (mismo contrato).                 |
| **I**nterface Segregation      | Interfaces pequeñas: `HttpClient` (1 método), `Cache` (2), `PodcastRepository` (2).                         |
| **D**ependency Inversion       | Aplicación y UI dependen de abstracciones (`PodcastRepository`, `PodcastService`), no de iTunes ni `fetch`. |

---

## Componentes

Todos los componentes son propios y cada uno vive en su carpeta junto a su CSS Module.

| Componente         | Responsabilidad                                                                                     | Por qué es un componente aparte                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `AppLayout`        | Cabecera + contenedor + `<Outlet/>`; reinicia el scroll al navegar.                                 | Estructura común a las tres vistas.                                                                                                   |
| `Header`           | Título enlazado a `/` e indicador de navegación.                                                    | Requisito específico del enunciado ("Cabecera").                                                                                      |
| `LoadingIndicator` | Punto animado (accesible con `<output aria-live>`).                                                 | Presentacional puro, desacoplado de cómo se calcula el estado de carga.                                                               |
| `Card`             | Superficie con sombra, polimórfica (`as="article" / "aside"`).                                      | El diseño repite la misma "tarjeta" en 5 sitios: se evita duplicar CSS.                                                               |
| `Badge`            | Contador de resultados.                                                                             | Elemento visual reutilizable.                                                                                                         |
| `SearchInput`      | Input controlado con `<label>` accesible.                                                           | Genérico: no sabe nada de podcasts.                                                                                                   |
| `PodcastCard`      | Imagen circular, título y autor; enlaza al detalle.                                                 | Unidad visual del grid.                                                                                                               |
| `PodcastList`      | Grid responsive + estado vacío.                                                                     | Separa el layout del grid de la tarjeta individual.                                                                                   |
| `PodcastLayout`    | Carga el podcast, renderiza la barra lateral y comparte el podcast por Context con las rutas hijas. | **La barra lateral es la misma en dos vistas**: con rutas anidadas no se desmonta ni se vuelve a pedir al ir del listado al episodio. |
| `PodcastSidebar`   | Imagen, título, autor (todos enlazan al podcast) y descripción.                                     | Reutilizada por las vistas de podcast y episodio.                                                                                     |
| `EpisodesTable`    | Tabla con título (enlace), fecha y duración.                                                        | Presentacional; formateo delegado a `utils/formatters`.                                                                               |
| `HtmlContent`      | Renderiza HTML saneado o texto plano respetando saltos de línea.                                    | Aísla el único `dangerouslySetInnerHTML` de la app.                                                                                   |
| `AudioPlayer`      | `<audio controls>` nativo HTML5.                                                                    | Punto único si en el futuro se quiere un reproductor propio.                                                                          |

---

## Gestión de estado y custom hooks

El estado compartido usa exclusivamente **React Context API**, dividido en contextos pequeños para que cada uno cambie por un motivo:

| Contexto               | Contenido                           | Motivo                                                                 |
| ---------------------- | ----------------------------------- | ---------------------------------------------------------------------- |
| `ServicesContext`      | `podcastService` (inmutable)        | Inyección de dependencias.                                             |
| `LoadingContext`       | `isLoading`, `startLoading()`       | Estado global del indicador de navegación de la cabecera.              |
| `PodcastDetailContext` | Podcast cargado por `PodcastLayout` | Compartirlo con las rutas hijas sin prop drilling ni peticiones extra. |

El estado del servidor **no se duplica** en un store global: la fuente de verdad es la caché persistente, y los hooks leen de ella.

**Custom hooks:**

| Hook                                                         | Qué hace                                                                                                                                                                                                            |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useAsync(load)`                                             | Estado de una promesa como **unión discriminada** (`loading` / `success` / `error`). Descarta respuestas tardías (race conditions) y nunca muestra datos de una petición anterior. Registra los errores en consola. |
| `useTopPodcasts()`                                           | Top 100 a través del servicio + registra la carga en el indicador.                                                                                                                                                  |
| `usePodcastDetail(id)`                                       | Detalle de un podcast + registra la carga en el indicador.                                                                                                                                                          |
| `usePodcastFilter(podcasts)`                                 | Texto de búsqueda y lista filtrada memoizada.                                                                                                                                                                       |
| `useTrackLoading(active)`                                    | Mantiene visible el indicador global mientras `active` sea `true`.                                                                                                                                                  |
| `useServices()`, `useLoading()`, `usePodcastDetailContext()` | Acceso tipado a los contextos; lanzan un error claro si se usan fuera de su provider.                                                                                                                               |
| `useDocumentTitle(title)`                                    | Título de la pestaña por vista.                                                                                                                                                                                     |
| `useScrollToTopOnNavigation()`                               | Vuelve arriba al cambiar de ruta (en una SPA no ocurre solo).                                                                                                                                                       |

---

## Estrategia de caché

El enunciado pide que el listado y cada detalle de podcast se guarden en cliente y solo se vuelvan a pedir si ha pasado **más de un día**.

**Estrategia:** _cache-aside_ con TTL de 24 h, persistida en `localStorage`, implementada como **decorator** del repositorio:

```
UI → PodcastService → CachedPodcastRepository ──hit──▶ LocalStorageCache
                                │ miss / caducado
                                ▼
                       ItunesPodcastRepository → HttpClient → iTunes
```

1. `CachedPodcastRepository` busca la clave (`podcaster:top-podcasts` o `podcaster:podcast:<id>`).
2. Cada entrada guarda `{ storedAt, value }`. Si `now - storedAt > 24 h`, se borra y se trata como _miss_.
3. En un _miss_ se pide a iTunes, se guarda **el modelo de dominio ya mapeado** (no la respuesta cruda) y se devuelve.
4. **Deduplicación de peticiones en vuelo:** si dos consumidores piden lo mismo a la vez (p. ej. el doble montaje de `StrictMode`, o el detalle, que también necesita el top 100 para la descripción), solo sale una petición de red.
5. Las peticiones fallidas **no se cachean**.
6. Si `localStorage` se llena, se purgan las entradas caducadas y se reintenta; si sigue sin caber, se registra en consola y la app sigue funcionando sin caché.

**Mejoras que se consiguen:**

- Recargas y visitas posteriores (durante 24 h) **sin ninguna petición de red**: la vista se pinta casi al instante.
- Menos carga sobre la API de iTunes y sobre el proxy CORS si se usa (los proxies públicos limitan peticiones).
- Navegar de vuelta a un podcast ya visitado o del listado a un episodio es inmediato: el episodio sale del detalle ya cacheado y no requiere petición propia.
- Se guarda solo lo necesario (modelos de dominio), lo que reduce el espacio ocupado en `localStorage`.

**¿Por qué `localStorage` y no memoria, `sessionStorage` o IndexedDB?** La memoria y `sessionStorage` no sobreviven a cerrar el navegador, y el requisito habla de un día. IndexedDB sería más escalable para volúmenes grandes, pero añade complejidad asíncrona innecesaria para unos pocos cientos de KB. Gracias a la interfaz `Cache`, cambiar de almacenamiento es escribir una clase nueva.

---

## Indicador de navegación

`LoadingContext` mantiene un **contador** de cargas activas (soporta varias cargas concurrentes). Los hooks de datos llaman a `useTrackLoading(status === 'loading')`, y el `Header` muestra el punto animado arriba a la derecha mientras el contador sea mayor que 0. Cuando la nueva vista termina de cargar sus datos, el indicador desaparece.

Si los datos ya están en caché, la transición es prácticamente instantánea y el indicador apenas se ve, que es el comportamiento esperado.

---

## CSS

- **CSS desde cero**, sin frameworks ni librerías de componentes.
- **CSS Modules**: clases con ámbito local por componente, sin colisiones y sin coste en runtime.
- **Variables CSS** (`ui/styles/variables.css`) como design tokens: colores, tipografía, escala de espaciado de 4 px, radios, sombras y tamaños de layout.
- **Responsive**: grid de podcasts con `repeat(auto-fill, minmax(220px, 1fr))` (de 1 a 4 columnas según el ancho), y la vista de detalle pasa de dos columnas a una por debajo de 768 px.
- **Accesibilidad**: HTML semántico (`header`, `main`, `aside`, `article`, `table` con `scope`), `label` en el buscador, foco visible, `aria-live` en el indicador y respeto a `prefers-reduced-motion`.

---

## Testing

**54 tests** en 13 ficheros, cobertura ~88 % de líneas (`npm run test:coverage`).

| Capa             | Qué se testea                                                                                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dominio          | Filtrado (mayúsculas, acentos, título/autor).                                                                                                                                                                                               |
| Aplicación       | Combinación del detalle con la descripción del ranking.                                                                                                                                                                                     |
| Infraestructura  | Mappers de iTunes, cliente HTTP y proxy, TTL de la caché, caché por id, deduplicación, no cachear errores.                                                                                                                                  |
| Utilidades       | Formateo de fecha y duración, saneado de HTML.                                                                                                                                                                                              |
| UI (integración) | Cada vista renderizando **la app completa** (rutas + providers) con un servicio falso inyectado por Context: filtrado, navegación, enlaces de la barra lateral, HTML interpretado y sin `<script>`, indicador de carga, errores en consola. |

Ejemplo (test de integración de la vista principal):

```tsx
it('filters by title and author while typing', async () => {
  const { user } = renderHome()
  await screen.findByText('All Songs Considered')
  const input = screen.getByRole('searchbox', { name: /filter podcasts/i })

  await user.type(input, 'song')
  expect(cardTitles()).toEqual(['All Songs Considered', 'Song Exploder'])

  await user.clear(input)
  await user.type(input, 'tiesto') // sin acento → encuentra "Tiësto"
  expect(cardTitles()).toEqual(['Clublife'])
})
```

Ejemplo (TTL de la caché con un reloj inyectado, sin _fake timers_):

```ts
it('requests the origin again once more than a day has passed', async () => {
  await repository.getTopPodcasts()
  now += ONE_DAY + 1
  await repository.getTopPodcasts()

  expect(origin.getTopPodcasts).toHaveBeenCalledTimes(2)
})
```

Los tests de UI usan consultas por rol y texto accesible (como lo percibe un usuario) en lugar de detalles de implementación.

---

## Calidad de código

- `npm run lint` → **0 errores y 0 warnings** (`--deny-warnings`). Reglas de React Hooks, TypeScript (`no-explicit-any`, `consistent-type-imports`), imports (`no-cycle`), accesibilidad (`jsx-a11y`) y Vitest.
- `npm run format:check` → todo el código formateado con Prettier (`.prettierrc.json`, `.editorconfig`).
- `npm run typecheck` → TypeScript en modo estricto, sin errores.
- **Consola limpia**: sin errores ni warnings en navegación normal. Los errores reales (p. ej. caída de la API) se muestran solo en consola con mensaje y traza, como pide el enunciado.

---

## Flujo de trabajo Git

- **Ramas**: `main` estable + una rama por funcionalidad (`feature/tooling-setup`, `feature/core-data-layer`, `feature/home-view`, `feature/podcast-detail`, `feature/episode-detail`, `docs/readme-and-deploy`), integradas con `merge --no-ff` para conservar la historia de cada funcionalidad.
- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/) (`feat`, `fix`, `chore`, `docs`, `style`, `test`…), validados con **commitlint** en el hook `commit-msg`.
- **Pre-commit**: **lint-staged** ejecuta Oxlint y Prettier sobre los ficheros modificados.
- **Tags** por hito:

| Tag      | Hito                                                     |
| -------- | -------------------------------------------------------- |
| `v0.1.0` | Configuración del proyecto y tooling                     |
| `v0.2.0` | Capas de dominio, aplicación e infraestructura (+ caché) |
| `v0.3.0` | Vista principal                                          |
| `v0.4.0` | Detalle de podcast                                       |
| `v0.5.0` | Detalle de episodio                                      |
| `v1.0.0` | Documentación y configuración de despliegue              |
| `v1.0.1` | Comentarios en inglés, solo donde aportan contexto       |

- **CI** (GitHub Actions, `.github/workflows/ci.yml`): en cada push y PR ejecuta typecheck, lint, formato, tests con cobertura y build.
- **Plantilla de PR** en `.github/pull_request_template.md`.

---

## Despliegue

Al ser una SPA con URLs limpias, el servidor debe devolver `index.html` para cualquier ruta. Ya está configurado para:

- **Vercel** (`vercel.json`): importar el repositorio; build `npm run build`, salida `dist`.
- **Netlify** (`netlify.toml`): importar el repositorio; mismo build y redirección `/* → /index.html`.

---

## Decisiones y trade-offs

- **SPA con Vite en lugar de SSR/Next.js.** El enunciado describe una SPA cuya caché debe vivir **en cliente**. Con SSR los datos se pedirían en el servidor en cada navegación, la caché de 24 h en cliente perdería sentido y la separación "modo development / production" la gestionaría el framework internamente. Se priorizó cumplir el enunciado al pie de la letra con una solución simple y fácil de razonar.
- **Llamada directa a iTunes con proxy opcional.** Hoy los endpoints de iTunes devuelven `Access-Control-Allow-Origin: *`, mientras que `allorigins.win` respondía con errores (HTTP 522) durante el desarrollo. Se llama directamente por defecto, y el proxy es configurable con `VITE_CORS_PROXY_URL` sin tocar código.
- **Descripción del podcast desde el ranking.** El endpoint de _lookup_ no devuelve la descripción; solo está en el top 100 (`summary`). `PodcastService` combina ambas fuentes (las dos cacheadas). Si se entra directamente a un podcast que no está en el top, la barra lateral se muestra sin descripción.
- **"Episodes: N".** Se usa el endpoint indicado en el enunciado (`limit=20`), por lo que N es el número de episodios listados, coherente con la tabla que se muestra debajo.
- **Filtro en estado local.** Probé a guardar el filtro en la URL (`?q=`), pero las actualizaciones de la URL son asíncronas en el router y un input controlado por ellas perdía pulsaciones al escribir rápido. El estado local garantiza un filtrado inmediato y fiable.
- **HTML de episodios saneado.** Se interpreta (como pide el enunciado) pero pasando por DOMPurify; los enlaces se abren en otra pestaña con `rel="noopener noreferrer"`.
- **Oxlint en vez de ESLint.** Es el linter por defecto de la plantilla actual de Vite, es órdenes de magnitud más rápido y no depende de la API de TypeScript (este proyecto usa TypeScript 7).
- **Sin gestión de errores de cara al usuario más allá de un mensaje mínimo**, como permite el enunciado: los errores se registran en consola con su traza.

---

## Posibles mejoras

- Tests end-to-end con Playwright sobre el build de producción.
- Paginación o _virtualización_ del listado de episodios si se amplía el `limit`.
- Precarga (_prefetch_) del detalle al pasar el ratón por una tarjeta.
- Migrar la caché a IndexedDB si el volumen de datos creciera.
- Service Worker para uso offline.
