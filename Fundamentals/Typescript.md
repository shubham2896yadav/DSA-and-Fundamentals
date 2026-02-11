🚀 TypeScript Interview Roadmap

# ⭐ 1. TypeScript Fundamentals

## Why TypeScript vs JavaScript

"JavaScript is dynamically typed, so many bugs appear only at runtime. In backend systems that’s risky because a small type mistake can crash APIs or corrupt data. TypeScript adds static typing and catches these issues during compilation itself, which improves reliability and refactoring safety. That’s why we used TypeScript heavily in our NestJS microservices."
Simple intuition
JS → crash at runtime
TS → fail at build time

Real backend example
Without TS:
user.id.toUpperCase() // id is number → crash

With TS:
id: string
Compiler stops you.

## Static typing basics

"Static typing means types are known at compile time. So variables, function parameters, and return values have defined types. This helps IDE autocomplete, safer refactoring, and prevents accidental misuse of data structures."
Example
class CreateUserDto {
email: string;
password: string;
}
Prevents invalid API payload usage.

👉 "Is TypeScript strictly typed like Java?"
Answer:
"No, it’s gradually typed. We can choose how strict we want using tsconfig."

## Type inference

"TypeScript automatically infers types for most local variables, so we don’t have to annotate everything. It keeps the code clean while still being type safe."
const count = 10;
TS infers → number

When NOT to rely on inference (important senior point)

"For public APIs, service methods, and return types, we always use explicit types instead of inference to make contracts clear."

## Explicit typing

"For service boundaries like controllers, repositories, and external integrations, we use explicit typing to define clear contracts. It helps large teams understand what a function expects and returns without reading the implementation."

```js
async function getUser(id: string): Promise<User | null>
```

## Compilation flow (tsc → JS)

"TypeScript is not a runtime. It’s a transpiler. During build, tsc converts .ts files into plain JavaScript, stripping all types. Node or the browser only executes JavaScript."

## tsconfig basics

"tsconfig controls how strict and how the project compiles. In production systems, we always enable strict mode and noImplicitAny to maximize type safety."

## how to configure TS in Nest JS project

"In our NestJS microservices, we write all code in TypeScript inside the src folder. During development, we use ts-node or Nest CLI to run the app directly with hot reload. For production, we compile using tsc which outputs JavaScript into a dist folder, and Node runs the compiled files. We configure everything through tsconfig and package.json scripts."

Step 0 — Install prerequisites
npm install -g @nestjs/cli

Why?
👉 gives:
project scaffold
build commands
watch mode

🟢 Step 1 — Create project
nest new user-service

It auto-generates:

user-service/
├─ src/
├─ dist/
├─ package.json
├─ tsconfig.json
├─ tsconfig.build.json
├─ nest-cli.json

### 📁 tsconfig.json

👉 TypeScript rules
Controls:
strictness
compilation behavior
folder mapping

{
"compilerOptions": {
"module": "commonjs",
"target": "ES2020",
"outDir": "./dist",
"rootDir": "./src",
"strict": true,
"sourceMap": true,
"esModuleInterop": true,
"incremental": true
}
}
strict
👉 catches bugs early (null/undefined)

rootDir
👉 where TS files live

outDir
👉 compiled JS location

sourceMap
👉 debugging stack traces

incremental
👉 faster builds

### 📁 tsconfig.build.json

👉 build-specific config
Used only in production builds
Excludes tests

### How to run locally

Development mode (local)
You DON'T build manually during dev.
Instead:

```js
npm run start:dev

Inside package.json:

"start:dev": "nest start --watch"
```

What happens internally?
ts-node

- file watcher
- auto restart

Benefits:
no manual build
hot reload
faster development
"During development we use watch mode which runs ts-node internally, so we can execute TypeScript directly without compiling to disk."

### Production build

npm run build
which converts and do -->
src/_.ts → dist/_.js

Why needed?

Because:

ts-node slow ❌
higher memory ❌
not production safe ❌

Compiled JS:
faster startup
better performance

