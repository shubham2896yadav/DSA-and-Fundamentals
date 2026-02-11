//https://leetcode.com/problems/longest-repeating-character-replacement/description/
/**
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 */
var characterReplacement = function (s, k) {
  let left = 0;
  let maxFreq = 0;
  let longest = 0;
  let freq = new Map();   

  for (let right = 0; right < s.length; right++) {
    const currentChar = s[right];

    // increase count in map
    freq.set(currentChar, (freq.get(currentChar) || 0) + 1);

    // update max frequency seen so far in window
    maxFreq = Math.max(maxFreq, freq.get(currentChar));

    const windowSize = right - left + 1;
    const changesNeeded = windowSize - maxFreq;

    // shrink if invalid
    if (changesNeeded > k) {
      const leftChar = s[left];
      freq.set(leftChar, freq.get(leftChar) - 1);
      left++;
    }

    longest = Math.max(longest, right - left + 1);
  }

  return longest;
};

