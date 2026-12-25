function Duplicate(nums) {

    let l = 0;
    let r = l + 1;
    let duplicate = [];

    while (r < nums.length) {

        if (nums[l] === nums[r]) {

            duplicate.push(nums[r]);
        }

        r++;

        if (r === nums.length || nums[l] === nums[l - 1]) {
            l++;
            r = l + 1;
        }

        if (nums[l] === nums[l - 1]) {
            l++;
            r = l + 1;
        }
    }

    // console.log(duplicate)

}
Duplicate([1, 1, 1, 2, 3, 4, 4, 2]);

function TwoSum(nums, target) {

    let store = new Map();

    for (let i = 0; i < nums.length; i++) {
        let element = target - nums[i];

        if (store.has(element)) {
            return [store.get(element), i];
        }

        store.set(nums[i], i);

    }

    return [];
}
// console.log(TwoSum([2, 7, 11, 15], 9));
// console.log(TwoSum([3, 2, 4], 6));
// console.log(TwoSum([3, 3], 6));

function subArr(nums) {
    let sum = 0;
    let max = nums[0];
    let l = 0;
    let r = 1;

    for (let i = 0; i < nums.length; i++) {
        sum = nums[i];

        if (sum > max) {
            max = sum
        }

        for (let j = i + 1; j < nums.length; j++) {

            sum += nums[j];

            if (sum > max) {
                max = sum;
                l = i;
                r = j + 1;
            }
        }
    }
    console.log(nums.slice(l, r));
    return max;
}
// console.log(subArr([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// console.log(subArr([-1]));
// console.log(subArr([1]));
// console.log(subArr([5, 4, -1, 7, 8]));

function subArrPointer(nums) {
    let sum = nums[0];
    let max = nums[0];
    let maxArr = [];

    let l = 0;
    let r = l + 1;

    while (r < nums.length) {

        if (sum > max) {
            max = sum
        }

        sum += nums[r];
        if (sum > max) {
            max = sum;
            maxArr = nums.slice(l, r + 1);
        }
        if (r === nums.length - 1) {
            l++;
            r = l + 1;
            sum = nums[l];
        } else {
            r++;
        }
    }
    // console.log(maxArr)
    return max;
}
// console.log(subArrPointer([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// console.log(subArr([-1]));
// console.log(subArr([1]));
// console.log(subArr([5, 4, -1, 7, 8]));
// console.log(subArr([-2, 1]));

function subArrKadane(nums) {

    let current = nums[0];
    let max = nums[0];

    let l = 0;
    let r = 0;

    for (let i = 1; i < nums.length; i++) {

        if (nums[i] > current + nums[i]) {
            current = nums[i];
            l = i;
        } else {
            current += nums[i];
        }

        if (current > max) {
            max = current
            r = i;
        }
    }
    console.log(nums.slice(l, r + 1));
    return max;
}
// console.log(subArrKadane([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// console.log(subArrKadane([-1]));
// console.log(subArrKadane([1]));
// console.log(subArrKadane([5, 4, -1, 7, 8]));
// console.log(subArrKadane([-2, 1]));

function LongestSubstring(s) {
    let left = 0;
    let maxLength = 0;
    let set = new Set();

    for (let right = 0; right < s.length; right++) {

        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }

        set.add(s[right]);

        let windoLength = right - left + 1;

        maxLength = Math.max(maxLength, windoLength);
    }

    return maxLength;
}
// console.log(LongestSubstring("abcabcbb"));

function MinSizeSubSum(target, nums) {
    let left = 0;
    let sum = 0;
    let minLength = Infinity;

    for (let right = 0; right < nums.length; right++) {

        sum += nums[right];

        while (sum >= target) {
            let windoLength = right - left + 1;

            minLength = Math.min(minLength, windoLength);

            sum -= nums[left];
            left++;
        }
    }
    return minLength === Infinity ? 0 : minLength;
}
// console.log(MinSizeSubSum(7, [2, 3, 1, 2, 4, 3]))
// console.log(MinSizeSubSum(11, [1, 1, 1, 1, 1, 1, 1, 1]))

function SubStriVowel(s, k) {

    let left = 0;
    let count = 0;

    for (let i = 0; i < k; i++) {
        if ("a,e,i,o,u".includes(s[i])) {
            count++;
        }
    }

    let maxCount = count;

    for (let i = k; i < s.length; i++) {

        if ("a,e,i,o,u".includes(s[left])) {
            count--;
        }

        left++;

        if ("a,e,i,o,u".includes(s[i])) {
            count++;
        }

        maxCount = Math.max(count, maxCount);
    }
    return maxCount;
}
// console.log(SubStriVowel("abciiidef", 3))
// console.log(SubStriVowel("h", 1))

function GroupAnagrams(strs) {

    let map = new Map();

    for (const i of strs) {

        let key = i.split("").sort().join("");

        if (!map.has(key)) {
            map.set(key, []);
        }

        map.get(key).push(i);
    }
    return Array.from(map.values());

}
// console.log(GroupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

function LongestConsecutiveSequence(nums) {

    let set = new Set(nums);
    let maxLength = 0;

    for (const num of set) {

        if (!set.has(num - 1)) {

            let count = 1;
            let current = num;

            while (set.has(current + 1)) {
                count++;
                current++;
            }

            maxLength = Math.max(maxLength, count);
        }
    }
    return maxLength;
}
// console.log(LongestConsecutiveSequence([100, 4, 200, 1, 3, 2]));
// console.log(LongestConsecutiveSequence([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]));
// console.log(LongestConsecutiveSequence([1, 0, 1, 2]));

