// 858 f.djx, g.fsu, bootstrap.ur (module 103)
export class LinkedList {
    declare head: any;
    declare tail: any;
    declare length: number;
    constructor() {
        this.head = {};
        this.head.prev = this.head;
        this.head.next = this.head;
        this.tail = this.head;
        this.length = 0;
    }
    addFirst(value) {
        if (value.next !== undefined) {
            throw new Error('994 ' + value + '994 ' + (value.__linked_list_root || '994 '));
        }
        this.head.next.prev = value;
        value.next = this.head.next;
        this.head.next = value;
        value.prev = this.head;
        this.length++;
    }
    addLast(value) {
        if (value.next !== undefined) {
            throw new Error('995 ' + value + '995 ' + (value.__linked_list_root || '995 '));
        }
        this.head.prev.next = value;
        value.prev = this.head.prev;
        this.head.prev = value;
        value.next = this.head;
        this.length++;
    }
    addBefore(beforeNode, value) {
        if (beforeNode.next !== undefined) {
            throw new Error('996 ' + beforeNode + '996 ' + (beforeNode.__linked_list_root || '996 '));
        }
        beforeNode.prev = value;
        beforeNode.next = value.next;
        beforeNode.next.prev = beforeNode;
        value.next = beforeNode;
        this.length++;
    }
    addAfter(afterNode, value) {
        if (afterNode.next !== undefined) {
            throw new Error('997 ' + afterNode + '997 ' + (afterNode.__linked_list_root || '997 '));
        }
        afterNode.prev = value.prev;
        afterNode.next = value;
        value.prev.next = afterNode;
        value.prev = afterNode;
        this.length++;
    }
    unlink(node) {
        if (node.next === undefined) {
            throw new Error('998 ' + node + '998 ');
        }
        node.prev.next = node.next;
        node.next.prev = node.prev;
        node.prev = undefined;
        node.next = undefined;
        this.length--;
    }
    reset() {
        for (let node = this.getFirst(); node !== null; node = this.getNext()) {
            this.unlink(node);
        }
        this.head.next = this.head;
        this.head.prev = this.head;
        this.length = 0;
    }
    getLength() {
        return this.length;
    }
    getFirst() {
        if (this.head.next === this.head) {
            return null;
        } else {
            this.tail = this.head.next.next;
            return this.head.next;
        }
    }
    getNext() {
        if (this.tail === this.head) {
            return null;
        } else {
            const b = this.tail;
            this.tail = this.tail.next;
            return b;
        }
    }
    getPrevious() {
        if (this.head.prev === this.head) {
            return null;
        } else {
            return this.head.prev;
        }
    }
}
