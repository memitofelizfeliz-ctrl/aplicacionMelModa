-- Create custom_dress_orders table
create table if not exists public.custom_dress_orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  
  -- Personal data
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  customer_city text not null,
  event_date date,
  event_type text not null,
  
  -- Design preferences
  description text,
  dress_length text,
  silhouette text,
  neckline text,
  back_style text,
  sleeves text,
  fit text,
  
  -- Measurements
  height text,
  bust text,
  waist text,
  hips text,
  dress_length_measurement text,
  physical_observations text,
  
  -- Inspiration images (array of URLs)
  inspiration_images text[],
  
  -- Status and admin fields
  status text default 'En revisión por estilista' not null,
  final_price decimal(10, 2),
  estimated_delivery_days integer,
  admin_comments text,
  confirmed_at timestamp with time zone,
  confirmed_by uuid references auth.users(id)
);

-- Create wedding_dress_orders table (extends custom dress with wedding-specific fields)
create table if not exists public.wedding_dress_orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  
  -- Personal data
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  customer_city text not null,
  event_date date,
  
  -- Wedding specific
  wedding_type text,
  event_time text,
  dress_type text,
  
  -- Design preferences
  description text,
  dress_length text,
  silhouette text,
  neckline text,
  back_style text,
  sleeves text,
  fit text,
  
  -- Wedding details
  veil boolean default false,
  veil_type text,
  train_length text,
  embellishments text[], -- ['lace', 'beading', 'embroidery']
  
  -- Measurements
  height text,
  bust text,
  waist text,
  hips text,
  dress_length_measurement text,
  physical_observations text,
  
  -- Inspiration images (array of URLs)
  inspiration_images text[],
  
  -- Status and admin fields
  status text default 'En revisión por estilista' not null,
  final_price decimal(10, 2),
  estimated_delivery_days integer,
  admin_comments text,
  confirmed_at timestamp with time zone,
  confirmed_by uuid references auth.users(id)
);

-- Enable Row Level Security
alter table public.custom_dress_orders enable row level security;
alter table public.wedding_dress_orders enable row level security;

-- RLS Policies for custom_dress_orders
-- Anyone can create an order (insert)
create policy "Anyone can create custom dress orders"
  on public.custom_dress_orders
  for insert
  with check (true);

-- Anyone can view their own order by email
create policy "Users can view orders by email"
  on public.custom_dress_orders
  for select
  using (
    customer_email = current_setting('request.jwt.claims', true)::json->>'email'
    or
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

-- Only admins can update orders
create policy "Admins can update custom dress orders"
  on public.custom_dress_orders
  for update
  using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

-- RLS Policies for wedding_dress_orders
-- Anyone can create an order (insert)
create policy "Anyone can create wedding dress orders"
  on public.wedding_dress_orders
  for insert
  with check (true);

-- Anyone can view their own order by email
create policy "Users can view wedding orders by email"
  on public.wedding_dress_orders
  for select
  using (
    customer_email = current_setting('request.jwt.claims', true)::json->>'email'
    or
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

-- Only admins can update orders
create policy "Admins can update wedding dress orders"
  on public.wedding_dress_orders
  for update
  using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

-- Create indexes for better query performance
create index if not exists custom_dress_orders_email_idx on public.custom_dress_orders(customer_email);
create index if not exists custom_dress_orders_status_idx on public.custom_dress_orders(status);
create index if not exists custom_dress_orders_created_at_idx on public.custom_dress_orders(created_at desc);

create index if not exists wedding_dress_orders_email_idx on public.wedding_dress_orders(customer_email);
create index if not exists wedding_dress_orders_status_idx on public.wedding_dress_orders(status);
create index if not exists wedding_dress_orders_created_at_idx on public.wedding_dress_orders(created_at desc);
