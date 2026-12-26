import { RGBAImage } from '../image/RGBAImage';

// 855 obf: bootstrap.cbb
export type class_62 = class_62Impl;
// 855 obf: bootstrap.cbb
class class_62Impl {
    // 855 obf: bootstrap.cbb._bsw
    field_424: number;
    // 855 obf: bootstrap.cbb._trg
    private field_857: { method_116: (arg0: class_62) => void; method_117: (arg0: class_62) => void } | undefined;
    // 855 obf: bootstrap.cbb._bsb
    readonly field_136: unknown;
    // 855 obf: bootstrap.cbb._trh
    field_858: boolean;

    // 855 obf: bootstrap.cbb.<init>
    constructor(
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1539 ');
        }
        this.field_424 = -1;
        (this.field_857 as
            | { method_116: (arg0: class_62) => void; method_117: (arg0: class_62) => void }
            | {
                  // 855 obf: bootstrap._bfd
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_136 = arg1;
        this.field_858 = false;
        if (this.field_857 !== null) {
            this.field_424 = arg0.getID();
            this.method_116();
            this.field_858 = true;
        }
    }

    // 855 obf: bootstrap.cbb._tri
    method_755(): number {
        return this.field_424;
    }

    // 855 obf: bootstrap.cbb._trk
    method_491(): { method_116: (arg0: class_62) => void; method_117: (arg0: class_62) => void } | undefined {
        return this.field_857;
    }

    // 855 obf: bootstrap.cbb._trm
    method_204(): unknown {
        return this.field_136;
    }

    // 855 obf: bootstrap.cbb._pwy
    method_116(): void;
    method_116(this: class_62): void {
        this.field_857!.method_116(this);
    }

    // 855 obf: bootstrap.cbb._bjx
    method_233(): boolean {
        if (this.field_857 === undefined || this.field_857 === null || this.field_136 === undefined) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.cbb._tro
    method_490(arg0: unknown): boolean {
        if (!this.field_858) {
            return false;
        }
        if (arg0) {
            this.field_858 = false;
        }
        return true;
    }

    // 855 obf: bootstrap.cbb._jd
    method_93(): void;
    method_93(this: class_62): void {
        if (this.method_233()) {
            this.field_857!.method_117(this);
        } else {
            (RGBAImage.method_212 as ((arg0: class_62) => ReturnType<typeof RGBAImage.method_212>) & typeof RGBAImage.method_212)(this);
        }
    }

    // 855 obf: bootstrap.cbb._trq
    method_205(arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;
    }): void;
    method_205(
        this: class_62,
        arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;
        }
    ): void {
        (this.field_857 as
            | { method_116: (arg0: class_62) => void; method_117: (arg0: class_62) => void }
            | {
                  // 855 obf: bootstrap._bfd
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_424 = arg0.getID();
        this.field_857!.method_116(this);
        this.field_858 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.cbb
export const class_62 = (
    arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;
    },
    arg1: unknown
) => {
    return new class_62Impl(arg0, arg1);
};
