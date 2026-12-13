AlgoVision

An Interactive DSA Learning App

AlgoVision is an interactive learning application designed to make Data Structures and Algorithms easier to understand through visualizations, step-by-step execution, and explanations.

Explore algorithms, understand how they work, and learn by interacting with them.

Live Demo

"Open AlgoVision" (https://algovision-dusky.vercel.app)

Features

1. Sorting Visualizer

- Visualize sorting algorithms step by step.
- Understand how elements move and get sorted.

2. Searching Visualizer

- Explore Linear Search and Binary Search.
- Follow the search process through visual steps.

3. Pathfinding Visualizer

- Visualize BFS, DFS, Dijkstra, and A*.
- Understand how pathfinding algorithms explore a grid.

4. Data Structures Lab

- Explore Arrays, Stacks, Queues, and Linked Lists.
- Learn their operations through interactive demonstrations.

5. Learning Support

- English and Hinglish explanations.
- Step-by-step learning panels.
- Algorithm complexity information.
- Code examples and quizzes.

Tech Stack

- React
- JavaScript
- Vite
- CSS

Backend: Not required. AlgoVision V1 runs entirely on the frontend.

Getting Started

Prerequisites

- Node.js
- npm

Installation

Clone the repository:

git clone https://github.com/Deep-o525/algovision.git

Navigate to the project directory:

cd algovision

Install dependencies:

npm install

Start the development server:

npm run dev

Open the local URL provided by Vite, usually:

http://localhost:5173

To create a production build:

npm run build

The production files will be generated in the "dist/" directory.

Project Structure

algovision/
├── src/
│   ├── algos.js
│   ├── data.js
│   ├── ui.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── modules/
│       ├── Sorting.jsx
│       ├── Searching.jsx
│       ├── Pathfinding.jsx
│       └── DSLab.jsx
├── index.html
├── package.json
└── vite.config.js

- "algos.js" – Algorithm implementations using step generators.
- "data.js" – Explanations, steps, complexity, code examples, and quizzes.
- "ui.jsx" – Shared UI components, controls, and stepper logic.
- "modules/" – Individual learning modules.

Technical Notes

- Dijkstra runs on a unit-cost grid, so its exploration behavior is similar to BFS. This is explained inside the application.
- Weighted cells are not included in V1.
- Custom sorting arrays accept whole numbers from 1 to 999.
- The UI replays algorithm-generated steps rather than implementing the algorithms itself.

Project Status

Version 1.0

AlgoVision is an ongoing learning project focused on making DSA concepts more visual, interactive, and approachable.

---

Built with curiosity and a passion for learning.