### Docker setup

FROM node:18-alpine AS builder
WORKDIR /app

COPY package\*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app

COPY package\*.json ./
RUN npm ci --only=production

COPY --from=builder /app/dist ./dist

CMD ["node", "dist/main.js"]

### "We build TypeScript during Docker build stage and ship only compiled JavaScript for lean containers."

=========================================================================================
⭐ 2. Primitive & Special Types

## string, number, boolean

“Primitive types enforce compile-time safety for basic values.”
let name: string = "Shubham"
let age: number = 28
let isActive: boolean = true

## null, undefined

      undefined → value assign nahi hui

      null → intentionally empty
      Used for representing absence of value safely

## void

      Function kuch return nahi karta
      Return value ignore karna ho
      Example
      function log(msg: string): void {
      console.log(msg)
      }

## any

      any ⚠️ (danger zone)
      Quick hack / legacy JS migration

      let data: any = "hello"
      data = 123   // allowed 😬
      “Avoid any because it removes compile-time safety.”

## unknown

Safe version of any
Type check ke baad use karna mandatory

```js
let data: unknown = getApiData()

if (typeof data === "string") {
console.log(data.toUpperCase())
}
any → direct use
unknown → check first
```

“unknown enforces type narrowing before usage, making it safer than any.”

## never

Function never returns
Errors / infinite loops / exhaustive checks
Real backend use

Error throwers, validation

Example
function throwError(msg: string): never {
throw new Error(msg)
}

Problem
type Status = "success" | "error"
Later someone adds:
"pending"
Bug aa sakta hai.

```js
function handle(status: Status) {
  switch(status) {
    case "success": return
    case "error": return
    default:
      const x: never = status
  }
}
If new type added → compile error 💥
```

“never helps ensure exhaustive handling and catches missing cases at compile time.”
⭐ 3. any vs unknown vs never (deep)

any removes type safety, unknown forces type checks before usage, and never represents values that never occur or functions that never return.

# ⭐ Functions Typing

Function ke inputs ka type define karna

## parameter types

function add(a: number, b: number) {
return a + b
}
“Parameter types ensure correct inputs at compile time.”

## return types

Function kya return karega
function getUser(): Promise<User>
“Return types improve predictability and avoid accidental returns.”

## optional params

Parameter optional ho sakta hai

? lagate hain

function greet(name?: string) {
return name ?? "Guest"
}

## default params

Default value set
function greet(name: string = "Guest") {
return name
}
Default param automatically optional ho jata hai

## rest params

Unlimited parameters
deleteUsers(...ids: string[])
“Used for variable number of arguments.”

# ⭐ Object Types

Object ka structure define karna

## object typing

let user: { name: string; age: number }
Object typing ensures predictable structure and prevents invalid properties.

## readonly properties

Value change nahi kar sakte

interface User {
readonly id: string
name: string
}

## index signatures

“Index signatures support dynamic key-value structures like maps.”

interface Errors {
[key: string]: string
}

{
email: "invalid",
password: "too short"
}

# Interface vs Type (VERY IMPORTANT)

Interfaces are ideal for defining object structures and support declaration merging and extension, while types are more flexible and support unions, intersections, and primitives. In backend code, I prefer interfaces for models/DTOs and types for advanced compositions.

## similarities

Object shape define karte hain
“Both interface and type define object structures and are mostly interchangeable.”
interface User {
name: string
age: number
}

type User = {
name: string
age: number
}

## differences

1.Declaration Merging (BIGGEST difference)

```js
interface User {
  name: string
}

interface User {
  age: number
}
Auto merge:
{ name: string; age: number }

type ❌ NOT allowed
type User = { name: string }
type User = { age: number } ❌ error
```

---

2.interface cant do unions but types can do it
interface ❌
Can't do union

type ✅
type Status = "success" | "error"
type ID = string | number
type Point = [number, number]
type supports
union
intersection
primitive aliases
tuples

3. Syntax difference
   interface
   interface User { }

type
type User = { }

## declaration merging

