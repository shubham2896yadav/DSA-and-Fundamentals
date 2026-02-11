/*
Input: nums = [1,1,2]
Output: 2, nums = [1,2,_]
*/


var removeDuplicates = function (nums) {
    if (nums.length === 0) return 0;

    let i = 0; // pointer for unique elements

    for (let j = 1; j < nums.length; j++) {
        if (nums[j] !== nums[i]) {
            i++;
            nums[i] = nums[j];
        }
    }

    return i + 1; // count of unique elements
}; 