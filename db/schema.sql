CREATE TABLE IF NOT EXISTS lc_trip_orcamentos (
 id uuid PRIMARY KEY,
 criado_em timestamptz NOT NULL DEFAULT now(),
 nome text NOT NULL,
 contato text NOT NULL,
 destino text NOT NULL,
 origem text NOT NULL,
 pessoas integer NOT NULL CHECK (pessoas BETWEEN 1 AND 99),
 periodo text NOT NULL,
 mensagem text NOT NULL DEFAULT '',
 consentimento boolean NOT NULL CHECK (consentimento)
);
