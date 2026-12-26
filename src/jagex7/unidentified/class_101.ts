import { RGBAImage } from '../image/RGBAImage';

// 854 obf: bootstrap.qa
export type class_101 = class_101Impl;
// 854 obf: bootstrap.qa
class class_101Impl {
    // 854 obf: bootstrap.qa._btg
    field_702: number;
    // 854 obf: bootstrap.qa._tsa
    private field_704: { method_560: (arg0: class_101) => void; method_561: (arg0: class_101) => void } | undefined;
    // 854 obf: bootstrap.qa._bsn
    readonly field_687: unknown;
    // 854 obf: bootstrap.qa._tsb
    field_705: boolean;

    // 854 obf: bootstrap.qa.<init>
    constructor(
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1748 ');
        }
        this.field_702 = -1;
        (this.field_704 as
            | { method_560: (arg0: class_101) => void; method_561: (arg0: class_101) => void }
            | {
                  // 854 obf: bootstrap._bfe
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_687 = arg1;
        this.field_705 = false;
        if (this.field_704 !== null) {
            this.field_702 = arg0.getID();
            this.method_560();
            this.field_705 = true;
        }
    }

    // 854 obf: bootstrap.qa._tsc
    method_585(): number {
        return this.field_702;
    }

    // 854 obf: bootstrap.qa._tse
    method_586(): { method_560: (arg0: class_101) => void; method_561: (arg0: class_101) => void } | undefined {
        return this.field_704;
    }

    // 854 obf: bootstrap.qa._tsg
    method_571(): unknown {
        return this.field_687;
    }

    // 854 obf: bootstrap.qa._pwo
    method_560(): void;
    method_560(this: class_101): void {
        this.field_704!.method_560(this);
    }

    // 854 obf: bootstrap.qa._bkb
    method_587(): boolean {
        if (this.field_704 === undefined || this.field_704 === null || this.field_687 === undefined) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.qa._tsi
    method_588(arg0: unknown): boolean {
        if (!this.field_705) {
            return false;
        }
        if (arg0) {
            this.field_705 = false;
        }
        return true;
    }

    // 854 obf: bootstrap.qa._jl
    method_302(): void;
    method_302(this: class_101): void {
        if (this.method_587()) {
            this.field_704!.method_561(this);
        } else {
            (RGBAImage.method_579 as ((arg0: class_101) => ReturnType<typeof RGBAImage.method_579>) & typeof RGBAImage.method_579)(this);
        }
    }

    // 854 obf: bootstrap.qa._tsk
    method_572(arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;
    }): void;
    method_572(
        this: class_101,
        arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;
        }
    ): void {
        (this.field_704 as
            | { method_560: (arg0: class_101) => void; method_561: (arg0: class_101) => void }
            | {
                  // 854 obf: bootstrap._bfe
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_702 = arg0.getID();
        this.field_704!.method_560(this);
        this.field_705 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.qa
export const class_101 = (
    arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;
    },
    arg1: unknown
) => {
    return new class_101Impl(arg0, arg1);
};
