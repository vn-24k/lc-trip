'use client'
import {useEffect,useRef,useState,type FormEvent} from 'react'
import {Heart,Menu,X,CheckCircle,Send} from 'lucide-react'
import type {Lugar,RespostaOrcamento} from './types'
export function Marca(){return <a className="marca" href="/" aria-label="LC Trip, início"><img src="/icon.svg" width="38" height="38" alt=""/>LC<span>_</span>Trip</a>}
export function Header({nomes,atual}:{nomes:string[];atual?:string}) {
 const [aberto,set]=useState(false)
 return <header><div className="wrap barra"><Marca/><nav id="menu" className={aberto?'open':''} onClick={()=>set(false)}><a href="/#destinos">Destinos</a><a href="/#roteiros">Roteiros</a><a href="/#favoritos"><Heart size={17}/> Favoritos</a></nav><Orcamento nomes={nomes} atual={atual}/><button className="menu" aria-label="Menu" aria-expanded={aberto} aria-controls="menu" onClick={()=>set(!aberto)}>{aberto?<X/>:<Menu/>}</button></div></header>
}
export function Footer(){return <footer><div className="wrap barra"><Marca/><a href="/#destinos">Explorar o Brasil</a><a href="/creditos">Créditos das fotos</a></div></footer>}
export function useSalvos(){
 const [ids,set]=useState<string[]>([])
 useEffect(()=>{try{const stored=localStorage.getItem('lc-salvos');if(!stored)return;const a=JSON.parse(stored);if(Array.isArray(a)&&a.every((id):id is string=>typeof id==='string'))set(a)}catch{}},[])
 const toggle=(id:string)=>{const a=ids.includes(id)?ids.filter(i=>i!==id):[...ids,id];set(a);try{localStorage.setItem('lc-salvos',JSON.stringify(a))}catch{}}
 return [ids,toggle] as const
}
export function Favorito({lugar:d,ids,toggle}:{lugar:Lugar;ids:string[];toggle:(id:string)=>void}){
 const salvo=ids.includes(d.slug)
 return <button aria-pressed={salvo} aria-label={(salvo?'Remover dos favoritos — ':'Salvar — ')+d.nome} className="fav" onClick={()=>toggle(d.slug)}><Heart size={19} fill={salvo?'currentColor':'none'}/></button>
}
export function Orcamento({nomes,atual,texto='Pedir orçamento'}:{nomes:string[];atual?:string;texto?:string}){
 const ref=useRef<HTMLDialogElement>(null),[erro,error]=useState(''),[ok,set]=useState(''),[busy,wait]=useState(false)
 async function enviar(e:FormEvent<HTMLFormElement>){
 e.preventDefault();if(busy)return
 const form=e.currentTarget, data=Object.fromEntries(new FormData(form)) as Record<string,string>
 wait(true);error('')
 try{
 const r=await fetch('/api/orcamentos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,pessoas:Number(data.pessoas),consentimento:data.consentimento==='on'})})
 const json=await r.json() as RespostaOrcamento
 if(!r.ok||!json.ok||!json.protocolo)throw Error(json.erro||'Não foi possível registrar seu pedido.')
 set(json.protocolo);form.reset()
 }catch(err){error(err instanceof Error?err.message:'Falha de comunicação. Tente novamente.')}finally{wait(false)}
 }
 return <><button className="cta" onClick={()=>{set('');error('');ref.current?.showModal()}}>{texto}</button>
 <dialog ref={ref} aria-label="Solicitar orçamento"><button className="fechar" aria-label="Fechar" onClick={()=>ref.current?.close()}><X/></button>
 {ok?<div role="status"><CheckCircle/><h2>Pedido recebido</h2><p>Seu protocolo é <strong>{ok}</strong>. Aguarde o contato da LC_Trip. A reserva ainda não está confirmada.</p></div>:
 <form onSubmit={enviar}><h2>Planeje sua viagem</h2><p>Conte seus planos para uma cotação sem compromisso.</p>
 <label>Destino<select name="destino" required defaultValue={atual||''}><option value="" disabled>Escolha o destino</option>{nomes.map(n=><option key={n}>{n}</option>)}</select></label>
 <div className="par"><label>Cidade de saída<input name="origem" required minLength={2} maxLength={80}/></label><label>Viajantes<input name="pessoas" type="number" defaultValue="2" min="1" max="99" required/></label></div>
 <label>Quando pretende viajar?<input name="periodo" placeholder="Ex. julho ou a definir" required maxLength={80}/></label>
 <label>Seu nome<input name="nome" autoComplete="name" required minLength={2} maxLength={80}/></label>
 <label>WhatsApp com DDD ou e-mail<input name="contato" autoComplete="email" required maxLength={120}/></label>
 <label>O que incluir? (opcional)<textarea name="mensagem" placeholder="Passeios, hospedagem, transporte…" maxLength={800}/></label>
 <label className="aceite"><input type="checkbox" name="consentimento" required/>Autorizo a LC_Trip a guardar estes dados e entrar em contato sobre este orçamento.</label>
 {erro&&<p role="alert">{erro}</p>}<button disabled={busy} className="cta">{busy?'Enviando…':'Solicitar orçamento'}<Send size={17}/></button></form>}</dialog></>
}
