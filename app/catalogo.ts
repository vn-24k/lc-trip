import destinos from '../destinos.json'
import fotos from '../fotos.json'
import type { Destino, Foto, Lugar } from './types'

const destinosTipados = destinos as Destino[]
const fotosTipadas = fotos as Foto[]

export const clean = (texto: string): string => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export const slug = (texto: string): string => clean(texto).replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')

export const lugares: Lugar[] = destinosTipados.map((destino) => ({
  ...destino,
  slug: slug(destino.nome),
  foto: fotosTipadas.find((foto) => slug(foto.nome) === slug(destino.nome))?.src,
}))

export const nomes = lugares.map((lugar) => lugar.nome)
