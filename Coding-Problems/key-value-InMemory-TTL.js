/*
Implement an in-memory key-value store that supports TTL (time-to-live).
Operations:
set(key, value, ttlMs)
get(key)
If the key is expired, get should return null.

“I store each value with an expiration timestamp.
On get, I check if the key has expired.
If yes, I delete it and return null.
This avoids using many timers and keeps operations O(1).”
*/


class TTLKeyValueStore {
  constructor() {
    this.store = new Map(); // key -> { value, expiresAt }
  }

  set(key, value, ttlMs) {
    const expiresAt = Date.now() + ttlMs;
    this.store.set(key, { value, expiresAt });
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key); // lazy cleanup
      return null;
    }

    return entry.value;
  }
}


const kv = new TTLKeyValueStore();

kv.set("token", "abc123", 1000);

console.log(kv.get("token")); // "abc123"

setTimeout(() => {
  console.log(kv.get("token")); // null (expired)
}, 1500);

/*
🔥 Common follow-ups (know answers, don’t code)
❓ Why not setTimeout per key?
Too many timers don’t scale and increase memory overhead.

❓ How to clean expired keys proactively?
Background cleanup job or min-heap by expiration time.
set(key, value, ttlMs) {
  this.store.set(key, { value });
  setTimeout(() => this.store.delete(key), ttlMs);
}
not good idea.

❓ What if ttl is 0 or negative?
Treat as immediately expired.
*/