# Vinheta LC_Trip

Projeto Remotion editável em 1920 × 1080, 30 fps e 11 segundos. As três fotografias usadas estão em `public/fotos`; os créditos e as licenças estão em `CREDITOS.txt`.

## Abrir no Remotion Studio

```bash
npm install
npm run studio
```

## Renderizar o vídeo

```bash
npm run render
```

O vídeo sem trilha é salvo em `out/LCTrip-vinheta.mp4`. Para gerar o MP4 final com a assinatura sonora original, disponibilize o WAV em `public/audio/LCTrip-vinheta.wav` e rode, a partir da raiz do repositório:

```bash
python3 scripts/mixar_vinheta.py \
  video/out/LCTrip-vinheta.mp4 \
  video/public/audio/LCTrip-vinheta.wav \
  video/out/LCTrip-vinheta-final.mp4
```
