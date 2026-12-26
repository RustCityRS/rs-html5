import { RGBAImage } from '../../../../image/RGBAImage';

// 858 obf: f.dvz
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 858 obf: f.dvz
class SpriteAtlasReferenceImpl {
    // 858 obf: f.dvz._cfa
    field_5861: number;
    // 858 obf: f.dvz._ico
    private field_5864:
        { method_4539: (arg0: SpriteAtlasReference) => void; method_4540: (arg0: SpriteAtlasReference) => void } | undefined;
    // 858 obf: f.dvz._cej
    readonly field_5808: unknown;
    // 858 obf: f.dvz._icp
    private field_5865: boolean;

    // 858 obf: f.dvz.<init>
    constructor(
        arg0: {
            // 858 obf: f._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1856 ');
        }
        this.field_5861 = -1;
        (this.field_5864 as
            | { method_4539: (arg0: SpriteAtlasReference) => void; method_4540: (arg0: SpriteAtlasReference) => void }
            | {
                  // 858 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_5808 = arg1;
        this.field_5865 = false;
        if (this.field_5864 !== null) {
            this.field_5861 = arg0.getID();
            this.method_4539();
            this.field_5865 = true;
        }
    }

    // 858 obf: f.dvz._icq
    method_4609(): number {
        return this.field_5861;
    }

    // 858 obf: f.dvz._icr
    method_4610(): { method_4539: (arg0: SpriteAtlasReference) => void; method_4540: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_5864;
    }

    // 858 obf: f.dvz._ict
    method_4592(): unknown {
        return this.field_5808;
    }

    // 858 obf: f.dvz._gao
    method_4539(): void;
    method_4539(this: SpriteAtlasReference): void {
        this.field_5864!.method_4539(this);
    }

    // 858 obf: f.dvz._bwa
    isLoaded(): boolean {
        if (this.field_5864 === undefined || this.field_5864 === null || this.field_5808 === undefined) {
            return false;
        }
        return true;
    }

    // 858 obf: f.dvz._icu
    method_4611(arg0: unknown): boolean {
        if (!this.field_5865) {
            return false;
        }
        if (arg0) {
            this.field_5865 = false;
        }
        return true;
    }

    // 858 obf: f.dvz._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_5864!.method_4540(this);
        } else {
            (
                RGBAImage.method_4600 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_4600>) &
                    typeof RGBAImage.method_4600
            )(this);
        }
    }

    // 858 obf: f.dvz._icw
    method_4593(arg0: {
        // 858 obf: f._bjx
        getID: () => number;
    }): void;
    method_4593(
        this: SpriteAtlasReference,
        arg0: {
            // 858 obf: f._bjx
            getID: () => number;
        }
    ): void {
        (this.field_5864 as
            | { method_4539: (arg0: SpriteAtlasReference) => void; method_4540: (arg0: SpriteAtlasReference) => void }
            | {
                  // 858 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_5861 = arg0.getID();
        this.field_5864!.method_4539(this);
        this.field_5865 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.dvz
export const SpriteAtlasReference = (
    arg0: {
        // 858 obf: f._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
