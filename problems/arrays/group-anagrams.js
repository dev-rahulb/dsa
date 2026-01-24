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
    let array = [];
    let skipindex = [];
    for (let i = 0; i < strs.length; i++) {
        if (skipindex.includes(i)) {
            continue;
        }
        let str = strs[i];
        let innerarray = [];

        innerarray.push(str);
        for (let j = i + 1; j < strs.length; j++) {
            let str2 = strs[j];
            if (isAnagram(str, str2)) {
                innerarray.push(str2);
                skipindex.push(j);
            }
        }
        array.push(innerarray);
    }
    return array;
}
function isAnagram(s, t) {
    if (s.length !== t.length) {
        return false;
    }
    myhash = new Map();
    for (let i = 0; i < s.length; i++) {
        const element = s[i];
        if (myhash.has(element)) {
            myhash.set(element, myhash.get(element) + 1);

        }
        else {
            myhash.set(element, 1);
        }
    }
    for (let i = 0; i < t.length; i++) {
        const element = t[i];
        if (myhash.has(element) && myhash.get(element) > 0) {
            myhash.set(element, myhash.get(element) - 1);

        }
        else {
            return false;
        }

    }
    return true;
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
