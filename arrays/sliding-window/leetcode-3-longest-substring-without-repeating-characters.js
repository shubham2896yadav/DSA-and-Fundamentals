//https://leetcode.com/problems/longest-substring-without-repeating-characters/description/
/**
 *  0 1 2 3 4 5
    p w w k e w
 * Step-by-Step Meaningful Explanation (WORDS ONLY)
Step 1: right = 0, char = p
Pehli baar p mila → map me store kar do: p → 
Repeat nahi hai → left ko move nahi karna.
Window = "p"
maxLen = 1
✔ Nothing moved, just store.

Step 2: right = 1, char = w
w pehli baar mila → map store: w → 1
Repeat nahi → left same.
Window = "pw"
✔ Again store, no movement.

Step 3: right = 2, char = w (repeat!)
Ab w pehli baar nahi hai → purana index = 1
Rule: left ko repeat ke just next index pe le jao
left = max(left, oldIndex + 1)
left = max(0, 1+1) = 2
Matlab purane window ka "pw" part drop kar do → new window starts from index 2.

Ab map me w ki entry replace kar do:
w → 2
Window = "w"
✔ Repeat mila → left MOVE, map me replace.

Step 4: right = 3, char = k
k new char → map me store k → 3
Repeat nahi → left same = 2
Window = "wk"
✔ Only store, nothing moved.

Step 5: right = 4, char = e
e new → store e → 4
No repeat → left same = 2
Window = "wke"
maxLen = 3
✔ Only store, window grow ho raha.

Step 6: right = 5, char = w → repeat again!
Purana w index = 2
But dhyaan: left = 2 se window chal raha tha
Repeat rule: left ko oldIndex + 1 tak le jao
left = max(2, 2+1) = 3

Ab window "ke" se start hoga.
Ab map me w ka index replace karo → w → 5

New window = "kew"
✔ Repeat mila → left MOVE, map replace.

🧠 Summary — Kab Kya Hotta Hai?
✔ 1. Jab character first time mile
Simply store in map:
map[char] = right
Window badhta hai (right++)

✔ 2. Jab character repeat mile
Purana index nikaal lo
left ko oldIndex + 1 tak aage move karo
But ensure left kabhi piche nahi jaaye → use max(left, oldIndex+1)
Map me us character ki entry replace karo with new index

✔ 3. Jab window resize ho
Sirf repeat par hota hai
New window = s[left] se s[right] tak

✔ 4. maxLen update
Har step par:
maxLen = max(maxLen, right - left + 1)
 * 
 * 
 */
var lengthOfLongestSubstring = function(s) {
    let map = new Map(); 
    let left = 0;
    let maxLen = 0;

    for (let right = 0; right < s.length; right++) {
        let char = s[right];

        if (map.has(char)) {
            // Move left pointer to avoid repeat
            left = Math.max(left, map.get(char) + 1);
        }

        map.set(char, right); 
        maxLen = Math.max(maxLen, right - left + 1);
    }

    return maxLen;
};
