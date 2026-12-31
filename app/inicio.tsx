'use client'
import {useState,useEffect,useRef} from 'react'
import {MapPin,Map,Compass,Search,ChevronLeft,ChevronRight,ChevronDown,Sun,Palmtree,Mountain,Trees,Landmark,FerrisWheel,type LucideIcon} from 'lucide-react'
import {Header,Footer,Favorito,useSalvos} from './comum'
import {clean} from './catalogo'
import type {Lugar,TipoDestino} from './types'
const icons:Record<TipoDestino,LucideIcon>={Praia:Palmtree,Natureza:Trees,Serra:Mountain,Cultura:Landmark,Família:FerrisWheel}
const tipos=Object.keys(icons) as TipoDestino[]
const colecoes:{titulo:string;tipo:TipoDestino;lugares:string[]}[]=[
 {titulo:'Mar de águas claras',tipo:'Praia',lugares:['Arraial do Cabo','Cabo Frio','Búzios','Maragogi','Porto de Galinhas','Fernando de Noronha']},
 {titulo:'Brasil em estado natural',tipo:'Natureza',lugares:['Lençóis Maranhenses','Foz do Iguaçu','Capitólio','Bonito','Chapada dos Veadeiros','Jalapão']},
 {titulo:'Viagem para ir com todo mundo',tipo:'Família',lugares:['Beto Carrero World','Beach Park','Olímpia','Caldas Novas','Rio Quente']},
 {titulo:'Cidades para sentir a história',tipo:'Cultura',lugares:['Ouro Preto','Paraty','Olinda','São Luís','Tiradentes','Salvador']}
]
type FiltrosBusca={q?:string;regiao?:string;tipo?:string}
function SearchFilter({buscar,reset}:{buscar:(filtros:FiltrosBusca)=>void;reset:number}){
 const buscaRef=useRef<HTMLInputElement>(null)
 useEffect(()=>{function atalho(e:KeyboardEvent){const active=document.activeElement;const editando=active instanceof HTMLElement&&(active.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(active.tagName));if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!editando){e.preventDefault();buscaRef.current?.focus()}}window.addEventListener('keydown',atalho);return()=>window.removeEventListener('keydown',atalho)},[])
 const opcoes:{Icon:LucideIcon;titulo:string;name:string;valores:string[];placeholder:string}[]=[{Icon:Map,titulo:'Região',name:'regiao',valores:['Norte','Nordeste','Centro-Oeste','Sudeste','Sul'],placeholder:'Todo o Brasil'},{Icon:Compass,titulo:'Experiência',name:'tipo',valores:Object.keys(icons),placeholder:'Todas as experiências'}]
 return <form className="search-filter-inner" key={reset} onSubmit={e=>{e.preventDefault();buscar(Object.fromEntries(new FormData(e.currentTarget)) as FiltrosBusca)}}>
 <label className="filter-item uiv_scoped_trip-search"><MapPin/><span>Destino<span className="trip-search-control"><input ref={buscaRef} type="search" name="q" aria-keyshortcuts="/" placeholder="Para onde você quer ir?"/><kbd aria-hidden="true">/</kbd></span></span></label>
 {opcoes.map(({Icon,titulo,name,valores,placeholder})=><label key={name} className="filter-item"><Icon/><span>{titulo}<select name={name}><option value="">{placeholder}</option>{valores.map(n=><option key={n}>{n}</option>)}</select></span><ChevronDown size={16}/></label>)}
 <button className="cta"><Search size={20}/>Buscar</button></form>
}
export default function Inicio({dados}:{dados:Lugar[]}){
 const [ids,toggle]=useSalvos(),[fav,save]=useState(false),[f,set]=useState<FiltrosBusca>({}),[n,mais]=useState(8),[i,slide]=useState(0),[reset,clear]=useState(0),[colecao,coleciona]=useState('')
 const fotos=dados.filter(d=>d.foto),hero=fotos[i]||fotos[0]
 useEffect(()=>{function hash(){save(location.hash==='#favoritos');if(['#favoritos','#destinos'].includes(location.hash)){set({});clear(x=>x+1);mais(8);document.getElementById('destinos')?.scrollIntoView()}}hash();window.addEventListener('hashchange',hash);return()=>window.removeEventListener('hashchange',hash)},[])
 function buscar(obj:FiltrosBusca){save(false);coleciona('');set(obj);mais(8);history.replaceState(null,'','#destinos');document.getElementById('destinos')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 const lista=dados.filter(d=>fav?ids.includes(d.slug):(!colecao||colecoes.find(c=>c.titulo===colecao)?.lugares.includes(d.nome))&&(!f.tipo||f.tipo===d.tipo)&&(!f.regiao||f.regiao===d.regiao)&&clean([d.nome,d.uf,d.regiao,...d.atracoes].join(' ')).includes(clean(f.q||'').trim())).sort((a,b)=>Number(!!b.foto)-Number(!!a.foto))
 const filtrado=f.tipo||f.regiao||f.q
 if(!hero)return <><Header nomes={dados.map(d=>d.nome)}/><main className="wrap catalogo">Nenhum destino cadastrado.</main><Footer/></>
 return <><Header nomes={dados.map(d=>d.nome)}/><main>
 <section className="hero-area-three">
 <img className="fundo" key={hero.foto||hero.slug} src={hero.foto} alt={hero.nome} fetchPriority="high"/>
 <div className="wrap hero-content-three"><div className="eyebrow"><Sun size={21}/> Viagens pelo Brasil</div><h1>O Brasil,<br/><em>de perto.</em></h1>
 <p>Descubra destinos, explore roteiros e planeje sua próxima viagem com a LC_Trip.</p>
 <div className="controles"><a href={'/guia/'+hero.slug}><MapPin size={17}/>{hero.nome}, {hero.uf}</a>
 {fotos.length>1&&[-1,1].map(x=><button aria-label={x===1?'Próxima foto':'Foto anterior'} key={x} onClick={()=>slide((i+fotos.length+x)%fotos.length)}>{x===1?<ChevronRight/>:<ChevronLeft/>}</button>)}</div>
 <SearchFilter buscar={buscar} reset={reset}/></div></section>
 <section id="destinos" className="wrap catalogo">
 <div className="top"><div><div className="eyebrow">Explore o Brasil</div><h2 aria-live="polite">{fav?'Meus favoritos':colecao|| (filtrado?'Resultado da busca':'Destinos em destaque')}</h2></div>
 {(fav||filtrado||colecao)?<button className="limpar" onClick={()=>{clear(reset+1);buscar({})}}>Ver todos os destinos</button>:<span>{dados.length} destinos em 5 regiões</span>}</div>
 <div className="destination-active">{lista.slice(0,n).map((d,j)=>{const Icon=icons[d.tipo]||Compass;return <article key={d.slug} className={'destination-item '+(d.foto?'':'ilustra t'+tipos.indexOf(d.tipo))}><a href={'/guia/'+d.slug}>{d.foto?<img src={d.foto} loading={j<4?'eager':'lazy'} alt=""/>:<Icon className="pict" strokeWidth={1}/>}<div className="content"><span>{d.tipo} · {d.uf}</span><h3>{d.nome}</h3></div></a><Favorito lugar={d} ids={ids} toggle={toggle}/></article>})}</div>
 {!lista.length&&<p>{fav?'Toque no coração de um destino para salvá-lo neste navegador.':'Nenhum destino encontrado. Tente outra região ou experiência.'}</p>}
 {n<lista.length&&<button className="mais" onClick={()=>mais(n+12)}>Mostrar mais destinos <ChevronDown size={18}/></button>}</section>
 <section id="roteiros" className="colecoes"><div className="wrap"><div className="eyebrow">Escolha pelo clima da viagem</div><h2>Tem um Brasil inteiro esperando.</h2><p className="intro">Do mar que parece piscina às cidades cheias de história. Comece pelo tipo de viagem que combina com você.</p><div className="colecao-grid">{colecoes.map((c,index)=>{const Icon=icons[c.tipo],primeiro=dados.find(d=>d.nome===c.lugares[0]);return <button type="button" className={'colecao c'+index} key={c.titulo} onClick={()=>{save(false);set({});clear(x=>x+1);coleciona(c.titulo);mais(8);document.getElementById('destinos')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}>{primeiro?.foto&&<img src={primeiro.foto} loading="lazy" alt=""/>}<span className="colecao-icon"><Icon/></span><span className="colecao-copy"><strong>{c.titulo}</strong><small>{c.lugares.length} destinos para descobrir</small></span></button>})}</div></div></section>
 </main><Footer/></>
}
