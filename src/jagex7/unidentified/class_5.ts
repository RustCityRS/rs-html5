import { RGBAImage } from '../image/RGBAImage';

// 780 obf: bootstrap.bap
export type class_5 = class_5Impl;
// 780 obf: bootstrap.bap
class class_5Impl {
    // 780 obf: bootstrap.bap._bsu
    field_1064: number;
    // 780 obf: bootstrap.bap._sjh
    private field_1066: { method_909: (arg0: class_5) => void; method_910: (arg0: class_5) => void } | undefined;
    // 780 obf: bootstrap.bap._bsa
    readonly field_1051: unknown;
    // 780 obf: bootstrap.bap._sji
    field_1067: boolean;

    // 780 obf: bootstrap.bap.<init>
    constructor(
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1339 ');
        }
        this.field_1064 = -1;
        (this.field_1066 as
            | { method_909: (arg0: class_5) => void; method_910: (arg0: class_5) => void }
            | {
                  // 780 obf: bootstrap._bfj
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_1051 = arg1;
        this.field_1067 = false;
        if (this.field_1066 !== null) {
            this.field_1064 = arg0.getID();
            this.method_909();
            this.field_1067 = true;
        }
    }

    // 780 obf: bootstrap.bap._sjj
    method_931(): number {
        return this.field_1064;
    }

    // 780 obf: bootstrap.bap._sjk
    method_240(): { method_909: (arg0: class_5) => void; method_910: (arg0: class_5) => void } | undefined {
        return this.field_1066;
    }

    // 780 obf: bootstrap.bap._sjl
    method_243(): unknown {
        return this.field_1051;
    }

    // 780 obf: bootstrap.bap._oyz
    method_909(): void;
    method_909(this: class_5): void {
        this.field_1066!.method_909(this);
    }

    // 780 obf: bootstrap.bap._bkc
    method_932(): boolean {
        if (this.field_1066 === undefined || this.field_1066 === null || this.field_1051 === undefined) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.bap._sjm
    method_933(arg0: unknown): boolean {
        if (!this.field_1067) {
            return false;
        }
        if (arg0) {
            this.field_1067 = false;
        }
        return true;
    }

    // 780 obf: bootstrap.bap._iq
    method_607(): void;
    method_607(this: class_5): void {
        if (this.method_932()) {
            this.field_1066!.method_910(this);
        } else {
            (RGBAImage.method_924 as ((arg0: class_5) => ReturnType<typeof RGBAImage.method_924>) & typeof RGBAImage.method_924)(this);
        }
    }

    // 780 obf: bootstrap.bap._sjo
    method_917(arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;
    }): void;
    method_917(
        this: class_5,
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        }
    ): void {
        (this.field_1066 as
            | { method_909: (arg0: class_5) => void; method_910: (arg0: class_5) => void }
            | {
                  // 780 obf: bootstrap._bfj
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_1064 = arg0.getID();
        this.field_1066!.method_909(this);
        this.field_1067 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bap
export const class_5 = (
    arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;
    },
    arg1: unknown
) => {
    return new class_5Impl(arg0, arg1);
};
