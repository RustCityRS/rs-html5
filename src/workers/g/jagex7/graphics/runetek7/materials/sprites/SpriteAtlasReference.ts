import { RGBAImage } from '../../../../image/RGBAImage';

// 780 obf: g.eql
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 780 obf: g.eql
class SpriteAtlasReferenceImpl {
    // 780 obf: g.eql._cfa
    field_8581: number;
    // 780 obf: g.eql._ico
    private field_8626:
        { method_6429: (arg0: SpriteAtlasReference) => void; method_6430: (arg0: SpriteAtlasReference) => void } | undefined;
    // 780 obf: g.eql._cej
    readonly field_8531: unknown;
    // 780 obf: g.eql._icp
    private field_8627: boolean;

    // 780 obf: g.eql.<init>
    constructor(
        arg0: {
            // 780 obf: g._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('2580 ');
        }
        this.field_8581 = -1;
        (this.field_8626 as
            | { method_6429: (arg0: SpriteAtlasReference) => void; method_6430: (arg0: SpriteAtlasReference) => void }
            | {
                  // 780 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8531 = arg1;
        this.field_8627 = false;
        if (this.field_8626 !== null) {
            this.field_8581 = arg0.getID();
            this.method_6429();
            this.field_8627 = true;
        }
    }

    // 780 obf: g.eql._icq
    method_6541(): number {
        return this.field_8581;
    }

    // 780 obf: g.eql._icr
    method_6542(): { method_6429: (arg0: SpriteAtlasReference) => void; method_6430: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_8626;
    }

    // 780 obf: g.eql._ict
    method_6483(): unknown {
        return this.field_8531;
    }

    // 780 obf: g.eql._gao
    method_6429(): void;
    method_6429(this: SpriteAtlasReference): void {
        this.field_8626!.method_6429(this);
    }

    // 780 obf: g.eql._bwa
    isLoaded(): boolean {
        if (this.field_8626 === undefined || this.field_8626 === null || this.field_8531 === undefined) {
            return false;
        }
        return true;
    }

    // 780 obf: g.eql._icu
    method_6543(arg0: unknown): boolean {
        if (!this.field_8627) {
            return false;
        }
        if (arg0) {
            this.field_8627 = false;
        }
        return true;
    }

    // 780 obf: g.eql._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_8626!.method_6430(this);
        } else {
            (
                RGBAImage.method_6491 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_6491>) &
                    typeof RGBAImage.method_6491
            )(this);
        }
    }

    // 780 obf: g.eql._icw
    method_6484(arg0: {
        // 780 obf: g._bjx
        getID: () => number;
    }): void;
    method_6484(
        this: SpriteAtlasReference,
        arg0: {
            // 780 obf: g._bjx
            getID: () => number;
        }
    ): void {
        (this.field_8626 as
            | { method_6429: (arg0: SpriteAtlasReference) => void; method_6430: (arg0: SpriteAtlasReference) => void }
            | {
                  // 780 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8581 = arg0.getID();
        this.field_8626!.method_6429(this);
        this.field_8627 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.eql
export const SpriteAtlasReference = (
    arg0: {
        // 780 obf: g._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
