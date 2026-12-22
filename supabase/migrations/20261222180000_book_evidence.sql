-- Additive migration. Legacy orders have no inferred consent or download.
alter table public.book_orders
  add column if not exists accepted_at timestamptz,
  add column if not exists accepted_policy jsonb,
  add column if not exists first_pdf_request_at timestamptz;
