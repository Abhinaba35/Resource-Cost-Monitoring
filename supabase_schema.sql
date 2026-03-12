create table if not exists users (
  id serial primary key,
  email varchar(255) not null unique,
  full_name varchar(255),
  hashed_password varchar(255) not null,
  created_at timestamptz not null default now()
);

create table if not exists resources (
  id serial primary key,
  name varchar(255) not null,
  type varchar(32) not null check (type in ('server', 'laptop', 'software', 'equipment')),
  department varchar(255) not null,
  cost_per_month numeric(12, 2) not null,
  created_at timestamptz not null default now(),
  user_id integer not null references users(id) on delete cascade
);

create index if not exists idx_resources_user_id
  on resources(user_id);

create index if not exists idx_resources_department
  on resources(department);

create table if not exists cost_records (
  id serial primary key,
  resource_id integer not null references resources(id) on delete cascade,
  date date not null,
  cost numeric(12, 2) not null
);

create index if not exists idx_cost_records_resource_date
  on cost_records(resource_id, date);

create table if not exists alerts (
  id serial primary key,
  resource_id integer not null references resources(id) on delete cascade,
  message varchar(512) not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_alerts_resource_id
  on alerts(resource_id);

