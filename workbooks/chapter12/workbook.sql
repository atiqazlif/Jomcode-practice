-- === Shared Setup (run once) ===
create schema if not exists lesson12;
create table if not exists lesson12.posts (
  id integer primary key,
  title text not null,
  views integer not null default 0
);
alter table lesson12.posts enable row level security;

-- === Worked Example 1: Insert records ===
insert into lesson12.posts (id, title, views)
values (1, 'Hello', 3), (2, 'Launch', 12);
select count(*) as post_count from lesson12.posts;

-- === Worked Example 2: Select and filter ===
select id, title
from lesson12.posts
where views >= 10
order by id;

-- === Worked Example 3: Update a record ===
update lesson12.posts
set title = 'Launch day'
where id = 2;
select title from lesson12.posts where id = 2;

-- === Worked Example 4: Delete and inspect ===
delete from lesson12.posts where id = 1;
select id, title from lesson12.posts order by id;

-- === Exercise 1: Add a new post ===
insert into lesson12.posts (id, title, views)
values (3, 'Learning', 5);
select title, views from lesson12.posts where id = 3;

-- === Exercise 2: Find the most viewed post ===
select title, views
from lesson12.posts
order by views desc
limit 1;
