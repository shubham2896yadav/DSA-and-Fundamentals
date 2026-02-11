# Runtime & Internals (MOST IMPORTANT)

## Event loop in node

“The Event Loop is basically a scheduler in Node.js that manages the asynchronous callbacks by executing them in well-defined phases, enabling non-blocking I/O on a single JavaScript thread.”

## NODE.JS END-TO-END EXECUTION FLOW

“In Node.js, JavaScript runs on a single call stack, async work is handled by libuv, and the event loop schedules callbacks from multiple queues based on priority and phases.”

### Runtime Components

### A. V8 (JS Engine)

Executes JS
Manages: Call Stack,Heap
Single threaded

### B.libuv

C library
Handles:
Timers
Network I/O
FS
Thread pool (CPU-ish async)
Owns Event Loop

### C. Event Loop

Repeated cycle
Moves callbacks from queues → call stack

### Data Structures Involved (VERY IMPORTANT)

1. Call Stack
   Executes JS line by line
   Only one at a time

2. Queues (Multiple!)
   🔹 Microtask Queues
   process.nextTick queue (highest priority)
   Promise microtask queue (then, await)

🔹 Macrotask / Phase Queues
Timers queue (setTimeout)
I/O queue
Check queue (setImmediate)
Close queue

### Priority Rules (MEMORIZE THIS)

🔥 GLOBAL PRIORITY ORDER
Call Stack
↓
process.nextTick queue
↓
Promise microtask queue
↓
Event Loop phases (timers → poll → check ...)
⚠️ Microtasks run AFTER every stack execution and AFTER every phase

### Event Loop Phases (With Purpose)

┌───────────────┐
│ Timers │ → setTimeout / setInterval
├───────────────┤
│ I/O callbacks │ → network, fs (except setImmediate)
├───────────────┤
│ Idle/Prepare │ → internal
├───────────────┤
│ Poll ⭐ │ → I/O execution & waiting
├───────────────┤
│ Check │ → setImmediate
├───────────────┤
│ Close │ → cleanup
└───────────────┘

### NOW — FULL CODE SAMPLE (ALL CONCEPTS TOGETHER)

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

setImmediate(() => {
  console.log("C");
});

Promise.resolve().then(() => {
  console.log("D");
});

process.nextTick(() => {
  console.log("E");
});

(async function () {
  console.log("F");
  await Promise.resolve();
  console.log("G");
})();

console.log("H");
```

🟢 STEP 1: Synchronous Execution (Call Stack)
A
F
H
Explanation:
console.log → stack
async functions execute sync part immediately
await splits function

🟢STEP 2: process.nextTick Queue (Highest Priority)
E
nextTick always runs before promises, even before event loop phases.

🟢 STEP 3: Promise Microtask Queue
D
G
Order:
Promise.then
await continuation

🟢 STEP 4: Event Loop Phases
Timers Phase
B

Poll Phase
nothing to execute
Check Phase
C

✅ FINAL OUTPUT ORDER
A
F
H
E
D
G
B
C

### WHY THIS ORDER (ONE-LINE LOGIC)

Node first drains sync code, then nextTick, then promise microtasks, and only then enters event loop phases.

30-Second PRO Summary
“Node executes JavaScript on a single call stack. Async operations are delegated to libuv.
The event loop continuously checks multiple queues and executes callbacks in defined phases.
Microtasks like process.nextTick and promises run between phases with higher priority, while timers and I/O callbacks run in their respective phases.”
=======================================================================================================================================================

# Microtask Starvation & process.nextTick Dangers

“Microtasks run before the event loop continues, so excessive microtasks—especially process.nextTick—can starve the event loop and block I/O.”
Starvation = Event loop never gets a chance to move forward

If microtasks keep getting added while draining microtasks, Node will:

never reach timers
never reach poll (I/O)
never reach check

👉 Result: Node appears “hung”

```js
function recursiveNextTick() {
  process.nextTick(recursiveNextTick);
}

recursiveNextTick();

