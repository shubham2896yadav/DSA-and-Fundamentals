//https://leetcode.com/problems/binary-search/
/**
Intuition (simple):
Find middle
Check if mid is target
If target < mid → go left
If target > mid → go right
Keep halving search space

💡 Key Formula
mid = left + Math.floor((right - left) / 2)
This avoids integer overflow.

Time & Space Complexity
Time: O(log n)
Space: O(1)
 */

var search = function(nums, target) {
    let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;  
};

/*
⭐ Common Mistakes (very important)
Mid formula wrong (overflow)
Using < instead of <= in while left <= right
Incorrect left/right update causing infinite loop
Not checking mid first
Breaking early before search completes
*/