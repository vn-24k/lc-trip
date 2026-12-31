export type TipoDestino = 'Praia' | 'Natureza' | 'Serra' | 'Cultura' | 'Família'

export type Destino = {
  nome: string
  uf: string
  regiao: 'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul'
  tipo: TipoDestino
  atracoes: string[]
  dica: string
  epoca: string
  roteiro: string[]
  fonte: string
}

export type Foto = {
  nome: string
  src: string
  credito: string
  licenca: string
  url: string
  licencaUrl: string
}

export type Lugar = Destino & {
  slug: string
  foto?: string
}

export type FormularioOrcamento = {
  nome: string
  contato: string
  destino: string
  origem: string
  pessoas: number
  periodo: string
  mensagem: string
  consentimento: boolean
}

export type RespostaOrcamento = {
  ok: boolean
  protocolo?: string
  erro?: string
}
