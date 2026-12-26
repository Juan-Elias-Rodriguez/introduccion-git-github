/*
 * GitHub Pages + GitHub Actions: despliegue automático
 * Sitio publicado: https://juan-elias-rodriguez.github.io/github-pages-actions-practica/
 * Repositorio: https://github.com/Juan-Elias-Rodriguez/github-pages-actions-practica
 *
 * Archivo: .github/workflows/pages.yml
 * ------------------------------------------------------------
 * name: Desplegar a GitHub Pages
 *
 * on:
 *   push:
 *     branches: [main]
 *   workflow_dispatch:
 *
 * permissions:
 *   contents: read
 *   pages: write
 *   id-token: write
 *
 * concurrency:
 *   group: pages
 *   cancel-in-progress: false
 *
 * jobs:
 *   build:
 *     runs-on: ubuntu-latest
 *     steps:
 *       - name: Descargar el código
 *         uses: actions/checkout@v7
 *
 *       - name: Verificar que existe el index.html
 *         run: |
 *           test -f site/index.html
 *           echo "index.html encontrado en site/"
 *
 *       - name: Configurar Pages
 *         uses: actions/configure-pages@v6
 *
 *       - name: Subir el sitio como artefacto
 *         uses: actions/upload-pages-artifact@v5
 *         with:
 *           path: site
 *
 *   deploy:
 *     needs: build
 *     runs-on: ubuntu-latest
 *     environment:
 *       name: github-pages
 *       url: ${{ steps.deployment.outputs.page_url }}
 *     steps:
 *       - name: Publicar en GitHub Pages
 *         id: deployment
 *         uses: actions/deploy-pages@v5
 * ------------------------------------------------------------
 */

// Lee la entrada estándar y procesa los datos
function solve() {
    const input = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
    const n = parseInt(input[0]);
    const numbers = input[1].split(' ').map(Number);

    // Validación: todos los números deben ser positivos (mayores que 0)
    const todosPositivos = numbers.every(x => x > 0);

    // Imprime "OK" si todos son positivos, "ERROR" si alguno no lo es
    console.log(todosPositivos ? "OK" : "ERROR");
}

solve();
