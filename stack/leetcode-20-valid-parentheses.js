//valid-parentheses
var isValid = function (s) {
  const stack = [];

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];

    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
    } else {
      if (stack.length === 0) return false;

      const last = stack.pop();

      if (
        (ch === ')' && last !== '(') ||
        (ch === '}' && last !== '{') ||
        (ch === ']' && last !== '[')
      ) {
        return false;
      }
    }
  }

  return stack.length === 0;
};
/*
Time & Space Complexity — Valid Parentheses
✅ Time Complexity: O(n)

We traverse the string once
Each character is:
pushed to stack once
popped from stack once
No nested loops
👉 Linear time

✅ Space Complexity: O(n)
In the worst case (all opening brackets like "(((")
Stack stores all characters
👉 Linear extra space
*/