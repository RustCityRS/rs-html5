// 858 obf: f.djx
export class LinkedList {
    // 858 obf: f.djx._ghl
    private readonly head: { prev: { next: unknown }; next: { prev: unknown; next: unknown } };
    // 858 obf: f.djx._ghn
    private tail: { next: unknown };
    // 858 obf: f.djx.length
    length: number;

    // 858 obf: f.djx.<init>
    constructor() {
        this.head = {} as { prev: { next: unknown }; next: { prev: unknown; next: unknown } };
        this.head.prev = this.head;
        this.head.next = this.head;
        this.tail = this.head;
        this.length = 0;
    }

    // 858 obf: f.djx._cnv
    addFirst(arg0: {
        // 858 obf: f.next
        next?: unknown;
        // 858 obf: f.__linked_list_root
        __linked_list_root: string;
        // 858 obf: f._ghm
        prev: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('1788 ' + arg0 + '1788 ' + (arg0.__linked_list_root || '1788 '));
        }
        this.head.next.prev = arg0;
        arg0.next = this.head.next;
        (this.head.next as
            | { prev: unknown; next: unknown }
            | {
                  // 858 obf: f.next
                  next?: unknown;
                  // 858 obf: f.__linked_list_root
                  __linked_list_root: string;
                  // 858 obf: f._ghm
                  prev: unknown;
              }) = arg0;
        arg0.prev = this.head;
        this.length++;
    }

    // 858 obf: f.djx._cnx
    addLast(arg0: {
        // 858 obf: f.next
        next?: unknown;
        // 858 obf: f.__linked_list_root
        __linked_list_root: string;
        // 858 obf: f._ghm
        prev: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('1789 ' + arg0 + '1789 ' + (arg0.__linked_list_root || '1789 '));
        }
        this.head.prev.next = arg0;
        arg0.prev = this.head.prev;
        (this.head.prev as
            | { next: unknown }
            | {
                  // 858 obf: f.next
                  next?: unknown;
                  // 858 obf: f.__linked_list_root
                  __linked_list_root: string;
                  // 858 obf: f._ghm
                  prev: unknown;
              }) = arg0;
        arg0.next = this.head;
        this.length++;
    }

    // 858 obf: f.djx._ghp
    addBefore(
        arg0: {
            // 858 obf: f.next
            next?: { prev: unknown };
            // 858 obf: f.__linked_list_root
            __linked_list_root: string;
            // 858 obf: f._ghm
            prev: { next: { prev: unknown } };
        },
        arg1: {
            // 858 obf: f.next
            next: { prev: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('1790 ' + arg0 + '1790 ' + (arg0.__linked_list_root || '1790 '));
        }
        arg0.prev = arg1;
        arg0.next = arg1.next;
        arg0.next.prev = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 858 obf: f.djx._ghq
    addAfter(
        arg0: {
            // 858 obf: f.next
            next?: { prev: { next: unknown } };
            // 858 obf: f.__linked_list_root
            __linked_list_root: string;
            // 858 obf: f._ghm
            prev: { next: unknown };
        },
        arg1: {
            // 858 obf: f._ghm
            prev: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('1791 ' + arg0 + '1791 ' + (arg0.__linked_list_root || '1791 '));
        }
        arg0.prev = arg1.prev;
        arg0.next = arg1;
        arg1.prev.next = arg0;
        (arg1.prev as
            | { next: unknown }
            | {
                  // 858 obf: f.next
                  next?: { prev: { next: unknown } };
                  // 858 obf: f.__linked_list_root
                  __linked_list_root: string;
                  // 858 obf: f._ghm
                  prev: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 858 obf: f.djx.unlink
    unlink(
        arg0: {
            // 858 obf: f.next
            next: { prev: { next: unknown } | undefined } | undefined;
            // 858 obf: f._ghm
            prev: { next: { prev: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('1792 ' + arg0 + '1792 ');
        }
        arg0!.prev!.next = arg0!.next;
        arg0!.next.prev = arg0!.prev;
        arg0!.prev = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 858 obf: f.djx._yh
    reset(): void {
        for (let var1 = this.getFirst(); var1 !== null; var1 = this.getNext()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.head.next = this.head;
        this.head.prev = this.head;
        this.length = 0;
    }

    // 858 obf: f.djx._bum
    getLength(): number {
        return this.length;
    }

    // 858 obf: f.djx._bup
    getFirst(): unknown {
        if (this.head.next === this.head) {
            return null;
        } else {
            this.tail = this.head.next.next as { next: unknown };
            return this.head.next;
        }
    }

    // 858 obf: f.djx._bur
    getNext(): unknown {
        if (this.tail === this.head) {
            return null;
        } else {
            const var1 = this.tail;
            this.tail = this.tail.next as { next: unknown };
            return var1;
        }
    }

    // 858 obf: f.djx._but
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
