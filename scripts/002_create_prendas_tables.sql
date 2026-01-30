-- Create prendas_inventario table
create table if not exists public.prendas_inventario (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),

  -- Información general
  nombre_prenda text not null,
  tipo_prenda text,
  descripcion text,

  -- Detalles del producto
  precio decimal(10, 2),
  cantidad_disponible integer,
  estatus text,
  visible boolean default true,

  -- Características (opcionales)
  instrucciones_cuidado text,
  tipo_cierre text,
  estilo_cuello text,
  escote text,
  tipo_manga text,
  combinacion_colores text,
  tipo_tejido text,

  -- Multimedia
  imagenes text[]
);

-- Create prendas_tallas table
create table if not exists public.prendas_tallas (
  id uuid primary key default gen_random_uuid(),
  prenda_id uuid references public.prendas_inventario(id) on delete cascade,
  talla text not null,
  talla_mx text not null,
  busto_cm integer not null,
  cintura_cm integer not null,
  largo_cm integer not null
);

-- Enable Row Level Security
alter table public.prendas_inventario enable row level security;
alter table public.prendas_tallas enable row level security;

-- Policies: ONLY ADMINS can insert/update/delete
create policy "Admins can insert prendas" on public.prendas_inventario
  for insert
  with check (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

create policy "Admins can update prendas" on public.prendas_inventario
  for update
  using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

create policy "Admins can delete prendas" on public.prendas_inventario
  for delete
  using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

-- Public can select only visible prendas; admins can select all
create policy "Select visible prendas for public or admin" on public.prendas_inventario
  for select
  using (
    visible = true
    or
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

-- Policies for prendas_tallas: linked to prendas_inventario
create policy "Admins can manage tallas" on public.prendas_tallas
  for all
  using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  )
  with check (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

-- Indexes
create index if not exists prendas_inventario_tipo_idx on public.prendas_inventario(tipo_prenda);
create index if not exists prendas_inventario_status_idx on public.prendas_inventario(estatus);
create index if not exists prendas_inventario_created_at_idx on public.prendas_inventario(created_at desc);
create index if not exists prendas_tallas_prenda_idx on public.prendas_tallas(prenda_id);
