/**
 * Problem: Group Anagrams
 * Difficulty: Medium
 * 
 * Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.
 * 
 * Example 1:
 * Input: strs = ["eat","tea","tan","ate","nat","bat"]
 * Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
 * 
 * Example 2:
 * Input: strs = [""]
 * Output: [[""]]
 * 
 * Example 3:
 * Input: strs = ["a"]
 * Output: [["a"]]
 * 
 * Constraints:
 * 1 <= strs.length <= 10^4
 * 0 <= strs[i].length <= 100
 * strs[i] consists of lowercase English letters.
 */

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
function groupAnagrams(strs) {
    // Your code here
    let map = new Map();
    for (str of strs) {
        let sortedStr = str.split('').sort().join('');
        if (map.has(sortedStr)) {
            map.get(sortedStr).push(str);
        }
        else {
            map.set(sortedStr, [str]);
        }
    }
    return Array.from(map.values());
}


// --- Test Cases ---
function runTests() {
    const tests = [
        {
            strs: ["eat", "tea", "tan", "ate", "nat", "bat"],
            expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
        },
        { strs: [""], expected: [[""]] },
        { strs: ["a"], expected: [["a"]] },
    ];

    const compareResults = (result, expected) => {
        if (result.length !== expected.length) return false;
        const sortGroup = (g) => [...g].sort();
        const sortGroups = (gs) => [...gs].map(sortGroup).sort();
        return JSON.stringify(sortGroups(result)) === JSON.stringify(sortGroups(expected));
    };

    tests.forEach((test, index) => {
        const result = groupAnagrams(test.strs);
        const passed = result ? compareResults(result, test.expected) : false;
        console.log(`Test ${index + 1}: ${passed ? '✅ PASSED' : '❌ FAILED'}`);
        if (!passed) {
            console.log(`   Input: strs = [${test.strs}]`);
            console.log(`   Expected: ${JSON.stringify(test.expected)}`);
            console.log(`   Got: ${JSON.stringify(result)}`);
        }
    });
}

runTests();
