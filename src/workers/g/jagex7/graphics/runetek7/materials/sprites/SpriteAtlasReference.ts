import { RGBAImage } from '../../../../image/RGBAImage';

// 854 obf: g.eql
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 854 obf: g.eql
class SpriteAtlasReferenceImpl {
    // 854 obf: g.eql._cfa
    field_8923: number;
    // 854 obf: g.eql._ico
    private field_8969:
        { method_6679: (arg0: SpriteAtlasReference) => void; method_6680: (arg0: SpriteAtlasReference) => void } | undefined;
    // 854 obf: g.eql._cej
    readonly field_8873: unknown;
    // 854 obf: g.eql._icp
    private field_8970: boolean;

    // 854 obf: g.eql.<init>
    constructor(
        arg0: {
            // 854 obf: g._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('2580 ');
        }
        this.field_8923 = -1;
        (this.field_8969 as
            | { method_6679: (arg0: SpriteAtlasReference) => void; method_6680: (arg0: SpriteAtlasReference) => void }
            | {
                  // 854 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8873 = arg1;
        this.field_8970 = false;
        if (this.field_8969 !== null) {
            this.field_8923 = arg0.getID();
            this.method_6679();
            this.field_8970 = true;
        }
    }

    // 854 obf: g.eql._icq
    method_6791(): number {
        return this.field_8923;
    }

    // 854 obf: g.eql._icr
    method_6792(): { method_6679: (arg0: SpriteAtlasReference) => void; method_6680: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_8969;
    }

    // 854 obf: g.eql._ict
    method_6733(): unknown {
        return this.field_8873;
    }

    // 854 obf: g.eql._gao
    method_6679(): void;
    method_6679(this: SpriteAtlasReference): void {
        this.field_8969!.method_6679(this);
    }

    // 854 obf: g.eql._bwa
    isLoaded(): boolean {
        if (this.field_8969 === undefined || this.field_8969 === null || this.field_8873 === undefined) {
            return false;
        }
        return true;
    }

    // 854 obf: g.eql._icu
    method_6793(arg0: unknown): boolean {
        if (!this.field_8970) {
            return false;
        }
        if (arg0) {
            this.field_8970 = false;
        }
        return true;
    }

    // 854 obf: g.eql._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_8969!.method_6680(this);
        } else {
            (
                RGBAImage.method_6741 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_6741>) &
                    typeof RGBAImage.method_6741
            )(this);
        }
    }

    // 854 obf: g.eql._icw
    method_6734(arg0: {
        // 854 obf: g._bjx
        getID: () => number;
    }): void;
    method_6734(
        this: SpriteAtlasReference,
        arg0: {
            // 854 obf: g._bjx
            getID: () => number;
        }
    ): void {
        (this.field_8969 as
            | { method_6679: (arg0: SpriteAtlasReference) => void; method_6680: (arg0: SpriteAtlasReference) => void }
            | {
                  // 854 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8923 = arg0.getID();
        this.field_8969!.method_6679(this);
        this.field_8970 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.eql
export const SpriteAtlasReference = (
    arg0: {
        // 854 obf: g._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
