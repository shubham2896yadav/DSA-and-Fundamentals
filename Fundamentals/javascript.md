# Execution Context

Everything in JS happens inside the execution context. Imagine a sealed-off container inside which JS runs. It is an abstract concept that hold info about the env. within the current code is being executed.t has 2 components

Memory component has all the variables and functions in key value pairs. It is also called Variable environment.

Code component is the place where code is executed one line at a time. It is also called the Thread of Execution.

JS is a synchronous, single-threaded language
Synchronous:- In a specific synchronous order.
Single-threaded:- One command at a time.

---

# How JS is executed & Call Stack

When a JS program is ran, a global execution context is created.

The execution context is created in two phases.

- Memory creation phase - JS will allocate memory to variables and functions.
- Code execution phase

```js
var n = 2;
function square(num) {
  var ans = num * num;
  return ans;
}
var square2 = square(n);
var square4 = square(4);
```

The very first thing which JS does is memory creation phase, so it goes to line one of above code snippet, and allocates a memory space for variable 'n' and then goes to line two, and allocates a memory space for function 'square'. When allocating memory for n it stores 'undefined', a special value for 'n'. For 'square', it stores the whole code of the function inside its memory space. Then, as square2 and square4 are variables as well, it allocates memory and stores 'undefined' for them, and this is the end of first phase i.e. memory creation phase.

Now, in 2nd phase i.e. code execution phase, it starts going through the whole code line by line. As it encounters var n = 2, it assigns 2 to 'n'. Until now, the value of 'n' was undefined. For function, there is nothing to execute. As these lines were already dealt with in memory creation phase.

Coming to line 6 i.e. var square2 = square(n), here functions are a bit different than any other language. A new execution context is created altogether. Again in this new execution context, in memory creation phase, we allocate memory to num and ans the two variables. And undefined is placed in them. Now, in code execution phase of this execution context, first 2 is assigned to num. Then var ans = num \* num will store 4 in ans. After that, return ans returns the control of program back to where this function was invoked from.

When return keyword is encountered, It returns the control to the called line and also the function execution context is deleted. Same thing will be repeated for square4 and then after that is finished, the global execution context will be destroyed.

Javascript manages code execution context creation and deletion with the the help of Call Stack.

Call Stack is a mechanism to keep track of its place in script that calls multiple function.

## Call Stack maintains the order of execution of execution contexts. It is also known as Program Stack, Control Stack, Runtime stack, Machine Stack, Execution context stack.

---

# Hoisting in JavaScript (variables & functions)

Hoisting = JavaScript’s memory allocation phase before code execution

JS runs in two phases:
Phase What happens
1️⃣ Memory Creation Phase :Memory allocated for variables & functions
2️⃣ Execution Phase :Line-by-line execution

During Memory Creation Phase, JS scans your code and:
• Creates entries in memory
• But DOES NOT assign values yet

## That pre-loading is called Hoisting.

so even before code execution, memory is created so in case of variable, it will be initialized as undefined while in case of function the whole function code is placed in the memory

console.log(a); // undefined
a = 10;
So output = undefined
var is hoisted WITH default value undefined
but,

console.log(b);
let b = 20;
Execution tries to access before initialization → 💥 ReferenceError

## Function Hoisting

sayHi();
function sayHi() {
console.log("Hello");
}
So output = "Hello"

## Function Expression (Not Hoisted)

sayHello();

var sayHello = function() {
console.log("Hi");
}
Memory:
| sayHello | undefined |
So output = TypeError: sayHello is not a function

## Class Hoisting (Sneaky)

const obj = new Car();
class Car {}

Classes are hoisted BUT:
• They stay in TDZ
• So access before definition → ReferenceError

