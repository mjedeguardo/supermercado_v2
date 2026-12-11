import {existsSync, readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = path => readFileSync(path,'utf8');
const app = read('dist/app.js');
const defaults = runInNewContext(
  app.slice(app.indexOf('const zones = '),app.indexOf('const entrance = '))+'zones'
);
const assets = {
  '/':['text/html; charset=utf-8',read('dist/index.html')],
  '/index.html':['text/html; charset=utf-8',read('dist/index.html')],
  '/style.css':['text/css; charset=utf-8',read('dist/style.css')],
  '/app.js':['text/javascript; charset=utf-8',app],
  '/admin/login':['text/html; charset=utf-8',read('worker/login.html')],
  '/admin/':['text/html; charset=utf-8',read('worker/admin.html')],
  '/admin.js':['text/javascript; charset=utf-8','const defaults='+JSON.stringify(defaults)+';\n'+read('worker/admin.js')]
};

const download = 'dist/codigo/ruta-mayorista.zip';
if (existsSync(download)) {
  assets['/codigo/'] = ['text/html; charset=utf-8',read('dist/codigo/index.html')];
  assets['/codigo/ruta-mayorista.zip'] = ['application/zip',readFileSync(download).toString('base64')];
}

const out = process.argv[2] ?? 'dist';
mkdirSync(out+'/server',{recursive:true});
writeFileSync(out+'/server/index.js','const assets = '+JSON.stringify(assets)+';\n'+read('worker/index.mjs'));
