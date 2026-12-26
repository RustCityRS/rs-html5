// 780 obf: bootstrap.cr
export class LinkedList {
    // 780 obf: bootstrap.cr._eie
    readonly field_735: { field_734: { next: unknown }; next: { field_734: unknown; next: unknown } };
    // 780 obf: bootstrap.cr._eif
    private field_736: { next: unknown };
    // 780 obf: bootstrap.cr.length
    length: number;

    // 780 obf: bootstrap.cr.<init>
    constructor() {
        this.field_735 = {} as { field_734: { next: unknown }; next: { field_734: unknown; next: unknown } };
        this.field_735.field_734 = this.field_735;
        this.field_735.next = this.field_735;
        this.field_736 = this.field_735;
        this.length = 0;
    }

    // 780 obf: bootstrap.cr._eih
    method_520(arg0: {
        // 780 obf: bootstrap.next
        next?: unknown;
        // 780 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 780 obf: bootstrap._cfm
        field_734: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('749 ' + arg0 + '749 ' + (arg0.__linked_list_root || '749 '));
        }
        this.field_735.next.field_734 = arg0;
        arg0.next = this.field_735.next;
        (this.field_735.next as
            | { field_734: unknown; next: unknown }
            | {
                  // 780 obf: bootstrap.next
                  next?: unknown;
                  // 780 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 780 obf: bootstrap._cfm
                  field_734: unknown;
              }) = arg0;
        arg0.field_734 = this.field_735;
        this.length++;
    }

    // 780 obf: bootstrap.cr._eij
    method_521(arg0: {
        // 780 obf: bootstrap.next
        next?: unknown;
        // 780 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 780 obf: bootstrap._cfm
        field_734: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('750 ' + arg0 + '750 ' + (arg0.__linked_list_root || '750 '));
        }
        this.field_735.field_734.next = arg0;
        arg0.field_734 = this.field_735.field_734;
        (this.field_735.field_734 as
            | { next: unknown }
            | {
                  // 780 obf: bootstrap.next
                  next?: unknown;
                  // 780 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 780 obf: bootstrap._cfm
                  field_734: unknown;
              }) = arg0;
        arg0.next = this.field_735;
        this.length++;
    }

    // 780 obf: bootstrap.cr._eik
    method_522(
        arg0: {
            // 780 obf: bootstrap.next
            next?: { field_734: unknown };
            // 780 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 780 obf: bootstrap._cfm
            field_734: { next: { field_734: unknown } };
        },
        arg1: {
            // 780 obf: bootstrap.next
            next: { field_734: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('751 ' + arg0 + '751 ' + (arg0.__linked_list_root || '751 '));
        }
        arg0.field_734 = arg1;
        arg0.next = arg1.next;
        arg0.next.field_734 = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 780 obf: bootstrap.cr._eil
    method_523(
        arg0: {
            // 780 obf: bootstrap.next
            next?: { field_734: { next: unknown } };
            // 780 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 780 obf: bootstrap._cfm
            field_734: { next: unknown };
        },
        arg1: {
            // 780 obf: bootstrap._cfm
            field_734: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('752 ' + arg0 + '752 ' + (arg0.__linked_list_root || '752 '));
        }
        arg0.field_734 = arg1.field_734;
        arg0.next = arg1;
        arg1.field_734.next = arg0;
        (arg1.field_734 as
            | { next: unknown }
            | {
                  // 780 obf: bootstrap.next
                  next?: { field_734: { next: unknown } };
                  // 780 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 780 obf: bootstrap._cfm
                  field_734: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 780 obf: bootstrap.cr.unlink
    unlink(
        arg0: {
            // 780 obf: bootstrap.next
            next: { field_734: { next: unknown } | undefined } | undefined;
            // 780 obf: bootstrap._cfm
            field_734: { next: { field_734: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('753 ' + arg0 + '753 ');
        }
        arg0!.field_734!.next = arg0!.next;
        arg0!.next.field_734 = arg0!.field_734;
        arg0!.field_734 = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 780 obf: bootstrap.cr._bkr
    method_179(): void {
        for (let var1 = this.method_382(); var1 !== null; var1 = this.method_383()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.field_735.next = this.field_735;
        this.field_735.field_734 = this.field_735;
        this.length = 0;
    }

    // 780 obf: bootstrap.cr._blj
    method_515(): number {
        return this.length;
    }

    // 780 obf: bootstrap.cr._blo
    method_382(): unknown {
        if (this.field_735.next === this.field_735) {
            return null;
        } else {
            this.field_736 = this.field_735.next.next as { next: unknown };
            return this.field_735.next;
        }
    }

    // 780 obf: bootstrap.cr._blq
    method_383(): unknown {
        if (this.field_736 === this.field_735) {
            return null;
        } else {
            const var1 = this.field_736;
            this.field_736 = this.field_736.next as { next: unknown };
            return var1;
        }
    }

    // 780 obf: bootstrap.cr._bls
    method_518(): unknown {
        if (this.field_735.field_734 === this.field_735) {
            return null;
        } else {
            return this.field_735.field_734;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