| Type                 | Hoisted?              | Usable before declaration |
| -------------------- | --------------------- | ------------------------- |
| var                  | Yes                   | Yes (undefined)           |
| let                  | Yes                   | ❌ No (TDZ)               |
| const                | Yes                   | ❌ No (TDZ)               |
| function declaration | Yes                   | Yes                       |
| function expression  | var → undefined       | ❌ No                     |
| arrow function       | same as var/let rules | ❌ No                     |
| class                | Yes                   | ❌ No                     |

# undefined vs not defined in JavaScript

Term Meaning
undefined - Variable exists in memory but has no value yet
not defined - Variable does not exist in memory at all

var a;
console.log(a);
its undefined
but lets say
console.log(b);
its ReferenceError: b is not defined

# let / const and Temporal Dead Zone (TDZ)

let a;
During memory phase:<uninitialized>
They exist — but cannot be accessed yet.
This uninitialized time window is called:

## Temporal Dead Zone (TDZ)

TDZ = The time between hoisting and actual initialization where accessing the variable is illegal.
let and const are hoisted but remain in Temporal Dead Zone until initialized, and accessing them before initialization throws a ReferenceError to prevent unsafe undefined behavior.

## var vs let vs const

| Feature                     | var                              | let               | const             |
| --------------------------- | -------------------------------- | ----------------- | ----------------- |
| Scope                       | Function/global                  | Block             | Block             |
| Hoisted                     | Yes → initialized to `undefined` | Yes → TDZ         | Yes → TDZ         |
| Access before declaration   | `undefined`                      | ❌ ReferenceError | ❌ ReferenceError |
| Re-declaration              | Allowed                          | ❌ Not allowed    | ❌ Not allowed    |
| Re-assignment               | Allowed                          | Allowed           | ❌ Not allowed    |
| Must initialize immediately | ❌ No                            | ❌ No             | ✅ Yes            |
| Global object binding       | Attaches to `window`             | Does NOT          | Does NOT          |
| Loop binding                | One shared binding               | New per iteration | New per iteration |

# Block Scope & Shadowing in JS

What is a Block?

Block aka compound statement is used to group JS statements together into 1 group. We group them within {...}

{
var a = 10;
let b = 20;
const c = 30;
Here let and const are hoisted in Block scope,
While, var is hoisted in Global scope.
}

## Block Scope and its accessibility example

{
var a = 10;
let b = 20;
const c = 30;
}
console.log(a); // 10
console.log(b); // Uncaught ReferenceError: b is not defined
Reason?
In the BLOCK SCOPE; we get b and c inside it initialized as undefined as a part of hoisting (in a seperate memory space called block)

While, a is stored inside a GLOBAL scope.
Thus we say, let and const are BLOCK SCOPED. They are stored in a separate mem space which is reserved for this block. Also, they can't be accessed outside this block. But var a can be accessed anywhere as it is in global scope. Thus, we can't access them outside the Block.

## What is Shadowing?

var a = 100;
{
var a = 10; // same name as global var
let b = 20;
const c = 30;
console.log(a); // 10
console.log(b); // 20
console.log(c); // 30
}
console.log(a); // 10, instead of the 100 we were expecting. So block "a" modified val of global "a" as well. In console, only b and c are in block space. a initially is in global space(a = 100), and when a = 10 line is run, a is not created in block space, but replaces 100 with 10 in global space itself.
So, If one has same named variable outside the block, the variable inside the block shadows the outside variable. This happens only for var.

Let's observe the behaviour in case of let and const and understand it's reason.

let b = 100;
{
var a = 10;
let b = 20;
const c = 30;
console.log(b); // 20
}
console.log(b); // 100, Both b's are in separate spaces (one in Block(20) and one in Script(another arbitrary mem space)(100)). Same is also true for _const_ declarations.

## Legal vs Illegal Shadowing

| Case              | Allowed?     |
| ----------------- | ------------ |
| var shadowing var | ✅           |
| let shadowing let | ✅           |
| let shadowing var | ✅           |
| var shadowing let | ❌ (Illegal) |

