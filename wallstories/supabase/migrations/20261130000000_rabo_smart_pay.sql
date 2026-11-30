-- Wallstories Kids – betalen via Rabo Smart Pay (Rabo OnlineKassa) naast Mollie
alter table public.bestellingen add column if not exists betaalprovider text check (betaalprovider in ('rabo', 'mollie'));
alter table public.bestellingen add column if not exists rabo_order_id text unique;
comment on column public.bestellingen.betaalprovider is 'Waarmee betaald is: rabo (Rabo Smart Pay) of mollie';
comment on column public.bestellingen.rabo_order_id is 'omnikassaOrderId van Rabo Smart Pay';
