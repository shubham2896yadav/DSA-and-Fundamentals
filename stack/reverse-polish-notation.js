/*
Intuition

In RPN, operators come after their operands — this makes the expression easy to evaluate with a stack:
When you see a number, push it onto the stack.
When you see an operator, pop the top two numbers from the stack, apply the operation, and push the result back.

At the end, the stack will have a single value — the result. 
This works because operators always have their operands ready on the stack as we read left-to-right. 
algomaster.io

📌 Key Details

✔️ Use a stack
✔️ When an operator appears, pop two values — be careful with order
✔️ Division must truncate toward zero (e.g., Math.trunc(x / y) in JS)
*/

/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function(tokens) {
    const stack = [];

    for (let token of tokens) {
        if (["+", "-", "*", "/"].includes(token)) {
            // Pop operands (note: b is popped first)
            const b = stack.pop();
            const a = stack.pop();

            let res;
            switch (token) {
                case "+":
                    res = a + b;
                    break;
                case "-":
                    res = a - b;
                    break;
                case "*":
                    res = a * b;
                    break;
                case "/":
                    // truncate toward zero
                    res = Math.trunc(a / b);
                    break;
            }

            stack.push(res);
        } else {
            // push numeric value
            stack.push(Number(token));
        }
    }

    return stack.pop();
};
