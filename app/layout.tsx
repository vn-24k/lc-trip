import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/fraunces/index.css'
import './style.css'
import type {ReactNode} from 'react'
export const metadata={title:{default:'LC_Trip | Viagens pelo Brasil',template:'%s | LC_Trip'},description:'Conheça destinos brasileiros, monte seu roteiro e peça um orçamento para a sua viagem.'}
export default function Layout({children}:{children:ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
