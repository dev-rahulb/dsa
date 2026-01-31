/**
 * Problem: Top K Frequent Elements
 * Difficulty: Medium
 * 
 * Given an integer array `nums` and an integer `k`, return the `k` most frequent elements.
 * You may return the answer in any order.
 * 
 * Example 1:
 * Input: nums = [1,1,1,2,2,3], k = 2
 * Output: [1,2]
 * 
 * Example 2:
 * Input: nums = [1], k = 1
 * Output: [1]
 * 
 * Constraints:
 * 1 <= nums.length <= 10^5
 * -10^4 <= nums[i] <= 10^4
 * k is in the range [1, the number of unique elements in the array].
 * It is guaranteed that the answer is unique.
 * 
 * Follow up: Your algorithm's time complexity must be better than O(n log n), where n is the array's size.
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function topKFrequent(nums, k) {
    // Your code here

}

// --- Test Cases ---
function runTests() {
    const tests = [
        {
            nums: [1, 1, 1, 2, 2, 3],
            k: 2,
            expected: [1, 2]
        },
        {
            nums: [1],
            k: 1,
            expected: [1]
        },
        {
            nums: [4, 1, -1, 2, -1, 2, 3],
            k: 2,
            expected: [-1, 2] // or [2, -1]
        }
    ];

    const compareResults = (result, expected) => {
        if (result.length !== expected.length) return false;
        const sortedResult = [...result].sort((a, b) => a - b);
        const sortedExpected = [...expected].sort((a, b) => a - b);
        return JSON.stringify(sortedResult) === JSON.stringify(sortedExpected);
    };

    tests.forEach((test, index) => {
        const result = topKFrequent(test.nums, test.k);
        const passed = result ? compareResults(result, test.expected) : false;
        console.log(`Test ${index + 1}: ${passed ? '✅ PASSED' : '❌ FAILED'}`);
        if (!passed) {
            console.log(`   Input: nums = [${test.nums}], k = ${test.k}`);
            console.log(`   Expected: ${JSON.stringify(test.expected)}`);
            console.log(`   Got: ${JSON.stringify(result)}`);
        }
    });
}

runTests();
