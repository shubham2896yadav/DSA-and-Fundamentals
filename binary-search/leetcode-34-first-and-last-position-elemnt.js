/*
https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/
🧠 Intuition

For left boundary:
Even if you find target at mid, you don’t stop → you move left to check if this is the first one.

For right boundary:
Even if you find target, you don’t stop → you move right.

This is the only difference from normal binary search.
*/



/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function (nums, target) {
    function findFirst(nums, target) {
        let left = 0;
        let right = nums.length - 1;
        let ans = -1;
        while (left <= right) {
            let mid = left + Math.floor((right - left) / 2);
            if (nums[mid] == target) {
                ans = mid;
                right = mid - 1;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return ans;
    }
    function findLast(nums, target) {
        let left = 0;
        let right = nums.length - 1;

        let ans = -1;
        while (left <= right) {
            let mid = left + Math.floor((right - left) / 2);
            if (nums[mid] == target) {
                ans = mid;
                left = mid + 1;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return ans;
    }


    return [findFirst(nums, target), findLast(nums, target)];
};