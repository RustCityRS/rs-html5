// 789 obf: bootstrap.vg
export class LinkedList {
    // 789 obf: bootstrap.vg._ekd
    readonly field_729: { field_728: { next: unknown }; next: { field_728: unknown; next: unknown } };
    // 789 obf: bootstrap.vg._eke
    private field_730: { next: unknown };
    // 789 obf: bootstrap.vg.length
    length: number;

    // 789 obf: bootstrap.vg.<init>
    constructor() {
        this.field_729 = {} as { field_728: { next: unknown }; next: { field_728: unknown; next: unknown } };
        this.field_729.field_728 = this.field_729;
        this.field_729.next = this.field_729;
        this.field_730 = this.field_729;
        this.length = 0;
    }

    // 789 obf: bootstrap.vg._ekf
    method_579(arg0: {
        // 789 obf: bootstrap.next
        next?: unknown;
        // 789 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 789 obf: bootstrap._cfr
        field_728: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('563 ' + arg0 + '563 ' + (arg0.__linked_list_root || '563 '));
        }
        this.field_729.next.field_728 = arg0;
        arg0.next = this.field_729.next;
        (this.field_729.next as
            | { field_728: unknown; next: unknown }
            | {
                  // 789 obf: bootstrap.next
                  next?: unknown;
                  // 789 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 789 obf: bootstrap._cfr
                  field_728: unknown;
              }) = arg0;
        arg0.field_728 = this.field_729;
        this.length++;
    }

    // 789 obf: bootstrap.vg._ekh
    method_580(arg0: {
        // 789 obf: bootstrap.next
        next?: unknown;
        // 789 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 789 obf: bootstrap._cfr
        field_728: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('564 ' + arg0 + '564 ' + (arg0.__linked_list_root || '564 '));
        }
        this.field_729.field_728.next = arg0;
        arg0.field_728 = this.field_729.field_728;
        (this.field_729.field_728 as
            | { next: unknown }
            | {
                  // 789 obf: bootstrap.next
                  next?: unknown;
                  // 789 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 789 obf: bootstrap._cfr
                  field_728: unknown;
              }) = arg0;
        arg0.next = this.field_729;
        this.length++;
    }

    // 789 obf: bootstrap.vg._ekj
    method_581(
        arg0: {
            // 789 obf: bootstrap.next
            next?: { field_728: unknown };
            // 789 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 789 obf: bootstrap._cfr
            field_728: { next: { field_728: unknown } };
        },
        arg1: {
            // 789 obf: bootstrap.next
            next: { field_728: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('565 ' + arg0 + '565 ' + (arg0.__linked_list_root || '565 '));
        }
        arg0.field_728 = arg1;
        arg0.next = arg1.next;
        arg0.next.field_728 = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 789 obf: bootstrap.vg._ekk
    method_582(
        arg0: {
            // 789 obf: bootstrap.next
            next?: { field_728: { next: unknown } };
            // 789 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 789 obf: bootstrap._cfr
            field_728: { next: unknown };
        },
        arg1: {
            // 789 obf: bootstrap._cfr
            field_728: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('566 ' + arg0 + '566 ' + (arg0.__linked_list_root || '566 '));
        }
        arg0.field_728 = arg1.field_728;
        arg0.next = arg1;
        arg1.field_728.next = arg0;
        (arg1.field_728 as
            | { next: unknown }
            | {
                  // 789 obf: bootstrap.next
                  next?: { field_728: { next: unknown } };
                  // 789 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 789 obf: bootstrap._cfr
                  field_728: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 789 obf: bootstrap.vg.unlink
    unlink(
        arg0: {
            // 789 obf: bootstrap.next
            next: { field_728: { next: unknown } | undefined } | undefined;
            // 789 obf: bootstrap._cfr
            field_728: { next: { field_728: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('567 ' + arg0 + '567 ');
        }
        arg0!.field_728!.next = arg0!.next;
        arg0!.next.field_728 = arg0!.field_728;
        arg0!.field_728 = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 789 obf: bootstrap.vg._bkh
    method_444(): void {
        for (let var1 = this.method_150(); var1 !== null; var1 = this.method_151()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.field_729.next = this.field_729;
        this.field_729.field_728 = this.field_729;
        this.length = 0;
    }

    // 789 obf: bootstrap.vg._blb
    method_527(): number {
        return this.length;
    }

    // 789 obf: bootstrap.vg._blg
    method_150(): unknown {
        if (this.field_729.next === this.field_729) {
            return null;
        } else {
            this.field_730 = this.field_729.next.next as { next: unknown };
            return this.field_729.next;
        }
    }

    // 789 obf: bootstrap.vg._blh
    method_151(): unknown {
        if (this.field_730 === this.field_729) {
            return null;
        } else {
            const var1 = this.field_730;
            this.field_730 = this.field_730.next as { next: unknown };
            return var1;
        }
    }

    // 789 obf: bootstrap.vg._bli
    method_583(): unknown {
        if (this.field_729.field_728 === this.field_729) {
            return null;
        } else {
            return this.field_729.field_728;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
