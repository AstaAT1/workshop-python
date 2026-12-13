# Learning checkpoints — YouAI Python Workshop V3

Use Python 3.11+ and VS Code. Write and run your own solutions. A completed checkbox is not proof of competence.

| Checkpoint | Stages | Independent evidence |
|---|---|---|
| 1. Setup and decisions | 01–05 | Run a script from the terminal, explain types and conversions, implement a price/age rule with boundary tests. |
| 2. Control flow | 06–07 | Trace loop state and explain termination; implement a guessing loop and a prime checker. |
| 3. Collections and text | 08–09 | Choose lists/tuples, avoid accidental aliasing, clean and search text. |
| 4. Functions and structured data | 10–13 | Write reusable functions with return values, group records by key, filter and sort without accidental mutation. Advanced algorithms and generators are optional. |
| 5. Practical Python | 14–16 | Recover from invalid input, organize modules, create a venv, persist structured records in JSON and CSV. |
| 6. Quality and data processing | 17–19 | Explain class/instance state, write repeatable unittest tests, clean records and compute summaries while treating zero and missing data differently. |
| 7. Capstone | 20 | Build the Railway Station Manager, implement the business rules, save/reload state and pass your own automated tests. |

## Final project assessment
- Journey creation, validation, searching and sorting work.
- Booking and cancellation preserve invariants; rejected operations do not mutate state.
- IDs stay unique even after cancellations and restart.
- JSON and CSV work; corrupt saved files are not silently overwritten.
- Reports match actual active bookings and handle empty collections.
- CLI, logic, storage and tests are separated; README explains execution.
- At least ten automated tests verify success and failure cases.

Suggested scoring (100 points): correctness and domain rules 35; problem solving and design 20; persistence and reporting 15; validation and failure paths 15; testing 10; readability and documentation 5. Review actual code and behavior, not just the score.

When you can explain your choices and implement an unfamiliar small problem without copying a reference, you are ready for a separate AI learning path. You do not need to complete optional advanced algorithms before starting it.
