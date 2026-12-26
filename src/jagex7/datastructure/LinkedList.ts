// 854 obf: bootstrap.buy
export class LinkedList {
    // 854 obf: bootstrap.buy._ekk
    readonly field_578: { field_577: { next: unknown }; next: { field_577: unknown; next: unknown } };
    // 854 obf: bootstrap.buy._ekm
    private field_579: { next: unknown };
    // 854 obf: bootstrap.buy.length
    length: number;

    // 854 obf: bootstrap.buy.<init>
    constructor() {
        this.field_578 = {} as { field_577: { next: unknown }; next: { field_577: unknown; next: unknown } };
        this.field_578.field_577 = this.field_578;
        this.field_578.next = this.field_578;
        this.field_579 = this.field_578;
        this.length = 0;
    }

    // 854 obf: bootstrap.buy._ekn
    method_513(arg0: {
        // 854 obf: bootstrap.next
        next?: unknown;
        // 854 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 854 obf: bootstrap._cfp
        field_577: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('1130 ' + arg0 + '1130 ' + (arg0.__linked_list_root || '1130 '));
        }
        this.field_578.next.field_577 = arg0;
        arg0.next = this.field_578.next;
        (this.field_578.next as
            | { field_577: unknown; next: unknown }
            | {
                  // 854 obf: bootstrap.next
                  next?: unknown;
                  // 854 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 854 obf: bootstrap._cfp
                  field_577: unknown;
              }) = arg0;
        arg0.field_577 = this.field_578;
        this.length++;
    }

    // 854 obf: bootstrap.buy._ekq
    method_514(arg0: {
        // 854 obf: bootstrap.next
        next?: unknown;
        // 854 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 854 obf: bootstrap._cfp
        field_577: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('1131 ' + arg0 + '1131 ' + (arg0.__linked_list_root || '1131 '));
        }
        this.field_578.field_577.next = arg0;
        arg0.field_577 = this.field_578.field_577;
        (this.field_578.field_577 as
            | { next: unknown }
            | {
                  // 854 obf: bootstrap.next
                  next?: unknown;
                  // 854 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 854 obf: bootstrap._cfp
                  field_577: unknown;
              }) = arg0;
        arg0.next = this.field_578;
        this.length++;
    }

    // 854 obf: bootstrap.buy._ekr
    method_515(
        arg0: {
            // 854 obf: bootstrap.next
            next?: { field_577: unknown };
            // 854 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 854 obf: bootstrap._cfp
            field_577: { next: { field_577: unknown } };
        },
        arg1: {
            // 854 obf: bootstrap.next
            next: { field_577: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('1132 ' + arg0 + '1132 ' + (arg0.__linked_list_root || '1132 '));
        }
        arg0.field_577 = arg1;
        arg0.next = arg1.next;
        arg0.next.field_577 = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 854 obf: bootstrap.buy._eks
    method_516(
        arg0: {
            // 854 obf: bootstrap.next
            next?: { field_577: { next: unknown } };
            // 854 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 854 obf: bootstrap._cfp
            field_577: { next: unknown };
        },
        arg1: {
            // 854 obf: bootstrap._cfp
            field_577: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('1133 ' + arg0 + '1133 ' + (arg0.__linked_list_root || '1133 '));
        }
        arg0.field_577 = arg1.field_577;
        arg0.next = arg1;
        arg1.field_577.next = arg0;
        (arg1.field_577 as
            | { next: unknown }
            | {
                  // 854 obf: bootstrap.next
                  next?: { field_577: { next: unknown } };
                  // 854 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 854 obf: bootstrap._cfp
                  field_577: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 854 obf: bootstrap.buy.unlink
    unlink(
        arg0: {
            // 854 obf: bootstrap.next
            next: { field_577: { next: unknown } | undefined } | undefined;
            // 854 obf: bootstrap._cfp
            field_577: { next: { field_577: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('1134 ' + arg0 + '1134 ');
        }
        arg0!.field_577!.next = arg0!.next;
        arg0!.next.field_577 = arg0!.field_577;
        arg0!.field_577 = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 854 obf: bootstrap.buy._beq
    method_64(): void {
        for (let var1 = this.method_517(); var1 !== null; var1 = this.method_518()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.field_578.next = this.field_578;
        this.field_578.field_577 = this.field_578;
        this.length = 0;
    }

    // 854 obf: bootstrap.buy._blk
    method_68(): number {
        return this.length;
    }

    // 854 obf: bootstrap.buy._blp
    method_517(): unknown {
        if (this.field_578.next === this.field_578) {
            return null;
        } else {
            this.field_579 = this.field_578.next.next as { next: unknown };
            return this.field_578.next;
        }
    }

    // 854 obf: bootstrap.buy._blr
    method_518(): unknown {
        if (this.field_579 === this.field_578) {
            return null;
        } else {
            const var1 = this.field_579;
            this.field_579 = this.field_579.next as { next: unknown };
            return var1;
        }
    }

    // 854 obf: bootstrap.buy._blt
    method_519(): unknown {
        if (this.field_578.field_577 === this.field_578) {
            return null;
        } else {
            return this.field_578.field_577;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
