class Connection {
  constructor(id) {
    this.id = id;
  }

  async query(sql) {
    console.log(`Running sql`);
  }

  async close() {
    console.log(`Closing Connection`);
  }
}


class WaitQueue {
  constructor() {
    this.queue = [];
  }

  enqueue(resolve) {
    this.queue.push(resolve);
  }

  dequeue() {
    return this.queue.shift();
  }

  isEmpty() {
    return this.queue.length === 0;
  }
}

class ConnectionPool {
  constructor(maxSize) {
    this.maxSize = maxSize;
    this.free = [];
    this.busy = new Set();
    this.total = 0;
    this.waitQueue = new WaitQueue();
  }

  async acquire() {
     // can create new
    if (this.total < this.maxSize) {
      const conn = new Connection(++this.total);
      this.busy.add(conn);
      return conn;
    }
   
    // free available
    if (this.free.length > 0) {
      const conn = this.free.pop();
      this.busy.add(conn);
      return conn;
    }

    // must wait
    return new Promise(resolve => {
      this.waitQueue.enqueue(resolve);
    });
  }

  release(conn) {
    this.busy.delete(conn);

    if (!this.waitQueue.isEmpty()) {
      const next = this.waitQueue.dequeue();
      next(conn);
    } else {
      this.free.push(conn);
    }
  }
}

/*
"This is a connection pool. It limits total connections to maxSize,
 reuses idle connections, and if all are busy, new requests wait in a queue. 
 When a connection is released, it’s either given to a waiting request or returned to the free pool."

 Client ---> acquire()

        ┌───────────────┐
        │ Can create?   │── YES ──> new conn → busy
        └───────────────┘
                │ NO
        ┌───────────────┐
        │ free exists?  │── YES ──> reuse → busy
        └───────────────┘
                │ NO
                v
           waitQueue (sleep)


Client done ---> release(conn)

        ┌───────────────┐
        │ someone wait? │── YES ──> give directly
        └───────────────┘
                │ NO
                v
             free pool

*/
/*
importance concepts
==> Idempotency guarantees the same observable result for multiple identical requests.
Internally it may execute once or multiple times, but externally the effect must be exactly once.
“It’s about effect once, not execution once.”

==> Since it’s single instance, we can use an in-memory Map:
key → { status, response }
check before execution
store result after success

==> Two concurrent requests problem
Answer
We need atomic locking.
We can use SETNX in Redis or a mutex so only one request acquires lock and processes. Others wait or fail fast.
SETNX = Set if Not eXists

==> Crash after charge but rsponse not stored
❓ Problem

Charge succeeded
Server crashed before saving idempotency result
Retry → double charge

First create DB record with idempotency key in PROCESSING state inside transaction.
Then perform payment referencing that record.
On retry, we check DB and avoid double charge.
Best line
“Idempotency must be enforced at the system of record (DB or payment provider), not only in memory.”

==> TTL reasoning
❓ Should keys live forever?
✅ Answer

No, that would cause memory growth.
TTL should match business retry window.

Examples:
payments → 24–48h
webhooks → few hours
general API → minutes

==> Multi-server scaling
Answer

Use distributed store like Redis or DB.
We need:
shared state
atomic operations
low latency
Redis is ideal due to SETNX + TTL
*/
