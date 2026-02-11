/*
🚀 Step-by-step Algorithm
Initialize left = 0, right = n-1.
While left < right:
mid = ...
If nums[mid] > nums[right]
→ min is to the right → left = mid + 1
Else
→ min is at mid or left side → right = mid
When loop ends: left === right → index of minimum.
*/
var findMin = function(nums) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        let mid = Math.floor((left + right) / 2);

        if (nums[mid] > nums[right]) {
            // min is in right half
            left = mid + 1;
        } else {
            // min is in left half (including mid)
            right = mid;
        }
    }

    return nums[left];
};
//peak elemtn
var findPeakElement = function(nums) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        let mid = Math.floor((left + right) / 2);

        if (nums[mid] < nums[mid + 1]) {
            // peak is on the right
            left = mid + 1;
        } else {
            // peak is on the left (or at mid)
            right = mid;
        }
    }

    return left; // or right (same index)
};
