// 822 obf: bootstrap.bot
export class LinkedList {
    // 822 obf: bootstrap.bot._emq
    readonly field_602: { field_601: { next: unknown }; next: { field_601: unknown; next: unknown } };
    // 822 obf: bootstrap.bot._ems
    private field_603: { next: unknown };
    // 822 obf: bootstrap.bot.length
    length: number;

    // 822 obf: bootstrap.bot.<init>
    constructor() {
        this.field_602 = {} as { field_601: { next: unknown }; next: { field_601: unknown; next: unknown } };
        this.field_602.field_601 = this.field_602;
        this.field_602.next = this.field_602;
        this.field_603 = this.field_602;
        this.length = 0;
    }

    // 822 obf: bootstrap.bot._emu
    method_477(arg0: {
        // 822 obf: bootstrap.next
        next?: unknown;
        // 822 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 822 obf: bootstrap._cfi
        field_601: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('867 ' + arg0 + '867 ' + (arg0.__linked_list_root || '867 '));
        }
        this.field_602.next.field_601 = arg0;
        arg0.next = this.field_602.next;
        (this.field_602.next as
            | { field_601: unknown; next: unknown }
            | {
                  // 822 obf: bootstrap.next
                  next?: unknown;
                  // 822 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 822 obf: bootstrap._cfi
                  field_601: unknown;
              }) = arg0;
        arg0.field_601 = this.field_602;
        this.length++;
    }

    // 822 obf: bootstrap.bot._emy
    method_478(arg0: {
        // 822 obf: bootstrap.next
        next?: unknown;
        // 822 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 822 obf: bootstrap._cfi
        field_601: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('868 ' + arg0 + '868 ' + (arg0.__linked_list_root || '868 '));
        }
        this.field_602.field_601.next = arg0;
        arg0.field_601 = this.field_602.field_601;
        (this.field_602.field_601 as
            | { next: unknown }
            | {
                  // 822 obf: bootstrap.next
                  next?: unknown;
                  // 822 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 822 obf: bootstrap._cfi
                  field_601: unknown;
              }) = arg0;
        arg0.next = this.field_602;
        this.length++;
    }

    // 822 obf: bootstrap.bot._emz
    method_479(
        arg0: {
            // 822 obf: bootstrap.next
            next?: { field_601: unknown };
            // 822 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 822 obf: bootstrap._cfi
            field_601: { next: { field_601: unknown } };
        },
        arg1: {
            // 822 obf: bootstrap.next
            next: { field_601: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('869 ' + arg0 + '869 ' + (arg0.__linked_list_root || '869 '));
        }
        arg0.field_601 = arg1;
        arg0.next = arg1.next;
        arg0.next.field_601 = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 822 obf: bootstrap.bot._enb
    method_480(
        arg0: {
            // 822 obf: bootstrap.next
            next?: { field_601: { next: unknown } };
            // 822 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 822 obf: bootstrap._cfi
            field_601: { next: unknown };
        },
        arg1: {
            // 822 obf: bootstrap._cfi
            field_601: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('870 ' + arg0 + '870 ' + (arg0.__linked_list_root || '870 '));
        }
        arg0.field_601 = arg1.field_601;
        arg0.next = arg1;
        arg1.field_601.next = arg0;
        (arg1.field_601 as
            | { next: unknown }
            | {
                  // 822 obf: bootstrap.next
                  next?: { field_601: { next: unknown } };
                  // 822 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 822 obf: bootstrap._cfi
                  field_601: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 822 obf: bootstrap.bot.unlink
    unlink(
        arg0: {
            // 822 obf: bootstrap.next
            next: { field_601: { next: unknown } | undefined } | undefined;
            // 822 obf: bootstrap._cfi
            field_601: { next: { field_601: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('871 ' + arg0 + '871 ');
        }
        arg0!.field_601!.next = arg0!.next;
        arg0!.next.field_601 = arg0!.field_601;
        arg0!.field_601 = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 822 obf: bootstrap.bot._bkr
    method_33(): void {
        for (let var1 = this.method_474(); var1 !== null; var1 = this.method_475()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.field_602.next = this.field_602;
        this.field_602.field_601 = this.field_602;
        this.length = 0;
    }

    // 822 obf: bootstrap.bot._bln
    method_481(): number {
        return this.length;
    }

    // 822 obf: bootstrap.bot._bls
    method_474(): unknown {
        if (this.field_602.next === this.field_602) {
            return null;
        } else {
            this.field_603 = this.field_602.next.next as { next: unknown };
            return this.field_602.next;
        }
    }

    // 822 obf: bootstrap.bot._blt
    method_475(): unknown {
        if (this.field_603 === this.field_602) {
            return null;
        } else {
            const var1 = this.field_603;
            this.field_603 = this.field_603.next as { next: unknown };
            return var1;
        }
    }

    // 822 obf: bootstrap.bot._blv
    method_482(): unknown {
        if (this.field_602.field_601 === this.field_602) {
            return null;
        } else {
            return this.field_602.field_601;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
