class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */




    hasDuplicate(nums) {
        let flag = false;
        let uniqueSet = new Set (nums)
        let uniqueArrau = [...uniqueSet]
        console.log({uniqueSet, nums, uniqueSetLength: uniqueArrau.length })
        if (nums.length > uniqueArrau.length) {
            flag = true;
        }
        return flag;
    }
}
