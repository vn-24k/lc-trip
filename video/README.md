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

O vídeo sem trilha é salvo em `out/LCTrip-vinheta.mp4`. O WAV original já está incluído em `public/audio/LCTrip-vinheta.wav`. Para gerar o MP4 final com a assinatura sonora, rode, a partir da raiz do repositório:

```bash
python3 scripts/mixar_vinheta.py \
  video/out/LCTrip-vinheta.mp4 \
  video/public/audio/LCTrip-vinheta.wav \
  video/out/LCTrip-vinheta-final.mp4
```

O MP4 final entregue foi renderizado em 1920 × 1080, com H.264 e áudio AAC; ele tem 11 segundos.
