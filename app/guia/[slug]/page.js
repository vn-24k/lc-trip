import {lugares,nomes} from '../../catalogo'
import {Header,Footer,Orcamento} from '../../comum'
import {notFound} from 'next/navigation'
import {CalendarDays,Lightbulb,MapPin} from 'lucide-react'
export function generateStaticParams(){return lugares.map(({slug})=>({slug}))}
async function get(params){const {slug}=await params;const d=lugares.find(d=>d.slug===slug);if(!d)notFound();return d}
export async function generateMetadata({params}){const d=await get(params);return {title:d.nome+' — roteiro de '+d.roteiro.length+' dias',description:d.dica}}
export default async function Guia({params}){
const d=await get(params)
return <><Header nomes={nomes} atual={d.nome}/><main>
<section className="capa">{d.foto&&<img className="fundo" src={d.foto} alt=""/>}<div className="wrap"><a href="/#destinos">Destinos</a> / {d.regiao}<h1>{d.nome}</h1><p>{d.uf} · {d.tipo} · {d.roteiro.length} dias</p></div></section>
<div className="wrap guia"><section><div className="eyebrow"><MapPin size={17}/>O que conhecer</div><h2>{d.atracoes.join(' · ')}</h2><h2 id="dias">Roteiro sugerido</h2>{d.roteiro.map((dia,i)=><div className="dia" key={i}><strong>Dia {i+1}</strong><p>{dia}</p></div>)}<a className="limpar" href={d.fonte} target="_blank" rel="noreferrer">Consultar informações do destino</a></section>
<aside><h3><CalendarDays/> Quando ir</h3><p>{d.epoca}</p><h3><Lightbulb/> Dica de viagem</h3><p>{d.dica}</p><hr/><p>Consulte passeios, transporte e hospedagem para o seu grupo. Valores e datas sob consulta.</p><Orcamento nomes={nomes} atual={d.nome} texto="Consultar viagem"/></aside></div>
</main><Footer/></>}