1️⃣ var shadowing var ✅ (Allowed)
var x = 10;
function test() {
var x = 20; // shadows outer var
console.log(x);
}
test(); // 20
console.log(x); // 10
✔ Separate function scopes → safe.

---

2️⃣ let shadowing let ✅ (Allowed)
let y = 100;
{
let y = 50; // block shadowing
console.log(y);
}

console.log(y);
Output:
50
100
✔ Separate block environments → safe.

---

3️⃣ let shadowing var ✅ (Allowed)
var z = 30;
{
let z = 5; // let shadows var (block only)
console.log(z);
}
console.log(z);
Output:
5
30
✔ let is block-scoped, doesn't leak — safe.

---

4️⃣ var shadowing let ❌ (Illegal)
let a = 10;

{
var a = 20; // ❌ SyntaxError
}
Error:
SyntaxError: Identifier 'a' has already been declared

---

# Closure in JS

Function bundled along with it's lexical scope is closure.
JavaScript has a lexcial scope environment. If a function needs to access a variable, it first goes to its local memory. When it does not find it there, it goes to the memory of its lexical parent. See Below code, Over here function y along with its lexical scope i.e. (function x) would be called a closure.

```js
function x() {
  var a = 7;
  function y() {
    console.log(a);
  }
  return y;
}
var z = x();
console.log(z); // value of z is entire code of function y.
```

In above code, When y is returned, not only is the function returned but the entire closure (fun y + its lexical scope) is returned and put inside z. So when z is used somewhere else in program, it still remembers var a inside x().

## _A closure is a function that has access to its outer function scope even after the function has returned. Meaning, A closure can remember and access variables and arguments reference of its outer function even after the function has returned._

Advantages of Closure:
Module Design Pattern,Currying,memoization,data hiding and encapsulation

Disadvantages of Closure:
Over consumption of memory
Memory Leak
Freeze browser

## setTimeout + Closures Interview Question

Q: Print 1 after 1 sec, 2 after 2 sec till 5 : Tricky interview question

```js
function x() {
  for (var i = 1; i <= 5; i++) {
    setTimeout(function () {
      console.log(i);
    }, i * 1000);
  }
  console.log("Namaste Javascript");
}
x();
output explanation
Namaste Javascript
6
6
6
6
6
```

var i is function scoped, so:
Only ONE memory location is created for i.
Now when loop finishes and i becomes 6.
Each setTimeout callback closes over the SAME i memory.

So all 5 callbacks hold a reference to:
i ───────────────► 6

Why delay doesn’t matter

The delay only controls WHEN they run,
NOT which value they capture.

```js
function x() {
  for (let i = 1; i <= 5; i++) {
    setTimeout(function () {
      console.log(i);
    }, i * 1000);
  }
  console.log("Namaste Javascript");
}
x();
```

output
Namaste Javascript
1
2
3
4
5

Because let creates new binding per iteration.

Fix using IIFE (Immediately Invoked Function Expression)
Why this works
Each iteration:
• i is passed into x
• x becomes a new local variable
• The callback closes over x, not i

```js
for (var i = 1; i <= 5; i++) {
  (function (x) {
    setTimeout(function () {
      console.log(x);
    }, x * 1000);
  })(i);
}
```

---

# Function In JS

## 1️⃣ Function Statement (Function Declaration)

add(2,3);
function add(a, b) {
return a + b;
}

• Hoisted with full body,Lives in memory before execution
• Can be called before definition
• Has its own this, arguments, prototype

## 2️⃣ Function Expression

const add = function(a, b) {
return a + b;
};

• Stored in variable
• Treated as a value
• Not hoisted with body
• Can be anonymous or named
will give ReferenceError: Cannot access 'add' before initialization

## 3️⃣ Anonymous Function

setTimeout(function () {
console.log("Hi");
}, 1000);

• No name
• Cannot be called directly
• Used as callbacks ,Exists only as value

## 4️⃣ Named Function Expression

const factorial = function fact(n) {
if (n === 0) return 1;
return n \* fact(n - 1);
};

