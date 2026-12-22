// Typed parameters, return types, default + rest parameters.
function total(price: number, qty = 1, ...extras: number[]): number {
  return price * qty + extras.reduce((a, b) => a + b, 0);
}
const greet = (who: string): string => `Namaste, ${who}!`;
console.log(greet("Raju"), total(450, 2, 50, 30)); // shirt x2 + extras
