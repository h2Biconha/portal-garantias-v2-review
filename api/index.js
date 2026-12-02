import fs from 'node:fs';

// Em ambiente serverless (Vercel), o sistema de arquivos em /var/task e somente leitura.
// Redireciona criacao de pastas dentro de /var/task para evitar erros EROFS.
const origMkdirSync = fs.mkdirSync;
fs.mkdirSync = function (dirPath, options) {
  try {
    return origMkdirSync.call(this, dirPath, options);
  } catch (err) {
    if (err.code === 'EROFS' || err.code === 'EACCES') {
      return undefined;
    }
    throw err;
  }
};

const { app } = await import('../server/server.js');

export default app;
