/*
Input: nums = [3,2,2,3], val = 3
Output: 2, nums = [2,2,_,_]
Explanation: Your function should return k = 2, with the first two elements of nums being 2.
It does not matter what you leave beyond the returned k (hence they are underscores).

👉 We are NOT deleting elements
👉 We are overwriting unwanted elements
👉 We are shrinking the valid boundary (n)
*/
 
var removeElement = function(nums, val) {
    let n = nums.length; // End pointer
    
    let i = 0; // Start pointer
    while (i < n) {
        if (nums[i] === val) {
            nums[i] = nums[n - 1]; // Swap with the last valid element
            n--; // Shrink the array size
        } else {
            i++; // Move to the next element
        }
    }
    
    return n; // Return the size of the valid part
};

