# Lab Activity 4: ES6+ Asynchronous Fetching

A simple posts viewer that fetches near-live data from the JSONPlaceholder API:
`https://jsonplaceholder.typicode.com/posts`.

## Run

Open `index.html` through a local server, for example:

```bash
npx serve .
```

The app uses `fetch`, `async`/`await`, destructuring, `map`, `AbortController`, and safe DOM APIs (`textContent`, `createElement`, and `replaceChildren`). It does not use `innerHTML`.