class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

let arr = [8, 20, 6, 2, 19, 31, 5, 10];

let head = new Node(arr[0]);
let current = head;

// console.log(current)
for (let i = 1; i < arr.length; i++) {
    let n = new Node(arr[i]);

    current.next = n;
    current = current.next
}
// console.log(head) ;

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

function DeletePosition(position) {
    let current = head;
    let i = 0;

    while (i < position - 2 && current.next !== null) {
        current = current.next;
        i++;
    }
    current.next = current.next.next

    return head;

}
console.log(DeletePosition(3))