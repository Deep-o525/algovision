# AlgoVision — Understand. Visualize. Master.
Interactive DSA learning app: Sorting, Searching, Pathfinding and a Data Structures Lab. React + Vite, no backend.

## Run
```
npm install
npm run dev      # http://localhost:5173 (also reachable on your phone via the LAN URL)
npm run build    # production build in dist/
```
## Structure
- `src/algos.js` – real algorithm implementations (step generators; the UI only replays their steps)
- `src/data.js` – English/Hinglish explanations, steps, complexity, code, quizzes
- `src/ui.jsx` – stepper hook, controls, learning panel
- `src/modules/` – Sorting, Searching, Pathfinding, DSLab

## Notes
- Dijkstra runs on a unit-cost grid, so it explores like BFS (explained in-app). Weighted cells are not in V1.
- Custom arrays: whole numbers 1–999.
