var insert = function(intervals, newInterval) {
    const result = [];
    let [newStart, newEnd] = newInterval;
    let i = 0;

    // 1️⃣ Add all intervals before newInterval
    while (i < intervals.length && intervals[i][1] < newStart) {
        result.push(intervals[i]);
        i++;
    }

    // 2️⃣ Merge overlapping intervals
    while (i < intervals.length && intervals[i][0] <= newEnd) {
        newStart = Math.max(newStart, intervals[i][0]);
        newEnd = Math.max(newEnd, intervals[i][1]);
        i++;
    }

    // Add merged interval
    result.push([newStart, newEnd]);

    // 3️⃣ Add remaining intervals
    while (i < intervals.length) {
        result.push(intervals[i]);
        i++;
    }

    return result;
};
