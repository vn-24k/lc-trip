import React from 'react'
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'

const cenas = [
  {foto: 'arraial-do-cabo.jpg', chamada: 'MAR QUE ACOLHE'},
  {foto: 'lencois-maranhenses.jpg', chamada: 'CAMINHOS QUE SURPREENDEM'},
  {foto: 'foz-do-iguacu.jpg', chamada: 'NATUREZA QUE IMPRESSIONA'},
] as const

export const LCTrip: React.FC = () => {
  const frame = useCurrentFrame()
  const {fps} = useVideoConfig()
  const entradaLogo = spring({
    frame: frame - 218,
    fps,
    config: {damping: 17},
  })
  const opacidadeLogo = interpolate(frame, [215, 230], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#073e3e',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        overflow: 'hidden',
      }}
    >
      {cenas.map((cena, indice) => {
        const inicio = indice * 75
        const faixa =
          indice === 0
            ? [inicio, inicio + 63, inicio + 75]
            : [inicio - 12, inicio, inicio + 63, inicio + 75]
        const opacidade = interpolate(
          frame,
          faixa,
          indice === 0 ? [1, 1, 0] : [0, 1, 1, 0],
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
        )
        const quadroLocal = Math.max(0, Math.min(75, frame - inicio))
        const escala = 1.02 + quadroLocal * 0.0012

        return (
          <AbsoluteFill key={cena.foto} style={{opacity: opacidade}}>
            <Img
              src={staticFile(`fotos/${cena.foto}`)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${escala})`,
              }}
            />
            <AbsoluteFill
              style={{
                background: 'linear-gradient(90deg,rgba(0,39,40,.72),transparent 90%)',
                justifyContent: 'center',
                padding: '0 10%',
              }}
            >
              <span
                style={{
                  color: '#ffdb9a',
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 8,
                }}
              >
                VIAGENS PELO BRASIL
              </span>
              <h1
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: 80,
                  fontWeight: 400,
                  letterSpacing: -2,
                  maxWidth: 1000,
                }}
              >
                {cena.chamada}
              </h1>
            </AbsoluteFill>
          </AbsoluteFill>
        )
      })}
      {frame >= 215 && (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            opacity: opacidadeLogo,
            transform: `scale(${0.92 + 0.08 * entradaLogo})`,
          }}
        >
          <div style={{fontSize: 130, fontWeight: 800, letterSpacing: -8}}>
            LC<span style={{color: '#ff7649'}}>_</span>Trip
          </div>
          <div style={{fontSize: 30, letterSpacing: 3, marginTop: 20}}>
            O BRASIL, DE PERTO.
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  )
}
