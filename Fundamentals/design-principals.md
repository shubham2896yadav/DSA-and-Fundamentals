# OOPS fundamentals

## 1️⃣ Encapsulation (Data hiding + control access)

Bundle data + behavior together
Hide internal details

```js
class User {
  private password: string;

  constructor(password: string) {
    this.password = password;
  }

  validatePassword(input: string) {
    return input === this.password;
  }
}

```

Why important?
prevent misuse
secure logic
controlled access

## 2️⃣ Abstraction (hide complexity)

Abstraction decouples business logic from infrastructure.
Idea: Expose WHAT, hide HOW

```js
TypeScript interface
interface UserRepository {
  save(user: User): Promise<void>;
  findById(id: string): Promise<User>;
}


Then implementations:

class MongoUserRepo implements UserRepository {}
class PostgresUserRepo implements UserRepository {}
```

Benefits

✅ swap DB easily
✅ testable
✅ clean architecture

## 3️⃣ Inheritance (is-a relationship)

Idea
Reuse behavior from parent

```js
JS/TS example
class BaseService {
  log(message: string) {
    console.log(message);
  }
}

class UserService extends BaseService {
  createUser() {
    this.log("creating user");
  }
}
```

⚠️ Reality (important)
In Node backend:
👉 Don’t overuse inheritance

Prefer composition.use inheritance less.

Because:
tight coupling
hard to change
fragile hierarchy

## 4️⃣ Polymorphism (same interface, different behavior)

Different implementations share the same interface and are interchangeable.
🔥 VERY COMMON in backend

```js
Example — payment
interface PaymentStrategy {
  pay(amount: number): void;
}

class CardPayment implements PaymentStrategy {}
class UpiPayment implements PaymentStrategy {}


Use:

strategy.pay(1000)
```

## 5️⃣ Composition (MOST IMPORTANT in JS/Node)

🔥 This is what senior engineers actually use
Idea
Build objects using smaller parts
Instead of:
❌ deep inheritance tree

Use:
✅ combine behaviors

```js
class UserService {
  constructor(
    private repo: UserRepository,
    private emailService: EmailService
  ) {}
}
```

Why better?

✅ loose coupling
✅ easy testing (mock dependencies)
✅ flexible
===============================================================================

# 🚀 5 Main Class Relationships you MUST know

## Association => One class simply uses another.

👉 weakest relationship
Association means objects collaborate but don’t own each other.

```js
class UserController {
  constructor(private userService: UserService) {}

  create(req, res) {
    this.userService.createUser(req.body);
  }
}
```

Controller → uses Service
But:
both can exist independently

## Dependency =>

👉 even weaker than association
Class uses another only temporarily

```js
class PaymentService {
  process(payment, validator: Validator) {
    validator.validate(payment);
  }
}

```

Validator used only inside method.

When happens
helper functions
utility classes
one-time use
🗣 Dependency exists only during method execution, not stored as a property.

## Aggregation => (has-a, weak ownership)

Idea
One class contains another
But child can exist independently
class Team {
users: User[];
}
Users exist without team.

Delete team → users still exist.

Backend example
Order → Products
Team → Employees
Playlist → Songs

Aggregation means has-a relationship but lifecycles are independent.

## Composition => (has-a, Strong ownership)

Child cannot exist without parent

```js
class UserService {
  private repo: UserRepository;
  private emailService: EmailService;

  constructor() {
    this.repo = new MongoUserRepo();
    this.emailService = new EmailService();
  }
}
```

If UserService dies → repo/emailService meaningless.

Backend real usage
Service → Repository
Service → Cache
🗣

Composition is preferred over inheritance for flexible and maintainable systems.

## Inheritance => (is-a)

Child extends parent

```js
class BaseService {
  log(msg: string) {}
}

class UserService extends BaseService {}
```

UserService is a BaseService

Problems
❌ tight coupling
❌ fragile
❌ hard to change base

# Use inheritance only when there’s true is-a relationship.

# Design Principles

For backend engineers, these are the real ones that matter:

1. SOLID
2. DRY
3. KISS
4. YAGNI
5. Separation of Concerns

SOLID (foundation)
S — Single Responsibility Principle (SRP)
✅ Meaning
One class = one job
❌ Bad
class UserService {
saveUser() {}
sendEmail() {}
generateReport() {}
}

Too many responsibilities.

✅ Good
class UserService {}
class EmailService {}
class ReportService {}

---

O — Open/Closed Principle (OCP)
✅ Meaning
Add new behavior without changing old code
Extend behavior via new classes instead of modifying existing logic.
❌ Bad
if(type === 'card') {}
else if(type === 'upi') {}

Every new payment → edit code.

✅ Good (Strategy)
interface Payment {
pay(): void;
}

class CardPayment implements Payment {}
class UpiPayment implements Payment {}

---

L — Liskov Substitution Principle (LSP)
✅ Meaning
Child should replace parent safely
Subclasses must not break parent behavior contracts.
❌ Bad
class Bird { fly() {} }
class Penguin extends Bird {} // can't fly

## Breaks expectation.

I — Interface Segregation Principle (ISP)
✅ Meaning
Small focused interfaces

❌ Bad
interface Worker {
code()
test()
deploy()
}

Too big.

✅ Good
interface Coder { code() }
interface Tester { test() }

---

D — Dependency Inversion Principle (DIP)
✅ Meaning
❌ Bad
this.repo = new MongoRepo()

Tight coupling.

✅ Good
constructor(repo: Repo) {}

Inject dependency.
Depend on abstraction, not concrete

---

2️⃣ DRY — Don’t Repeat Yourself
Avoid duplicate logic

Backend Examples
shared validation
common error handler
middleware reuse
shared utils

Extract common logic but only after repetition appears twice or more.

3️⃣ KISS — Keep It Simple, Stupid
dont do Overengineering
keep =>
simple service
clear logic
readable code

4️⃣ YAGNI — You Aren’t Gonna Need It
Don’t build for imaginary future
Implement when needed, not predicted.
❌ Bad
adding 10 strategies “just in case”
extra microservices

✅ Good
Build only what’s required now

5️⃣ Separation of Concerns (SoC)
Separation of concerns improves maintainability and testability.
Each layer handles ONE concern
Controller → HTTP
Service → Business logic
Repository → DB
Middleware → cross-cutting

❌ Bad
Controller doing DB + business logic

✅ Good
Each layer separate
