-- Instagram-postschema (src/data/socialplan.json, api/social-plan):
-- welke geplande posts al geplaatst zijn, en de automatisch vernieuwde Instagram-sleutel.
-- Alleen bereikbaar met de service-sleutel (RLS aan, geen policies).
create table if not exists public.social_publicaties (
  id text primary key,
  gepland_op date not null,
  soort text not null check (soort in ('post', 'carrousel', 'story')),
  status text not null default 'bezig' check (status in ('bezig', 'geplaatst', 'fout')),
  media_id text,
  fout text,
  bijgewerkt timestamptz not null default now()
);
alter table public.social_publicaties enable row level security;

create table if not exists public.instellingen (
  sleutel text primary key,
  waarde text not null,
  bijgewerkt timestamptz not null default now()
);
alter table public.instellingen enable row level security;
