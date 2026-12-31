import postgres from 'postgres'
import {randomUUID} from 'node:crypto'
import destinos from '../../../destinos.json'
export const runtime = 'nodejs'
export async function POST(request) {
  let body
  try { body = await request.json() } catch { return Response.json({ok:false,erro:'Pedido inválido.'},{status:400}) }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return Response.json({ok:false,erro:'Pedido inválido.'},{status:400})
  const {nome,contato,destino,origem,pessoas,periodo,mensagem='',consentimento}=body
  const valid=(v,min,max)=>typeof v==='string' && v.trim().length>=min && v.trim().length<=max
  if(!valid(nome,2,80)||!valid(contato,5,120)||!valid(origem,2,80)||!valid(periodo,2,80)||!valid(mensagem,0,800)||!Number.isInteger(pessoas)||pessoas<1||pessoas>99||consentimento!==true||!destinos.some(d=>d.nome===destino)) return Response.json({ok:false,erro:'Confira os dados e tente novamente.'},{status:400})
  if(!process.env.DATABASE_URL) return Response.json({ok:false,erro:'O serviço de orçamento está temporariamente indisponível.'},{status:503})
  const sql=postgres(process.env.DATABASE_URL,{max:1,connect_timeout:5,idle_timeout:5})
  const protocolo=randomUUID()
  try {
    await sql`INSERT INTO lc_trip_orcamentos (id,nome,contato,destino,origem,pessoas,periodo,mensagem,consentimento) VALUES (${protocolo},${nome.trim()},${contato.trim()},${destino},${origem.trim()},${pessoas},${periodo.trim()},${mensagem.trim()},true)`
    return Response.json({ok:true,protocolo},{status:201})
  } catch { return Response.json({ok:false,erro:'Não foi possível registrar seu pedido. Tente novamente.'},{status:503}) }
  finally { await sql.end({timeout:1}) }
}