• fact only exists inside function (recursion)
• Useful for recursion
• Avoids polluting outer scope

## 5️⃣ Arrow Function (ES6)

Introduced in ES6 to fix this bugs and make functions lighter.
const add = (a, b) => a + b;

| Feature                    | Normal Function             | Arrow Function             |
| -------------------------- | --------------------------- | -------------------------- |
| Own `this`                 | ✅ Yes                      | ❌ No                      |
| `this` binding             | Dynamic (depends on caller) | Lexical (from outer scope) |
| `arguments` object         | ✅                          | ❌                         |
| Can be constructor (`new`) | ✅                          | ❌                         |
| `prototype`                | Yes                         | ❌                         |
| Hoisting                   | Yes (if declared)           | No                         |
| Best use                   | Methods, constructors       | Callbacks, closures        |

```js
const user = {
  name: "Shubham",
  greet: function() {
    console.log(this.name);
  }
};

user.greet(); // Shubham
-------------------------------------------
const user = {
  name: "Shubham",
  greet: () => {
    console.log(this.name);
  }
};

user.greet(); // undefined ❌
```

Arrow takes this from outer scope (global), NOT object.
Arrow functions do not have their own this, arguments, or prototype; they lexically bind this from their outer scope and cannot be used as constructors.

## 6️⃣ IIFE (Immediately Invoked Function Expression)

(function () {
console.log("Runs immediately");
})();

• Creates private scope
• Avoids global pollution
• Used in old libraries

## 7️⃣ Pure Function

function add(a, b) {
return a + b;
}

Rules:
• Same input → same output
• No side effects
• Does not mutate outside state

## 8️⃣ Higher Order Function

A function that accepts or returns another function.

function calculator(op) {
return function(a,b){
return op(a,b);
}
}

Examples:
map, filter, reduce, setTimeout

## 9️⃣ Callback Function

A callback function is a function that is passed into another function and is called later by that function.

```js
function greet(name, cb) {
  console.log("Hello " + name);
  cb(); // calling back
}

greet("Shubham", function () {
  console.log("Welcome!");
});
```

Why callbacks exist

JS is:

• Single threaded
• Non-blocking
• Async by nature

So long tasks are handled via callbacks.

# map(), filter(), reduce()

They are Higher Order Functions on arrays.
They never modify original array (pure functional style).

map() → It is basically used to transform a array. The map() method creates a new array with the results of calling a function for every array element.

const nums = [1,2,3,4];
const squares = nums.map(n => n \* n);
output: [1,4,9,16]

filter() → Filter function is basically used to filter the value inside an array. The arr.filter() method is used to create a new array from a given array consisting of only those elements from the given array which satisfy a condition set by the argument method.

const nums = [1,2,3,4,5];
const evens = nums.filter(n => n % 2 === 0);
// [2,4]

reduce() → Combine / Accumulate
It is a function which take all the values of array and gives a single output of it. It reduces the array to give a single output.
const nums = [1,2,3,4];
const sum = nums.reduce((acc, n) => acc + n, 0);
// 10

================================================================================================

# This keyword | Call Apply and Bind | new /explicit/implicit and default binding |

this is just a hidden parameter that JS automatically passes to functions.
It represents:
“The object that is currently using this function.”

## Why this exists

Without this:
function greet(user) {
console.log(user.name);
}
Every call must pass object manually.

## With this:

const user = {
name: "Shubham",
greet: function() {
console.log(this.name);
}
};
user.greet();
So this lets a function know who is calling me.
How JS decides this

JS waits until function is CALLED.
Then it checks:
“Who is to the LEFT of the dot?”
user.greet(); // user is to the left → this = user

## The 4 Bindings (Priority Order)

| Priority | Binding Type     | Meaning              |
| -------- | ---------------- | -------------------- |
| 1️⃣       | new binding      | Called using `new`   |
| 2️⃣       | Explicit binding | call / apply / bind  |
| 3️⃣       | Implicit binding | Object before dot    |
| 4️⃣       | Default binding  | Normal function call |

