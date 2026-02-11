# Event Loop based question

```js
Question
console.log("start");

setTimeout(() => console.log("timeout"), 0);

Promise.resolve().then(() => console.log("promise"));

console.log("end");


Output
start
end
promise
timeout
=========================================================
Question 2 (microtask chaining)
console.log("A");

Promise.resolve()
  .then(() => console.log("B"))
  .then(() => console.log("C"));

console.log("D");

Output
A
D
B
C
=========================================================
✅ Q3
console.log("start");

Promise.resolve().then(() => console.log("p1"));
Promise.resolve().then(() => console.log("p2"));

setTimeout(() => console.log("t1"), 0);

console.log("end");
start
end
p1
p2
t1
=========================================================
✅ Q4
async function test() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}

console.log("C");

test();

console.log("D");
Output
C
A
D
B
Why

Sync:
C
test() runs → prints A
D
await makes B microtask
Microtask → B
=========================================================
✅ Q5
async function f() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}

Promise.resolve().then(() => console.log("3"));

f();

console.log("4");
Output
1
4
3
2

Why
Sync:
f() → 1
4

Microtasks queued:
3 first
then 2
=========================================================
Q6 (nested microtasks ⭐)
console.log("start");

Promise.resolve().then(() => {
  console.log("A");
  Promise.resolve().then(() => console.log("B"));
});

setTimeout(() => console.log("C"), 0);
Output
start
A
B
C

Why

Microtasks fully drain before macrotask.

A schedules B
B runs immediately (same microtask phase)
Then C
=========================================================
Q7 (finally)
Promise.resolve()
  .then(() => {
    console.log("A");
    throw "err";
  })
  .catch(() => console.log("B"))
  .finally(() => console.log("C"))
  .then(() => console.log("D"));

Output
A
B
C
D
=========================================================
✅ Q
process.nextTick(() => console.log("A"));

process.nextTick(() => {
  console.log("B");
  process.nextTick(() => console.log("C"));
});

console.log("D");
=========================================================
✅ Q
process.nextTick(() => console.log("A"));

process.nextTick(() => {
  console.log("B");
  process.nextTick(() => console.log("C"));
});

console.log("D");

D
A
B
C
Why

Sync → D
nextTick queue:
A
B → schedules C
then C
=========================================================
✅ Q
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
Output
Not guaranteed
=========================================================
✅ Q
const fs = require("fs");

fs.readFile(__filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
});
Output
immediate
timeout

Inside I/O phase:

Order becomes:
setImmediate > setTimeout
=========================================================
✅ Q
console.log("A");

setTimeout(() => console.log("B"), 0);

setImmediate(() => console.log("C"));

Promise.resolve().then(() => console.log("D"));

process.nextTick(() => console.log("E"));

console.log("F");

Output
A
F
E
D
C/B (depends)

=========================================================

# Promises

✅ Q1 — Basic chaining
Promise.resolve(5)
  .then(x => x * 2)
  .then(x => x + 1)
  .then(console.log);

  Output
11
=========================================================
✅ Q2 — return vs no return ⭐⭐⭐
Promise.resolve(5)
  .then(x => { x * 2 })   // no return
  .then(x => console.log(x));

Output
undefined
=========================================================
✅ Q3 — return Promise
Promise.resolve(5)
  .then(x => Promise.resolve(x * 2))
  .then(console.log);

Output
10

Why

Returned promise auto unwrapped
=========================================================
✅ Q4 — throw vs reject ⭐⭐⭐
Promise.resolve()
  .then(() => { throw "err" })
  .catch(e => console.log(e));

Output
err

Why

throw = reject
=========================================================
✅ Q5 — error skipping ⭐⭐⭐
Promise.resolve()
  .then(() => { throw "A" })
  .then(() => console.log("B"))
  .then(() => console.log("C"))
  .catch(e => console.log(e));

Output
A

Why

After throw → all .then skipped
=========================================================
✅ Q6 — catch recovery ⭐⭐⭐
Promise.resolve()
  .then(() => { throw "err" })
  .catch(() => 100)
  .then(x => console.log(x));

Output
100
Why

catch returns value → chain becomes resolved
=========================================================
Promise.resolve()
  .then(() => { throw "err" })
  .catch(() => { throw "newErr" })
  .then(() => console.log("A"))
  .catch(e => console.log(e));
Output
newErr
Why
catch rethrows → still rejected
=========================================================
✅ Q8 — multiple catch
Promise.reject("err")
  .catch(e => {
    console.log("A");
  })
  .catch(() => console.log("B"))
  .then(() => console.log("C"));

Output
A
C

Why

First catch handled → resolved
Second catch skipped
then runs
=========================================================
✅ Q9 — finally behavior ⭐⭐⭐
Promise.resolve(5)
  .finally(() => 100)
  .then(console.log);

Output
5

Why

finally DOES NOT change value

🔥 VERY common interview question

=========================================================
✅ Q10 — finally + throw
Promise.resolve(5)
  .finally(() => { throw "err" })
  .then(console.log)
  .catch(console.log);

Output
err

Why

finally throwing overrides
=========================================================
✅ Q11 — nested promises ⭐⭐
Promise.resolve(1)
  .then(x => {
    return Promise.resolve(x + 1);
  })
  .then(x => {
    return Promise.resolve(x + 1);
  })
  .then(console.log);

Output
3


Auto flattening.
=========================================================
✅ Q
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

output
  1: success
  Error:Operation failed
  Recovered

✅ ⭐ Question 1 — return vs throw
  asyncOperation(false)
  .then(res => {
    console.log('A:', res);
    throw new Error('fail here');
  })
  .then(() => console.log('B'))
  .catch(err => {
    console.log('C:', err.message);
    return 'fixed';
  })
  .then(res => console.log('D:', res));

  A:Success
  C:fail here
  D:fixed

  ⭐ Question 2 — catch recovery chain
asyncOperation(true)
  .catch(() => {
    console.log('A');
    return asyncOperation(false);
  })
  .then(res => {
    console.log('B:', res);
    throw 'oops';
  })
  .catch(err => console.log('C:', err));




  ⭐ Question 3 — finally behavior (tricky)
asyncOperation(false)
  .finally(() => {
    console.log('cleanup');
    return 'ignored';
  })
  .then(res => console.log('A:', res));



  ⭐ Question 4 — finally throwing (dangerous)
asyncOperation(false)
  .finally(() => {
    console.log('cleanup');
    throw new Error('boom');
  })
  .then(res => console.log('A:', res))
  .catch(err => console.log('B:', err.message));



  ⭐ Question 5 — nested promise + recovery ⭐⭐
asyncOperation(false)
  .then(() => {
    return asyncOperation(true)
      .catch(() => 'inner recovered');
  })
  .then(res => console.log('A:', res))
  .catch(() => console.log('B'));
=========================================================
# Async/Await deep zone

✅ Q1
async function f() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}

console.log("C");
f();
console.log("D");

Output
C
A
D
B
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q

=========================================================
✅ Q=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
=========================================================
✅ Q
```
