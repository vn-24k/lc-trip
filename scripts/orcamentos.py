#!/usr/bin/env python3
"""Lista os orçamentos da LC_Trip usando as credenciais locais do Supabase."""
import json
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import URLError

try:
    credentials = json.loads((Path.home() / '.config/supabase/credentials.json').read_text())
    url = (credentials.get('active_project_url') or credentials['project_url']).rstrip('/')
    key = credentials['service_role_key']
    request = Request(url + '/rest/v1/lc_trip_orcamentos?select=id,criado_em,nome,contato,destino,origem,pessoas,periodo,mensagem&order=criado_em.desc&limit=100', headers={'apikey': key, 'Authorization': 'Bearer ' + key})
    with urlopen(request, timeout=15) as response:
        orders = json.load(response)
    if not orders:
        print('Nenhum orçamento recebido.')
    for order in orders:
        print('\n' + ' — '.join((order['criado_em'], order['destino'], str(order['pessoas']) + ' viajante(s)')))
        print('Nome:', order['nome'], '| Contato:', order['contato'])
        print('Saída:', order['origem'], '| Período:', order['periodo'])
        if order['mensagem']:
            print('Observações:', order['mensagem'])
        print('Protocolo:', order['id'])
except (OSError, KeyError, ValueError, URLError):
    print('Não foi possível consultar os orçamentos. Confira a conexão e o acesso ao Supabase.')
    raise SystemExit(1)