setTimeout(() => {
  console.log("This will NEVER run");
}, 0);
```

What happens?
nextTick keeps refilling itself
event loop never reaches timers

👉 Complete starvation

When process.nextTick SHOULD be used
✅ Only for:
deferring error handling
compatibility hooks
ensuring async behavior without I/O delay

❌ Never for:
loops
recursion
=======================================================================================================================================================

# libuv Thread Pool

“libuv provides a fixed-size thread pool to offload blocking or CPU-intensive async tasks from the JavaScript thread.”
Why Thread Pool Exists

Node JS main thread must not blocked.
But some operations cannot be async at OS level.
So Node offloads them to libuv worker threads.

## UV_THREADPOOL_SIZE = 4 (default)

You can set:
UV_THREADPOOL_SIZE=8 node app.js

## When to Increase Thread Pool?

✅ CPU-heavy async ops
❌ Network I/O apps (wasteful)

“Thread pool provides concurrency, not parallel JS execution.”
“Increasing thread pool blindly can hurt performance.”
=======================================================================================================================================================

# Why setImmediate vs setTimeout(0) Behave Differently

“setTimeout and setImmediate run in different event loop phases, so their execution order depends on where they are scheduled.”
Phase Mapping
| API | Phase |
| ------------ | ------------ |
| setTimeout | Timers phase |
| setImmediate | Check phase |

From top-level code

Order is not guaranteed.
From inside I/O callback
setImmediate always runs before setTimeout(0).

```js
const fs = require("fs");

fs.readFile(__filename, () => {
  setTimeout(() => {
    console.log("timeout");
  }, 0);

  setImmediate(() => {
    console.log("immediate");
  });
});
```

Output (Always)
immediate
timeout

## Why This Happens

I/O callback runs in poll phase
After poll:
event loop goes to check phase → setImmediate
then next loop → timers phase
“setImmediate is designed to run right after poll phase.”
“Their order is deterministic inside I/O, not at top level.”
======================================================================================================================================================

# Blocking vs Non-blocking

“Blocking code stops the JavaScript thread from doing anything else, while non-blocking code delegates work to libuv/OS and lets the event loop continue processing other requests.”
🔴 Blocking

JS thread wait karta hai
Call stack occupied
Event loop ruk jata hai
Other requests wait karte rehte hain

🟢 Non-blocking

JS thread free ho jata hai
Work async handle hota hai (libuv / OS)
Event loop continues
Multiple requests handled concurrently

## Internal Mechanics (What Actually Happens)

Blocking Flow
Request
→ Call Stack
→ Blocking operation (CPU / sync I/O)
→ JS thread stuck
→ Event loop can't run

```js
const data = fs.readFileSync("file.txt");
console.log(data.toString());
```

Non-Blocking Flow
Request
→ Call Stack
→ Async call
→ handed to libuv / OS
→ JS thread free
→ Event loop keeps running

```js
fs.readFile("file.txt", (err, data) => {
  console.log(data.toString());
});
```

=======================================================================================================================================================

# Concurrency & Scaling

“Node.js handles concurrent requests using a single JavaScript thread with an event loop that coordinates asynchronous I/O handled by libuv and the OS. By avoiding blocking operations, Node can efficiently multiplex thousands of concurrent requests, while CPU-intensive work must be offloaded to worker threads or separate processes.”

## Concurrency vs parallelism kya he

“Concurrency is about handling multiple tasks by interleaving execution, while parallelism is about executing multiple tasks simultaneously.”

## Mental Model (Best Analogy)

Concurrency = Juggling 🏐

Ek insaan
Multiple balls
Ek time pe ek ball, but sab active

Parallelism = Multiple workers 🧑‍🍳🧑‍🍳
2 chefs
2 dishes
Same time cooking

## How This Applies to Node.js (VERY IMPORTANT)

Node.js is:
✅ Concurrent
❌ Not parallel (by default)

Node.js Concurrency Example
setTimeout(() => console.log('A'), 1000);
setTimeout(() => console.log('B'), 1000);

Both timers:
start together
handled concurrently
JS executes callbacks one by one
👉 Concurrency without parallel JS execution

| Aspect              | Concurrency                | Parallelism                 |
| ------------------- | -------------------------- | --------------------------- |
| Meaning             | Multiple tasks in progress | Multiple tasks at same time |
| Requires multi-core | ❌ No                      | ✅ Yes                      |
| Node default        | ✅ Yes                     | ❌ No                       |
| JS execution        | Interleaved                | Simultaneous                |
| Complexity          | Lower                      | Higher                      |

### We can achive parallelism by cluster and worker threads

=======================================================================================================================================================

# 🔥 Cluster vs Worker Threads vs Child Process

## One-Line Mental Model

Cluster = TO scale HTTP
Worker Threads = for CPU parallelism
Child Process = isolate / external work

## PEHLE EK BASE RULE (MOST IMPORTANT)

Node.js me “main thread” sirf 1 hota hai per process.
Ye rule kabhi nahi toot-ta.

## 🧠 CASE 1: CLUSTER

“Cluster is used to scale a Node.js HTTP server across multiple CPU cores by running multiple Node processes, each with its own event loop.”

“8 core ka system → 8 Node processes”
✅ 8 alag Node processes, har process ka apna 1 main thread

Machine (8 cores)
│
├─ Node Process #1 (1 main thread + event loop)
├─ Node Process #2 (1 main thread + event loop)
├─ Node Process #3 (1 main thread + event loop)
├─ Node Process #4 (1 main thread + event loop)
├─ Node Process #5 (1 main thread + event loop)
├─ Node Process #6 (1 main thread + event loop)
├─ Node Process #7 (1 main thread + event loop)
├─ Node Process #8 (1 main thread + event loop)

🔹 Analogy (Best One)

🏢 Restaurant chain analogy
8 branches (processes)
Har branch me 1 manager (main thread)
Customers distributed across branches
👉 Memory share nahi hoti
👉 Crash ek branch me = baaki safe

Cluster ka use kab?
HTTP traffic zyada
Stateless APIs
Multi-core machine

### 🧩 ACTUAL REAL-WORLD CODE (CLUSTER)

```js
const cluster = require("cluster");
const os = require("os");
const http = require("http");

