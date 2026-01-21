/**
 * Problem: Two Sum
 * Difficulty: Easy
 * 
 * Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.
 * You may assume that each input would have exactly one solution, and you may not use the same element twice.
 * You can return the answer in any order.
 * 
 * Example 1:
 * Input: nums = [2,7,11,15], target = 9
 * Output: [0,1]
 * Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
 * 
 * Example 2:
 * Input: nums = [3,2,4], target = 6
 * Output: [1,2]
 * 
 * Example 3:
 * Input: nums = [3,3], target = 6
 * Output: [0,1]
 * 
 * Constraints:
 * 2 <= nums.length <= 10^4
 * -10^9 <= nums[i] <= 10^9
 * -10^9 <= target <= 10^9
 * Only one valid answer exists.
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Your code here
    const myMap = new Map();

    for (let i = 0; i < nums.length; i++) {



        if (myMap.has(target - nums[i])) {
            return [myMap.get(target - nums[i]), i];
        }
        myMap.set(nums[i], i);
    }
}

// --- Test Cases ---
function runTests() {
    const tests = [
        { nums: [2, 7, 11, 15], target: 9, expected: [0, 1] },
        { nums: [3, 2, 4], target: 6, expected: [1, 2] },
        { nums: [3, 3], target: 6, expected: [0, 1] },
    ];

    tests.forEach((test, index) => {
        const result = twoSum(test.nums, test.target);
        const sortedResult = result ? [...result].sort((a, b) => a - b) : null;
        const sortedExpected = [...test.expected].sort((a, b) => a - b);

        const passed = JSON.stringify(sortedResult) === JSON.stringify(sortedExpected);
        console.log(`Test ${index + 1}: ${passed ? '✅ PASSED' : '❌ FAILED'}`);
        if (!passed) {
            console.log(`   Input: nums = [${test.nums}], target = ${test.target}`);
            console.log(`   Expected: [${test.expected}], Got: [${result}]`);
        }
    });
}

runTests();
