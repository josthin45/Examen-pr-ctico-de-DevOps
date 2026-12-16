# Guía de entrega · Examen práctico de DevOps (Pomelo)

Proyecto elegido: **Pomelo · Proyectos y horas** (rama `examen` de
`https://github.com/israelgo93/is505-pomelo`).

Código de partida conservado íntegro: `LICENSE` (MIT, © 2026 Doug Moreira), `README.md`
(crédito a `D-henrique/pomelo`) y todos los archivos de la rama `examen`.
Todo lo añadido para el examen está en esta guía, `Dockerfile`, `.dockerignore`,
`.env.example`, `vercel.json` y `.github/workflows/ci-cd.yml`.

---

## 1. Qué se demuestra

| Criterio | Evidencia |
| --- | --- |
| Aplicación y Supabase | Formulario → API `/api/workspace` → RPC `public.is505_pomelo` → tablas `pomelo.projects` y `pomelo.sessions`. |
| Contenedor | `docker build` + `docker run`; los datos están en Supabase, por lo que sobreviven al reinicio del contenedor. |
| CI | `npm test` + `npm run build` en cada push; el job `deploy` depende de `test`. |
| CD | Push a `main` → GitHub Actions → Vercel CLI → URL pública con la mejora. |
| Informe y video | Capturas ordenadas + video siguiendo **el mismo commit**. |

### La relación entre las dos tablas

- Tabla hija: `pomelo.sessions`.
- Campo que relaciona: **`sessions.projectId`** junto con **`sessions.space`**.
- Restricción: `foreign key (space, "projectId") references pomelo.projects(space, id) on delete cascade`
  (línea 37 del script SQL). Es una **clave foránea compuesta**: el `id` del proyecto no basta
  por sí solo, porque cada navegador tiene su propio `space` (un hash SHA-256 de la cookie).
- ¿Qué registros conecta? Cada sesión queda ligada al proyecto al que pertenece dentro de su
  espacio. Por ejemplo, la sesión `note='Diseño', minutes=30` se conecta con el proyecto
  `name='Biblioteca', budget=10` porque ambos comparten `space` y `sessions.projectId = projects.id`.
  Esa relación es la que permite calcular el porcentaje de horas usadas de cada proyecto.
- Para verlo en Supabase (SQL Editor, como `postgres`):

```sql
select space, position, id, name, budget, color from pomelo.projects order by space, position;
select space, position, id, "projectId", minutes, note, date from pomelo.sessions order by space, position;
select s.note, s.minutes, p.name as proyecto, p.budget
  from pomelo.sessions s
  join pomelo.projects p on p.space = s.space and p.id = s."projectId";
```

---

## 2. Requisitos

- Node.js 24 y npm 11 (verificados con `node -v` y `npm -v`).
- Docker (verificado con `docker --version`).
- Cuentas gratuitas: GitHub (repo público), Supabase Free, Vercel Hobby. **Sin tarjetas**.
- Navegador para grabar y hacer capturas.

---

## 3. Paso 1 — Repositorio

Este directorio ya es un repo Git con `origin` apuntando a tu cuenta. los dos commits
preparados son:

1. **Base**: importación de la rama `examen` + Docker + CI/CD + Vercel + esta guía.
2. **Mejora**: resumen global de horas y prueba de la regla proyecto↔sesión.

Obtén los identificadores cortos con:

```bash
git log --oneline --decorate -5
```

El **commit de la mejora** es el que debes seguir en el video, en GitHub Actions y en Vercel.

> Para grabar el estado «antes», publica primero solo el commit base:
> `git push origin <hash-base>:refs/heads/main`. Después, cuando grabes el cambio:
> `git push origin main` (ya con el commit de la mejora).

Activa el repo como público y comprueba que aparece el archivo `LICENSE`.

---

## 4. Paso 2 — Supabase

1. Crea un proyecto **nuevo y vacío** en https://supabase.com (plan Free).
2. En **SQL Editor → New query**, pega todo el contenido de
   `supabase/migrations/20261216160958_esquema_pomelo.sql` y pulsa **Run**.
   Debe terminar sin errores (crea el esquema `pomelo`, las tablas, las políticas RLS y la
   función `public.is505_pomelo`).
3. En **Project Settings → API**, copia:
   - **Project URL** → `SUPABASE_URL`
   - **Publishable key** (`sb_publishable_...`) → `SUPABASE_PUBLISHABLE_KEY`
   - **No uses** la clave `service_role` ni la `secret_key`.
4. Captura: proyecto creado + migración ejecutada + las dos claves (oculta parte de la clave).
5. Prueba opcional de aislamiento: pega `supabase/tests/aislamiento.sql` en el SQL Editor
   y ejecútalo; es transaccional (`rollback`), así que no deja datos.

---

## 5. Paso 3 — Aplicación local

```bash
cp .env.example .env.local      # edita con tus dos valores reales
npm ci
npm test                        # 5 pruebas (3 originales + 2 nuevas)
npm run build
npm start
```

Abre **http://127.0.0.1:3000** en el navegador. La primera carga crea datos de ejemplo.

**Dato para las capturas (el mismo en los tres sitios):**

1. En la app, pulsa **＋ Nuevo proyecto**: nombre `Biblioteca`, presupuesto `10`, color cualquiera.
2. Pulsa **＋ Registrar sesión**: proyecto `Biblioteca`, fecha de hoy, duración `30`,
   nota `Diseño`. Guarda.