## Why call/apply/bind exist

1️⃣ Default Binding
Definition
When a function is called normally without any owner object, this uses default binding.

Example
function show() {
console.log(this);
}
show();
Output:
Non-strict → window
Strict → undefined

2️⃣ Implicit Binding
Definition
When a function is called using an object before the dot, this is automatically bound to that object.

Example
const user = {
name: "Shubham",
greet() {
console.log(this.name);
}
};
user.greet();

Output:
Shubham

3️⃣ Explicit Binding
Definition
When we manually force what this should be using call, apply, or bind.

Example
function greet(city) {
console.log(this.name + " from " + city);
}

const user = { name: "Shubham" };
greet.call(user, "Indore");
Output:
Shubham from Indore

4️⃣ new Binding
Definition
When a function is called with new, this becomes the newly created object.

Example
function Person(name) {
this.name = name;
}
const p = new Person("Shubham");
console.log(p.name);
Output:
Shubham

## call apply and bind

These 3 exist ONLY for one purpose:
To manually control what this should be.

call()
Calls a function immediately with a forced this and arguments passed one-by-one.
Example
function greet(city, country) {
console.log(this.name + " from " + city + ", " + country);
}

const user = { name: "Shubham" };
greet.call(user, "Indore", "India");

apply()
Same as call but arguments are passed as an array.
Example
greet.apply(user, ["Indore", "India"]);

bind()
Does NOT execute the function.
Returns a new function permanently bound to that this.
Example
const boundGreet = greet.bind(user);
boundGreet("Indore", "India");

## this with arrow function and normal function

✅ Normal function
👉 this is decided at call time
“Who called me?” → that is this

Behavior
dynamic this
depends on caller
can change using bind/call/apply
has own this

```js
const obj = {
  name: "Shubham",
  say: function () {
    console.log(this.name);
  }
};

obj.say(); // Shubham
const fn = obj.say;
fn();
Output: undefined
Why?
👉 caller = global
👉 this = window/global

```

✅ Arrow function
👉 this is decided at creation time (lexical)
“Where was I created?” → that scope’s this

Don't own this
borrows from outer scope
cannot change using bind/call/apply

```js
const obj = {
  name: "Shubham",
  say: () => {
    console.log(this.name);
  }
};

obj.say();
Output:
undefined
Why?
👉 arrow doesn't use obj
👉 takes this from outer (global)
```

### interview scenarios

⭐ Case 1 (inner callback)

```js
const obj = {
  name: "Shubham",
  say: function () {
    setTimeout(function () {
      console.log(this.name);
    }, 0);
  }
};

Output?
undefined

Why?
normal function inside setTimeout
called by timer → global this

Fix using arrow
setTimeout(() => {
  console.log(this.name);
});

Output:
Shubham
Why?
👉 arrow captures outer this (= obj)

Case 2 (bind test — favourite interview question)
const arrow = () => console.log(this);
arrow.bind({x: 1})();
Output?
👉 still global

Why?
👉 arrow ignores bind

Normal:
function normal() {
  console.log(this);
}

normal.bind({x: 1})();

Output:
👉 {x: 1}

```

Backend Interview Rule of Thumb
Use normal when:

✅ object methods
✅ class methods
✅ need dynamic this
✅ constructors

Use arrow when:
✅ callbacks
✅ promises
✅ setTimeout
✅ functional helpers (map/filter)
✅ avoid this confusion
==================================================================================

# Prtototype and Inheritance related topics

## Step 1 — What exactly is **proto**?

Simple definition
👉 **proto** = parent link of an object
It tells:
“If I don’t have something, ask my parent”

## Step 2 — Why do we need this?

Because JS does property lookup using delegation.
const obj = {};
obj.toString();

But wait…

👉 obj does NOT have toString
So how did it work?
Because:
obj
↓
Object.prototype (has toString)
JS goes to parent using **proto**.

