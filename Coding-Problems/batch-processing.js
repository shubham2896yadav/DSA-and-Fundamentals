/*
Two MOST COMMON batching styles (interview scope)
Size batching  → when count reached
Time batching  → when time reached
1️⃣ Size-based batching (process when batch size reaches N)

“I buffer incoming items in an array.
When the batch size reaches a threshold, I flush the batch and process it together.
After processing, I clear the batch.”
*/

class sizeBasedBatchProcessor {
        constructor ()
        {
         this.batchSize = batchSize;
         this.handler = handler;
         this.batch = [];
         this.processing = false;

        }
        async add (item)
        {
          this.batchSize
        }
}

class SizeBatchProcessor {
  constructor(batchSize, handler) {
    this.batchSize = batchSize;
    this.handler = handler;
    this.batch = [];
    this.processing = false;
  }

  async add(item) {
    this.batch.push(item);

    if (this.batch.length >= this.batchSize) {
      await this.flush();
    }
  }

  async flush() {
    if (this.processing || this.batch.length === 0) return;

    this.processing = true;

    const currentBatch = this.batch;
    this.batch = [];

    try {
      await this.handler(currentBatch);
    } finally {
      this.processing = false;
    }
  }
}
//✅ Usage
const processor = new SizeBatchProcessor(3, async (batch) => {
  console.log("Size batch:", batch);
});

await processor.add(1);
await processor.add(2);
await processor.add(3); // flush
await processor.add(4);
await processor.add(5);
await processor.flush(); // manual

//Output
//Size batch: [1,2,3]
//Size batch: [4,5]

/*
2️⃣ Time-based batching (process every T milliseconds)
Process batch when:
batch size reached OR
max wait time elapsed
*/
class TimeBatchProcessor {
  constructor(intervalMs, handler) {
    this.intervalMs = intervalMs;
    this.handler = handler;
    this.batch = [];
    this.processing = false;

    this.timer = setInterval(() => {
      this.flush();
    }, this.intervalMs);
  }

  add(item) {
    this.batch.push(item);
  }

  async flush() {
    if (this.processing || this.batch.length === 0) return;

    this.processing = true;

    const currentBatch = this.batch;
    this.batch = [];

    try {
      await this.handler(currentBatch);
    } finally {
      this.processing = false;
    }
  }

  stop() {
    clearInterval(this.timer);
  }
}

/*
🔥 Common Interview Follow-ups (with perfect answers)
1.What problem does batching solve?
Expected:
👉 reduce API/DB calls
👉 improve throughput
👉 reduce cost
👉 avoid rate limits

2.When to use size-based vs time-based?
Expected:
size → DB bulk writes
time → logs/metrics

3.What happens to leftover items?
If batch not full?
👉 must flush on shutdown / manual flush

4.What if handler fails?
Batch lost?
Expected:
👉 retry
👉 requeue
👉 DLQ

5.Can batches run in parallel?
or sequential?

Expected:
👉 depends on use-case
DB writes → sequential
API calls → parallel with limit

6.What's time complexity?
Expected:
👉 O(n)

7.How to ensure no data loss on crash?
Expected:
👉 persistent queue (Redis/SQS/Kafka)
*/