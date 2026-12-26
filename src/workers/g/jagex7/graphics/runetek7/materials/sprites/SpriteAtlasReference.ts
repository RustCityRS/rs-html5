import { RGBAImage } from '../../../../image/RGBAImage';

// 858 obf: g.eql
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 858 obf: g.eql
class SpriteAtlasReferenceImpl {
    // 858 obf: g.eql._cfa
    field_7201: number;
    // 858 obf: g.eql._ico
    private field_7247:
        { method_5496: (arg0: SpriteAtlasReference) => void; method_5497: (arg0: SpriteAtlasReference) => void } | undefined;
    // 858 obf: g.eql._cej
    readonly field_7151: unknown;
    // 858 obf: g.eql._icp
    private field_7248: boolean;

    // 858 obf: g.eql.<init>
    constructor(
        arg0: {
            // 858 obf: g._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('2580 ');
        }
        this.field_7201 = -1;
        (this.field_7247 as
            | { method_5496: (arg0: SpriteAtlasReference) => void; method_5497: (arg0: SpriteAtlasReference) => void }
            | {
                  // 858 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7151 = arg1;
        this.field_7248 = false;
        if (this.field_7247 !== null) {
            this.field_7201 = arg0.getID();
            this.method_5496();
            this.field_7248 = true;
        }
    }

    // 858 obf: g.eql._icq
    method_5608(): number {
        return this.field_7201;
    }

    // 858 obf: g.eql._icr
    method_5609(): { method_5496: (arg0: SpriteAtlasReference) => void; method_5497: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_7247;
    }

    // 858 obf: g.eql._ict
    method_5550(): unknown {
        return this.field_7151;
    }

    // 858 obf: g.eql._gao
    method_5496(): void;
    method_5496(this: SpriteAtlasReference): void {
        this.field_7247!.method_5496(this);
    }

    // 858 obf: g.eql._bwa
    isLoaded(): boolean {
        if (this.field_7247 === undefined || this.field_7247 === null || this.field_7151 === undefined) {
            return false;
        }
        return true;
    }

    // 858 obf: g.eql._icu
    method_5610(arg0: unknown): boolean {
        if (!this.field_7248) {
            return false;
        }
        if (arg0) {
            this.field_7248 = false;
        }
        return true;
    }

    // 858 obf: g.eql._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_7247!.method_5497(this);
        } else {
            (
                RGBAImage.method_5558 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_5558>) &
                    typeof RGBAImage.method_5558
            )(this);
        }
    }

    // 858 obf: g.eql._icw
    method_5551(arg0: {
        // 858 obf: g._bjx
        getID: () => number;
    }): void;
    method_5551(
        this: SpriteAtlasReference,
        arg0: {
            // 858 obf: g._bjx
            getID: () => number;
        }
    ): void {
        (this.field_7247 as
            | { method_5496: (arg0: SpriteAtlasReference) => void; method_5497: (arg0: SpriteAtlasReference) => void }
            | {
                  // 858 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7201 = arg0.getID();
        this.field_7247!.method_5496(this);
        this.field_7248 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: g.eql
export const SpriteAtlasReference = (
    arg0: {
        // 858 obf: g._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
