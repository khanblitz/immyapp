-- AloCrew production backend (Postgres / Supabase).
-- The demo app stores community data in localStorage. Before real kids use the
-- community, move it to a server with these tables, Row Level Security, realtime
-- subscriptions for chat, and human + AI moderation.

create type age_group as enum ('kid', 'teen', 'parent', 'adult', 'mod');
create type consent_status as enum ('not_required', 'pending', 'verified', 'revoked');

create table profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  nickname      text not null check (char_length(nickname) between 3 and 20),
  avatar        text not null,
  age_group     age_group not null,
  state_code    char(2) not null,
  birth_year    int,                         -- used to auto-move kid -> teen -> adult
  consent       consent_status not null default 'not_required',
  created_at    timestamptz not null default now(),
  banned_until  timestamptz
);

-- Parent contact is kept OUT of profiles so it is never readable by other users.
create table parental_consents (
  child_id      uuid primary key references profiles(id) on delete cascade,
  parent_email  text not null,
  method        text not null,               -- e.g. 'email_plus', 'card_check', 'id_check' (COPPA VPC methods)
  verified_at   timestamptz,
  revoked_at    timestamptz
);

create table rooms (
  id            text primary key,            -- 'kids-corner', 'state-TX', ...
  name          text not null,
  audience      age_group[] not null,
  state_code    char(2),
  premoderated  boolean not null default false  -- kid rooms: messages held until a moderator approves
);

create table messages (
  id            uuid primary key default gen_random_uuid(),
  room_id       text not null references rooms(id),
  author_id     uuid not null references profiles(id),
  body          text not null check (char_length(body) <= 1000),
  status        text not null default 'visible', -- 'pending' | 'visible' | 'removed'
  created_at    timestamptz not null default now()
);

create table threads (
  id            uuid primary key default gen_random_uuid(),
  room_id       text not null references rooms(id),
  author_id     uuid not null references profiles(id),
  title         text not null check (char_length(title) <= 120),
  body          text check (char_length(body) <= 1000),
  status        text not null default 'visible',
  created_at    timestamptz not null default now()
);

create table replies (
  id            uuid primary key default gen_random_uuid(),
  thread_id     uuid not null references threads(id) on delete cascade,
  author_id     uuid not null references profiles(id),
  body          text not null check (char_length(body) <= 1000),
  status        text not null default 'visible',
  created_at    timestamptz not null default now()
);

create table hearts (
  item_id       uuid not null,
  user_id       uuid not null references profiles(id),
  primary key (item_id, user_id)
);

create table meetups (
  id            uuid primary key default gen_random_uuid(),
  host_id       uuid not null references profiles(id),
  state_code    text not null,               -- 'TX' or 'ALL' for virtual
  city          text not null,
  title         text not null,
  kind          text not null,
  starts_at     timestamptz not null,
  public_place  text not null,
  details       text,
  status        text not null default 'pending_review', -- moderators approve before it's listed
  created_at    timestamptz not null default now()
);

create table rsvps (
  meetup_id     uuid references meetups(id) on delete cascade,
  user_id       uuid references profiles(id),
  party_size    int not null default 1,
  primary key (meetup_id, user_id)
);

create table reports (
  id            uuid primary key default gen_random_uuid(),
  item_id       uuid not null,
  reporter_id   uuid not null references profiles(id),
  reason        text not null,
  status        text not null default 'open',  -- 'open' | 'actioned' | 'dismissed'
  created_at    timestamptz not null default now(),
  handled_by    uuid references profiles(id)
);

-- Row Level Security: a user may only read/write rooms whose audience contains their age group.
alter table messages enable row level security;
create policy "read own-audience rooms" on messages for select using (
  status = 'visible' and exists (
    select 1 from rooms r join profiles p on p.id = auth.uid()
    where r.id = messages.room_id and p.age_group = any(r.audience)
      and (p.age_group <> 'kid' or p.consent = 'verified')
      and (p.banned_until is null or p.banned_until < now())
  )
);
create policy "post to own-audience rooms" on messages for insert with check (
  author_id = auth.uid() and exists (
    select 1 from rooms r join profiles p on p.id = auth.uid()
    where r.id = messages.room_id and p.age_group = any(r.audience)
      and (p.age_group <> 'kid' or p.consent = 'verified')
  )
);
-- Repeat equivalent policies for threads, replies, meetups (insert limited to parent/adult), rsvps.
-- Run the safety filter + an AI moderation API in an Edge Function / DB trigger on insert;
-- set status = 'pending' for kid rooms and anything flagged.
