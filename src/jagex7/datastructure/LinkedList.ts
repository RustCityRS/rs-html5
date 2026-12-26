// 831 obf: bootstrap.bfd
export class LinkedList {
    // 831 obf: bootstrap.bfd._ena
    readonly field_848: { field_847: { next: unknown }; next: { field_847: unknown; next: unknown } };
    // 831 obf: bootstrap.bfd._enc
    private field_849: { next: unknown };
    // 831 obf: bootstrap.bfd.length
    length: number;

    // 831 obf: bootstrap.bfd.<init>
    constructor() {
        this.field_848 = {} as { field_847: { next: unknown }; next: { field_847: unknown; next: unknown } };
        this.field_848.field_847 = this.field_848;
        this.field_848.next = this.field_848;
        this.field_849 = this.field_848;
        this.length = 0;
    }

    // 831 obf: bootstrap.bfd._ene
    method_150(arg0: {
        // 831 obf: bootstrap.next
        next?: unknown;
        // 831 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 831 obf: bootstrap._cgj
        field_847: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('130 ' + arg0 + '130 ' + (arg0.__linked_list_root || '130 '));
        }
        this.field_848.next.field_847 = arg0;
        arg0.next = this.field_848.next;
        (this.field_848.next as
            | { field_847: unknown; next: unknown }
            | {
                  // 831 obf: bootstrap.next
                  next?: unknown;
                  // 831 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 831 obf: bootstrap._cgj
                  field_847: unknown;
              }) = arg0;
        arg0.field_847 = this.field_848;
        this.length++;
    }

    // 831 obf: bootstrap.bfd._eni
    method_151(arg0: {
        // 831 obf: bootstrap.next
        next?: unknown;
        // 831 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 831 obf: bootstrap._cgj
        field_847: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('131 ' + arg0 + '131 ' + (arg0.__linked_list_root || '131 '));
        }
        this.field_848.field_847.next = arg0;
        arg0.field_847 = this.field_848.field_847;
        (this.field_848.field_847 as
            | { next: unknown }
            | {
                  // 831 obf: bootstrap.next
                  next?: unknown;
                  // 831 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 831 obf: bootstrap._cgj
                  field_847: unknown;
              }) = arg0;
        arg0.next = this.field_848;
        this.length++;
    }

    // 831 obf: bootstrap.bfd._enj
    method_152(
        arg0: {
            // 831 obf: bootstrap.next
            next?: { field_847: unknown };
            // 831 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 831 obf: bootstrap._cgj
            field_847: { next: { field_847: unknown } };
        },
        arg1: {
            // 831 obf: bootstrap.next
            next: { field_847: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('132 ' + arg0 + '132 ' + (arg0.__linked_list_root || '132 '));
        }
        arg0.field_847 = arg1;
        arg0.next = arg1.next;
        arg0.next.field_847 = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 831 obf: bootstrap.bfd._enk
    method_153(
        arg0: {
            // 831 obf: bootstrap.next
            next?: { field_847: { next: unknown } };
            // 831 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 831 obf: bootstrap._cgj
            field_847: { next: unknown };
        },
        arg1: {
            // 831 obf: bootstrap._cgj
            field_847: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('133 ' + arg0 + '133 ' + (arg0.__linked_list_root || '133 '));
        }
        arg0.field_847 = arg1.field_847;
        arg0.next = arg1;
        arg1.field_847.next = arg0;
        (arg1.field_847 as
            | { next: unknown }
            | {
                  // 831 obf: bootstrap.next
                  next?: { field_847: { next: unknown } };
                  // 831 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 831 obf: bootstrap._cgj
                  field_847: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 831 obf: bootstrap.bfd.unlink
    unlink(
        arg0: {
            // 831 obf: bootstrap.next
            next: { field_847: { next: unknown } | undefined } | undefined;
            // 831 obf: bootstrap._cgj
            field_847: { next: { field_847: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('134 ' + arg0 + '134 ');
        }
        arg0!.field_847!.next = arg0!.next;
        arg0!.next.field_847 = arg0!.field_847;
        arg0!.field_847 = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 831 obf: bootstrap.bfd._bfn
    method_154(): void {
        for (let var1 = this.getFirst(); var1 !== null; var1 = this.getNext()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.field_848.next = this.field_848;
        this.field_848.field_847 = this.field_848;
        this.length = 0;
    }

    // 831 obf: bootstrap.bfd._bmi
    method_155(): number {
        return this.length;
    }

    // 831 obf: bootstrap.bfd._bmn
    getFirst(): unknown {
        if (this.field_848.next === this.field_848) {
            return null;
        } else {
            this.field_849 = this.field_848.next.next as { next: unknown };
            return this.field_848.next;
        }
    }

    // 831 obf: bootstrap.bfd._bmo
    getNext(): unknown {
        if (this.field_849 === this.field_848) {
            return null;
        } else {
            const var1 = this.field_849;
            this.field_849 = this.field_849.next as { next: unknown };
            return var1;
        }
    }

    // 831 obf: bootstrap.bfd._bmp
    method_156(): unknown {
        if (this.field_848.field_847 === this.field_848) {
            return null;
        } else {
            return this.field_848.field_847;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
