#!/usr/bin/env python3
"""Mix the LC_Trip sonic mark into its rendered Remotion video."""

from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path


def probe(path: Path) -> dict:
    result = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration:stream=codec_type,codec_name",
            "-of",
            "json",
            str(path),
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(result.stdout)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("video", type=Path, help="MP4 final render, sem trilha")
    parser.add_argument("audio", type=Path, help="WAV original da assinatura sonora")
    parser.add_argument("output", type=Path, help="MP4 final de saída")
    args = parser.parse_args()

    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        parser.error("ffmpeg e ffprobe precisam estar instalados")
    if not args.video.is_file():
        parser.error(f"vídeo não encontrado: {args.video}")
    if not args.audio.is_file():
        parser.error(f"áudio não encontrado: {args.audio}")
    if args.output.exists():
        parser.error(f"a saída já existe; escolha outro caminho: {args.output}")

    video_meta = probe(args.video)
    audio_meta = probe(args.audio)
    video_duration = float(video_meta.get("format", {}).get("duration", 0))
    video_streams = video_meta.get("streams", [])
    audio_streams = audio_meta.get("streams", [])
    if video_duration <= 0 or not any(stream.get("codec_type") == "video" for stream in video_streams):
        parser.error("o arquivo de vídeo não contém uma faixa de vídeo válida")
    if not any(stream.get("codec_type") == "audio" for stream in audio_streams):
        parser.error("o WAV não contém uma faixa de áudio válida")

    fade_duration = min(1.2, video_duration)
    fade_start = max(0.0, video_duration - fade_duration)
    audio_filter = f"volume=0.85,afade=t=out:st={fade_start:.3f}:d={fade_duration:.3f}"
    args.output.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg",
            "-hide_banner",
            "-loglevel",
            "error",
            "-n",
            "-i",
            str(args.video),
            "-i",
            str(args.audio),
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-t",
            f"{video_duration:.3f}",
            "-c:v",
            "copy",
            "-af",
            audio_filter,
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-movflags",
            "+faststart",
            str(args.output),
        ],
        check=True,
    )

    result_meta = probe(args.output)
    result_streams = result_meta.get("streams", [])
    result_duration = float(result_meta.get("format", {}).get("duration", 0))
    if not any(stream.get("codec_type") == "audio" for stream in result_streams):
        args.output.unlink(missing_ok=True)
        raise RuntimeError("o MP4 de saída não contém áudio")
    if abs(result_duration - video_duration) > 0.15:
        args.output.unlink(missing_ok=True)
        raise RuntimeError("a duração final divergiu do vídeo de origem")

    print(f"Vinheta mixada e verificada: {args.output} ({result_duration:.2f}s, vídeo copiado e áudio AAC).")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, subprocess.CalledProcessError, json.JSONDecodeError, RuntimeError) as error:
        print(f"Falha ao finalizar vinheta: {error}", file=sys.stderr)
        sys.exit(1)
