class Node {
    constructor(key,value,ttl=null)
{
    this.key = key;
    this.value = value;
    this.expiry = ttl ? Date.now() + ttl : null;
    this.prev = null;
    this.next = null;

}

 isExpired() {
    return this.expiry !== null && Date.now() > this.expiry;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
    this.head = null; // Most recently used
    this.tail = null; // Least recently used
  }

  get(key) {
    const node = this.map.get(key);
    if (!node) return null;

    if (node.isExpired()) {
      this._remove(node);
      this.map.delete(key);
      return null;
    }

    this._moveToFront(node);
    return node.value;
  }

  put(key, value, ttl = null) {
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.value = value;
      node.expiry = ttl ? Date.now() + ttl : null;
      this._moveToFront(node);
      return;
    }

    const newNode = new Node(key, value, ttl);
    this.map.set(key, newNode);
    this._addToFront(newNode);

    if (this.map.size > this.capacity) {
      const lru = this.tail;
      this._remove(lru);
      this.map.delete(lru.key);
    }
  }

  _addToFront(node) {
    node.next = this.head;
    node.prev = null;
    if (this.head) this.head.prev = node;
    this.head = node;
    if (!this.tail) this.tail = node;
  }

  _remove(node) {
    if (node.prev) node.prev.next = node.next;
    if (node.next) node.next.prev = node.prev;
    if (node === this.head) this.head = node.next;
    if (node === this.tail) this.tail = node.prev;
  }

  _moveToFront(node) {
    this._remove(node);
    this._addToFront(node);
  }
}

const cache = new LRUCache(2);

cache.put("a", 1);
cache.put("b", 2);
console.log(cache.get("a")); // 1

cache.put("c", 3); // evicts "b"
console.log(cache.get("b")); // null

cache.put("d", 4, 1000); // TTL 1 second
setTimeout(() => console.log(cache.get("d")), 1500); // null

/*
| Operation | Complexity  |
| --------- | ----------- |
| get       | O(1)        |
| put       | O(1)        |
| eviction  | O(1)        |
| space     | O(capacity) |

*/