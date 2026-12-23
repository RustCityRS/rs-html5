// 858 h.gsr, bootstrap.le (module 220)
export interface PriorityNode {
    priority?: number;
    prev?: PriorityNode;
    next?: PriorityNode;
    unlink?(): void;
    onPriorityEvicted?(): void;
    [link: `prev${number}` | `next${number}`]: PriorityNode | undefined;
    [link: `unlink${number}`]: (() => void) | undefined;
}

interface PriorityListOptions {
    /** Link 1 uses prev/next/unlink. Asset jobs use link 2 to keep their other list membership. */
    link?: number;
    capacity?: number;
}

type Entry<T extends object> = T & PriorityNode & { priority: number };

/** Intrusive priority queue. Higher values come first, and equal priorities keep insertion order. */

export class PriorityList<T extends object> {
    private readonly capacity: number;
    private readonly prev: 'prev' | `prev${number}`;
    private readonly next: 'next' | `next${number}`;
    private readonly unlinkKey: 'unlink' | `unlink${number}`;
    private readonly head: PriorityNode = {};

    private cursor: PriorityNode;
    private length: number;

    private readonly unlink: (this: PriorityNode) => void;

    constructor({ link = 1, capacity = -1 }: PriorityListOptions = {}) {
        this.capacity = capacity;
        this.prev = link === 1 ? 'prev' : (`prev${link}` as const);
        this.next = link === 1 ? 'next' : (`next${link}` as const);
        this.unlinkKey = link === 1 ? 'unlink' : (`unlink${link}` as const);
        this.head[this.prev] = this.head;
        this.head[this.next] = this.head;
        this.cursor = this.head;
        this.length = 0;
        this.unlink = createUnlink(this.prev, this.next, this.unlinkKey, () => {
            this.length--;
        });
    }

    add(value: T, priority: number): boolean {
        for (let current = this.getFirst(); current !== null; current = this.getNext()) {
            if (priority > current.priority) {
                this.insertBefore(value, current, priority);
                if (this.capacity !== -1 && this.length > this.capacity) {
                    const last = this.getPrevious()!;
                    last.onPriorityEvicted?.();
                    last[this.unlinkKey]!();
                }
                return true;
            }
        }
        if (this.capacity !== -1 && this.length >= this.capacity) {
            return false;
        }
        this.insertBefore(value, this.head, priority);
        return true;
    }

    reset(): void {
        for (let current = this.getFirst(); current !== null; current = this.getNext()) {
            current[this.unlinkKey]!();
        }
        this.head[this.next] = this.head;
        this.head[this.prev] = this.head;
        this.length = 0;
    }

    getLength(): number {
        return this.length;
    }

    isFull(): boolean {
        return this.length === this.capacity;
    }

    canAdd(priority: number): boolean | undefined {
        if (this.length !== this.capacity) {
            return true;
        }
        const last = this.getPrevious();
        return last === null ? undefined : priority > last.priority;
    }

    private insertBefore(value: T, before: PriorityNode, priority: number): void {
        const node = value as PriorityNode;
        before[this.prev]![this.next] = node;
        node[this.prev] = before[this.prev];
        before[this.prev] = node;
        node[this.next] = before;
        node.priority = priority;
        if (node[this.unlinkKey] !== undefined) {
            throw new Error('891 ');
        }
        node[this.unlinkKey] = this.unlink;
        this.length++;
    }

    getFirst(): Entry<T> | null {
        const first = this.head[this.next]!;
        if (first === this.head) {
            return null;
        }
        // Advance before returning so callers can unlink the current job during iteration.
        this.cursor = first[this.next]!;
        return first as Entry<T>;
    }

    getNext(): Entry<T> | null {
        if (this.cursor === this.head) {
            return null;
        }
        const current = this.cursor;
        this.cursor = current[this.next]!;
        return current as Entry<T>;
    }

    getPrevious(): Entry<T> | null {
        return this.head[this.prev] === this.head ? null : (this.head[this.prev] as Entry<T>);
    }
}

function createUnlink(
    prev: 'prev' | `prev${number}`,
    next: 'next' | `next${number}`,
    unlinkKey: 'unlink' | `unlink${number}`,
    onRemove: () => void
) {
    return function unlink(this: PriorityNode): void {
        this[prev]![next] = this[next];
        this[next]![prev] = this[prev];
        this[prev] = undefined;
        this[next] = undefined;
        onRemove();
        this[unlinkKey] = undefined;
    };
}
