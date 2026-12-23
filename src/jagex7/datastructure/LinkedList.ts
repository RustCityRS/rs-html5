// 858 f.djx, g.fsu, bootstrap.ur (module 103)
interface Links {
    prev?: Links;
    next?: Links;
    __linked_list_root?: unknown;
}

/** Intrusive circular list. The iteration cursor advances before an item can be removed. */
export class LinkedList<T extends object = object> {
    readonly head: Links = {};

    private tail: Links = this.head;
    private length = 0;

    constructor() {
        this.head.prev = this.head;
        this.head.next = this.head;
    }

    addFirst(value: T): void {
        this.insert(value, this.head, this.head.next!, '994 ');
    }

    addLast(value: T): void {
        this.insert(value, this.head.prev!, this.head, '995 ');
    }

    // The 858 API names these operations after the position of the existing anchor.
    addBefore(value: T, anchor: T): void {
        const node = anchor as Links;
        this.insert(value, node, node.next!, '996 ');
    }

    addAfter(value: T, anchor: T): void {
        const node = anchor as Links;
        this.insert(value, node.prev!, node, '997 ');
    }

    private insert(value: T, prev: Links, next: Links, error: string): void {
        const node = value as Links;
        if (node.next !== undefined) {
            throw new Error(error + value + error + (node.__linked_list_root || error));
        }
        node.prev = prev;
        node.next = next;
        prev.next = node;
        next.prev = node;
        this.length++;
    }

    unlink(value: T): void {
        const node = value as Links;
        if (node.next === undefined) {
            throw new Error('998 ' + value + '998 ');
        }
        node.prev!.next = node.next;
        node.next.prev = node.prev;
        node.prev = undefined;
        node.next = undefined;
        this.length--;
    }

    reset(): void {
        for (let node = this.getFirst(); node !== null; node = this.getNext()) {
            this.unlink(node);
        }
        this.head.next = this.head;
        this.head.prev = this.head;
        this.length = 0;
    }

    getLength(): number {
        return this.length;
    }

    getFirst(): T | null {
        const first = this.head.next!;
        if (first === this.head) {
            return null;
        }
        this.tail = first.next!;
        return first as T;
    }

    getNext(): T | null {
        if (this.tail === this.head) {
            return null;
        }
        const current = this.tail;
        this.tail = current.next!;
        return current as T;
    }

    getPrevious(): T | null {
        return this.head.prev === this.head ? null : (this.head.prev as T);
    }
}
