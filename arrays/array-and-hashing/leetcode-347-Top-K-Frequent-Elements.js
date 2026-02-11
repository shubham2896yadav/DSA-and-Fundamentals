//https://leetcode.com/problems/top-k-frequent-elements/
/*🎯 Problem Recap

Given:
nums = [1,1,1,2,2,3], k = 2
Return 2 most frequent elements → [1,2]
*/
//brute force approach
function topKFrequent(nums, k) {
  // 1. Build frequency map: number -> count
  const freq = new Map();

  for (const num of nums) {
    freq.set(num, (freq.get(num) || 0) + 1);
  }
  // 2. Take all unique numbers
  const uniqueNums = Array.from(freq.keys());
   //[1,2,3]
  // 3. Sort them by frequency in descending order
  uniqueNums.sort((a, b) => freq.get(b) - freq.get(a));

  // 4. Return first k elements
  return uniqueNums.slice(0, k);
}
//⏱ Time: O(n log n) (sorting)
//📦 Space: O(n)

/*
⭐ WHY BUCKET SORT IS OPTIMAL?
Because:
Maximum frequency of any number only n ho sakta hai

So hum ek array (bucket) bana sakte hain jisme index = frequency
Example:
If a number 3 times aata hai → bucket[3] = [that number]
💡 STEP 1: COUNT FREQUENCIES (using hashmap)
Let’s take nums:

[1, 1, 1, 2, 2, 3]
Frequency map:

1 → 3 times  
2 → 2 times  
3 → 1 time

💡 STEP 2: CREATE BUCKET ARRAY (size = n+1)

n = 6 → so bucket size = 7
Indices 0 → 6

bucket[0] = []
bucket[1] = []
bucket[2] = []
bucket[3] = []
bucket[4] = []
bucket[5] = []
bucket[6] = []


Now we fill buckets using frequency:
Number 1 has freq 3 → bucket[3].push(1)
Number 2 has freq 2 → bucket[2].push(2)
Number 3 has freq 1 → bucket[1].push(3)

🎨 VISUAL REPRESENTATION
freq → bucket array index

0: []
1: [3]
2: [2]
3: [1]
4: []
5: []
6: []
This is bucket sort representation.

💡 STEP 3: TRAVERSE BUCKETS FROM RIGHT → LEFT
Because high frequency elements are at right side.
We want top k = 2 elements
Start from bucket[6], then 5, 4, 3...
Visual scanning:
Index 6 → []
Index 5 → []
Index 4 → []
Index 3 → [1]   → pick 1
Index 2 → [2]   → pick 2
Stop (k = 2 mil gaye)

Result = [1, 2]
🧠 WHY IS THIS SUPER FAST?
Because humne koi sorting hi nahi kari!

Counting → O(n)
Filling buckets → O(n)
Scanning → O(n)

⭐ Total complexity = O(n)
Which is faster than
Sorting = O(n log n)
*/

function topKFrequent(nums, k) {
  // 1. Frequency map
  const freq = new Map();
  for (const num of nums) {
    freq.set(num, (freq.get(num) || 0) + 1);
  }

  const n = nums.length;
  // 2. Create buckets: index = frequency value
  const buckets = Array.from({ length: n + 1 }, () => []);

  for (const [num, count] of freq) {
    buckets[count].push(num);
  }

  // 3. Traverse buckets from highest freq to lowest
const result = [];

for (let freq = n; freq >= 1; freq--) {
  const bucket = buckets[freq];

  if (bucket.length === 0) continue; 
  // skip empty buckets
  for (const num of bucket) {
    result.push(num);
    if (result.length === k) {
      return result;
    }
  }
}
return result;
}
