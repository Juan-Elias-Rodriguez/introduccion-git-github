# Introducción a Git y GitHub

Curso de Coderhouse completado en **2026**. Este repositorio reúne el certificado, las nueve prácticas y las versiones mejoradas que hice a partir de las devoluciones del Ticher.

Cada carpeta tiene:

- `entregado/`: lo que presenté en la plataforma. En la mayoría fue un Google Doc (guardado acá como HTML con las capturas incluidas); en dos prácticas la plataforma pidió código.
- `mejorado/`: una versión ampliada o rehecha después de la entrega, cuando existe. No cambia la nota.

## Ejercicios

| # | Ejercicio | Nota | Carpeta |
|---|---|---|---|
| 01 | Herramientas: Terminal, Git Bash y VS Code | 53 % la primera entrega, 95 % la versión mejorada | [`01-herramientas-terminal-gitbash-vscode/`](01-herramientas-terminal-gitbash-vscode/) |
| 02 | Instalación paso a paso y clientes | 78 % | [`02-instalacion-y-clientes/`](02-instalacion-y-clientes/) |
| 03 | Configuración práctica: identidad, editor, rama inicial y EOL | 96 % | [`03-configuracion-practica/`](03-configuracion-practica/) |
| 04 | Crear y conectar repositorios | 93 % | [`04-crear-y-conectar-repositorios/`](04-crear-y-conectar-repositorios/) |
| 05 | Flujo básico (simulación en JavaScript) | 97 % | [`05-flujo-basico/`](05-flujo-basico/) |
| 06 | Flujo básico revisado y buenas prácticas de commits | 71 % | [`06-flujo-revisado-y-commits/`](06-flujo-revisado-y-commits/) |
| 07 | Ramas y merges: resolución de conflictos (sin GitHub) | 91 % | [`07-ramas-y-merges/`](07-ramas-y-merges/) |
| 08 | Pull requests y revisión de código | 88 % | [`08-pull-requests/`](08-pull-requests/) |
| 09 | GitHub Pages y GitHub Actions | 86 % | [`09-github-pages-y-actions/`](09-github-pages-y-actions/) |

Todas las prácticas eran opcionales. Las sugerencias del Ticher también lo son, y las que no pude aplicar quedan anotadas en [`NOTAS.md`](NOTAS.md).

## Contenido

| Carpeta | Qué hay |
|---|---|
| `certificado/` | Certificado del curso (PDF) |
| `01-` a `09-` | Entregas y versiones mejoradas |
| [`NOTAS.md`](NOTAS.md) | Notas de estudio de cada ejercicio |

## Repositorios de práctica en GitHub

Todos son públicos, de prueba y sin datos personales:

- [`practica-git-remoto`](https://github.com/Juan-Elias-Rodriguez/practica-git-remoto): clonar, commit y push (versión mejorada del ejercicio 02).
- [`mi-primer-repo`](https://github.com/Juan-Elias-Rodriguez/mi-primer-repo): repositorio local conectado a GitHub (ejercicio 04).
- [`flujo-basico-git`](https://github.com/Juan-Elias-Rodriguez/flujo-basico-git): flujo básico, commits, rama de trabajo y pull request #1 (ejercicios 05, 06 y 08).
- [`github-pages-actions-practica`](https://github.com/Juan-Elias-Rodriguez/github-pages-actions-practica): sitio con despliegue automático. Sitio publicado: https://juan-elias-rodriguez.github.io/github-pages-actions-practica/ (ejercicio 09).

La práctica de ramas y merges (07) se hizo solo en local, como pedía la consigna, así que no tiene repositorio en GitHub.

## Qué se ejecutó de verdad y qué no

- **Ejecutado en mi PC (Windows, Git Bash):** instalación de Git, configuración, clone, commit, push, ramas, conflicto de merge y su resolución, pull request y merge.
- **Ejecutado en GitHub:** pull request con etiqueta, asignado y revisión, y el workflow de GitHub Actions con despliegue en Pages (una ejecución falló al principio porque Pages no estaba activado; está documentado en el ejercicio 09).
- **Límites:** la revisión del pull request fue simulada, porque la hizo la misma cuenta que lo creó y GitHub no deja aprobar el propio PR. No se probó Git en Mac ni Linux, ni el acceso por SSH (solo se muestra la URL de ejemplo). La opción de Pages desde una carpeta `docs/` y el evento `pull_request` en Actions no se practicaron.

## Aprendizajes

- Un comando importa por lo que se ve al ejecutarlo: la primera entrega del ejercicio 01 tuvo 53 % porque Git no estaba instalado y se había descrito sin ejecutar.
- En Windows, `core.autocrlf` cambia los saltos de línea y puede dejar `^M` al leer archivos de texto; lo encontré con un script real y lo corregí en un commit aparte.
- Un conflicto de merge no es un error: `git status` indica qué archivo tiene conflicto, se resuelve a mano y se cierra con un commit.
- Al fusionar un pull request desde la web, el correo del commit de merge puede ser distinto del correo privado configurado en Git; en un repositorio público conviene revisarlo antes de confirmar.

## Uso de IA

Este trabajo se hizo con ayuda de Claude (IA), que redactó los documentos, preparó los archivos, sacó las capturas y operó el navegador con mi sesión de GitHub (crear repositorios, el pull request y la configuración de Pages). Yo ejecuté todos los comandos de Git en mi terminal, revisé el resultado y entregué los trabajos. Las salidas y capturas son reales; no se inventaron.