## Step 3 — How lookup ACTUALLY works (most important)

Rule:

JS searches current object → if not found → go to **proto** → repeat

Visual
obj.a

Step 1 → check obj
Step 2 → check obj.**proto**
Step 3 → check parent.**proto**
Step 4 → until null

## Step 4 — Prototype Chain (actual meaning)

Prototype chain simply means:
👉 chain of proto links
Nothing fancy.

❓ What is proto?

Say:
proto is the internal reference every object has to its parent object, used for inheritance and property lookup.

❓ What is prototype chain?

Say:
It’s the chain formed by following proto links until null, which JavaScript uses to resolve properties.

❓ Why null at end?

Say:
To mark the end of lookup and prevent infinite traversal.

Same thing drawn visually
OBJECT
obj → Object.prototype → null

ARRAY
arr → Array.prototype → Object.prototype → null

FUNCTION
foo → Function.prototype → Object.prototype → null

### prototype vs proto

👉 prototype → lives on FUNCTIONS
👉 **proto** → lives on OBJECTS

```js
function Person() {}
const p = new Person();

Person (function)
   has → Person.prototype

p (object)
   has → p.__proto__

AND JS connects them:
p.__proto__ === Person.prototype   ✅
```

prototype is used to define shared methods for instances, while proto is the actual parent reference used for lookup.

### Property Shadowing

Now since lookup goes bottom → up, this becomes obvious.

Definition
👉 If child has same property, parent is ignored.
const parent = { x: 10 };
const child = Object.create(parent);
child.x = 20;
console.log(child.x);
Output:

20
So:
❌ overwrite
✅ shadow

### Interview trap

delete child.x;
console.log(child.x);

Output:
10
Because now it climbs to parent.

### Object.create()

This is just manual control of proto.
Simple meaning
👉 “Create object whose parent is this”

Example:

const parent = {
greet() {
console.log("hello");
}
};
const child = Object.create(parent);
child.greet();
Output:
hello

### Function Constructor vs ES6 Class

👉 class is just syntactic sugar over prototype-based inheritance

```js
Function Constructor (old style)
function Person(name) {
  this.name = name;
}

Person.prototype.sayHi = function () {
  console.log("Hi " + this.name);
};

const p = new Person("Shubham");
p.sayHi();
----------------------
Memory view
p
 ↓
Person.prototype (sayHi)
 ↓
Object.prototype
 ↓
null
------------------
Same thing using Class
class Person {
  constructor(name) {
    this.name = name;
  }

  sayHi() {
    console.log("Hi " + this.name);
  }
}
❓ Where are class methods stored?

Correct:
👉 Person.prototype

ES6 Inheritance (extends)

class Animal {
  speak() {
    console.log("sound");
  }
}

class Dog extends Animal {
  bark() {
    console.log("woof");
  }
}

const d = new Dog();
------------------------
Chain becomes
d
 ↓
Dog.prototype
 ↓
Animal.prototype
 ↓
Object.prototype
 ↓
null
------------------------
```

### concept of Super ()

In child class, this does NOT exist until parent constructor runs

So:
super() → creates this
Without it → this is undefined → crash

```js
Parent;
class Animal {
  constructor() {
    this.type = "animal";
  }
}
class Dog extends Animal {
  constructor() {
    console.log(this); // ❌ crash
  }
}
```

With super()

1. call parent constructor
2. parent creates this
3. this returned to child
4. child can now use this
   Here:
   👉 constructor creates + initializes this
   ✅ With super()
   Dog constructor
   ↓
   super()
   ↓
   Animal constructor
   ↓
   this created ✅
   ↓
   back to Dog
   ↓
   safe to use this

class Dog extends Animal {
constructor() {
super(); // creates this
this.name = "rocky";
}
}
Note : super is needed only with extends as parent is responsible to create this in normal functional way its not needed

❓ Why super() must be called first?

