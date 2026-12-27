const EventEmitter = require("events");

// 1. Custom EventEmitter for "greet" and "exit"
const appEvents = new EventEmitter();

appEvents.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

appEvents.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

appEvents.emit("greet", "Student");
appEvents.emit("exit", 0);

// 2. Simulate DOM-like button click event handling
const button = new EventEmitter();

button.on("click", () => {
  console.log("Listener 1: button clicked");
});

button.on("click", () => {
  console.log("Listener 2: update interface");
});

button.emit("click");

// 3. Visualize the Node.js event loop
console.log("1. Synchronous start");

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

console.log("5. Synchronous end");
