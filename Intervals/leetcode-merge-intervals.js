var merge = function(intervals) {
    if (intervals.length === 0) return [];

    // 1. Sort intervals by start time
    intervals.sort((a, b) => a[0] - b[0]);

    const result = [];
    let [start, end] = intervals[0];

    // 2. Iterate through intervals
    for (let i = 1; i < intervals.length; i++) {
        const [currStart, currEnd] = intervals[i];

        if (currStart <= end) {
            // Overlapping → merge
            end = Math.max(end, currEnd);
        } else {
            // No overlap → push previous interval
            result.push([start, end]);
            [start, end] = [currStart, currEnd];
        }
    }

    // Push the last interval
    result.push([start, end]);

    return result;
};
/*
✅ Overlap Rule (VERY IMPORTANT)
Two intervals overlap if:
next.start <= current.end

Input:  [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]

Why?
[1,3] overlaps with [2,6] → merge → [1,6]
Others don’t overlap

Complexity 
Type	Complexity
Time	O(n log n) (sorting)
Space	O(n) (result array)
*/