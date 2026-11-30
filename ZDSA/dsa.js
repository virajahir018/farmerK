function FoundDuplicate(nums) {

    let duplicate = [];
    let store = [nums[0]];

    for (let i = 1; i < nums.length; i++) {

        let found = false;

        for (let j = 0; j < store.length; j++) {
            if (nums[i] === store[j]) {
                found = true;
                break;
            }
        }

        if (found) {
            duplicate.push(nums[i]);
        } else {
            store.push(nums[i])
        }
    }

    // console.log("Duplicate:", duplicate);
    // console.log("Store:", store);

}
FoundDuplicate([1, 2, 3, 2, 4, 1])

function SecoundLargest(nums) {

    let largest = 0;
    let secound = 0;

    for (const num of nums) {

        if (num > largest) {
            secound = largest;
            largest = num;
        } else if (num < largest && num > secound) {
            secound = num
        }
    }

    // console.log(nums)
    // console.log("Highrest : ", largest)
    // console.log("Secouns highest : ", secound)

}
SecoundLargest([23, 5, 21, 8, 20])

function Practice(nums, nums1, str) {
    // const s = nums.reduce((t, c) => {
    //     return t += c;
    // }, 0)

    // nums.reverse()

    // console.log(nums.join(" "))

    // console.log(nums.concat(nums1));

    // console.log(nums.flat())

    // let r = str.at(-1)
    // console.log(str.indexOf(r))

    // console.log(str.split("").reverse().join(""));


    let obj = {};

    let num = 80

    for (const i of nums1) {
        obj[i] = (obj[i] || 0) + 1
    }
    obj.num = 80

    // console.log(obj)

}
Practice([10, 20, 30, [40, 50]], [60, 70, 70, 80, 80, 80], ("hello"))

function Even(nums) {
    const r = nums.filter((num) => num % 2 === 0)
    // console.log(r)
}
Even([1, 2, 3, 4, 5, 6])

function Sum(nums) {
    const r = nums.reduce((s, c) => s += c, 0)
    // console.log(r)
}
Sum([10, 20, 30, 40])

function Slargest(nums) {

    let largest = 0;
    let secound = 0;

    for (const num of nums) {

        if (num > largest) {

            secound = largest
            largest = num;
        } else if (num < largest && num > secound) {
            secound = num
        }
    }

    // return console.log(secound)
}
Slargest([23, 5, 8, 23, 23])


function Palindrome(str) {

    const r = str.split("").reverse().join("");

    if (str === r) {
        // console.log(str, "Is palindrome")
    } else {
        // console.log(str, "Is not palindrome")
    }
}
Palindrome("madam")


function Palindrome2(str) {
    let left = 0;
    let right = str.length - 1;
    let match = true;

    while (left < right) {

        if (str[left] !== str[right]) {
            match = false;
            break;
        }

        left++;
        right--;
    }

    if (match) {
        // console.log(str, "is palindrome")
    } else {
        // console.log(str, "is not palindrome")
    }
}
Palindrome2("madamm")


function FoundC(str) {

    let obj = {};

    for (const s of str) {
        obj[s] = (obj[s] || 0) + 1;
    }

    // console.log(obj)
}
FoundC("hello");


function RemoveDuplicate(nums) {

    let n = [];

    for (const num of nums) {
        if (!n.includes(num)) {
            n.push(num);
        }
    }

    // console.log(n)

}
RemoveDuplicate([1, 2, 2, 3, 3]);


function RemoveDuplicate2(nums) {

    const n = [...new Set(nums)];

    // console.log(n)

}
RemoveDuplicate2([1, 2, 2, 3, 3]);


function Anagram(str, check) {

    if (str.length !== check.length) {
        // return console.log(check, "Is not anagram");
    }

    let obj = {};

    for (const char of str) {

        obj[char] = (obj[char] || 0) + 1
    }

    let match = true;

    for (const s of check) {

        if (!obj[s]) {
            match = false;
            break;
        }

        obj[s]--;
    }

    if (match) {
        // console.log(check, "is anagram")
    } else {
        // console.log(check, "is not anagram")
    }

}
Anagram("listen", "silentt");


function Missing(nums) {

    let n = nums.length + 1;

    let nSum = n * (n + 1) / 2;

    let numsSum = nums.reduce((sum, num) => sum + num, 0)

    let result = nSum - numsSum;

    // console.log(result)
}
Missing([1, 2, 3, 5]);


function Sum3(nums) {
    let result = [];

    nums.sort((a, b) => a - b);


    for (let i = 0; i < nums.length - 2; i++) {

        let left = i + 1;
        let right = nums.length - 1;

        let sum = 0;

        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        while (left < right) {

            sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {

                result.push([nums[i], nums[left], nums[right]]);

                left++;
                right--;

            } else if (sum > 0) {
                right--;
            } else {
                left++;
            }
        }

    }

    // console.log(result);

}
Sum3([1, 2, 0, 1, 0, 0, 0, 0])


// let nums = [1, 2, 3, 4, 5, 6, 7];
// let k = 3;

function Rotate(left, right) {

    if (k > nums.length) {
        k = k % nums.length;
    }


    while (left < right) {

        [nums[left], nums[right]] = [nums[right], nums[left]];

        left++;
        right--;
    }

    // console.log(nums)
}
// Rotate(0, nums.length - 1,);
// Rotate(0, k - 1,);
// Rotate(k, nums.length - 1,);


function SlidingWindo() {

    let nums = [1, 4, 2, 10, 23, 3, 1, 0, 20];
    let k = 4;
    let sum = 0;

    function subArr() {

        for (let i = 0; i < k; i++) {
            sum += nums[i];
        }

        let Max = sum;
        let maxNums = 0;

        for (let i = k; i < nums.length; i++) {


            sum += nums[i];
            sum -= nums[i - k];

            if (sum > Max) {
                Max = sum;
                maxNums = i - k + 1;
            }
        }

        maxNums = nums.slice(maxNums, maxNums + k)

        console.log(Max)
        console.log(maxNums)
    }

    // subArr();
}
SlidingWindo();


// let nums = [1,1, 2, 3, 4, 5];
// let k = 3;
function R(l, r) {

    while (l < r) {
        [nums[l], nums[r]] = [nums[r], nums[l]];

        l++;
        r--;
    }
    // console.log(nums)
}
// R(0, nums.length - 1);
// R(0, k - 1);
// R(k, nums.length - 1)

function subArr(arr, k) {
    let sum = 0;
    let maxArr = arr.slice(0, k);

    for (let i = 0; i < k; i++) {
        sum += arr[i];
    }

    let max = sum;

    for (let i = k; i < arr.length; i++) {
        sum += arr[i];
        sum -= arr[i - k];

        if (sum < max) {
            maxArr = arr.slice(i - k + 1, i + 1);
        }

        max = Math.min(max, sum);
    }

    console.log(max);
    console.log(maxArr);

}
subArr([1, 4, 10, 2, 3, 23, 5, 20, 21], 4);

function LongestConsecutiveSequence(nums) {
    nums.sort((a, b) => a - b);

    let count = 1
    let maxLength = 1;

    for (let i = 1; i < nums.length; i++) {

        if (nums[i] === nums[i - 1] + 1) {
            count++;
        }

        maxLength = Math.max(maxLength, count);

    }
    return maxLength;
}
// console.log(LongestConsecutiveSequence([100, 4, 200, 1, 3, 2]))
// console.log(LongestConsecutiveSequence([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]))
// console.log(LongestConsecutiveSequence([1, 0, 1, 2]))