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
console.log(removeNthFromEnd(2));