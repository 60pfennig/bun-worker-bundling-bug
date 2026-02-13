console.log("Hello via Bun!");

const workingPath = "./worker.ts";
const workingPath2 = new URL("./worker.js", import.meta.url).href;
const notWorkingPath = new URL("./worker.ts", import.meta.url).href;
const notWorkingPath2 = new URL("./worker.ts", import.meta.url);


const worker = new Worker(workingPath);
const worker2 = new Worker(workingPath2);
const worker3 = new Worker(notWorkingPath);
const worker4 = new Worker(notWorkingPath2);

console.log("Worker paths:");
console.log("Working path 1:", workingPath);
console.log("Working path 2:", workingPath2);
console.log("Not working path 1:", notWorkingPath);
console.log("Not working path 2:", notWorkingPath2);

worker.postMessage("Hello from working thread!");
worker2.postMessage("Hello from working thread 2!");
worker3.postMessage("Hello from not working thread!")
worker4.postMessage("Hello from not working thread 2!")
