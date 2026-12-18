-- === Shared Setup (run once) ===
create schema if not exists lesson13;
create table if not exists lesson13.authors (
  id integer primary key,
  name text not null
);
create table if not exists lesson13.posts (
  id integer primary key,
  author_id integer references lesson13.authors(id),
  title text not null check (length(trim(title)) between 1 and 160)
);
alter table lesson13.authors enable row level security;
alter table lesson13.posts enable row level security;

-- === Worked Example 1: Related rows ===
insert into lesson13.authors values (1, 'Ada'), (2, 'Lin');
insert into lesson13.posts values (10, 1, 'Hello'), (11, 1, 'Launch');
select count(*) from lesson13.posts;

-- === Worked Example 2: Join posts to authors ===
select p.title, a.name as author
from lesson13.posts p
join lesson13.authors a on a.id = p.author_id
order by p.id;

-- === Worked Example 3: Rollback part of a transaction ===
begin;
savepoint before_edit;
update lesson13.posts set title = 'Temporary' where id = 10;
rollback to savepoint before_edit;
select title from lesson13.posts where id = 10;
commit;

-- === Worked Example 4: Index and ownership predicate ===
create index if not exists lesson13_posts_author_idx on lesson13.posts(author_id);
select id from lesson13.posts
where author_id = 1 order by id;

-- === Exercise 1: Authors with no posts ===
select a.name, count(p.id) as post_count
from lesson13.authors a
left join lesson13.posts p on p.author_id = a.id
group by a.id, a.name
order by a.id;

-- === Exercise 2: Atomic edit ===
begin;
savepoint before_title_edit;
update lesson13.posts set title = 'Temporary Edit' where id = 10;
select title as during_edit from lesson13.posts where id = 10;
rollback to savepoint before_title_edit;
select title as final_title from lesson13.posts where id = 10;
commit;
