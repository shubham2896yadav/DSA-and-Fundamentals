
/*
🚀 Step-by-step Algorithm
Inside the usual while (left <= right):
Compute mid.
If nums[mid] === target → return mid.

Check which half is sorted:
If nums[left] <= nums[mid] → left half sorted

Else → right half sorted
If left half sorted:
If target is between nums[left] and nums[mid] → right = mid - 1
Else → left = mid + 1

Else (right half sorted):
If target is between nums[mid] and nums[right] → left = mid + 1
Else → right = mid - 1
*/

var search = function(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        let mid = left + Math.floor((right - left) / 2);

        if (nums[mid] === target) {
            return mid;
        }

        // Check if left half is sorted
        if (nums[left] <= nums[mid]) {
            // Target lies in left sorted half?
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } 
        // Otherwise right half is sorted
        else {
            // Target lies in right sorted half?
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return -1;
};
