/**
 * Problem: Valid Anagram
 * Difficulty: Easy
 * 
 * Given two strings s and t, return true if t is an anagram of s, and false otherwise.
 * An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.
 * 
 * Example 1:
 * Input: s = "anagram", t = "nagaram"
 * Output: true
 * 
 * Example 2:
 * Input: s = "rat", t = "car"
 * Output: false
 * 
 * Constraints:
 * 1 <= s.length, t.length <= 5 * 10^4
 * s and t consist of lowercase English letters.
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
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
    console.log(myhash);
    return true;
}

// --- Test Cases ---
function runTests() {
    const tests = [
        { s: "anagram", t: "nagaram", expected: true },
        { s: "rat", t: "car", expected: false },
        { s: "aacc", t: "ccac", expected: false },
    ];

    tests.forEach((test, index) => {
        const result = isAnagram(test.s, test.t);
        const passed = result === test.expected;
        console.log(`Test ${index + 1}: ${passed ? '✅ PASSED' : '❌ FAILED'}`);
        if (!passed) {
            console.log(`   Input: s = "${test.s}", t = "${test.t}"`);
            console.log(`   Expected: ${test.expected}, Got: ${result}`);
        }
    });
}

runTests();
