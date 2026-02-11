
var hIndex = function(citations) {
    const n = citations.length;

    // Step 1: sort citations
    citations.sort((a, b) => a - b);

    // Step 2: find H-index
    for (let i = 0; i < n; i++) {
        const h = n - i;
        if (citations[i] >= h) {
            return h;
        }
    }

    return 0;
};
//O(n log n) complexity