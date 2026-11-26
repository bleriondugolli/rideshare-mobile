-- Ekzekuto pas schema-java10.sql ne Neon.
CREATE TABLE IF NOT EXISTS njoftimet (
  id BIGSERIAL PRIMARY KEY,
  kerkesa_id BIGINT NOT NULL REFERENCES kerkesat_vendet(id) ON DELETE CASCADE,
  udhetim_id TEXT NOT NULL REFERENCES udhetimet(id) ON DELETE CASCADE,
  marresi_id TEXT NOT NULL REFERENCES profilet(github_id) ON DELETE CASCADE,
  lloji TEXT NOT NULL CHECK (lloji IN ('e pranuar')),
  krijuar_me TIMESTAMPTZ NOT NULL DEFAULT now(),
  lexuar_me TIMESTAMPTZ,
  UNIQUE (kerkesa_id, lloji)
);
CREATE INDEX IF NOT EXISTS njoftimet_marresi_idx ON njoftimet (marresi_id, krijuar_me DESC);
