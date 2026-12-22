// Typed promises and async/await with a Result-style error path.
interface Post { id: number; title: string; }
async function fetchPost(id: number): Promise<Post> {
  // Stand-in for a real fetch so the example runs offline.
  if (id <= 0) throw new Error("id must be positive");
  return { id, title: `Post ${id}` };
}
async function main(): Promise<void> {
  try { console.log(await fetchPost(7)); }
  catch (err) { console.error("failed:", (err as Error).message); }
}
void main();
