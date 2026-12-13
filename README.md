# YouAI — Python Workshop V3

A beginner-first, English-language Python learning path. The site uses the original V2 React/Vite interface; the Python curriculum, ordering, guidance and final assessment have been revised. Python only: no AI projects, NumPy, Pandas or ML training in this workshop.

## What's included
- 20 stages, 114 challenges: 101 required (including the final project), 13 optional.
- Setup, syntax, input/types, control flow, strings and collections, functions, iteration tools, search/sort, error handling, modules, files/JSON/CSV, OOP, tests, and general data processing.
- Concept guides, prerequisites, objectives, examples, expected results/test checks, independent hints, guided reference code, and a glossary.
- One integrated Railway Station Manager capstone, with a downloadable starter ZIP, seed JSON, requirements, milestones and acceptance checks. Its skeleton intentionally leaves the implementation to learners.
- Required progress excludes optional challenges. All progress is self-reported in localStorage; V3 starts with a new progress key because exercises were reordered and changed.

## Run the website
Requires Node.js 20.19+ or 22.12+ and npm. Install Python 3.11+ and the VS Code Python extension separately for the exercises.

```sh
npm ci
npm run dev
```

Production:

```sh
npm run build
npm run preview
```

The prebuilt `dist/` is included in the ZIP. To serve it without Node, from the project root run `python -m http.server 8000 --directory dist` (or use python3 / py), then open http://localhost:8000. Do not open dist/index.html directly via file://.

For Vercel: import the repository, use Vite, `npm run build`, output `dist`. No API keys or server are needed. The lockfile is included; `node_modules` and Git history are excluded.

## Learning workflow
1. Read the stage's concept guide and run the small example.
2. Solve required exercises in VS Code without opening solutions first. Early numeric exercises assume valid input unless validation is requested; later stages add robust error handling.
3. Check normal, boundary and empty/invalid inputs as appropriate. Download the task starter or create your own Python file. For terminal/multi-file exercises, follow the labeled instructions rather than pasting every line into one script.
4. Use the small hint when stuck. Open the guided explanation only if necessary, and compare your own code with the reference.
5. Mark completion after solving and explaining the task. Optional exercises can be skipped.
6. Complete the railway project independently. See LEARNING_CHECKPOINTS.md for the readiness criteria.

## Limits
The website does not execute Python or automatically grade submissions. Expected results are manual checks; some exercises require sample files, terminal commands, multiple files, or optional dependencies. The final project starter is not an implementation. Progress is local to the current browser and is not synchronized.
