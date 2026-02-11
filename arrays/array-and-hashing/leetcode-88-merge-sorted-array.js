//brute-approach 
var merge = function(nums1, m, nums2, n) {
    for (let i=0;i<n;i++)
    {
        nums1[m+i] = nums2[i];
    }
    nums1.sort((a,b)=>(a-b));
    return nums1;
};


//optimal approaach
var merge = function(nums1, m, nums2, n) {
    let i = m - 1;       // pointer for nums1
    let j = n - 1;       // pointer for nums2
    let k = m + n - 1;   // merge position

    while (i >= 0 && j >= 0) {
        if (nums1[i] > nums2[j]) {
            nums1[k] = nums1[i];
            i--;
        } else {
            nums1[k] = nums2[j];
            j--;
        }
        k--;
    }

    // If nums2 still has elements
    while (j >= 0) {
        nums1[k] = nums2[j];
        j--;
        k--;
    }
};
