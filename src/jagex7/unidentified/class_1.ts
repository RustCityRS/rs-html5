import { RGBAImage } from '../image/RGBAImage';

// 822 obf: bootstrap.bab
export type class_1 = class_1Impl;
// 822 obf: bootstrap.bab
class class_1Impl {
    // 822 obf: bootstrap.bab._btc
    field_674: number;
    // 822 obf: bootstrap.bab._tge
    private field_676: { method_399: (arg0: class_1) => void; method_400: (arg0: class_1) => void } | undefined;
    // 822 obf: bootstrap.bab._bsh
    readonly field_539: unknown;
    // 822 obf: bootstrap.bab._tgf
    field_677: boolean;

    // 822 obf: bootstrap.bab.<init>
    constructor(
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1481 ');
        }
        this.field_674 = -1;
        (this.field_676 as
            | { method_399: (arg0: class_1) => void; method_400: (arg0: class_1) => void }
            | {
                  // 822 obf: bootstrap._bfm
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_539 = arg1;
        this.field_677 = false;
        if (this.field_676 !== null) {
            this.field_674 = arg0.getID();
            this.method_399();
            this.field_677 = true;
        }
    }

    // 822 obf: bootstrap.bab._tgg
    method_568(): number {
        return this.field_674;
    }

    // 822 obf: bootstrap.bab._tgh
    method_569(): { method_399: (arg0: class_1) => void; method_400: (arg0: class_1) => void } | undefined {
        return this.field_676;
    }

    // 822 obf: bootstrap.bab._tgi
    method_554(): unknown {
        return this.field_539;
    }

    // 822 obf: bootstrap.bab._pnv
    method_399(): void;
    method_399(this: class_1): void {
        this.field_676!.method_399(this);
    }

    // 822 obf: bootstrap.bab._bkc
    method_570(): boolean {
        if (this.field_676 === undefined || this.field_676 === null || this.field_539 === undefined) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.bab._tgj
    method_571(arg0: unknown): boolean {
        if (!this.field_677) {
            return false;
        }
        if (arg0) {
            this.field_677 = false;
        }
        return true;
    }

    // 822 obf: bootstrap.bab._jk
    method_150(): void;
    method_150(this: class_1): void {
        if (this.method_570()) {
            this.field_676!.method_400(this);
        } else {
            (RGBAImage.method_562 as ((arg0: class_1) => ReturnType<typeof RGBAImage.method_562>) & typeof RGBAImage.method_562)(this);
        }
    }

    // 822 obf: bootstrap.bab._tgl
    method_555(arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;
    }): void;
    method_555(
        this: class_1,
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        }
    ): void {
        (this.field_676 as
            | { method_399: (arg0: class_1) => void; method_400: (arg0: class_1) => void }
            | {
                  // 822 obf: bootstrap._bfm
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_674 = arg0.getID();
        this.field_676!.method_399(this);
        this.field_677 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bab
export const class_1 = (
    arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;
    },
    arg1: unknown
) => {
    return new class_1Impl(arg0, arg1);
};
