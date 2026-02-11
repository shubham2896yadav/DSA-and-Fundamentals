class IdempotencyStore {
  constructor() {
    this.store = new Map();
  }

  get(key) {
    return this.store.get(key);
  }

  set(key, value) {
    this.store.set(key, value);
  }

  has(key) {
    return this.store.has(key);
  }
}

class IdempotencyHandler {
  constructor() {
    this.store = new Map();
  }

  async execute(key, operation) {
    const existing = this.store.get(key);

    // already completed
    if (existing?.status === "COMPLETED") {
      return existing.response;
    }

    // if someone else processing, wait or reject
    if (existing?.status === "PROCESSING") {
      throw new Error("Request already in progress");
    }

    // mark processing
    this.store.set(key, { status: "PROCESSING" });

    try {
      const response = await operation();

      this.store.set(key, {
        status: "COMPLETED",
        response
      });

      return response;
    } catch (err) {
      this.store.delete(key); // allow retry
      throw err;
    }
  }
}

/**
 Design and implement an Idempotency Handler for a payments API.
 If the same request is retried multiple times, it should only be processed once and return the same response.
                 Request arrives
                       |
                       v
           Extract Idempotency-Key
                       |
                       v
              Key present in store?
               /                \
             YES                NO
              |                  |
     Status == COMPLETED?         |
        /        \                |
      YES        NO (PROCESSING)  |
      |            |              |
Return saved     Wait/Reject      |
response                          |
                                  v
                        Try atomic LOCK (SETNX)
                         /                \
                       FAIL               SUCCESS
                        |                  |
              Someone else processing     Mark PROCESSING
                        |                  |
                   Wait/Retry              v
                                      Execute payment
                                           |
                                           v
                                    Success?
                                     /      \
                                   Yes      No
                                   |         |
                         Store response     Delete key
                         Status=COMPLETED   allow retry
                                   |
                                   v
                             Return response

 */