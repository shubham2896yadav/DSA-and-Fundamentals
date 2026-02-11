//Background Job Processing Engine (In-Memory queue)

const JobStatus = Object.freeze({
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  FAILED: "FAILED",
  COMPLETED: "COMPLETED",
})

class Job {
    constructor(id,handler,maxRetries)
{
    this.id=id;
    this.handler=handler;
    this.maxRetries=maxRetries,
    this.attempts=0;
    this.status= JobStatus.PENDING;
    this.createdAt = new Date ()
}
canRetry() {
    return this.attempts < this.maxRetries;
  }
}

class JobQueue {
  constructor() {
    this.queue = []; 
    // FIFO queue
  }

  enqueue(job) {
    this.queue.push(job);
  }

  dequeue() {
    return this.queue.shift();
  }

  isEmpty() {
    return this.queue.length === 0;
  }
}

class Worker {
  async process(job) {
    job.status = JobStatus.PROCESSING;
    job.attempts++;

    try {
      await job.handler();
      job.status = JobStatus.COMPLETED;
      console.log(`Job ${job.id} completed`);
    } catch (err) {
      job.status = JobStatus.FAILED;
      throw err;
    }
  }
}

class QueueService {
  constructor(queue, worker) {
    this.queue = queue;
    this.worker = worker;
    this.paused = false;
  }

  addJob(handler, maxRetries = 3) {
    const id = Date.now() + Math.random();
    const job = new Job(id, handler, maxRetries);
    this.queue.enqueue(job);
    return job;
  }

  pause() {
    this.paused = true;
  }

  resume() {
    this.paused = false;
    this.start();
  }

  async start() {
    if (this.paused) return;

    while (!this.queue.isEmpty()) {
      const job = this.queue.dequeue();

      try {
        await this.worker.process(job);
      } catch (err) {
        if (job.canRetry()) {
          console.log(`Retrying job ${job.id}`);
          this.queue.enqueue(job);
        } else {
          console.log(`Job ${job.id} permanently failed`);
        }
      }
    }
  }
}

const queue = new JobQueue();
const worker = new Worker();
const service = new QueueService(queue, worker);

// Successful job
service.addJob(async () => {
  console.log("Running Job 1");
});

// Failing job with retries
service.addJob(async () => {
  console.log("Running Job 2 (will fail)");
  throw new Error("Boom");
}, 2);

// Start queue
service.start();

/*
| Operation     | Complexity | Why                          |
| ------------- | ---------- | ---------------------------- |
| `enqueue()`   | **O(1)**   | `push()` to array            |
| `dequeue()`   | **O(n)** ❗ | `shift()` moves all elements |
| Process loop  | O(n)       | Each job once                |
| Retry enqueue | O(1)       | push again                   |

❗ Important:

Array.shift() is bad for large queues.
Production Fix:
Use linked list or deque (or two-pointer ring buffer) to make dequeue O(1).
*/