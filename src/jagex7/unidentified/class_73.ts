import { RGBAImage } from '../image/RGBAImage';

// 789 obf: bootstrap.boz
export type class_73 = class_73Impl;
// 789 obf: bootstrap.boz
class class_73Impl {
    // 789 obf: bootstrap.boz._bsv
    field_538: number;
    // 789 obf: bootstrap.boz._sth
    private field_867: { method_233: (arg0: class_73) => void; method_234: (arg0: class_73) => void } | undefined;
    // 789 obf: bootstrap.boz._bsd
    readonly field_311: unknown;
    // 789 obf: bootstrap.boz._sti
    field_868: boolean;

    // 789 obf: bootstrap.boz.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1164 ');
        }
        this.field_538 = -1;
        (this.field_867 as
            | { method_233: (arg0: class_73) => void; method_234: (arg0: class_73) => void }
            | {
                  // 789 obf: bootstrap._ber
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_311 = arg1;
        this.field_868 = false;
        if (this.field_867 !== null) {
            this.field_538 = arg0.getID();
            this.method_233();
            this.field_868 = true;
        }
    }

    // 789 obf: bootstrap.boz._stj
    method_855(): number {
        return this.field_538;
    }

    // 789 obf: bootstrap.boz._stk
    method_824(): { method_233: (arg0: class_73) => void; method_234: (arg0: class_73) => void } | undefined {
        return this.field_867;
    }

    // 789 obf: bootstrap.boz._stl
    method_249(): unknown {
        return this.field_311;
    }

    // 789 obf: bootstrap.boz._pfy
    method_233(): void;
    method_233(this: class_73): void {
        this.field_867!.method_233(this);
    }

    // 789 obf: bootstrap.boz._bjq
    method_856(): boolean {
        if (this.field_867 === undefined || this.field_867 === null || this.field_311 === undefined) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.boz._stm
    method_857(arg0: unknown): boolean {
        if (!this.field_868) {
            return false;
        }
        if (arg0) {
            this.field_868 = false;
        }
        return true;
    }

    // 789 obf: bootstrap.boz._jc
    method_135(): void;
    method_135(this: class_73): void {
        if (this.method_856()) {
            this.field_867!.method_234(this);
        } else {
            (RGBAImage.method_257 as ((arg0: class_73) => ReturnType<typeof RGBAImage.method_257>) & typeof RGBAImage.method_257)(this);
        }
    }

    // 789 obf: bootstrap.boz._stn
    method_250(arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;
    }): void;
    method_250(
        this: class_73,
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        }
    ): void {
        (this.field_867 as
            | { method_233: (arg0: class_73) => void; method_234: (arg0: class_73) => void }
            | {
                  // 789 obf: bootstrap._ber
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_538 = arg0.getID();
        this.field_867!.method_233(this);
        this.field_868 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.boz
export const class_73 = (
    arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;
    },
    arg1: unknown
) => {
    return new class_73Impl(arg0, arg1);
};
