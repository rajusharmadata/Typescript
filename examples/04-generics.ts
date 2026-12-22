// Generics keep the element type instead of falling back to `any`.
function first<T>(items: T[]): T | undefined { return items[0]; }
function wrap<T>(value: T): { value: T } { return { value }; }
console.log(first([10, 20, 30]), first(["a", "b"]), wrap({ ok: true }));