Say:

In derived classes, this is initialized by the parent constructor. So super() must run first to create this before the child can access it.

================================================================================================

# Copying Refence and Immutability

## Reference vs Value

👉 Primitives copy value, objects copy reference (address)
🔹 Value (primitives)
let a = 10;
let b = a;

b = 20;
console.log(a); // 10

Why?
Copied directly.

🔹 Reference (objects)
let obj1 = { x: 10 };
let obj2 = obj1;

obj2.x = 20;
console.log(obj1.x); // 20 😱

## Shallow vs Deep Copy

🔹 Shallow copy
👉 copy only first level
👉 nested objects still shared the same refrence
example

```js
const user = {
  name: "Shubham",
  address: { city: "Indore" }
};

const copy = { ...user };

copy.name= "sam altman";
copy.address.city = "mhow";
console.log(user)
console.log(copy.name)
console.log(copy.address.city)

outputs:
{ name: 'Shubham', address: { city: 'mhow' } }
Sam altman
mhow
means : ki first level tak to fine he but nested level me ye mutate kr deta he original ko bhi kuki same refrence point hota he
```

✅ Deep Copy — "poora copy"
Meaning
👉 sab kuch new
👉 no shared reference

```js
const user = {
  name: "Shubham",
  address: { city: "Indore" }
};
const copy = structuredClone(user);
copy.name= "Sam altman"
copy.address.city = "mhow"
console.log(user)
console.log(copy.name)
console.log(copy.address.city)
output:
{ name: 'Shubham', address: { city: 'Indore' } }
Sam altman
mhow

menas : actual sab new copy he kuch bhi mutate nhi kia he actual wale ko
```

### ✅ Spread & Object.assign

Both are:
⭐ SHALLOW COPY ONLY

### ✅ 4️⃣ JSON.parse(JSON.stringify())

Old school deep clone trick.
Example
const deep = JSON.parse(JSON.stringify(obj));
Works for:
✅ simple objects

BUT major problems ⚠️

Breaks:

❌ functions
❌ Date
❌ Map/Set
❌ undefined
❌ circular refs

### ✅ 5️⃣ structuredClone() (modern solution)

⭐ BEST built-in way
const deep = structuredClone(obj);

Supports:

✅ nested objects
✅ arrays
✅ Date
✅ Map
✅ Set
✅ circular refs
✅ typed arrays
Much better than JSON.

================================================================================================

# Error propogations in Promises

## Golden Rules (burn these first)

Before solving ANY question, remember only 4 rules:

✅ Rule 1

Each .then() returns a new promise

✅ Rule 2

If you return value
→ next .then() gets it

✅ Rule 3

If you throw or reject
→ skip ALL .then()
→ jump to nearest .catch()

✅ Rule 4

If .catch() returns something
→ chain becomes SUCCESS again

That’s it. Bas.
example

```js
function asyncOperation(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Operation failed'));
      } else {
        resolve('Success');
      }
    }, 100);
  });
}

// Evaluate this code
asyncOperation(false)
  .then(result => {
    console.log('1:', result);// 1: success
    return asyncOperation(true);
  })
  .then(result => {
    console.log('2:', result);// 2 success
    return asyncOperation(false);
  })
  .catch(error => {
    console.log('Error:', error.message);
    return 'Recovered';
  })
  .then(result => {
    console.log('3:', result);
  });

  OutPut :
  1: Success
     Operation failed
  3: Recovered
```

asyncOperation(false)
↓ success
then #1
↓ return asyncOperation(true)
↓ reject
❌ then #2 skipped
↓
catch
↓ return "Recovered"
then #3

🔥 How to solve ANY tricky promise output question

Use this exact approach:
Step 1
Check each block:
resolved or rejected?

Step 2
If rejected:
skip thens → jump catch

Step 3
If catch returns value:
chain becomes success again

### 👉 If you don’t return a promise, chain doesn’t wait or catch it