## extending interfaces

interface Person {
name: string
}

interface Employee extends Person {
salary: number
}

## intersections (type only)

Combine multiple types
type A = { name: string }
type B = { age: number }

type C = A & B
Result:

{ name: string; age: number }

## when to use which

✅ Use interface when:
objects
DTOs
classes
OOP style
extensible design
library augmentation

✅ Use type when:
union types
intersections
primitives alias
tuples

# Union & Intersection Types

## union (|)

Value can be one of many types
let id: string | number
Kyun chahiye?
Flexible inputs
example
type Status = "success" | "error" | "pending"

## intersection (&)

Multiple types combine karna
“Intersection types combine multiple types into one, requiring all properties.”
👉 AND relationship
type A = { name: string }
type B = { age: number }

type C = A & B

## ⭐⭐⭐ discriminated unions

Kya hai
Union + common "type" field
TS automatically narrow karta hai

```js
type Response =
  | { type: "success"; data: User }
  | { type: "error"; message: string }

function handle(res: Response) {
  if(res.type === "success") {
    console.log(res.data)
  } else {
    console.log(res.message)
  }
}
```

🔥 No casting needed
🔥 Auto type inference

# ⭐⭐. Type Narrowing (CRITICAL)

👉 Simple meaning:
Big type → smaller safe type
Example:

string | number → string only
unknown → User
User | Error → User

## typeof

Primitive types check karta hai
function print(id: string | number) {
if (typeof id === "string") {
id.toUpperCase() ✅
} else {
id.toFixed() ✅
}
}

## instanceof

Class instance check karta hai
if (err instanceof Error) {
console.log(err.message)
}
Real backend use
Error handling
Date
Custom classes

## in operator

Property exist karta hai ya nahi
type User = { name: string }
type Admin = { permissions: string[] }

function handle(x: User | Admin) {
if ("permissions" in x) {
x.permissions ✅
}
}
in operator narrows based on property existence.

## truthy checks

function greet(name?: string) {
if (name) {
console.log(name.toUpperCase())
}
}
Falsy values remove karta hai

# ⭐⭐ Generics (SUPER IMPORTANT)

Without generic ❌
function identity(value: any) {
return value
}

## generic functions

With generic ✅
function identity<T>(value: T): T {
return value
}
identity<string>("hi")
identity<number>(10)
“Generics make functions reusable while preserving type safety.”

## generic interfaces

Interface jo different types accept kare
Example
interface ApiResponse<T> {
data: T
success: boolean
}

Usage:

ApiResponse<User>
ApiResponse<Order>

## generic classes

Generic classes help create reusable service layers like repositories.
class Repository<T> {
private items: T[] = []

add(item: T) {
this.items.push(item)
}
}

# Arrays & Tuples

## typed arrays

Array jisme same type ke elements
Syntax
Way 1 (most common)
number[]

Way 2 (generic style)
Array<number>

let nums: number[] = [1,2,3]

## readonly arrays

Array modify nahi kar sakte
const names: readonly string[] = ["A", "B"]

names.push("C") ❌ error

## tuples

Fixed order + fixed types
👉 position matters

let p: [number, string] = [1, "Shubham"]
Tuples enforce fixed structure and order of elements.
| Feature | Array | Tuple |
| ------- | ---------- | --------------- |
| length | dynamic | fixed |
| types | same | mixed |
| order | no meaning | important |
| use | lists | structured data |

# ⭐⭐ Enums

Named constants ka group
enum Status {
Pending = "PENDING",
Running = "RUNNING",
Completed = "COMPLETED"
}

# ⭐⭐ Utility Types (VERY COMMON IN BACKEND)

## Partial

Saare properties → optional
Example
interface User {
name: string
email: string
}

type UpdateUser = Partial<User>

Result:

{
name?: string
email?: string
}

## Required

Example
type User = {
name?: string
email?: string
}

type StrictUser = Required<User>

Now:

name + email both required

## Readonly

All properties immutable

Example
type ReadonlyUser = Readonly<User>

