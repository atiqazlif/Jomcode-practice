// Run: node workbooks/chapter20/workbook.mjs

// === Worked Example 1: Values, conditions and loops ===
const title = ' Hello '.trim();
let views = 0;
for (const value of [3, 7]) views += value;
const label = views >= 10 ? 'Popular' : 'New';
console.log(title, views, label);
console.log(null === undefined);

// === Worked Example 2: Functions and defaults ===
export function preview(text, limit = 5) {
  return text.trim().slice(0, limit);
}
const shout = (text) => text.toUpperCase();
console.log(shout(preview(' Hello world ')));

// === Worked Example 3: Arrays, objects and destructuring ===
const posts = [
  { id: 'p1', title: 'Hello', views: 3 },
  { id: 'p2', title: 'Launch', views: 12 },
];
const titles = posts
  .filter((post) => post.views >= 10)
  .map(({ title }) => title);
console.log(titles.join(', '));

// === Worked Example 4: Immutable updates and JSON ===
const original = { id: 'p1', title: 'Hello' };
const updated = { ...original, title: 'Revised' };
console.log(original.title, updated.title);
const restored = JSON.parse(JSON.stringify(updated));
console.log(restored.id === 'p1');

// === Exercise 1: Case-insensitive search ===
export function searchPosts(items, query) {
  const normalized = query.toLowerCase();
  return items.filter((post) => post.title.toLowerCase().includes(normalized));
}

console.log('Search "HELLO":', searchPosts(posts, 'HELLO'));
console.log('Search "":', searchPosts(posts, ''));

// === Exercise 2: Replace one record ===
export function replacePostTitle(items, targetId, newTitle) {
  return items.map((post) =>
    post.id === targetId ? { ...post, title: newTitle } : post
  );
}

const nextPosts = replacePostTitle(posts, 'p1', 'Updated');
console.log('New p1:', nextPosts[0].title, '| New p2:', nextPosts[1].title);
console.log('Original p1:', posts[0].title);
