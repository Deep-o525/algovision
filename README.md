<div align="center">

# AlgoVision

### Understand algorithms by watching them work.

An interactive Data Structures & Algorithms learning app with step-by-step visualizations and explanations.

[**Open the live app ↗**](https://algovision-dusky.vercel.app) · [Source code](https://github.com/Deep-o525/algovision)

</div>

---

## Why AlgoVision?

Algorithms can be difficult to understand when they're presented only as code or theory. AlgoVision turns core DSA topics into visual, replayable learning experiences so learners can follow how an algorithm progresses.

## Learning modules

| Module | What you can explore |
|---|---|
| Sorting | Step-by-step sorting behaviour |
| Searching | Linear Search and Binary Search |
| Pathfinding | BFS, DFS, Dijkstra and A* on a grid |
| Data Structures | Arrays, Stacks, Queues and Linked Lists |

Learning support includes English and Hinglish explanations, complexity information, code examples and quizzes.

## Built with

- React
- JavaScript
- Vite
- CSS

**Architecture note:** AlgoVision V1 is a frontend-only application. No backend service is required.

## Run locally

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/Deep-o525/algovision.git
cd algovision
npm install
npm run dev
```

Vite prints the local development URL in the terminal (commonly `http://localhost:5173`).

Create a production build:

```bash
npm run build
```

## Project structure

```text
src/
├── algos.js          # Algorithm step generators
├── data.js           # Learning content, examples and quizzes
├── ui.jsx            # Shared UI and stepper logic
├── App.jsx           # Application entry component
├── main.jsx          # React entry point
└── modules/
    ├── Sorting.jsx
    ├── Searching.jsx
    ├── Pathfinding.jsx
    └── DSLab.jsx
```

## Implementation notes

- The interface replays algorithm-generated steps; it does not implement the algorithms in the UI layer.
- Dijkstra currently runs on a unit-cost grid. Weighted cells are not included in V1, so its exploration can resemble BFS.
- Custom sorting arrays accept whole numbers from 1 to 999.

These are deliberate V1 boundaries, not claims of features that are not implemented.

## Project status

**Version:** 1.0 · **Status:** Ongoing learning project

Potential next improvements include weighted pathfinding, clearer algorithm comparisons, accessibility refinements and automated tests.

---

<div align="center">

Built by [Deep Chauhan](https://github.com/Deep-o525) · Made to make DSA easier to see.

</div>