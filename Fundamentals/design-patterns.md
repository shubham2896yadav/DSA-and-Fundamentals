# common used design Pattern examples

Singleton → one instance
Factory → create objects
Strategy → swap behavior
Observer → events
Middleware → request pipeline
DI → loose coupling
Circuit breaker → fault tolerance
===========================================================

# 🚀 Singleton

✅ Why
Only one shared instance

✅ When use

DB connection
Logger
Config

🧠 Example

```js
class Database {
  constructor() {
    if (Database.instance) return Database.instance;

    console.log("Connecting DB...");
    this.connected = true;

    Database.instance = this;
  }

  query(sql) {
    console.log("Running:", sql);
  }
}

module.exports = new Database();
Usage;
const db1 = require("./db");
```

Ensures only one DB connection is created and shared across app.

---

# 🚀 Factory

✅ Why
Centralize object creation
✅ When
create services dynamically
multiple providers (Stripe/PayPal/etc)

```js
🧠 Example
class UpiPayment {
  pay(amount)
  { console.log("UPI:", amount); }
}

class CardPayment {
  pay(amount)
  { console.log("Card:", amount); }
}

class PaymentFactory {
  static create(type) {
    if (type === "upi") return new UpiPayment();
    if (type === "card") return new CardPayment();
    throw new Error("Invalid type");
  }
}

Usage
const payment = PaymentFactory.create("upi");
payment.pay(100);
```

👉 Factory hides creation logic and returns correct object.

---

# 🚀 Strategy

✅ Why
Switch behavior dynamically

✅ When
payments
discounts
auth providers

🧠 Example

```js
class PaymentService {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  pay(amount) {
    this.strategy.pay(amount);
  }
}

class Upi {
  pay(a) {
    console.log("UPI paid", a);
  }
}

class Card {
  pay(a) {
    console.log("Card paid", a);
  }
}

strategies;
const service = new PaymentService(new Upi());
service.pay(100);

service.setStrategy(new Card());
service.pay(200);
```

## We inject different strategies to change behavior without if-else.

# 🚀 Observer (Pub/Sub)

✅ Why
Loose coupling between services
✅ When

order placed → email + billing + analytics

```js
const EventEmitter = require("events");

class OrderService extends EventEmitter {
  placeOrder() {
    console.log("Order placed");
    this.emit("orderPlaced");
  }
}

const order = new OrderService();

order.on("orderPlaced", () => console.log("Send email"));
order.on("orderPlaced", () => console.log("Generate invoice"));
Usage;
order.placeOrder();
```

## One event notifies multiple subscribers independently.

# 🚀 Middleware Pattern

(very common in Express.js)

✅ Why
Reusable request pipeline

✅ When
Auth/logging/validation

```js
function logger(req, res, next) {
  console.log(req.url);
  next();
}

function auth(req, res, next) {
  req.user = { id: 1 };
  next();
}

app.use(logger);
app.use(auth);
```

## Request flows through chain of handlers.

# 🚀 Dependency Injection (DI)

✅ Why
Loose coupling + easy testing

✅ When
services depend on repo/cache/logger

```js
class UserService {
  constructor(repo) {
    this.repo = repo;
  }
}
Usage;
const service = new UserService(new UserRepository());
```

👉 pass dependency, don’t create inside
Dependencies are injected instead of created internally.

---

# 🚀 Producer–Consumer (Queue)

✅ Why
Background async jobs

✅ When
Emails/payments/processing

```js
const queue = [];

function produce(job) {
  queue.push(job);
}

function consume() {
  while (queue.length) {
    console.log("Processing:", queue.shift());
  }
}
```

Producers add tasks, consumers process asynchronously.

# (Real systems use RabbitMQ)
