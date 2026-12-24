class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

// let arr = [8, 20, 6, 2, 19, 31, 5, 10];
// let arr = [4, 5, 1, 9];
// let arr = [1, 2, 3, 4, 5];

let head = new Node(-1);
let current = head;

// for (let i = 1; i < arr.length; i++) {
//     let n = new Node(arr[i]);

//     current.next = n;
//     current = current.next
// }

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

class Node1 {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

function createList(arr) {
    let head = new Node1(arr[0]);
    let current = head;

    for (let i = 1; i < arr.length; i++) {
        current.next = new Node1(arr[i]);
        current = current.next;
    }

    return head;
}

let head1 = createList([1, 1, 5]);
let head2 = createList([3, 4, 5]);

function TwoSortLinkList(head1, head2) {
    let merge = head;

    let f = head1
    let s = head2

    while (f !== null && s !== null) {

        if (f.val <= s.val) {
            merge.next = f
            f = f.next;
        } else {
            merge.next = s;
            s = s.next;
        }
        merge = merge.next
    }

    while (f !== null) {
        merge.next = f
        f = f.next;
        merge = merge.next
    }

    while (s !== null) {
        merge.next = s
        s = s.next;
        merge = merge.next
    }

    return head.next;
}
// console.log(TwoSortLinkList(head1, head2))