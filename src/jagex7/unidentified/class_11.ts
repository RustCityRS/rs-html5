import { RGBAImage } from '../image/RGBAImage';

// 831 obf: bootstrap.bc
export type class_11 = class_11Impl;
// 831 obf: bootstrap.bc
class class_11Impl {
    // 831 obf: bootstrap.bc._btt
    field_1326: number;
    // 831 obf: bootstrap.bc._tpy
    private field_1328: { method_787: (arg0: class_11) => void; method_788: (arg0: class_11) => void } | undefined;
    // 831 obf: bootstrap.bc._btb
    readonly field_1254: unknown;
    // 831 obf: bootstrap.bc._tqa
    field_1329: boolean;

    // 831 obf: bootstrap.bc.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('743 ');
        }
        this.field_1326 = -1;
        (this.field_1328 as
            | { method_787: (arg0: class_11) => void; method_788: (arg0: class_11) => void }
            | {
                  // 831 obf: bootstrap._bgb
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_1254 = arg1;
        this.field_1329 = false;
        if (this.field_1328 !== null) {
            this.field_1326 = arg0.getID();
            this.method_787();
            this.field_1329 = true;
        }
    }

    // 831 obf: bootstrap.bc._tqb
    method_813(): number {
        return this.field_1326;
    }

    // 831 obf: bootstrap.bc._tqc
    method_814(): { method_787: (arg0: class_11) => void; method_788: (arg0: class_11) => void } | undefined {
        return this.field_1328;
    }

    // 831 obf: bootstrap.bc._tqd
    method_798(): unknown {
        return this.field_1254;
    }

    // 831 obf: bootstrap.bc._pvc
    method_787(): void;
    method_787(this: class_11): void {
        this.field_1328!.method_787(this);
    }

    // 831 obf: bootstrap.bc._bkx
    method_815(): boolean {
        if (this.field_1328 === undefined || this.field_1328 === null || this.field_1254 === undefined) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.bc._tqe
    method_816(arg0: unknown): boolean {
        if (!this.field_1329) {
            return false;
        }
        if (arg0) {
            this.field_1329 = false;
        }
        return true;
    }

    // 831 obf: bootstrap.bc._je
    method_420(): void;
    method_420(this: class_11): void {
        if (this.method_815()) {
            this.field_1328!.method_788(this);
        } else {
            (RGBAImage.method_806 as ((arg0: class_11) => ReturnType<typeof RGBAImage.method_806>) & typeof RGBAImage.method_806)(this);
        }
    }

    // 831 obf: bootstrap.bc._tqg
    method_799(arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;
    }): void;
    method_799(
        this: class_11,
        arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;
        }
    ): void {
        (this.field_1328 as
            | { method_787: (arg0: class_11) => void; method_788: (arg0: class_11) => void }
            | {
                  // 831 obf: bootstrap._bgb
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_1326 = arg0.getID();
        this.field_1328!.method_787(this);
        this.field_1329 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bc
export const class_11 = (
    arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;
    },
    arg1: unknown
) => {
    return new class_11Impl(arg0, arg1);
};