const PORT = 3000;

if (cluster.isPrimary) {
  const cpuCount = os.cpus().length;

  console.log(`Master ${process.pid} running`);
  console.log(`Forking ${cpuCount} workers...`);

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }

  // If a worker crashes, restart it
  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });
} else {
  // Worker process
  http
    .createServer((req, res) => {
      res.end(`Handled by worker ${process.pid}`);
    })
    .listen(PORT);

  console.log(`Worker ${process.pid} started`);
}
```

Cluster khud load balancing nahi karta
OS kernel karta hai (round-robin / accept queue)
Node bas same port pe multiple processes allow karta hai.
👉 State (memory) shared nahi hota

Nobody writes cluster manually anymore
Instead:
PM2 use is there in real-world

“Cluster allows Node.js to utilize multiple CPU cores by running multiple Node processes that listen on the same port. Each worker has its own event loop and handles requests independently. It’s best suited for stateless HTTP services where scaling throughput is the goal.”

## CASE 2: 🧠 WORKER THREADS

“Worker Threads allow CPU-heavy JavaScript code to run in parallel threads without blocking the main event loop.”
“1 Node process → multiple threads”
Node Process (single)
│
├─ Main Thread (event loop, HTTP handling)
│
├─ Worker Thread #1 (CPU task)
├─ Worker Thread #2 (CPU task)

🔹 Analogy (Very Clear)

🏭 Factory analogy

1 manager (main thread)
Multiple workers (worker threads)
Manager ka kaam: coordination
Workers ka kaam: heavy lifting

👉 Memory share ho sakti hai
👉 Agar process crash hua → sab gaye

🔹 Worker thread ka use kab?
CPU-heavy kaam
Image processing
Encryption
ML / calculations

### 🧠 Problem First (Why Worker Threads exist?)

POST /login
→ bcrypt password hashing
bcrypt = CPU heavy

❌ Without Worker Thread
bcrypt.hashSync(password);

Kya hoga?
JS thread busy
event loop blocked
saare requests slow

Visual:
Main Thread (blocked)
└── hashing...
Other requests waiting ❌
👉 Node ki concurrency khatam

✅ With Worker Threads
Idea:
👉 heavy kaam → worker ko de do
👉 main thread → free

## Visual Mental Model (Most Important)

Node Process (single)
│
├── Main Thread → handles HTTP
│
├── Worker Thread → CPU task
├── Worker Thread → CPU task

👉 Same process
👉 Multiple threads
👉 True parallelism

### Step 1️⃣ Main server

```js
const http = require('http');
const { Worker } = require('worker_threads');

