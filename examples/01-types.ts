// Basic types, inference and union types.
const name: string = "Raju";
let score = 8.23;            // inferred as number
let id: string | number = 42;
id = "A-42";                 // union allows both
const tags: string[] = ["java", "react"];
const point: [number, number] = [28.61, 77.20]; // tuple: Delhi lat/lng
console.log(name, score, id, tags.join(", "), point);
