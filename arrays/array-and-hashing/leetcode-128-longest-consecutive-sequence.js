    //https://leetcode.com/problems/longest-consecutive-sequence/description/

    /**
     * optimized O(n) set-based approach
     * STEP 1 — Create Set
     * { 100, 4, 200, 1, 3, 2 }
     Why Set?
    👉 Because checking numSet.has(x) is O(1) → super fast.
    * STEP 2 — Initialize
    maxLength = 0 
    We check each number to see if it is the start of a sequence.
    “Start of sequence means previous number (num-1) does NOT exist.”
    if (!numSet.has(100 - 1))  // if !numSet.has(99)
    👉 99 is NOT in set → TRUE
    So 100 is start of a sequence.

    Start counting:

    currentNum = 100
    currentLength = 1

    In while loop hume uska succesor number milta he to hum increment karte jate he 
    and last me max length ko return kar dete he 
    */

    var longestConsecutive = function(nums) {
        const numSet = new Set(nums);
        let maxLength = 0;

        for (const num of numSet) {
            if (!numSet.has(num - 1)) {
                let currentNum = num;
                let currentLength = 1;

                while (numSet.has(currentNum + 1)) {
                    currentNum++;
                    currentLength++;
                }

                maxLength = Math.max(maxLength, currentLength);
            }
        }

        return maxLength;
    };
