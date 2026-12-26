// 858 obf: bootstrap.ur
export class LinkedList {
    // 858 obf: bootstrap.ur._ejx
    readonly head: { prev: { next: unknown }; next: { prev: unknown; next: unknown } };
    // 858 obf: bootstrap.ur._ejz
    private tail: { next: unknown };
    // 858 obf: bootstrap.ur.length
    length: number;

    // 858 obf: bootstrap.ur.<init>
    constructor() {
        this.head = {} as { prev: { next: unknown }; next: { prev: unknown; next: unknown } };
        this.head.prev = this.head;
        this.head.next = this.head;
        this.tail = this.head;
        this.length = 0;
    }

    // 858 obf: bootstrap.ur._ekb
    addFirst(arg0: {
        // 858 obf: bootstrap.next
        next?: unknown;
        // 858 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 858 obf: bootstrap._cgq
        prev: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('994 ' + arg0 + '994 ' + (arg0.__linked_list_root || '994 '));
        }
        this.head.next.prev = arg0;
        arg0.next = this.head.next;
        (this.head.next as
            | { prev: unknown; next: unknown }
            | {
                  // 858 obf: bootstrap.next
                  next?: unknown;
                  // 858 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 858 obf: bootstrap._cgq
                  prev: unknown;
              }) = arg0;
        arg0.prev = this.head;
        this.length++;
    }

    // 858 obf: bootstrap.ur._ekd
    addLast(arg0: {
        // 858 obf: bootstrap.next
        next?: unknown;
        // 858 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 858 obf: bootstrap._cgq
        prev: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('995 ' + arg0 + '995 ' + (arg0.__linked_list_root || '995 '));
        }
        this.head.prev.next = arg0;
        arg0.prev = this.head.prev;
        (this.head.prev as
            | { next: unknown }
            | {
                  // 858 obf: bootstrap.next
                  next?: unknown;
                  // 858 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 858 obf: bootstrap._cgq
                  prev: unknown;
              }) = arg0;
        arg0.next = this.head;
        this.length++;
    }

    // 858 obf: bootstrap.ur._ekf
    addBefore(
        arg0: {
            // 858 obf: bootstrap.next
            next?: { prev: unknown };
            // 858 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 858 obf: bootstrap._cgq
            prev: { next: { prev: unknown } };
        },
        arg1: {
            // 858 obf: bootstrap.next
            next: { prev: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('996 ' + arg0 + '996 ' + (arg0.__linked_list_root || '996 '));
        }
        arg0.prev = arg1;
        arg0.next = arg1.next;
        arg0.next.prev = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 858 obf: bootstrap.ur._ekh
    addAfter(
        arg0: {
            // 858 obf: bootstrap.next
            next?: { prev: { next: unknown } };
            // 858 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 858 obf: bootstrap._cgq
            prev: { next: unknown };
        },
        arg1: {
            // 858 obf: bootstrap._cgq
            prev: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('997 ' + arg0 + '997 ' + (arg0.__linked_list_root || '997 '));
        }
        arg0.prev = arg1.prev;
        arg0.next = arg1;
        arg1.prev.next = arg0;
        (arg1.prev as
            | { next: unknown }
            | {
                  // 858 obf: bootstrap.next
                  next?: { prev: { next: unknown } };
                  // 858 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 858 obf: bootstrap._cgq
                  prev: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 858 obf: bootstrap.ur.unlink
    unlink(
        arg0: {
            // 858 obf: bootstrap.next
            next: { prev: { next: unknown } | undefined } | undefined;
            // 858 obf: bootstrap._cgq
            prev: { next: { prev: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('998 ' + arg0 + '998 ');
        }
        arg0!.prev!.next = arg0!.next;
        arg0!.next.prev = arg0!.prev;
        arg0!.prev = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 858 obf: bootstrap.ur._bff
    reset(): void {
        for (let var1 = this.getFirst(); var1 !== null; var1 = this.getNext()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.head.next = this.head;
        this.head.prev = this.head;
        this.length = 0;
    }

    // 858 obf: bootstrap.ur._bme
    getLength(): number {
        return this.length;
    }

    // 858 obf: bootstrap.ur._bmi
    getFirst(): unknown {
        if (this.head.next === this.head) {
            return null;
        } else {
            this.tail = this.head.next.next as { next: unknown };
            return this.head.next;
        }
    }

    // 858 obf: bootstrap.ur._bmk
    getNext(): unknown {
        if (this.tail === this.head) {
            return null;
        } else {
            const var1 = this.tail;
            this.tail = this.tail.next as { next: unknown };
            return var1;
        }
    }

    // 858 obf: bootstrap.ur._bml
    getPrevious(): unknown {
        if (this.head.prev === this.head) {
            return null;
        } else {
            return this.head.prev;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
