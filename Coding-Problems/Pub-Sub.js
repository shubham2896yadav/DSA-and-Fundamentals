class Subscriber {
  constructor(id, handler) {
    this.id = id;
    this.handler = handler;
    this.paused = false;
    this.stopped = false;
  }

  async onMessage(message) {
    if (this.stopped || this.paused) return;
    await this.handler(message);
  }

  pause()  { this.paused = true; }
  resume() { this.paused = false; }
  stop()   { this.stopped = true; }
}


class Topic {
  constructor(name) {
    this.name = name;
    this.subscribers = new Map();
  }

  subscribe(sub) {
    if (!sub.stopped) this.subscribers.set(sub.id, sub);
  }

  unsubscribe(id) {
    this.subscribers.delete(id);
  }

  publish(message) {
    for (const sub of this.subscribers.values()) {
      queueMicrotask(() => sub.onMessage(message));
    }
  }
}

class PubSub {
  constructor() {
    this.topics = new Map();
  }

  getTopic(name) {
    if (!this.topics.has(name)) {
      this.topics.set(name, new Topic(name));
    }
    return this.topics.get(name);
  }

  subscribe(topic, subscriber) {
    this.getTopic(topic).subscribe(subscriber);
  }

  unsubscribe(topic, subscriberId) {
    this.getTopic(topic)?.unsubscribe(subscriberId);
  }

  publish(topic, message) {
    this.getTopic(topic).publish(message);
  }
}

const bus = new PubSub();

const email = new Subscriber("email", m => console.log("📧", m));
const sms   = new Subscriber("sms",   m => console.log("📱", m));

bus.subscribe("order.created", email);
bus.subscribe("order.created", sms);

bus.publish("order.created", { id: 1 });

sms.pause();
bus.publish("order.created", { id: 2 });   // only email

sms.resume();
bus.publish("order.created", { id: 3 });   // email + sms

sms.stop();
bus.publish("order.created", { id: 4 });   // only email
/*
| Feature             | Why it matters                                      |
| ------------------- | --------------------------------------------------- |
| `queueMicrotask()`  | Publisher never blocks; each subscriber is isolated |
| `async onMessage()` | Supports DB/API calls, retries, DLQs                |
| Topic abstraction   | Enables per-topic scaling & sharding                |
| Pause/Resume/Stop   | Real consumer lifecycle (like Kafka consumers)      |
| Map-based routing   | O(1) subscriber routing                             |
| Non-blocking fanout | High throughput, event-loop safe                    |

“I used asynchronous microtask fan-out so publishers remain non-blocking 
and slow subscribers don’t affect others. This models real broker behavior.”
*/