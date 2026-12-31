import fotos from '../../fotos.json'
import {Marca,Footer} from '../comum'
export default function Creditos(){return <><main className="wrap creditos"><Marca/><h1>Créditos</h1><p>As fotografias podem aparecer recortadas conforme o tamanho da tela.</p>{fotos.map(f=><p key={f.src}><a href={f.url}>{f.nome}</a> — {f.credito} · <a href={f.licencaUrl}>{f.licenca}</a></p>)}<a href="/icones.txt">Ícone de avião por pqoqubbw</a></main><Footer/></>}
