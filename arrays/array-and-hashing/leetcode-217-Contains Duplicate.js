/*
https://leetcode.com/problems/contains-duplicate/description/
*/

// **Sorting Approach** (O(n log n))
//Sort the array and check adjacent elements.
function containsDuplicate(nums) {
    nums.sort((a, b) => a - b); // O(n log n)
    for (let i = 0; i < nums.length - 1; i++) {
        if (nums[i] === nums[i + 1]) {
            return true;
        }
    }
    return false;
}
//Time Complexity: O(n log n)
//Space Complexity: O(1) (If sorting is in place)

//**Hash Set Approach (O(n)) → Best Solution**
function containsDuplicate(nums) {
    const seen = new Set();
    for (const num of nums) {
        if (seen.has(num)) {
            return true;
        }
        seen.add(num);
    }
    return false;
}
// Time Complexity: O(n)
// Space Complexity: O(n)