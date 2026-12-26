function solve() {
    const input = require('fs').readFileSync(0, 'utf-8').trim().split(/\r?\n/);

    const n = parseInt(input[0]);
    const modifiedFiles = input.slice(1, 1 + n);
    const commitMessage = input[1 + n];
    const remoteFiles = input.slice(2 + n);

    // git add: archivos en staging
    const stagingArea = [...modifiedFiles];
    console.log('Archivos en staging:');
    stagingArea.forEach(f => console.log(f));

    // git commit
    console.log(`Commit realizado con mensaje: "${commitMessage}"`);

    // git push
    if (remoteFiles.length === 0) {
        console.log('Error: No se ha configurado upstream para la rama actual.');
        console.log('Configurando upstream y haciendo push...');
        console.log('Push exitoso. Archivos en remoto:');
        stagingArea.forEach(f => console.log(f));
    } else {
        const newRemoteFiles = [...new Set([...remoteFiles, ...stagingArea])];
        console.log('Push exitoso. Archivos en remoto:');
        newRemoteFiles.forEach(f => console.log(f));
    }
}

solve();
