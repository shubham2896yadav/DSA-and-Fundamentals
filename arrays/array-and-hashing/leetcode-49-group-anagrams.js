    //https://leetcode.com/problems/group-anagrams/
    /*
    1️⃣ Simple Approach (Sorting Method)
    2️⃣ Optimized Approach (Character Count Method)

    in Simple Approach (sorting)
    Step 1: Sort each word
    eat → aet
    tea → aet
    ate → aet
    tan → ant
    nat → ant
    bat → abt

    Step 2: Words with same sorted form belong to same group:
    "aet" → ["eat", "tea", "ate"]
    "ant" → ["tan", "nat"]
    "abt" → ["bat"]
    */
    var groupAnagrams = function(strs) {
        const map = new Map();

        for (let word of strs) {
            const key = word.split('').sort().join(''); 
            // sorted key

            if (!map.has(key)) map.set(key, []);
            map.get(key).push(word);
        }

        return Array.from(map.values());
    };

    //////////////////
    var groupAnagrams = function (words) {
    const groups = new Map();

    for (const word of words) {
        const sortedWord = word.split('').sort().join('');

        if (!groups.has(sortedWord)) {
            groups.set(sortedWord, []);
        }

        groups.get(sortedWord).push(word);
    }

    return [...groups.values()];
};

    /* ⏳ Time Complexity
    Sorting each word: O(k log k)
    Doing for all words: O(n × k log k)
    n = number of words, k = length of each word
    */

    /*
    Instead of sorting, we count how many times each character appears.
    Example word: "ate"
    a = 1
    t = 1
    e = 1
    others = 0
    Step 1: Count letters for “eat”

    Alphabet (26 letters):
    a b c d e f g ... t ...
    1 0 0 0 1 0 0 ... 1 ...

    Step 2: Convert to a string key
    "1#0#0#0#1#0#0#...#1..."

    Step 3: All three words give SAME key

    So they go to same group.
    ⏳ Time Complexity

    Counting letters: O(k)

    For all words: O(n × k)
    MUCH faster than sorting.
    */

    var groupAnagrams = function(strs) {
        const map = new Map();

        for (let word of strs) {
            const count = new Array(26).fill(0);
            //count = [0,0,0,0,0,0,... 0]  (26 zeros)
            for (let char of word) {
                count[char.charCodeAt(0) - 'a'.charCodeAt(0)]++;
                /**
                 * 'e'.charCodeAt(0) - 97 = 101 - 97 = 4
                 * count[4]++
                 */
        
            }
            //aftr process count = [1,0,0,0,1,... ,1 at index19]
            const key = count.join('#'); // unique signature
            // now ley will generte in same manner for all
            //"1#0#0#0#1#0#0#...#1..."
            if (!map.has(key)) map.set(key, []);
            map.get(key).push(word);
            /**
             * and we will be pushin to those keys 
             * {
                 "1#0#0#0#1#...#1" : ["eat", "tea"]
                }
            * 
            */
            
        }
        return [...map.values()];
    };
