/**
 * Problem: Contains Duplicate
 * Difficulty: Easy
 * 
 * Given an integer array `nums`, return true if any value appears at least twice in the array, and return false if every element is distinct.
 * 
 * Example 1:
 * Input: nums = [1,2,3,1]
 * Output: true
 * 
 * Example 2:
 * Input: nums = [1,2,3,4]
 * Output: false
 * 
 * Example 3:
 * Input: nums = [1,1,1,3,3,4,3,2,4,2]
 * Output: true
 * 
 * Constraints:
 * 1 <= nums.length <= 10^5
 * -10^9 <= nums[i] <= 10^9
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function containsDuplicate(nums) {
    // Your code here
    const myMap = new Map();
    for (let i = 0; i < nums.length; i++) {
        if (myMap.has(nums[i])) {
            return true;
        }
        myMap.set(nums[i], i);
    }
    return false;
}

// --- Test Cases ---
function runTests() {
    const tests = [
        { nums: [1, 2, 3, 1], expected: true },
        { nums: [1, 2, 3, 4], expected: false },
        { nums: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2], expected: true },
    ];

    tests.forEach((test, index) => {
        const result = containsDuplicate(test.nums);
        const passed = result === test.expected;
        console.log(`Test ${index + 1}: ${passed ? '✅ PASSED' : '❌ FAILED'}`);
        if (!passed) {
            console.log(`   Input: nums = [${test.nums}]`);
            console.log(`   Expected: ${test.expected}, Got: ${result}`);
        }
    });
}

runTests();
