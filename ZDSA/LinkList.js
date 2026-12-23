class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// let arr = [8, 20, 6, 2, 19, 31, 5, 10];
// let arr = [4, 5, 1, 9];
let arr = [1, 2, 3, 4, 5];

let head = new Node(arr[0]);
let current = head;

for (let i = 1; i < arr.length; i++) {
    let n = new Node(arr[i]);

    current.next = n;
    current = current.next
}

function MiddleLinkedList() {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    console.log(slow.data);
}
// MiddleLinkedList();

function DeletePosition(node) {
    let current = head;
    let i = 0;

    while (i < node - 2 && current.next !== null) {
        current = current.next;
        i++;
        console.log("first")
    }
    current.next = current.next.next;

    return current;

}
// console.log(DeletePosition(2))

function removeNthFromEnd(n) {
    let fast = head;
    let slow = head;
    let prev = null;

    while (0 < n) {
        fast = fast.next;
        n--;
    }

    while (fast !== null) {
        prev = slow
        fast = fast.next;
        slow = slow.next;
    }

    if (prev === null) {
        return head.next;
    }
    prev.next = slow.next;

    return prev;
};
// console.log(removeNthFromEnd(2));

function AddNthElement(node) {
    let cur = head;
    let i = 1;

    while (node > i) {
        cur.next;
        i++;
    }
    let n = new Node(10);
    n.next = cur.next;
    cur.next = n;

    return head;
}
// console.log(AddNthElement(2))

var reverseList = function () {
    let cur = head;
    let prev = null;

    while (cur !== null) {
        let forward = cur.next;
        cur.next = prev;
        prev = cur;
        cur = forward;
    }
    return prev;
};
// console.log(reverseList())

let arr2 = [1, 3, 4, 5, 7, 9, 11];
let arr3 = [2, 6, 8, 13];
let merge = [];
let w1 = 0;
let w2 = 0;

while (w1 < arr2.length && w2 < arr3.length) {

    if (arr2[w1] ) {

    }
}