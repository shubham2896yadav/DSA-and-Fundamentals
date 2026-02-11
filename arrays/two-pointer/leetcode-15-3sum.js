/*
https://leetcode.com/problems/3sum/description/
3 sum problem
return all triplet such that nums[i] + nums[j] + nums[k] == 0
*/

/**
 ⚠️ Why this is bad in brute force?
.some() itself runs O(n)
brute loops are O(n³)
So overall becomes O(n⁴) worst case 😵
not acceptable solution
 */
var threeSum = function (nums) {
    let res = [];
    let n = nums.length;

    nums.sort((a, b) => a - b);

    for (let i = 0; i < n - 2; i++) {
        for (let j = i + 1; j < n - 1; j++) {
            for (let k = j + 1; k < n; k++) {
                if (nums[i] + nums[j] + nums[k] === 0) {
                    let triplet = [nums[i], nums[j], nums[k]];

                    // check duplicate
                    if (!res.some(t => t[0] === triplet[0] && t[1] === triplet[1] && t[2] === triplet[2])) {
                        res.push(triplet);
                    }
                }
            }
        }
    }
    return res;
};

/*
Array sort karo
Taaki duplicate control karna easy ho.
Two-pointer technique sirf sorted array pe correctly kaam karti hai.
================================================
Ek number fix karo
Baaki 2 numbers ke liye two-pointer use karo
Duplicate skip karo
Jaha sum 0 milta, triplet save kar lo

like 
Fix kiya nums[i]
Ab:
left = i + 1
right = last index
Target: -(nums[i])
================================================
⭐ Simple Summary (One Line per Step)

Sort array
Loop → each number ko triple ka pehla number man kar try karo
Duplicate first-number skip karo
Left & Right pointers set karo
Teen numbers ka sum nikalo
Sum < 0 → left++
Sum > 0 → right--
Sum == 0 → save + move both pointers + skip duplicates
Repeat until sab possibilities cover ho jaye
*/
var threeSum = function(nums) {
    // Step 1: Sort the array
    nums.sort((a, b) => a - b);
    const res = [];

    // Step 2: Loop for fixing the first element
    for (let i = 0; i < nums.length - 2; i++) {

        // Skip duplicate values for i
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        let left = i + 1;
        let right = nums.length - 1;
        // Step 3: Two pointer search
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            if (sum === 0) {
                res.push([nums[i], nums[left], nums[right]]);

                left++; 
                right--;
                // Skip duplicates for left
                while (left < right && nums[left] === nums[left - 1]) {
                    left++;
                }
                // Skip duplicates for right
                while (left < right && nums[right] === nums[right + 1]) {
                    right--;
                }

            } else if (sum < 0) {
                left++;   // Need bigger sum
            } else {
                right--;  // Need smaller sum
            }
        }
    }

    return res;
};
/*
first loop apna n-2 tak islie chalate he kuki max to max last tak hi check karna he for trplet
*/