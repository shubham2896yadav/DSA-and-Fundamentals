//Input: nums = [0,1,0,3,12]
//Output: [1,3,12,0,0]

/*
Better Approach (two loops, in-place)
Idea
First shift all non-zeros forward
Fill remaining positions with zeros
Complexity

Time: O(n)
Space: O(1) ✅
*/
var moveZeroes = function(nums) {
  let index = 0;

  // first pass
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[index++] = nums[i];
    }
  }

  // second pass
  while (index < nums.length) {
    nums[index++] = 0;
  }
};


/**
 * 
Optimal Approach (single pass swap – BEST)
Idea

Maintain pointer lastNonZero
Whenever non-zero found → swap with lastNonZero
Maintains order + in-place

Complexity

Time: O(n)
Space: O(1) ✅
 */
var moveZeroes = function(nums) {
  let index = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[index], nums[i]] = [nums[i], nums[index]];
      index++;
    }
  }
};
