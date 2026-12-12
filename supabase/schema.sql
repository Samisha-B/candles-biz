create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  name text,
  scent_notes text,
  price int,
  stock int default 0,
  images text[]
);

create table price_tiers (
  id serial primary key,
  product_id uuid references products(id),
  min_qty int,
  price int
);

create table bulk_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text,
  company text,
  email text,
  phone text,
  qty text,
  message text,
  created_at timestamptz default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  total int,
  status text default 'pending',
  created_at timestamptz default now()
);

alter table bulk_inquiries enable row level security;
