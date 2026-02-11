/*
2 strings diye gaye hain: s aur t. Check karna hai ki t kya s ka anagram hai ya nahi.
Anagram ka matlab: same characters, same count, bas order alag ho sakta hai.
==================================
Agar dono strings ka length alag hai → immediately false.
Agar length same hai → dono me characters ka frequency (count) same hona chahiye.
Toh simple dono strings ka character count map bana ke compare karo.
==================================

*/
//brute Logic Time = O(n log n), Space = O(n).
function isAnagram_brute(s, t) {
    if (s.length !== t.length) {
        return false;
    }
    // sort both
    const sortedS = s.split('').sort().join('');
    const sortedT = t.split('').sort().join('');
    return sortedS === sortedT;
}
/**
  ✅ 1) ONE-PASS OPTIMAL APPROACH (Fastest + Cleanest)
🧠 Intuition
Agar strings ki length same hai, to hum same loop me:
s[i] ka count ++
t[i] ka count --
Agar final counts sab 0 ho gaye → Anagram
Kisi ka count negative ya positive bach gaya → Not anagram
 */
var isAnagram = function (s, t) {
    // If lengths differ, they cannot be anagrams
    if (s.length !== t.length) return false;

    const frequency = new Array(26).fill(0);
    const charCodeOfA = 'a'.charCodeAt(0);

    // Single pass: increment for s, decrement for t
    for (let i = 0; i < s.length; i++) {
        const indexS = s.charCodeAt(i) - charCodeOfA;
        const indexT = t.charCodeAt(i) - charCodeOfA;

        frequency[indexS]++;
        frequency[indexT]--;
    }

    // All frequency values must be zero
    for (const count of frequency) {
        if (count !== 0) return false;
    }

    return true;
};

/**
We use 26 because English lowercase letters: 'a' to 'z'.
Every index from 0 → 25 represents a character:
0 → a
1 → b

'a'.charCodeAt(0) = 97  
So index for 'b' = 98 - 97 = 1
So index for 'c' = 99 - 97 = 2


✔ Time: O(n)
Single pass + small loop for checking.
✔ Space: O(1)
Only 26 integers → constant space.
 */