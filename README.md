# TypeScript Learning

Small runnable TypeScript examples I wrote while learning the language.
Each file in `examples/` is self-contained and prints its result.

## Examples

| File | Topic |
|---|---|
| `examples/01-types.ts` | Basic types, inference, unions, tuples |
| `examples/02-interfaces.ts` | Interfaces and optional fields |
| `examples/03-functions.ts` | Typed functions, defaults, rest params |
| `examples/04-generics.ts` | Generic functions |
| `examples/05-classes.ts` | Classes, `private`, `readonly`, getters |
| `examples/06-enums-and-literals.ts` | Enums and literal types |
| `examples/07-utility-types.ts` | `Partial`, `Pick`, `Record`, `Omit` |
| `examples/08-async.ts` | Typed promises, async/await, errors |

## Run

```bash
npm install
npm run typecheck              # tsc --noEmit over all examples
npm run example examples/01-types.ts
npm run build                  # compiles examples/ into dist/
```

## Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)
