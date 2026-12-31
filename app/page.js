import {lugares} from './catalogo'
import Inicio from './inicio'
export default function Page(){return <Inicio dados={lugares.map(({nome,uf,regiao,tipo,slug,foto,atracoes})=>({nome,uf,regiao,tipo,slug,foto,atracoes}))}/>}
