class TokenBucketRateLimiter {
  constructor(capacity, refillPerSecond) {
    this.capacity = capacity; //Max tokens per user
    this.refillPerSecond = refillPerSecond;//How fast tokens regenerate
    this.buckets = new Map();//Stores per-user buckets
  }

  _getBucket(key) {
    if (!this.buckets.has(key)) {
      this.buckets.set(key, {
        tokens: this.capacity,
        lastRefill: Date.now()
      });
    }
    return this.buckets.get(key);
  }

  _refill(bucket) {
    const now = Date.now();
    const elapsed = (now - bucket.lastRefill) / 1000;
    const refill = elapsed * this.refillPerSecond;

    bucket.tokens = Math.min(this.capacity, bucket.tokens + refill);
    bucket.lastRefill = now;
  }

  allow(key) {
    const bucket = this._getBucket(key);
    this._refill(bucket);

    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
      return true;
    }
    return false;
  }
}

const limiter = new TokenBucketRateLimiter(5, 0.5); // 5 req, refill 1 token / 2 sec
console.log(limiter.allow("user1")); // true

/**
Rate limiting = controlling how many requests a client can make in a given time window.
| Problem   | Without Rate Limiting          |
| --------- | ------------------------------ |
| Abuse     | Bots can crash your system     |
| Fairness  | One user can eat all resources |
| Cost      | Cloud bills explode            |
| Stability | DB & services overload         |

🧠 Core Rate Limit Concepts
| Term   | Meaning                                   |
| ------ | ----------------------------------------- |
| Limit  | Max allowed requests                      |
| Window | Time span (e.g., 100 req / minute)        |
| Key    | Who is limited (user, IP, token, API key) |
| Action | Allow / Reject                            |

You say:

“I’ll implement a token bucket limiter keyed by userId/IP.
We’ll store counters in Redis for distributed setups and use TTL for auto reset.”

🧠 Token Bucket Recap 

Each user has tokens.
Tokens refill over time.
Each request consumes 1 token.
If no token → ❌ reject.

“In production systems, Token Bucket is the most preferred because it supports 
bursts while still enforcing average rate, and it’s Redis-friendly for distributed setups.”
*/
