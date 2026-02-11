//implement promise.all
/**
"Promise.all takes an array of promises (or values) and returns a new promise that:
• resolves when all promises resolve,
• returns results in the same order,
• rejects immediately if any promise rejects."
 */
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError("Argument must be an array"));
    }

    const results = [];
    let completed = 0;

    if (promises.length === 0) {
      return resolve([]);
    }

    promises.forEach((p, index) => {
      Promise.resolve(p)
        .then(value => {
          results[index] = value;
          completed++;
      //keeps original order 
          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch(err => reject(err));     // fail fast
    });
  });
}

//========================================================================
//implement debounce(func, delay)
/*
✔ What debouncing does
Ensures a function runs only after it has stopped being called for N ms.
Used in: search bars, resize events, auto-save, API calls.

Key Points to Say in Interview
Every time the function is called → previous timer is cancelled
New timer starts → if no new call within delay, function executes
Uses closure to maintain timer
fn.apply(this, args) preserves context + arguments
*/
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);               
    // reset previous timer
    timer = setTimeout(() => {
      // preserve context + args
      fn.apply(this, args);            
    }, delay);
  };
}
//use 
const onType = debounce(() => console.log("API call"), 500);
//===========================================================================
//Implement throttle(func, delay)
/*
✔ What throttling does
Ensures a function runs at most once every N ms, even if called many times.
Used in: scrolling, drag events, window resize, logs.

Key Points to Say in Interview
Store timestamp of last execution
Only allow function to run when time difference ≥ delay
Throttle ensures regular spacing between calls
Uses closure to preserve lastCall
 */
function throttle(fn, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}
//use 
const onScroll = throttle(() => console.log("scroll event"), 1000);
//===========================================================================
/*
Implement Promise.race

Promise.race takes an iterable of promises and returns a promise that settles 
as soon as the first promise settles —
it resolves if the first settled promise resolves, and rejects if the first 
settled promise rejects.

Key points:
“first settled”, not “first resolved”
preserves native behavior
supports non-promise values

❓ Difference between Promise.race and Promise.any?
race → first settled (resolve OR reject)
any → first resolved (ignores rejections)
*/

function myPromiseRace(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError("Argument must be an array"));
    }

     promises.forEach(p => {
      Promise.resolve(p)
        .then(resolve)
        .catch(reject);
    });
  });
}
//==========================================================================
/**
 Implement retry(fn, retries)
retry executes an async function.
If it fails, it retries up to retries times.
It resolves on the first success or rejects after all retries fail.
 */
async function retry(fn, retries) {
  let lastError;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();          // try execution
    } catch (err) {
      lastError = err;

      if (attempt === retries) {
        throw lastError;          // fail after last attempt
      }
    }
  }
}


//==========================================================================
/**
 1️⃣ Sequential Execution of Promises
✔ Requirement
Start next task only after previous finishes
Preserve order
Stop on failure (unless told otherwise)
for...of + await → STRICT SEQUENTIAL
 */
async function runSequential(tasks) {
  const results = [];

  for (const task of tasks) {
    const result = await task();   // wait for previous to finish
    results.push(result);
  }

  return results;
}

/**
Parallel Execution of Promises
✔ Requirement
Start all tasks at once
Wait for all to complete
Preserve order of results
 */
async function runParallel(tasks) {
  const promises = tasks.map(task => task());  // start all
  return Promise.all(promises);
}
//=========================================================================
//flatten deep array
//deep clone 
//closure use Private state using closure Singleton via closure
//Promise.allSettled
//Promise.any
//Promise pool (limit concurrency)
//memoize
//concurrency limiter
//retry promise