function ValidAnagram(s, t) {

    let sKey = s.split("").sort().join("");
    let tKey = t.split("").sort().join("");

    if (sKey === tKey) {
        return true;
    } else {
        return false
    }
}
// console.log(ValidAnagram("anagram", "nagaram"))

function TopKFrequentElements(nums, k) {

    let map = new Map();

    for (const num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }
    console.log(map)

    let newMap = Array.from(map).sort((a, b) => b[1] - a[1]);

    let arr = [];

    for (let i = 0; i < k; i++) {
        arr.push(newMap[i][0])
    }

    return arr;
}
// console.log(TopKFrequentElements([1, 1, 1, 2, 2, 3], 2))
// console.log(TopKFrequentElements([1, 1, 2, 1, 2, 3, 3, 1, 3, 2], 2))

function Frequency(nums, k) {

    let map = new Map();

    for (const num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    let bucket = [];

    for (let i = 0; i <= nums.length; i++) {
        bucket[i] = [];
    }

    for (const [n, f] of map) {
        bucket[f].push(n)
    }
    let arr = [];
    for (let i = bucket.length - 1; i >= 0; i--) {
        for (const num of bucket[i]) {
            arr.push(num);

            if (arr.length === k) {
                return arr;
            }
        }
    }

    return arr;
}
// console.log(Frequency([4, 4, 4, 5, 5, 6, 6, 6, 6], 2));

function SubarraySumEqualsK(nums, k) {

    let count = 0;
    let sum = 0;

    let map = new Map();
    map.set(0, 1);

    for (const num of nums) {

        sum += num;

        let remain = sum - k

        if (map.has(remain)) {

            count += map.get(remain)
        }

        map.set(sum, (map.get(sum) || 0) + 1);
    }
    return count;
}
// console.log(SubarraySumEqualsK([1, -1, 0], 0));
// console.log(SubarraySumEqualsK([1, 2, 1, 2, 1], 3));
// console.log(SubarraySumEqualsK([1, 1, 1], 2)); 
// console.log(SubarraySumEqualsK([1, 2, 3], 3));
// console.log(SubarraySumEqualsK([1], 0));
// console.log(SubarraySumEqualsK([-1, -1, 1], 0));

function ContiguousArray(nums) {
    let sum = 0;
    let max = 0;
    let map = new Map();

    map.set(0, -1);

    for (let i = 0; i < nums.length; i++) {

        if (nums[i] === 1) {
            sum++;
        } else {
            sum--;
        }

        if (map.has(sum)) {
            let length = i - (map.get(sum));
            max = Math.max(max, length);
        } else {
            map.set(sum, i);
        }
    }
    return max;
}
// console.log(ContiguousArray([0, 1]))
// console.log(ContiguousArray([0, 1, 1, 1, 1, 1, 0, 0, 0]))

function ContinuousSubarraySum(nums, k) {

    let sum = 0;
    let map = new Map();

    map.set(0, -1);

    for (let i = 0; i < nums.length; i++) {

        sum += nums[i];

        let remainder = sum % k;

        if (map.has(remainder)) {

            if (i - map.get(remainder) >= 2) {
                return true
            }
        } else {
            map.set(remainder, i);
        }
    }
    return false;
}
// console.log(ContinuousSubarraySum([2, 4, 3], 6));
// console.log(ContinuousSubarraySum([7, 23, 1, 6, 7], 6));
// console.log(ContinuousSubarraySum([23, 2, 6, 4, 7], 13));
// console.log(ContinuousSubarraySum([7, 2, 4, 6, 6], 7));
// console.log(ContinuousSubarraySum([1, 3, 6, 0, 9, 6, 9], 7));

function SortArrMerge() {
    let arr2 = [1, 3, 4, 5, 7, 9, 11];
    let arr3 = [2, 4, 6, 8, 13];
    let merge = [];
    let w1 = 0;
    let w2 = 0;

    while (w1 < arr2.length && w2 < arr3.length) {

        if (arr2[w1] < arr3[w2] && arr2[w1] + 1 === arr3[w2]) {
            merge.push(arr2[w1], arr3[w2]);

            w1++;
            w2++;
        } else {
            merge.push(arr2[w1]);
            w1++;
        }
    }

    while (w1 < arr2.length) {
        merge.push(arr2[w1]);
        w1++;
    }
    while (w2 < arr3.length) {
        merge.push(arr3[w2]);
        w2++;
    }
    return merge

}
// console.log(SortArrMerge());

function BinarryFind(arr, k) {
    let l = 0; r = arr.length - 1;

    while (l <= r) {
        let mid = Math.floor((l + r) / 2);

        if (arr[mid] === k) {
            return 1;
        } else if (arr[mid] < k) {
            l = mid - 1;
        } else {
            r = mid + 1;
        }
    }
    return -1;
}
// console.log(BinarryFind([2, -2, 0, 4, 5], -2))

function BinarryLargSecond(arr, k) {
    let l = 0; r = arr.length - 1; res = -1;
    while (l <= r) {
        let mid = Math.floor((l + r) / 2);
        if (arr[mid] > k) {
            res = mid;
            r = mid - 1;
        } else {
            l = mid + 1;
        }
    }
    return arr[res];
}
// console.log(BinarryLargSecond([1, 2, 2, 4, 4, 5, 5, 6, 7, 8],3))