```js
Promise.resolve()
  .then(() => {
    Promise.reject("error");
  })
  .catch((err) => console.log(err))
  .then(() => console.log("done"));
```

# output : done

Promise = future value
async/await = syntactic sugar over Promise

async/await == Promise + cleaner syntax
But…

⚠️ Error behavior FEELS different
(because try/catch vs .catch())

That’s where confusion starts.

### 👉 Throw inside .then() = rejection

```js
Promise.resolve(10)
  .then(x => {
    throw "error";
  })
  .catch(e => console.log(e));

Output:
error
throw === reject()
🔥 Golden rule:
throw automatically converts to rejected promise
```

### 👉 Errors bubble down until .catch()

```js
Promise.resolve()
  .then(() => {
    throw "A";
  })
  .then(() => console.log("B"))
  .then(() => console.log("C"))
  .catch((e) => console.log("caught", e));
```

Output:
caught A

Why?
After throw:
chain becomes rejected
So:
next .then() skipped
jumps to .catch()

### 👉 .catch() RECOVERS chain

```js
Promise.resolve()
  .then(() => {
    throw "err";
  })
  .catch(() => 100)
  .then((x) => console.log(x));
```

Output:
100
Because:
.catch returns resolved value
So chain continues.
🔥 Rule:
catch returns resolved unless you throw again

### 👉 return vs throw inside catch

.catch(() => 100) // resolved
.catch(() => { throw 100 }) // rejected
BIG difference.
======================================================================================

# Async/Await Mental Model

Now convert same thing.
Remember:

## 👉 async function ALWAYS returns Promise

async function f() {
return 10;
}
is same as:
Promise.resolve(10)

## 👉 throw inside async == reject

async function f() {
throw "err";
}
f().catch(console.log);

Output:
err
Same as Promise reject.

## 👉 await unwraps promise

let x = await Promise.resolve(10);
Means:
x = 10

But:
await Promise.reject("err");
Means:
throw "err"

🔥 KEY:
await rejection behaves like throw

## Error Handling Difference

Promises style
doSomething()
.then()
.catch()

Async/await style
try {
await doSomething()
} catch(e) {}

👉 Same behavior
👉 Just syntax different

## Why .finally() exists?

Think:
👉 cleanup logic
Not transformation logic.
Real world analogy
Like:

try {
work
} finally {
cleanup
}
Typical use cases : Close DB connection , release lock

✅ Rule 1 — finally always executes
Promise.resolve(1).finally(() => console.log("A"))
Promise.reject(1).finally(() => console.log("A"))

Both print A

✅ Rule 2 — finally gets NO value
Unlike .then or .catch
.finally(x => console.log(x))
x is always undefined

Because finally does not receive value/reason

✅ Rule 3 — finally does NOT change result

This confuses everyone.

Promise.resolve(5)
.finally(() => 100)
.then(console.log)
Output:
5
NOT 100
Because return is ignored

✅ Rule 4 — throw inside finally overrides everything ⭐⭐⭐
Promise.resolve(5)
.finally(() => { throw "err" })
.catch(console.log)

Output:

err

finally throw = new rejection

✅ Rule 5 — returning rejected promise also overrides
.finally(() => Promise.reject("err"))

# Same as throw

# ES6 Concepts

1️⃣ Destructuring
What it is
Extract values from object/array easily.
const user = { id: 1, name: "Shubham" };
const { id, name } = user;
console.log(name)

## Rest / Spread

Very heavily used in real code.

Copy array
const b = [...a];

Merge objects
{ ...user, role: "admin" }

Function call
fn(...args)

function sum(...nums) {}

const { id, ...rest } = user;

### Interview line

Spread expands, Rest collects.

### Optional Chaining (?.)

user?.address?.city

### Nullish Coalescing (??)

0 ?? 10 → 0
"" ?? "hi" → ""
null ?? 10 → 10
undefined ?? 10 → 10

# Use ?? when 0/false/"" are valid values.
