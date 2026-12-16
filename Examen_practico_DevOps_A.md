## Examen práctico de DevOps

Del entorno local al despliegue continuo

## Miércoles 16 de diciembre de 2026 · 12:00 a 23:59 · Ecuador continental

Trabaja de forma individual. Elige un solo proyecto y guarda datos desde su formulario en PostgreSQL

de Supabase. Demuestra que un cambio enviado con Git pasa las pruebas y llega automáticamente a producción.

## Elige un proyecto

[Pomelo / Proyectos y horas](https://github.com/israelgo93/is505-pomelo/tree/examen)

[Registra una sesión en un proyecto y comprueba cómo cambia el porcentaje de horas usadas.](https://github.com/israelgo93/is505-pomelo/tree/examen)

[github.com/israelgo93/is505-qr/tree/examen](https://github.com/israelgo93/is505-qr/tree/examen)

[Crea un evento, emite una entrada y comprueba que el mismo código no permita dos ingresos.](https://github.com/israelgo93/is505-qr/tree/examen)

[github.com/israelgo93/is505-tareas/tree/examen](https://github.com/israelgo93/is505-tareas/tree/examen)

[Asigna una historia a un sprint y comprueba el avance al marcarla como terminada.](https://github.com/israelgo93/is505-tareas/tree/examen)

La rama examen de cada proyecto incluye un formulario, una API en Node.js y un script SQL. Usa esa versión en

GitHub, GitLab o Bitbucket y conserva la licencia y los créditos.

[github.com/israelgo93/is505-pomelo/tree/examen](https://github.com/israelgo93/is505-pomelo/tree/examen)

## [Pase / Eventos y entradas QR](https://github.com/israelgo93/is505-qr/tree/examen)

## [Tablero de sprints / Historias y avance](https://github.com/israelgo93/is505-tareas/tree/examen)

## Qué debes hacer

Instala y ejecuta la aplicación. Prepara tu base en Supabase con el script SQL. Prueba el formulario, verifica que la API guarde el dato y muestra cómo se relacionan dos tablas del proyecto.

Construye tu imagen de Docker y ejecuta la aplicación en un contenedor. Repite la prueba y verifica que

los datos sigan disponibles al reiniciarlo.

Añade una prueba automática de una regla del proyecto. Cada push debe activar las pruebas y la compilación con GitHub Actions o una herramienta equivalente. Si una prueba falla, la versión debe

quedar fuera de producción.

Publica una versión en Vercel y haz una mejora visible. Al enviar el cambio a la rama de producción, debe publicarse automáticamente si supera las pruebas. Verifica la mejora y guarda un dato desde la URL pública.

Puedes usar GitHub Free con repositorio público, Supabase Free y Vercel Hobby dentro de sus cuotas gratuitas. No

registres tarjetas ni actives servicios de pago. Usa solo datos ficticios. Mantén las claves y contraseñas fuera del repositorio, las capturas y el video.

## 01 Aplicación local y Supabase

## 02 Contenedor local

## 03 Integración continua (CI)

## 04 Despliegue continuo (CD)


## Informe, video y rúbrica

Entrega un solo PDF con las evidencias y el enlace al video.

## Qué debe contener el informe

- 1. Identifica tu proyecto y enlaza tu repositorio, la ejecución de las pruebas, la aplicación publicada y el video.

- 2. Ordena y explica las capturas de instalación y versiones, aplicación local, imagen y contenedor, pruebas y publicación. Muestra el mismo dato en el formulario, la respuesta de la API y Supabase. Señala el campo que relaciona las dos tablas y explica qué registros conecta.

- 3. Describe tu mejora, qué activa el proceso y qué ocurriría si fallara una prueba. Incluye el identificador corto del commit del video.

## Qué debes mostrar en el video

Graba un video breve, de preferencia de 3 a 5 minutos. Muestra la versión publicada antes del cambio, la mejora

local, el commit y el push en la terminal. Sigue ese mismo commit en las pruebas y en el despliegue automático. Abre la URL pública, recarga y prueba la mejora. Puedes acelerar las esperas.

Sube el video a YouTube como no listado o a Google Drive con permiso de lectura para el docente. Revisa los

enlaces antes de entregar. En Moodle sube únicamente el informe en PDF, de hasta 10 MB.

## Rúbrica de evaluación

| CRITERIO QUÉ SE EVALÚA PUNTOS |
| --- |
| Aplicación y Supabase El formulario local funciona. Se ve el mismo dato en la API y en Supabase 2,0 y se explica la relación entre dos tablas. |
| Contenedor La imagen se construye y los datos siguen disponibles al reiniciar el 1,0 contenedor. |
| Integración continua El push activa la compilación y una prueba propia. Un fallo impide 2,0 publicar. |
| Despliegue continuo Vercel publica la mejora automáticamente. El formulario de producción 2,0 guarda datos en Supabase. |
| Informe El PDF incluye enlaces accesibles, el identificador del commit y capturas 1,5 explicadas de todas las etapas. |
| Video Se puede seguir el mismo cambio desde el commit y el push hasta las 1,5 pruebas y la versión pública. |
| Total 10 |

En cada criterio obtienes el puntaje completo si demuestras todo lo indicado, la mitad si solo demuestras una parte y

cero si no hay evidencia verificable.
