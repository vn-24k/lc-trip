#!/usr/bin/env python3
"""Validate LC_Trip destination and photo metadata without network access."""

import json
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]


def load(name: str) -> list[dict]:
    with (ROOT / name).open(encoding="utf-8") as source:
        value = json.load(source)
    if not isinstance(value, list):
        raise ValueError(f"{name} precisa conter uma lista")
    return value


def https_url(value: object) -> bool:
    parsed = urlparse(value) if isinstance(value, str) else None
    return bool(parsed and parsed.scheme == "https" and parsed.netloc)


def main() -> int:
    destinos = load("destinos.json")
    fotos = load("fotos.json")
    problemas: list[str] = []

    nomes = [item.get("nome") for item in destinos]
    if len(nomes) != len(set(nomes)):
        problemas.append("Há destinos com nome duplicado.")
    if len({item.get("nome") for item in fotos}) != len(fotos):
        problemas.append("Há registros de foto com nome duplicado.")

    fotos_por_nome = {item.get("nome"): item for item in fotos}
    destinos_por_nome = set(nomes)
    extras = set(fotos_por_nome) - destinos_por_nome
    if extras:
        problemas.append(f"Fotos sem destino correspondente: {', '.join(sorted(extras))}.")

    for destino in destinos:
        nome = destino.get("nome", "(sem nome)")
        for campo in ("uf", "regiao", "tipo", "dica", "epoca", "roteiro", "atracoes"):
            if not destino.get(campo):
                problemas.append(f"{nome}: campo obrigatório ausente: {campo}.")
        if not https_url(destino.get("fonte")):
            problemas.append(f"{nome}: fonte não é uma URL HTTPS válida.")

        foto = fotos_por_nome.get(nome)
        if not foto:
            problemas.append(f"{nome}: falta registro de fotografia.")
            continue
        for campo in ("src", "credito", "licenca", "url", "licencaUrl"):
            if not foto.get(campo):
                problemas.append(f"{nome}: crédito de foto incompleto ({campo}).")
        if not https_url(foto.get("url")) or not https_url(foto.get("licencaUrl")):
            problemas.append(f"{nome}: URL da foto ou da licença inválida.")
        src = foto.get("src", "")
        if not isinstance(src, str) or not src.startswith("/fotos/"):
            problemas.append(f"{nome}: caminho de foto local inválido.")
        elif not (ROOT / "public" / src.lstrip("/")).is_file():
            problemas.append(f"{nome}: arquivo local não encontrado: {src}.")

    if problemas:
        print("Catálogo inválido:")
        print("\n".join(f"- {problema}" for problema in problemas))
        return 1

    regioes = sorted({item["regiao"] for item in destinos})
    print(f"Catálogo válido: {len(destinos)} destinos, {len(fotos)} fotos com crédito e licença, {len(regioes)} regiões.")
    print("URLs HTTPS presentes; conectividade e conteúdo externo precisam de verificação online.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
