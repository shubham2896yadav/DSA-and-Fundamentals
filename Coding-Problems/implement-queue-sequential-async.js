//Implement a queue where async tasks are executed one at a time, in FIFO order.
class AsyncQueue {
  constructor() {
    this.queue = [];
    this.running = false;
  }

  // task: () => Promise
  add(task) {
    this.queue.push(task);
    this.run();
  }

  async run() {
    if (this.running) return;
    this.running = true;

    while (this.queue.length > 0) {
      const task = this.queue.shift();
      try {
        await task();           // wait → ensures sequential execution
      } catch (err) {
        console.error("Task failed:", err);
      }
    }

    this.running = false;
  }
}
const q = new AsyncQueue();

q.add(async () => {
  console.log("Task 1");
});

q.add(async () => {
  console.log("Task 2");
});

/*
🧠 Why this is the best coding-round answer

✔ FIFO ordering (push + shift)
✔ Strict sequential execution (await)
✔ No race conditions (running flag)
✔ Simple, readable, minimal code
✔ Easy to explain

“I maintain a queue of async tasks and a running flag.
When a task is added, I start processing if not already running.
I use await inside a loop so each task finishes before the next starts, ensuring strict FIFO execution.”


🔥 1. “What if tasks are added while the queue is already running?”

Expected answer:
That’s already handled.
New tasks are pushed into the same queue, and the while loop keeps running until the queue is empty.


🔥 2. “How do you ensure tasks run one by one?”

Expected answer:
I use await inside a loop, which pauses execution until the promise resolves, ensuring the next task starts 
only after the previous finishes.
Key word: await blocks the loop, not the event loop.

🔥 3. “Why do you need the running flag?”

Expected answer:
Without it, every add() call would start a new runner, causing multiple loops to run in parallel and 
break sequential execution.


🔥 4. “What happens if a task throws an error?”

Expected answer:
I catch the error so the queue doesn’t stop.
Failed tasks don’t block the rest of the queue.

Optional add-on:
We can add retry or dead-letter logic if required.

🔥 5. “Is this thread-safe?”

Expected answer (JS-correct):
In a single Node.js process, yes — because the event loop executes synchronous code sequentially.
If we introduce worker threads or shared memory, we’d need explicit synchronization.



🔥 6. “How would you scale this to run multiple tasks in parallel?”

Expected answer:
I’d add a concurrency limit and track active workers.
Tasks would start only if active count is below the limit.
Don’t code unless asked.

🔥 7. “How would you prioritize certain tasks?”

Expected answer:
Replace the FIFO queue with a priority queue where higher-priority tasks are dequeued first.

🔥 8. “How do you prevent memory leaks?”

Expected answer:
Ensure tasks are removed after execution and optionally cap the queue size or reject new tasks if the queue grows too large.

🔥 9. “What’s the time and space complexity?”

Expected answer:
Enqueue → O(1)
Dequeue → O(n) if using shift() (mention improvement)
Space → O(n)
Optional senior add-on:
We can use a linked list or index pointer to make dequeue O(1).
wht change 
class AsyncQueue {
  constructor() {
    this.queue = [];
    this.head = 0;            // ✅ LINE 1 (NEW)
    this.running = false;
  }

  add(task) {
    this.queue.push(task);
    this.run();
  }

  async run() {
    if (this.running) return;
    this.running = true;

    while (this.head < this.queue.length) {   // ✅ LINE 2 (CHANGED)
      const task = this.queue[this.head];     // ✅ LINE 3 (CHANGED)
      this.head++;                             // ✅ LINE 4 (NEW)
      await task();
    }

    this.queue = [];    // ✅ LINE 5 (NEW – cleanup)
    this.head = 0;      // ✅ LINE 6 (NEW – reset)
    this.running = false;
  }
}


🔥 10. “How is this different from Promise.all?”

Expected answer:
Promise.all runs tasks in parallel.
This queue enforces sequential execution.
Very important contrast.

🔥 11. “What happens if the queue is empty?”
Expected answer:
The loop exits and running is reset to false.
New tasks will restart processing.

🔥 12. “Real-world use cases?”
Expected answer:
API rate-limited calls, background jobs, DB writes, webhook delivery, email sending.
*/
