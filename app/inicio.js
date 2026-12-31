'use client'
import {useState,useEffect} from 'react'
import {MapPin,Map,Compass,Search,ChevronLeft,ChevronRight,ChevronDown,Sun,Palmtree,Mountain,Trees,Landmark,FerrisWheel} from 'lucide-react'
import {Header,Footer,Favorito,useSalvos} from './comum'
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const icons={Praia:Palmtree,Natureza:Trees,Serra:Mountain,Cultura:Landmark,Família:FerrisWheel}
const tipos=Object.keys(icons)
function SearchFilter({buscar,reset}){
 return <form className="search-filter-inner" key={reset} onSubmit={e=>{e.preventDefault();buscar(Object.fromEntries(new FormData(e.target)))}}>
 <label className="filter-item"><MapPin/><span>Destino<input type="search" name="q" placeholder="Para onde você quer ir?"/></span></label>
 {[[Map,'Região','regiao',['Norte','Nordeste','Centro-Oeste','Sudeste','Sul'],'Todo o Brasil'],[Compass,'Experiência','tipo',tipos,'Todas as experiências']].map(([Icon,t,k,valores,placeholder])=><label key={k} className="filter-item"><Icon/><span>{t}<select name={k}><option value="">{placeholder}</option>{valores.map(n=><option key={n}>{n}</option>)}</select></span><ChevronDown size={16}/></label>)}
 <button className="cta"><Search size={20}/>Buscar</button></form>
}
export default function Inicio({dados}){
 const [ids,toggle]=useSalvos(),[fav,save]=useState(false),[f,set]=useState({}),[n,mais]=useState(8),[i,slide]=useState(0),[reset,clear]=useState(0)
 const fotos=dados.filter(d=>d.foto),hero=fotos[i]
 useEffect(()=>{function hash(){save(location.hash==='#favoritos');if(['#favoritos','#destinos'].includes(location.hash)){set({});clear(x=>x+1);mais(8);document.getElementById('destinos').scrollIntoView()}}hash();window.addEventListener('hashchange',hash);return()=>window.removeEventListener('hashchange',hash)},[])
 function buscar(obj){save(false);set(obj);mais(8);history.replaceState(null,'','#destinos');document.getElementById('destinos').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 const lista=dados.filter(d=>fav?ids.includes(d.slug):(!f.tipo||f.tipo===d.tipo)&&(!f.regiao||f.regiao===d.regiao)&&clean([d.nome,d.uf,d.regiao,...d.atracoes].join(' ')).includes(clean(f.q||'').trim())).sort((a,b)=>Number(!!b.foto)-Number(!!a.foto))
 const filtrado=f.tipo||f.regiao||f.q
 return <><Header nomes={dados.map(d=>d.nome)}/><main>
 <section className="hero-area-three">
 <img className="fundo" key={hero.src||hero.slug} src={hero.foto} alt={hero.nome} fetchPriority="high"/>
 <div className="wrap hero-content-three"><div className="eyebrow"><Sun size={21}/> Viagens pelo Brasil</div><h1>O Brasil,<br/><em>de perto.</em></h1>
 <p>Descubra destinos, explore roteiros e planeje sua próxima viagem com a LC_Trip.</p>
 <div className="controles"><a href={'/guia/'+hero.slug}><MapPin size={17}/>{hero.nome}, {hero.uf}</a>
 {fotos.length>1&&[-1,1].map(x=><button aria-label={x===1?'Próxima foto':'Foto anterior'} key={x} onClick={()=>slide((i+fotos.length+x)%fotos.length)}>{x===1?<ChevronRight/>:<ChevronLeft/>}</button>)}</div>
 <SearchFilter buscar={buscar} reset={reset}/></div></section>
 <section id="destinos" className="wrap catalogo">
 <div className="top"><div><div className="eyebrow">Explore o Brasil</div><h2 aria-live="polite">{fav?'Meus favoritos':filtrado?'Resultado da busca':'Destinos em destaque'}</h2></div>
 {(fav||filtrado)?<button className="limpar" onClick={()=>{clear(reset+1);buscar({})}}>Ver todos os destinos</button>:<span>{dados.length} destinos em 5 regiões</span>}</div>
 <div className="destination-active">{lista.slice(0,n).map((d,j)=>{const Icon=icons[d.tipo]||Compass;return <article key={d.slug} className={'destination-item '+(d.foto?'':'ilustra t'+tipos.indexOf(d.tipo))}><a href={'/guia/'+d.slug}>{d.foto?<img src={d.foto} loading={j<4?'eager':'lazy'} alt=""/>:<Icon className="pict" strokeWidth={1}/>}<div className="content"><span>{d.tipo} · {d.uf}</span><h3>{d.nome}</h3></div></a><Favorito lugar={d} ids={ids} toggle={toggle}/></article>})}</div>
 {!lista.length&&<p>{fav?'Toque no coração de um destino para salvá-lo neste navegador.':'Nenhum destino encontrado. Tente outra região ou experiência.'}</p>}
 {n<lista.length&&<button className="mais" onClick={()=>mais(n+12)}>Mostrar mais destinos <ChevronDown size={18}/></button>}</section>
 <section id="roteiros"><div className="wrap"><div className="eyebrow">Roteiros pelo Brasil</div><h2>Um dia de cada vez</h2><div className="trilhas">{tipos.map(t=>{const d=dados.find(a=>a.tipo===t),Icon=icons[t];return d&&<a key={t} href={'/guia/'+d.slug+'#dias'}><Icon/><strong>{d.nome}</strong><span>{d.atracoes[0]} · {d.atracoes[1]}</span></a>})}</div></div></section>
 </main><Footer/></>
}
