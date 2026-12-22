// Built-in utility types: Partial, Pick, Record, Readonly.
interface User { id: number; name: string; email: string; passwordHash: string; }
type PublicUser = Pick<User, "id" | "name">;
type UserPatch = Partial<Omit<User, "id">>;
const scores: Record<string, number> = { maths: 92, physics: 85 };
const pub: PublicUser = { id: 1, name: "Raju" };
const patch: UserPatch = { email: "new@example.com" };
console.log(pub, patch, scores);
