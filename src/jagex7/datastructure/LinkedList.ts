// 783 obf: bootstrap.cu
export class LinkedList {
    // 783 obf: bootstrap.cu._ehs
    readonly field_575: { field_574: { next: unknown }; next: { field_574: unknown; next: unknown } };
    // 783 obf: bootstrap.cu._eht
    private field_576: { next: unknown };
    // 783 obf: bootstrap.cu.length
    length: number;

    // 783 obf: bootstrap.cu.<init>
    constructor() {
        this.field_575 = {} as { field_574: { next: unknown }; next: { field_574: unknown; next: unknown } };
        this.field_575.field_574 = this.field_575;
        this.field_575.next = this.field_575;
        this.field_576 = this.field_575;
        this.length = 0;
    }

    // 783 obf: bootstrap.cu._ehu
    method_425(arg0: {
        // 783 obf: bootstrap.next
        next?: unknown;
        // 783 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 783 obf: bootstrap._cfc
        field_574: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('1025 ' + arg0 + '1025 ' + (arg0.__linked_list_root || '1025 '));
        }
        this.field_575.next.field_574 = arg0;
        arg0.next = this.field_575.next;
        (this.field_575.next as
            | { field_574: unknown; next: unknown }
            | {
                  // 783 obf: bootstrap.next
                  next?: unknown;
                  // 783 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 783 obf: bootstrap._cfc
                  field_574: unknown;
              }) = arg0;
        arg0.field_574 = this.field_575;
        this.length++;
    }

    // 783 obf: bootstrap.cu._ehx
    method_426(arg0: {
        // 783 obf: bootstrap.next
        next?: unknown;
        // 783 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 783 obf: bootstrap._cfc
        field_574: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('1026 ' + arg0 + '1026 ' + (arg0.__linked_list_root || '1026 '));
        }
        this.field_575.field_574.next = arg0;
        arg0.field_574 = this.field_575.field_574;
        (this.field_575.field_574 as
            | { next: unknown }
            | {
                  // 783 obf: bootstrap.next
                  next?: unknown;
                  // 783 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 783 obf: bootstrap._cfc
                  field_574: unknown;
              }) = arg0;
        arg0.next = this.field_575;
        this.length++;
    }

    // 783 obf: bootstrap.cu._ehy
    method_427(
        arg0: {
            // 783 obf: bootstrap.next
            next?: { field_574: unknown };
            // 783 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 783 obf: bootstrap._cfc
            field_574: { next: { field_574: unknown } };
        },
        arg1: {
            // 783 obf: bootstrap.next
            next: { field_574: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('1027 ' + arg0 + '1027 ' + (arg0.__linked_list_root || '1027 '));
        }
        arg0.field_574 = arg1;
        arg0.next = arg1.next;
        arg0.next.field_574 = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 783 obf: bootstrap.cu._eia
    method_428(
        arg0: {
            // 783 obf: bootstrap.next
            next?: { field_574: { next: unknown } };
            // 783 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 783 obf: bootstrap._cfc
            field_574: { next: unknown };
        },
        arg1: {
            // 783 obf: bootstrap._cfc
            field_574: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('1028 ' + arg0 + '1028 ' + (arg0.__linked_list_root || '1028 '));
        }
        arg0.field_574 = arg1.field_574;
        arg0.next = arg1;
        arg1.field_574.next = arg0;
        (arg1.field_574 as
            | { next: unknown }
            | {
                  // 783 obf: bootstrap.next
                  next?: { field_574: { next: unknown } };
                  // 783 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 783 obf: bootstrap._cfc
                  field_574: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 783 obf: bootstrap.cu.unlink
    unlink(
        arg0: {
            // 783 obf: bootstrap.next
            next: { field_574: { next: unknown } | undefined } | undefined;
            // 783 obf: bootstrap._cfc
            field_574: { next: { field_574: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('1029 ' + arg0 + '1029 ');
        }
        arg0!.field_574!.next = arg0!.next;
        arg0!.next.field_574 = arg0!.field_574;
        arg0!.field_574 = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 783 obf: bootstrap.cu._bki
    method_388(): void {
        for (let var1 = this.method_386(); var1 !== null; var1 = this.method_387()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.field_575.next = this.field_575;
        this.field_575.field_574 = this.field_575;
        this.length = 0;
    }

    // 783 obf: bootstrap.cu._bkz
    method_429(): number {
        return this.length;
    }

    // 783 obf: bootstrap.cu._blf
    method_386(): unknown {
        if (this.field_575.next === this.field_575) {
            return null;
        } else {
            this.field_576 = this.field_575.next.next as { next: unknown };
            return this.field_575.next;
        }
    }

    // 783 obf: bootstrap.cu._blh
    method_387(): unknown {
        if (this.field_576 === this.field_575) {
            return null;
        } else {
            const var1 = this.field_576;
            this.field_576 = this.field_576.next as { next: unknown };
            return var1;
        }
    }

    // 783 obf: bootstrap.cu._bli
    method_430(): unknown {
        if (this.field_575.field_574 === this.field_575) {
            return null;
        } else {
            return this.field_575.field_574;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
