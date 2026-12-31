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
  const indice = Math.min(cenas.length - 1, Math.floor(frame / 75))
  const local = frame - indice * 75
  const opacidadeCena = interpolate(local, [0, 12, 62, 74], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const escalaCena = 1.02 + local * 0.0012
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
      {frame < 225 && (
        <AbsoluteFill style={{opacity: opacidadeCena}}>
          <Img
            src={staticFile(`fotos/${cenas[indice].foto}`)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${escalaCena})`,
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
              {cenas[indice].chamada}
            </h1>
          </AbsoluteFill>
        </AbsoluteFill>
      )}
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
