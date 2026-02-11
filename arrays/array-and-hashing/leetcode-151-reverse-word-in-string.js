var reverseWords = function(s) {
    return s
        .trim()                 // remove leading/trailing spaces
        .split(/\s+/)           // split by one or more spaces
        .reverse()              // reverse word order
        .join(" ");             // join with single space
};

//complexirty O(n) + O(n) + O(n) + O(n)  →  O(n)