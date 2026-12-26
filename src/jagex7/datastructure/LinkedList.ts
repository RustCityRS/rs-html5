// 855 obf: bootstrap.bcq
export class LinkedList {
    // 855 obf: bootstrap.bcq._ejg
    readonly field_792: { field_791: { next: unknown }; next: { field_791: unknown; next: unknown } };
    // 855 obf: bootstrap.bcq._eji
    private field_793: { next: unknown };
    // 855 obf: bootstrap.bcq.length
    length: number;

    // 855 obf: bootstrap.bcq.<init>
    constructor() {
        this.field_792 = {} as { field_791: { next: unknown }; next: { field_791: unknown; next: unknown } };
        this.field_792.field_791 = this.field_792;
        this.field_792.next = this.field_792;
        this.field_793 = this.field_792;
        this.length = 0;
    }

    // 855 obf: bootstrap.bcq._ejj
    method_445(arg0: {
        // 855 obf: bootstrap.next
        next?: unknown;
        // 855 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 855 obf: bootstrap._cfe
        field_791: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('921 ' + arg0 + '921 ' + (arg0.__linked_list_root || '921 '));
        }
        this.field_792.next.field_791 = arg0;
        arg0.next = this.field_792.next;
        (this.field_792.next as
            | { field_791: unknown; next: unknown }
            | {
                  // 855 obf: bootstrap.next
                  next?: unknown;
                  // 855 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 855 obf: bootstrap._cfe
                  field_791: unknown;
              }) = arg0;
        arg0.field_791 = this.field_792;
        this.length++;
    }

    // 855 obf: bootstrap.bcq._ejl
    method_446(arg0: {
        // 855 obf: bootstrap.next
        next?: unknown;
        // 855 obf: bootstrap.__linked_list_root
        __linked_list_root: string;
        // 855 obf: bootstrap._cfe
        field_791: unknown;
    }): void {
        if (arg0.next !== undefined) {
            throw new Error('922 ' + arg0 + '922 ' + (arg0.__linked_list_root || '922 '));
        }
        this.field_792.field_791.next = arg0;
        arg0.field_791 = this.field_792.field_791;
        (this.field_792.field_791 as
            | { next: unknown }
            | {
                  // 855 obf: bootstrap.next
                  next?: unknown;
                  // 855 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 855 obf: bootstrap._cfe
                  field_791: unknown;
              }) = arg0;
        arg0.next = this.field_792;
        this.length++;
    }

    // 855 obf: bootstrap.bcq._ejn
    method_447(
        arg0: {
            // 855 obf: bootstrap.next
            next?: { field_791: unknown };
            // 855 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 855 obf: bootstrap._cfe
            field_791: { next: { field_791: unknown } };
        },
        arg1: {
            // 855 obf: bootstrap.next
            next: { field_791: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('923 ' + arg0 + '923 ' + (arg0.__linked_list_root || '923 '));
        }
        arg0.field_791 = arg1;
        arg0.next = arg1.next;
        arg0.next.field_791 = arg0;
        arg1.next = arg0;
        this.length++;
    }

    // 855 obf: bootstrap.bcq._ejp
    method_448(
        arg0: {
            // 855 obf: bootstrap.next
            next?: { field_791: { next: unknown } };
            // 855 obf: bootstrap.__linked_list_root
            __linked_list_root: string;
            // 855 obf: bootstrap._cfe
            field_791: { next: unknown };
        },
        arg1: {
            // 855 obf: bootstrap._cfe
            field_791: { next: unknown };
        }
    ): void {
        if (arg0.next !== undefined) {
            throw new Error('924 ' + arg0 + '924 ' + (arg0.__linked_list_root || '924 '));
        }
        arg0.field_791 = arg1.field_791;
        arg0.next = arg1;
        arg1.field_791.next = arg0;
        (arg1.field_791 as
            | { next: unknown }
            | {
                  // 855 obf: bootstrap.next
                  next?: { field_791: { next: unknown } };
                  // 855 obf: bootstrap.__linked_list_root
                  __linked_list_root: string;
                  // 855 obf: bootstrap._cfe
                  field_791: { next: unknown };
              }) = arg0;
        this.length++;
    }

    // 855 obf: bootstrap.bcq.unlink
    unlink(
        arg0: {
            // 855 obf: bootstrap.next
            next: { field_791: { next: unknown } | undefined } | undefined;
            // 855 obf: bootstrap._cfe
            field_791: { next: { field_791: unknown } | undefined } | undefined;
        } | null
    ): void {
        if (arg0!.next === undefined) {
            throw new Error('925 ' + arg0 + '925 ');
        }
        arg0!.field_791!.next = arg0!.next;
        arg0!.next.field_791 = arg0!.field_791;
        arg0!.field_791 = undefined;
        arg0!.next = undefined;
        this.length--;
    }

    // 855 obf: bootstrap.bcq._bel
    method_380(): void {
        for (let var1 = this.getFirst(); var1 !== null; var1 = this.getNext()) {
            (this.unlink as ((arg0: typeof var1) => void) & typeof this.unlink)(var1);
        }
        this.field_792.next = this.field_792;
        this.field_792.field_791 = this.field_792;
        this.length = 0;
    }

    // 855 obf: bootstrap.bcq._blg
    method_449(): number {
        return this.length;
    }

    // 855 obf: bootstrap.bcq._blk
    getFirst(): unknown {
        if (this.field_792.next === this.field_792) {
            return null;
        } else {
            this.field_793 = this.field_792.next.next as { next: unknown };
            return this.field_792.next;
        }
    }

    // 855 obf: bootstrap.bcq._blm
    getNext(): unknown {
        if (this.field_793 === this.field_792) {
            return null;
        } else {
            const var1 = this.field_793;
            this.field_793 = this.field_793.next as { next: unknown };
            return var1;
        }
    }

    // 855 obf: bootstrap.bcq._blo
    method_450(): unknown {
        if (this.field_792.field_791 === this.field_792) {
            return null;
        } else {
            return this.field_792.field_791;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
