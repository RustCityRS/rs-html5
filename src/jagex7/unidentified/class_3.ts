import { RGBAImage } from '../image/RGBAImage';

// 783 obf: bootstrap.bag
export type class_3 = class_3Impl;
// 783 obf: bootstrap.bag
class class_3Impl {
    // 783 obf: bootstrap.bag._bsn
    field_1174: number;
    // 783 obf: bootstrap.bag._sjo
    private field_1176: { method_751: (arg0: class_3) => void; method_752: (arg0: class_3) => void } | undefined;
    // 783 obf: bootstrap.bag._brr
    readonly field_939: unknown;
    // 783 obf: bootstrap.bag._sjq
    field_1177: boolean;

    // 783 obf: bootstrap.bag.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1623 ');
        }
        this.field_1174 = -1;
        (this.field_1176 as
            | { method_751: (arg0: class_3) => void; method_752: (arg0: class_3) => void }
            | {
                  // 783 obf: bootstrap._bev
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_939 = arg1;
        this.field_1177 = false;
        if (this.field_1176 !== null) {
            this.field_1174 = arg0.getID();
            this.method_751();
            this.field_1177 = true;
        }
    }

    // 783 obf: bootstrap.bag._sjs
    method_920(): number {
        return this.field_1174;
    }

    // 783 obf: bootstrap.bag._sjt
    method_783(): { method_751: (arg0: class_3) => void; method_752: (arg0: class_3) => void } | undefined {
        return this.field_1176;
    }

    // 783 obf: bootstrap.bag._sju
    method_784(): unknown {
        return this.field_939;
    }

    // 783 obf: bootstrap.bag._oyi
    method_751(): void;
    method_751(this: class_3): void {
        this.field_1176!.method_751(this);
    }

    // 783 obf: bootstrap.bag._bjt
    method_921(): boolean {
        if (this.field_1176 === undefined || this.field_1176 === null || this.field_939 === undefined) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bag._sjv
    method_922(arg0: unknown): boolean {
        if (!this.field_1177) {
            return false;
        }
        if (arg0) {
            this.field_1177 = false;
        }
        return true;
    }

    // 783 obf: bootstrap.bag._it
    method_68(): void;
    method_68(this: class_3): void {
        if (this.method_921()) {
            this.field_1176!.method_752(this);
        } else {
            (RGBAImage.method_913 as ((arg0: class_3) => ReturnType<typeof RGBAImage.method_913>) & typeof RGBAImage.method_913)(this);
        }
    }

    // 783 obf: bootstrap.bag._sjx
    method_906(arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;
    }): void;
    method_906(
        this: class_3,
        arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        }
    ): void {
        (this.field_1176 as
            | { method_751: (arg0: class_3) => void; method_752: (arg0: class_3) => void }
            | {
                  // 783 obf: bootstrap._bev
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_1174 = arg0.getID();
        this.field_1176!.method_751(this);
        this.field_1177 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bag
export const class_3 = (
    arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;
    },
    arg1: unknown
) => {
    return new class_3Impl(arg0, arg1);
};