http.createServer((req, res) => {

  if (req.url === '/heavy') {

    const worker = new Worker('./worker.js');

    worker.postMessage(1e9); // heavy number

    worker.on('message', result => {
      res.end(`Result: ${result}`);
    });

    worker.on('error', err => {
      res.statusCode = 500;
      res.end(err.message);
    });

  } else {
    res.end('Fast response 🚀');
  }

}).listen(3000);

Step 2️⃣ Worker file

const { parentPort } = require('worker_threads');

parentPort.on('message', (n) => {

  let sum = 0;

  for (let i = 0; i < n; i++) {
    sum += i;
  }

  parentPort.postMessage(sum);

});

```

HTTP request
↓
Main thread
↓
Worker thread created
↓
Heavy CPU runs parallel
↓
Result sent back
↓
Response sent

### Worker threads allow:

SharedArrayBuffer
Atomics
So:
faster than processes

### ✅ Use

hashing
image processing
compression
ML
encryption
big loops
CPU math

### difference of worker thread from libuv threads

👉 libuv runs native bindings only, not JS
i.e. libuv Blocking native operations ko background me run karta he
cpu intensive heavy Js code ko agar karna ho us case me hum worker threads use krenge

### DIRECT COMPARISON (MOST IMPORTANT TABLE)

| Feature      | libuv Thread Pool  | Worker Threads |
| ------------ | ------------------ | -------------- |
| What runs?   | Native C/C++ tasks | JavaScript     |
| Who uses?    | fs/crypto/dns      | your code      |
| Thread count | 4 default          | you control    |
| Parallel JS? | ❌ No              | ✅ Yes         |
| Control?     | ❌ internal        | ✅ manual      |

## 🧠 CASE 3: CHILD PROCESS

“Child processes allow Node.js to spawn separate OS processes to run external programs or isolated workloads. They don’t share memory with the parent, making them safer but heavier than worker threads. They’re ideal for running shell commands, legacy tools, or crash-prone jobs.”
✅ Correct
It provides isolation, not speed

“1 Node process → external process”
🔹 VISUAL
Node Process
│
└─ Child Process (Node / Python / Shell)

Alag process
Alag memory
IPC se baat

🔹 Analogy
🧑‍💼 Boss ne bahar consultant hire kiya
Apna kaam alag
Risk isolate
“fork is optimized for Node-to-Node processes with built-in message passing.”

| API      | Output style | Shell? | Best for         | Memory |
| -------- | ------------ | ------ | ---------------- | ------ |
| spawn    | streaming    | No     | large/long tasks | low    |
| exec     | buffered     | Yes    | small commands   | high   |
| execFile | buffered     | No     | safer exec       | medium |
| fork     | IPC          | No     | Node workers     | medium |

1️⃣ spawn() ⭐ MOST IMPORTANT
✅ What it does (simple)
Starts a process and gives you streams (stdout/stderr)
👉 data chunk by chunk milta hai

2️⃣ exec()
✅ What it does
Runs command and buffers entire output at once
👉 output ek hi baar milta hai

3️⃣ execFile()
✅ What it does
Like exec but safer (no shell) uses direct binary call

4️⃣ fork() ⭐ NODE SPECIAL
✅ What it does
Spawns another Node.js process with built-in IPC
👉 Node ↔ Node communication easy

## COMPARE

| Feature      | Cluster                  | Worker Thread           | Child Process |
| ------------ | ------------------------ | ----------------------- | ------------- |
| Processes    | Multiple                 | Single                  | Multiple      |
| Main threads | 1 per process            | 1                       | 1 per process |
| JS execution | Parallel (multi-process) | Parallel (multi-thread) | Parallel      |
| Memory       | ❌ shared                | ✅ shared possible      | ❌ shared     |
| Best for     | HTTP scale               | CPU work                | Isolation     |

=======================================================================================================================================================

# PM2

“PM2 is a production process manager for Node.js that handles clustering, auto-restarts, monitoring, and zero-downtime deployments.”

pm2 start server.js
You get:
✅ auto restart -> PM2 detects crash → restarts automatically
✅ clustering -> pm2 start server.js -i max uses full core 8 cores → 8 processes
✅ logs ->logs can seen
✅ monitoring -> generate metrics
✅ scaling -> distributes traffic in round robin
✅ daemon mode -> run app as background daemon so process keep running on terminal close

=======================================================================================================================================================

# Memory & Stability

## Heap vs Stack

“Stack stores function calls and primitives, while heap stores objects and dynamic memory.”

### 🔹 Stack

function calls
local variables
primitives

Example:
let x = 10;
Stored in stack.

Properties:

✅ very fast
✅ auto cleaned
❌ small size

### 🔹 Heap

objects
arrays
closures
buffers
Example:
let user = { name: "Shubham" };
Stored in heap.

Stack → small + fast
Heap → big + GC managed
“Memory leaks mostly happen in heap, not stack.”

## Garbage Collection (Big Picture)

“Node uses V8’s generational garbage collector to automatically reclaim unused heap memory.”You don’t manually free memory its done by v8's GC.

## GC Internals (Scavenge & Mark-Sweep)

“Most objects die young.”
So V8 splits heap:

Young Gen
Old Gen

### Scavenge (Minor GC)

“Short-lived objects are cleaned by fast minor GC called Scavenge.”
Used for:
👉 Young generation

How it works:
copy live objects
delete dead ones

### Mark-Sweep (Major GC)

“Major GC pauses can increase latency in Node apps.”
Used for:
👉 Old generation

How it works:
Step 1: Mark
Mark reachable objects
Step 2: Sweep
Delete unreachable ones

## Memory Leaks (MOST IMPORTANT PART)

“Memory leak happens when objects remain referenced and cannot be garbage collected.”
Real Causes

1. Global variables
2. closures
3. EventEmitter leaks
4. timers
5. In-memory cache

## How to detect leaks (Interview gold)

Tools:

process.memoryUsage()
Chrome DevTools heap snapshot
clinic doctor
node --inspect
PM2 monit

## “Node stores objects in heap and uses V8’s generational GC with Scavenge for short-lived objects and Mark-Sweep for long-lived ones. Memory leaks occur when references aren’t released, such as globals, timers, closures, or event listeners. We detect leaks using heap snapshots and monitor memory growth in production.”

=======================================================================================================================================================

# I/O Mastery — Node.js

## Buffer vs Stream

“Buffer loads the entire data into memory, while streams process data chunk-by-chunk.”

🔴 Buffer (Bad for large data)

```js
const fs = require("fs");
const data = fs.readFileSync("1gb.mp4");
```

What happens?
1GB → RAM me load

Problems:
❌ memory spike
❌ slow
❌ crash risk

Use when:
✅ small JSON
✅ small config
✅ < few MB

🟢 Stream (Production friendly)

```js
fs.createReadStream("1gb.mp4");
```

What happens?
chunk → process → chunk → process
Benefits:
✅ low memory
✅ fast
✅ scalable

🔥 Visual
Buffer
[ 1GB ] → process
[64KB][64KB][64KB][64KB]

🔥 Killer Interview Line
“Streams are preferred for large files to avoid loading entire data into memory.”

### Types of Streams

| Type      | Meaning      |
| --------- | ------------ |
| Readable  | read data    |
| Writable  | write data   |
| Duplex    | read + write |
| Transform | modify data  |

### Backpressure

“Backpressure prevents overwhelming the consumer when the producer is faster.”
“Backpressure ensures memory safety by matching producer speed with consumer capacity.”
Problem
Imagine:

Disk read speed → 1GB/s
Network write speed → 10MB/s

Solution = Backpressure
Node automatically pauses read when write buffer is full.
=======================================================================================================================================================

# FS module

Golden Rule
Always prefer async + streams
fs.readFile()
fs.writeFile()
✅ Stream APIs (best for big data)
fs.createReadStream()
fs.createWriteStream()

“fs.readFile loads the entire file into memory at once, while createReadStream reads the file chunk-by-chunk using streams, making it memory efficient for large files.”

### fs.readFile vs fs.readFileSync

🎯 One-line Interview Answer

“Both load the entire file into memory, but readFile is asynchronous (non-blocking) while readFileSync blocks the event loop.”
🟢 readFile (Async) JS thread
↓
libuv thread pool
↓
file read in background
↓
callback later
👉 JS thread free

=======================================================================================================================================================

# Async Programming Deep Dive

## Promises vs async/await

“async/await is syntactic sugar over Promises; both use the same underlying microtask mechanism.”

🔥 VERY IMPORTANT:
👉 No performance difference

await DOES NOT block thread
It:
pause function
schedule continuation as microtask
free event loop
👉 thread never blocks

await → split function into 2 parts
part1 runs
part2 → microtask queue

❌ Wrong
await makes code synchronous

✅ Correct
await only pauses the function, not the thread

## Promise Internals

🔴 Myth
Promise.all runs promises in parallel
❌ WRONG

✅ Truth
Promises start executing immediately when created; Promise.all only waits

const p1 = fetchA();
const p2 = fetchB();

await Promise.all([p1, p2]);
fetchA() starts
fetchB() starts
Promise.all just waits

## 🔥 Sequential vs Parallel Trap

❌ Sequential
await a();
await b();

a finishes → then b starts

✅ Parallel
await Promise.all([a(), b()]);

a + b start together
“Parallelism comes from promise creation, not Promise.all.”

## Error Handling in Async Code try/catch vs .catch()

## try/catch works only with awaited promises

try {
fetch(); // not awaited
} catch(e) {}
❌ won't catch

✅ Correct
try {
await fetch();
} catch(e) {}

.catch() works always
fetch().catch()
because attached to promise

| Situation     | Use       |
| ------------- | --------- |
| async/await   | try/catch |
| promise chain | .catch    |

## Unhandled Errors

## Unhandled Rejection

Promise.reject("error");

Node prints:
UnhandledPromiseRejectionWarning

Handle globally
process.on('unhandledRejection', err => {
console.error(err);
});

## Uncaught Exception

throw new Error();
Handle:
process.on('uncaughtException', err => {
shutdown();
});

🔥 Best Practice
👉 Never keep app running after uncaughtException
👉 do graceful shutdown

### 1️⃣ process.exit() — kya hota hai actually?

🔹 One-line interview answer

“process.exit immediately terminates the Node process without waiting for pending tasks or cleanup.”

👉 keyword: immediately
process.exit()
Node:

❌ skips event loop
❌ skips pending requests
❌ skips DB close
❌ skips timers
❌ skips streams

👉 direct kill

### exit codes — (0 vs 1 etc)

OS level concept
🔹 Meaning
Code Meaning
0 success / normal exit
1 failure / crash

### 3️⃣ Then what is Graceful Shutdown?

🔹 One-line
“Graceful shutdown means finishing ongoing work before exiting.”

=======================================================================================================================================================

# Modules & Ecosystem

=======================================================================================================================================================

# Testing In node.js

We usually write tests at multiple layers.
Think like this:

## 🧠 Pyramid → Unit > Integration > E2E (most → least)

## Unit Testing

test single function/module
Test smallest piece of logic in isolation
mock dependencies

What you test
Service functions
Business logic
Utils/helpers
Validators

Tools used :
Jest (most common)
Mocha + Chai

## Integration Testing

Test multiple components together
No mocking business logic.

Usually test:
API routes
DB interaction
middleware
services + repository together

What you test

Express route → controller → service → DB
DB queries working
authentication middleware
Tools used :
Jest (most common)

## E2E Tests

👉 Full system test (almost production-like)
Server running
DB running
real HTTP calls
no mocks
Tools :
Supertest cucumber

Unit tests check logic, integration tests verify components working together, E2E tests validate real-world behavior.

## Test frameworks

1️⃣ Jest
👉 Testing framework (base engine)

Think:
“Test runner + assertions + mocks”

What it does
runs tests
describe / it / test
assertions (expect)
mocking (jest.fn())
coverage
snapshots

2️⃣ Supertest

👉 HTTP testing library
Think:
“Fake client to call your APIs”
Jest alone cannot hit APIs.
Supertest allows:
request(app)
.post('/users')
.send({ name: 'Shubham' })

3️⃣ Cucumber
👉 BDD framework (behavior style testing)
Think:

“Business readable tests using Given-When-Then”
Non-tech people can read.

## Mocking ⭐

🔥 👉 Real dependency ko fake version se replace karna during test

Why?
Because real code has:
DB
APIs
Redis
external services
We must isolate.

Types

### stub

👉 Fake return value

You don’t care:
❌ kitni baar call hua
❌ kaise call hua

You only care:
✅ what it returns
Example
Real
db.getUser()

Stub
jest.spyOn(db, 'getUser').mockResolvedValue({ id: 1 });
👉 always returns fake user

### mock

👉 Verify behavior (calls/arguments)
You care:
✅ kitni baar call hua
✅ kis arguments ke saath
✅ call hua ya nahi

const sendEmail = jest.fn();

await registerUser();

expect(sendEmail).toHaveBeenCalledTimes(1);
expect(sendEmail).toHaveBeenCalledWith('test@mail.com');
Now you’re testing:

👉 “kya ye function properly call hua?”

Not just return value.

### spy

track calls
👉 Track real function calls (partial mock)
Difference:

Stub/Mock → replace function
Spy → wrap function

Original function still runs.
const spy = jest.spyOn(service, 'calculateTax');

service.calculateTax(100);

expect(spy).toHaveBeenCalled();
👉 real logic bhi chala
👉 call bhi track hua

## 👉 Test Coverage =

“How much of your code is executed when tests run”
(tested code / total code) × 100
Why coverage matters?
Good things

✅ finds untested code
✅ increases confidence
✅ catches regressions
✅ improves quality
=================================================================================================

# express JS topics for Interview

## Express is a thin abstraction over Node’s http module that provides routing and middleware capabilities.

Node http
↓
Express app (middleware engine)
↓
your handlers
Express does NOT replace http.
It wraps it.

## 🔹 next()

Moves control forward.

next()

Without next:
👉 request hangs forever

## app.use vs app.METHOD

🔹 app.use()
Runs for:

all HTTP methods
all routes (or prefix)
app.use('/api', middleware)

Use for:
✅ logging
✅ auth
✅ validation
✅ global stuff

🔹 app.get/post/put

Specific method + path.
app.get('/users')
Use for:
✅ actual business logic

🔥 Interview line
app.use is for middleware, app.METHOD is for route handlers.

## What is Middleware?

👉 Every request goes through a pipeline (assembly line)
Request
↓
Middleware 1 (logging)
↓
Middleware 2 (auth)
↓
Middleware 3 (validation)
↓
Route handler (business logic)
↓
Response

✅ Formal definition
Middleware is just a function:

(req, res, next) => {}

That runs before the final route handler.

### next() = “go to next middleware”

app.use((req,res,next)=>{
console.log("A")
next()
})

app.use((req,res,next)=>{
console.log("B")
next()
})
==================================================================================================