3. La tarjeta del proyecto debe mostrar `30 min de 10 h` y `5 %` (30 min / 600 min).
4. Captura el formulario con esos valores y la tarjeta con el porcentaje.
5. Captura la respuesta de la API (en el navegador: pestaña Red → `/api/workspace` →
   respuesta `PUT`, o `curl` con la cookie). Debe aparecer el mismo `note`, `minutes`, `name`.
6. Captura la fila en Supabase con el mismo dato y el `join` del apartado 1.

---

## 6. Paso 4 — Contenedor

```bash
docker build -t pomelo-examen .
docker run -d --name pomelo-app -p 3000:3000 \
  -e SUPABASE_URL="https://TU-PROYECTO.supabase.co" \
  -e SUPABASE_PUBLISHABLE_KEY="sb_publishable_TU_CLAVE" \
  pomelo-examen
```

Abre de nuevo **http://127.0.0.1:3000** con el **mismo navegador/perfil** (la cookie
`proyecto` identifica el espacio). Repite el registro de una sesión y comprueba el dato en
Supabase. Luego:

```bash
docker restart pomelo-app
```

Vuelve a abrir la URL: el dato sigue ahí porque está en PostgreSQL de Supabase, no en el
filesystem del contenedor. Captura `docker images`, `docker ps`, la app tras el reinicio y
la fila en Supabase. (Si usas otro navegador, verás un espacio vacío: es el aislamiento por
cookie, no pérdida de datos.)

---

## 7. Paso 5 — Integración continua

El workflow `.github/workflows/ci-cd.yml` se ejecuta en **cada push y cada PR**:

- job `test`: `npm ci` → `npm test` → `npm run build`.
- job `deploy`: `needs: test` y solo si es push a `main`.

**Cómo demostrar que un fallo impide publicar** (sin dejar el repo roto):

1. Crea una rama temporal, cambia una aserción en `mejora.test.mjs` (por ejemplo
   `assert.equal(usage.percent, 999)`), commit y push.
2. En GitHub → Actions verás el job `Pruebas y compilación` en rojo y el job
   `Despliegue automático en Vercel` como *skipped*.
3. Captura ese resultado. Restaura el archivo y elimina la rama temporal.

Explicación para el informe: el job de despliegue **depende** del de pruebas; si una prueba
falla, GitHub Actions no llega a ejecutar `vercel deploy`, por lo que la versión anterior
sigue en producción.

---

## 8. Paso 6 — Despliegue continuo en Vercel

1. En https://vercel.com, **Add New → Project** e importa tu repositorio de GitHub.
   **Importante:** desactiva los despliegues automáticos de Vercel por Git para que el único
   camino a producción sea el workflow (así un push con pruebas fallidas nunca publica).
   Si no puedes desactivarlos, la rama `main` debe estar protegida y exigir el check
   `Pruebas y compilación`.
2. En **Project Settings → Environment Variables**, añade para **Production**:
   `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` (los mismos valores de `.env.local`).
   Vercel inyecta automáticamente `VERCEL=1`, por lo que la cookie se marca `Secure`.
3. En **Project Settings → Tokens**, crea un token y añade estos **GitHub Secrets** al repo:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID` (lo muestra `npx vercel link` o el archivo `.vercel/project.json`)
   - `VERCEL_PROJECT_ID`
4. Publica el commit base primero (paso 3 de la guía) y anota la URL pública.
   Esa es la versión **«antes del cambio»** del video.
5. Cuando hagas push del commit de la mejora a `main`, GitHub Actions ejecutará las pruebas
   y, si pasan, `vercel pull` / `vercel build` / `vercel deploy --prod`.
6. Abre la URL pública, recarga y comprueba el resumen global y el registro de una sesión
   desde la URL pública; verifica el dato en Supabase.

---

## 9. Paso 7 — Video y PDF

**Video (3–5 min, YouTube no listado o Drive con lectura al docente):**

1. Versión publicada **antes** del cambio (sin el resumen global).
2. Mejora en local (resumen global con barra y porcentaje).
3. Terminal: `git log -1 --oneline`, `git push origin main`.
4. GitHub Actions: el **mismo hash corto** en el job de pruebas y en el de despliegue.
5. Vercel: despliegue de **ese mismo commit**.
6. URL pública: recargar, probar la mejora y guardar una sesión; mostrar el dato en Supabase.

**PDF (≤ 10 MB, se sube solo él a Moodle):**

- Enlaces: repo, ejecución de pruebas, app publicada, video.
- Capturas ordenadas: instalación/versiones → local → imagen/contenedor → pruebas → publicación.
- Mismo dato en formulario, respuesta de API y Supabase.
- Campo que relaciona las tablas y qué registros conecta (apartado 1).
- Mejora, qué activa el proceso, qué ocurre si falla una prueba y hash corto del commit.

---

## 10. Seguridad

- `.env.local` está en `.gitignore` y excluido del contexto de Docker por `.dockerignore`.
- Solo datos ficticios. Las claves y contraseñas no aparecen en el repo ni en las capturas.
- El espacio de cada navegador se aísla con una cookie aleatoria + RLS en PostgreSQL;
  no sustituye a la autenticación de un servicio real.
