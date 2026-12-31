import {randomUUID} from 'node:crypto'
import destinos from '../../../destinos.json'
export const runtime = 'nodejs'
const valid=(value:unknown,min:number,max:number):value is string=>typeof value==='string'&&value.trim().length>=min&&value.trim().length<=max
export async function POST(request:Request) {
  let body:unknown
  try { body = await request.json() } catch { return Response.json({ok:false,erro:'Pedido inválido.'},{status:400}) }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return Response.json({ok:false,erro:'Pedido inválido.'},{status:400})
  const {nome,contato,destino,origem,pessoas,periodo,mensagem:mensagemRaw,consentimento}=body as Record<string,unknown>
  const mensagem=mensagemRaw===undefined?'':mensagemRaw
  if(!valid(nome,2,80)||!valid(contato,5,120)||!valid(origem,2,80)||!valid(periodo,2,80)||!valid(mensagem,0,800)||typeof pessoas!=='number'||!Number.isInteger(pessoas)||pessoas<1||pessoas>99||consentimento!==true||typeof destino!=='string'||!destinos.some(d=>d.nome===destino)) return Response.json({ok:false,erro:'Confira os dados e tente novamente.'},{status:400})
  if(!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) return Response.json({ok:false,erro:'O serviço de orçamento está temporariamente indisponível.'},{status:503})
  const protocolo=randomUUID()
  try {
    const response=await fetch(`${process.env.SUPABASE_URL}/rest/v1/lc_trip_orcamentos`,{method:'POST',headers:{'apikey':process.env.SUPABASE_SERVICE_KEY,'Authorization':`Bearer ${process.env.SUPABASE_SERVICE_KEY}`,'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify({id:protocolo,nome:nome.trim(),contato:contato.trim(),destino,origem:origem.trim(),pessoas,periodo:periodo.trim(),mensagem:mensagem.trim(),consentimento:true})})
    if(!response.ok) throw new Error('Falha ao registrar')
    return Response.json({ok:true,protocolo},{status:201})
  } catch { return Response.json({ok:false,erro:'Não foi possível registrar seu pedido. Tente novamente.'},{status:503}) }
}
