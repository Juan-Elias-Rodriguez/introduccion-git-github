# Notas de estudio: Introducción a Git y GitHub

Resumen de cada ejercicio, con la nota y lo aprendido. Elaborado con ayuda de Claude (IA) y revisado por el estudiante.

## 01 · Herramientas: Terminal, Git Bash y VS Code

**Qué pedía.** Comparar la terminal de Windows, Git Bash y VS Code.

**Nota.** 53 % la primera entrega; 95 % la versión mejorada.

**Lo que aprendí.** La primera entrega describía comandos que no se habían ejecutado, porque Git no estaba instalado. La versión mejorada usa un flujo real, compara PowerShell con Git Bash y muestra el paso de archivo sin seguimiento a modificado. El Ticher sugirió una conclusión, la parte de remotos, bloques de código con fuente monoespaciada y hacer stage y commit desde el panel de VS Code.

## 02 · Instalación paso a paso y clientes

**Qué pedía.** Instalar Git en Windows, Mac y Linux y conocer los clientes.

**Nota.** 78 %.

**Lo que aprendí.** Faltaban clonar y hacer push, una configuración global más completa (`core.editor`, `init.defaultBranch`, `autocrlf`), la diferencia entre `main` y `master` y una tabla final. Rehice la práctica con un repositorio real (`practica-git-remoto`). Mac y Linux solo están descritos, no probados.

## 03 · Configuración práctica

**Qué pedía.** Identidad, editor, rama inicial y fin de línea.

**Nota.** 96 %.

**Lo que aprendí.** `git config --show-origin` muestra de qué archivo viene cada valor y la configuración local pisa a la global. El Ticher sugirió, de forma opcional, un commit que abra VS Code con `core.editor`, comparar `autocrlf false` con `input` y un `.gitattributes`.

## 04 · Crear y conectar repositorios

**Qué pedía.** Crear un repositorio local con README y `.gitignore`, hacer commit, crear uno vacío en GitHub, conectarlos y subir.

**Nota.** 93 %.

**Lo que aprendí.** El orden es `git init`, commit, `git remote add origin` y `git push -u origin main`; el repositorio de GitHub tiene que estar vacío para que el push no choque. El Ticher sugirió ejemplos con SSH, `git remote set-url` y una verificación antes de publicar.

## 05 · Flujo básico (simulación en JavaScript)

**Qué pedía.** Completar una función `solve()` que simula working directory, staging, commit y push. La plataforma pedía código, no un enlace.

**Nota.** 97 %.

**Lo que aprendí.** Cuando el remoto está vacío el primer push falla por falta de upstream y se resuelve con `git push -u`. Hay que leer qué tipo de entrega pide la plataforma antes de armarla. Sugerencias de estilo: proteger la ejecución con `require.main === module` y unificar la rama del remoto vacío.

## 06 · Flujo revisado y buenas prácticas de commits

**Qué pedía.** Dos cambios chicos, cada uno con `status`, `diff`, `add` y `commit`, y una reflexión.

**Nota.** 71 %.

**Lo que aprendí.** Faltaron el `git push`, una rama de trabajo y un título de commit de menos de 50 caracteres (el primero tenía 55). Desde entonces cierro cada práctica con push y verificación en GitHub, aunque la consigna no lo pida. La versión mejorada agrega el push de `main` y la rama `feature/estructura-readme`; se envió por error en el ejercicio 07 y recibió 32 %, que es la nota de ese error y no del trabajo.

## 07 · Ramas y merges (sin GitHub)

**Qué pedía.** Crear ramas, provocar un conflicto de merge y resolverlo.

**Nota.** 91 %.

**Lo que aprendí.** Dos ramas que cambian el mismo lugar producen un conflicto con las marcas `<<<<<<<`, `=======` y `>>>>>>>`. Se resuelve editando el archivo, con `git add` y un commit de merge, y se verifica con `git log --oneline --graph --all`. El Ticher pidió explicar el rol de `git push` y por qué no se usó, y cerrar con un `git status` limpio.

## 08 · Pull requests y revisión de código

**Qué pedía.** Crear un pull request, asignar revisores y etiquetas, simular la revisión y fusionar.

**Nota.** 88 %.

**Lo que aprendí.** Una buena descripción separa el qué, el porqué y el alcance. El autor no puede aprobar su propio PR, así que la revisión fue un comentario. Antes de confirmar el merge en la web vi que el commit se iba a firmar con un correo distinto del privado; lo hice desde la terminal con `git merge --no-ff`. El Ticher pidió mostrar checks, un issue asociado, una revisión independiente y un ejemplo de conflicto.

## 09 · GitHub Pages y GitHub Actions

**Qué pedía.** Un workflow en `.github/workflows/` que publique un sitio en GitHub Pages. La plataforma pedía código.

**Nota.** 86 %. Mi primer intento fue un script suelto que no correspondía al tema y recibió 39 %.

**Lo que aprendí.** Un workflow tiene `name`, `on`, `jobs`, `runs-on` y `steps`. La primera ejecución falló porque Pages todavía no estaba activado; con la fuente en "GitHub Actions" y una nueva ejecución salió bien, y un segundo push actualizó el sitio solo. Me faltó el enlace al sitio en el README del repositorio de práctica. Si no recibo el enunciado completo, tengo que pedirlo antes de armar la entrega.
