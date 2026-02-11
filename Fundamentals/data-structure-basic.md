# Array methods

## 🔹 Basic Add / Remove

✅ push()
👉 Adds element at end

[1,2].push(3) // [1,2,3]

✅ pop()
👉 Removes last element

[1,2,3].pop() // returns 3 → [1,2]

✅ shift()
👉 Removes first element

[1,2,3].shift() // returns 1 → [2,3]

✅ unshift()
👉 Adds element at beginning

[2,3].unshift(1) // [1,2,3]
-------------------------------------------------------
## 🔹 Copy / Modify

✅ slice(start, end)
👉 Returns copy of portion (non-mutating)
👉 start = include
👉 end = exclude

let arr = [10,20,30,40,50,60,70]
index →     0  1  2  3  4  5  6

Example 1
arr.slice(2,5)
👉 index 2 se start
👉 index 5 tak jao but 5 ko mat lo
[30,40,50]

Example 2
arr.slice(0,3)
[10,20,30]

Example 3 (only start)
arr.slice(3)
👉 3 se last tak
[40,50,60,70]

Example 4 (negative index)
arr.slice(-3)
👉 last 3 items
[50,60,70]

✅ splice(start, deleteCount, items...)

👉 start = kaha se change start kare
👉 deleteCount = kitne delete kare
👉 items = kya insert kare (optional)
👉 original modify hota hai

Example 1 (delete only)
arr.splice(2,2)
👉 index 2 se
👉 2 delete
Removed → [30,40]
New arr → [10,20,50,60,70]

Example 2 (insert only)
arr.splice(2,0,99)
👉 delete 0
👉 99 insert
[10,20,99,30,40,50,60,70]

Example 3 (replace)
arr.splice(2,1,999)
👉 1 delete
👉 999 add
[10,20,999,40,50,60,70]

Example 4 (remove till end)
arr.splice(3)
👉 3 se last tak sab delete
[10,20,30]
-------------------------------------------------------
## 🔹 Transform

✅ map()
👉 Transform each element → new array

[1,2,3].map(x=>x\*2) // [2,4,6]

✅ filter()
👉 Keep elements matching condition

[1,2,3,4].filter(x=>x%2==0) // [2,4]

✅ reduce()
👉 Combine all → single value

[1,2,3].reduce((a,b)=>a+b,0) // 6
-------------------------------------------------------
## 🔹 Order

✅ sort()
👉 Sort elements

[3,1,2].sort() // [1,2,3]

✅ reverse()
👉 Reverse order

[1,2,3].reverse() // [3,2,1]
-------------------------------------------------------
## 🔹 Search

✅ includes()
👉 Check if exists (true/false)

[1,2,3].includes(2) // true

✅ indexOf()
👉 First index or -1

[1,2,3].indexOf(2) // 1

✅ find()
👉 First matching value

[1,4,6].find(x=>x>3) // 4

✅ findIndex()
👉 Index of first match

[1,4,6].findIndex(x=>x>3) // 1
-------------------------------------------------------
🔹 Loop
✅ forEach()

👉 Run function for each element (no return)

[1,2].forEach(x=>console.log(x))

==============================================================================================================