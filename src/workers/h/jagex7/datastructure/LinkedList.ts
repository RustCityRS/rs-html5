// 855 obf: h.fsu
export class LinkedList {
    // 855 obf: h.fsu._ghl
    private readonly head: { prev: { next: unknown }; next: { prev: unknown; next: unknown } };
    // 855 obf: h.fsu._ghn
    private tail: { next: unknown };
    // 855 obf: h.fsu.length
    length: number;

    // 855 obf: h.fsu.<init>
    constructor() {
        this.head = {} as { prev: { next: unknown }; next: { prev: unknown; next: unknown } };
        this.head.prev = this.head;
        this.head.next = this.head;
        this.tail = this.head;
        this.length = 0;
    }

    // 855 obf: h.fsu._cnv
    addFirst(arg0: {
        // 855 obf: h.next
        next?: unknown;
        // 855 obf: h.__linked_list_root
        __linked_list_root: string;
        // 855 obf: h._ghm
        prev: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('2512 ' + arg0 + '2512 ' + (arg0.__linked_list_root || '2512 '));
        }
        this.head.next.prev = arg0;
        arg0.next = this.head.next;
        (this.head.next as
            | { prev: unknown; next: unknown }
            | {
                  // 855 obf: h.next
                  next?: unknown;
                  // 855 obf: h.__linked_list_root
                  __linked_list_root: string;
                  // 855 obf: h._ghm
                  prev: unknown;
              }) = arg0;
        arg0.prev = this.head;
        this.length++;
    }

    // 855 obf: h.fsu._cnx
    addLast(arg0: {
        // 855 obf: h.next
        next?: unknown;
        // 855 obf: h.__linked_list_root
        __linked_list_root: string;
        // 855 obf: h._ghm
        prev: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('2513 ' + arg0 + '2513 ' + (arg0.__linked_list_root || '2513 '));
        }
        this.head.prev.next = arg0;
        arg0.prev = this.head.prev;
        (this.head.prev as
            | { next: unknown }
            | {
                  // 855 obf: h.next
                  next?: unknown;
                  // 855 obf: h.__linked_list_root
                  __linked_list_root: string;
                  // 855 obf: h._ghm
                  prev: unknown;
              }) = arg0;
        arg0.next = this.head;
        this.length++;
    }

    // 855 obf: h.fsu._ghp
    addBefore(
        arg0: {
            // 855 obf: h.next
            next?: { prev: unknown };
            // 855 obf: h.__linked_list_root
            __linked_list_root: string;
            // 855 obf: h._ghm
            prev: { next: { prev: unknown } };
        },
        arg1: {
            // 855 obf: h.next
            next: { prev: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('2514 ' + arg0 + '2514 ' + (arg0.__linked_list_root || '2514 '));
        }
        arg0.prev = arg1;
        arg0.next = arg1.next;
        arg0.next.prev = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 855 obf: h.fsu._ghq
    addAfter(
        arg0: {
            // 855 obf: h.next
            next?: { prev: { next: unknown } };
            // 855 obf: h.__linked_list_root
            __linked_list_root: string;
            // 855 obf: h._ghm
            prev: { next: unknown };
        },
        arg1: {
            // 855 obf: h._ghm
            prev: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('2515 ' + arg0 + '2515 ' + (arg0.__linked_list_root || '2515 '));
        }
        arg0.prev = arg1.prev;
        arg0.next = arg1;
        arg1.prev.next = arg0;
        (arg1.prev as
            | { next: unknown }
            | {
                  // 855 obf: h.next
                  next?: { prev: { next: unknown } };
                  // 855 obf: h.__linked_list_root
                  __linked_list_root: string;
                  // 855 obf: h._ghm
                  prev: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 855 obf: h.fsu.unlink
    unlink(
        arg0: {
            // 855 obf: h.next
            next: { prev: { next: unknown } | undefined } | undefined;
            // 855 obf: h._ghm
            prev: { next: { prev: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('2516 ' + arg0 + '2516 ');
        }
        arg0!.prev!.next = arg0!.next;
        arg0!.next.prev = arg0!.prev;
        arg0!.prev = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 855 obf: h.fsu._yh
    reset(): void {
        for (let var1 = this.getFirst(); var1 !== null; var1 = this.getNext()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.head.next = this.head;
        this.head.prev = this.head;
        this.length = 0;
    }

    // 855 obf: h.fsu._bum
    getLength(): number {
        return this.length;
    }

    // 855 obf: h.fsu._bup
    getFirst(): unknown {
        if (this.head.next === this.head) {
            return null;
        } else {
            this.tail = this.head.next.next as { next: unknown };
            return this.head.next;
        }
    }

    // 855 obf: h.fsu._bur
    getNext(): unknown {
        if (this.tail === this.head) {
            return null;
        } else {
            const var1 = this.tail;
            this.tail = this.tail.next as { next: unknown };
            return var1;
        }
    }

    // 855 obf: h.fsu._but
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
