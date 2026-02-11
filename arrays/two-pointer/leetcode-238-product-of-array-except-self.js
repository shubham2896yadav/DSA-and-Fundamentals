//https://leetcode.com/problems/product-of-array-except-self/?source=submission-ac
/*
Given an array nums, return an array output where:

output[i] = product of all elements except nums[i]

✔ Without using division
✔ Time: O(n)
✔ Space: O(1) (output array doesn't count)

✨ STEP 1 — Prefix Product (Left side ka product)
Make an array left where:
left[i] = product of everything on the LEFT of i
nums:  [1, 2, 3, 4]
left:  [1, 1, 2, 6]

Why:

For index 0 → No left people → 1
For index 1 → only nums[0] = 1
For index 2 → nums[0] * nums[1] = 2
For index 3 → 123 = 6

STEP 2 — Suffix Product (Right side ka product)

But we don’t make a full array!
We use one variable: rightProduct
We walk from right to left and multiply.

Left products: jo ki already el result me store kia he usi ko modify kr denge

[1, 1, 2, 6]

Right multiplication (reverse):

right = 1  → output[3] = 6 * 1   = 6
right = 4  → output[2] = 2 * 4   = 8
right = 12 → output[1] = 1 * 12  = 12
right = 24 → output[0] = 1 * 24  = 24
*/
//nums:  [1, 2, 3, 4]
//eft:  [1, 1, 2, 6]
var productExceptSelf = function (nums) {
    const n = nums.length;
    const result = new Array(n);

    let leftProduct = 1;
    let rightProduct = 1;
    for (let i = 0; i < n; i++) {
        result[i] = leftProduct;
        leftProduct = leftProduct * nums[i]
    }
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct = rightProduct * nums[i]
    }
    return result;
};
