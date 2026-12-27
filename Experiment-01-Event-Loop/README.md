# Experiment 01: Node.js Event-Driven Programming and Event Loop

## Aim
Create a custom `EventEmitter` that triggers `greet` and `exit` events, simulate DOM-like event handling using the `events` module, and visualize the Node.js event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Steps to Run
```bash
node event-demo.js
```
(Or run `npm start` inside this folder.)

## Result
The `greet`, `exit`, and both `click` listeners execute immediately. Synchronous logs print first, followed by `process.nextTick()`, then `setTimeout()` and `setImmediate()` callbacks. Save the terminal output screenshot as `output/Experiment-01.png`.
