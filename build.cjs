const fs = require('node:fs')
const path = require('node:path')

// Solo estos archivos forman parte del sitio público.
const html = fs.readFileSync('index.html', 'utf8')
const images = [...new Set(html.match(/imagenes\/[\w-]+\.(?:jpg|png|webp|svg)\b/g))]
const files = [
  'index.html', 'estilos.css', 'viajes.js', 'robots.txt', 'sitemap.xml',
  'google410330779f661190.html', ...images
]
if (!images.includes('imagenes/logo-la-isla-taxi.png')) throw Error('Falta el logo en la página')
for (const file of files) {
  const stat = fs.lstatSync(file)
  if (!stat.isFile() || !stat.size) throw Error('Recurso inválido: ' + file)
}
for (const dir of ['dist', 'dist/imagenes']) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir)
  if (!fs.lstatSync(dir).isDirectory()) throw Error('Directorio inválido: ' + dir)
}
for (const entry of fs.readdirSync('dist', {recursive: true})) {
  const name = entry.split(path.sep).join('/')
  if (name !== 'imagenes' && (!files.includes(name) || !fs.lstatSync(path.join('dist', name)).isFile()))
    throw Error('Archivo inesperado en dist: ' + name)
}
const measurementId = process.env.VERCEL_ENV === 'production' ? process.env.GA4_MEASUREMENT_ID : ''
if (process.env.VERCEL_ENV === 'production' && !/^G-[A-Z0-9]+$/.test(measurementId || '')) {
  throw Error('Configurar GA4_MEASUREMENT_ID en Production antes de publicar')
}
for (const file of files) {
  const target = path.join('dist', file)
  if (file === 'viajes.js') {
    const script = fs.readFileSync(file, 'utf8')
    fs.writeFileSync(target, script.replace('__GA4_MEASUREMENT_ID__', measurementId))
  } else {
    fs.copyFileSync(file, target)
  }
}
console.log('Archivos públicos verificados:', files.length)
