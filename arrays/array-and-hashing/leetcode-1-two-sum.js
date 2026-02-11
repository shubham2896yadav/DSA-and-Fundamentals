//https://leetcode.com/problems/two-sum/description/
/*
in brute approach we can use two nested loop but thats not an efficient way to solve

So, we will be using tha hashmap approach here 
Complexities:
Time: O(n)
Space: O(n),
*/
function twoSum(nums, target) {
    let map = new Map();

    for (let i = 0; i < nums.length; i++) {
        let complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement) , i ]; // Convert to 1-based index
        }
        map.set(nums[i], i);
    }

    return [];
}