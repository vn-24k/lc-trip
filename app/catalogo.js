import destinos from '../destinos.json'
import fotos from '../fotos.json'
export const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
export const slug=s=>clean(s).replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
export const lugares=destinos.map(d=>({...d,slug:slug(d.nome),foto:fotos.find(f=>slug(f.nome)===slug(d.nome))?.src}))
export const nomes=lugares.map(d=>d.nome)