❌

user.name = "new" // error

## Pick

Sirf selected fields choose karo

Example
type UserPreview = Pick<User, "name" | "email">

Result
{
name: string
email: string
}

## Omit

Kuch fields remove karo

Example
type SafeUser = Omit<User, "password">

## Record

Dynamic key-value object

Example
Record<string, number>

Same as:

{ [key: string]: number }

## Exclude

Remove from union

type A = "a" | "b" | "c"
type B = Exclude<A, "c">
// "a" | "b"

## Extract

Keep only selected

Extract<A, "a" | "b">

# ⭐. Type Assertions

Matlab:
👉 “Compiler ko bol rahe ho – mujhe pata hai ye kya type hai”
“Type assertions tell the compiler to treat a value as a specific type.”

## as keyword

value as Type
2 as int
👉 Simple meaning:
Manually type bata dena when TS can't infer

🔵 Assertion vs Casting (INTERVIEW TRAP)

🔥 very common question

## TypeScript assertion

Compile-time only
No runtime conversion
"123" as number ❌ still string

## Real casting (JS)

Actual conversion
Number("123") ✅

# ⭐⭐ Classes in TypeScript

Blueprint to create typed objects with behavior

```js
class User {
  name: string
  age: number

  constructor(name: string, age: number) {
    this.name = name
    this.age = age
  }

  greet(): string {
    return `Hi ${this.name}`
  }
}

Usage
const u = new User("Shubham", 28)
u.greet()


```

Real backend use
services
models
business logic classes

## constructor typing

Constructor ke parameters types define karna
class User {
constructor(name: string, age: number) {}
}
Real backend use

Dependency Injection

class UserService {
constructor(private repo: UserRepo) {}
}

## implements

Class must follow interface contract
Example
interface IUserService {
create(name: string): void
}

class UserService implements IUserService {
create(name: string) {}
}

If missing → TS error

## extends

Child class → parent se features inherit kare
Example
class BaseService {
log() {}
}

class UserService extends BaseService {}

Now:

userService.log()
“Extends enables inheritance and shared behavior across related classes.”

## access modifiers (public/private/protected)

public (default)

Accessible everywhere

public name: string

2️⃣ private

Class ke bahar access nahi

private password: string

3️⃣ protected

Class + child only

protected salary: number

Example
class User {
public name: string
private password: string
protected role: string
}

## readonly

Property set once → change nahi kar sakte
Example
class User {
readonly id: string

constructor(id: string) {
this.id = id
}
}

❌

user.id = "new" // error

## abstract classes

Base class jisko instantiate nahi kar sakte
abstract class BaseRepo {
abstract find(): void
}
class UserRepo extends BaseRepo {
find() {}
}

## static members

✅ Kya hai
Class ka member → object ka nahi
👉 object banane ki zarurat nahi
“Static members belong to the class itself and don’t require instantiation.”
class MathUtil {
static add(a: number, b: number) {
return a + b
}
}

Use:

MathUtil.add(2, 3)
Real backend use

🔥 VERY COMMON

constants
class Config {
static DB_URL = "mongodb://..."
}
Rule
static → className.method()
normal → obj.method()

# ⭐ Modules & Project Structure

## import/export

Ek file ka code → dusri file me use karna
export class User {}
import { User } from "./user"

## named exports

Multiple exports possible
Example
export const add = () => {}
export const sub = () => {}

Import:

import { add, sub } from "./math"

## default exports

Sirf 1 export allowed
Example
export default class UserService {}

Import:

import UserService from "./UserService"

## barrel files

Folder ka index.ts → sab exports combine
services/
UserService.ts
OrderService.ts
index.ts

# ⭐⭐ Async & Promise Typing

## Promise<T>

Promise jo future me T type return karega
Promise<User>
Promise<string>
Promise<number[]>

## async return types

👉 async function ALWAYS returns Promise
Example
❌ wrong
async function getUser(): User

✅ correct
async function getUser(): Promise<User>
==============================================================================================================
 