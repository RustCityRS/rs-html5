import { RGBAImage } from '../../../../image/RGBAImage';

// 789 obf: f.eql
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 789 obf: f.eql
class SpriteAtlasReferenceImpl {
    // 789 obf: f.eql._cfa
    field_8715: number;
    // 789 obf: f.eql._ico
    private field_8761:
        { method_6540: (arg0: SpriteAtlasReference) => void; method_6541: (arg0: SpriteAtlasReference) => void } | undefined;
    // 789 obf: f.eql._cej
    readonly field_8665: unknown;
    // 789 obf: f.eql._icp
    private field_8762: boolean;

    // 789 obf: f.eql.<init>
    constructor(
        arg0: {
            // 789 obf: f._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('2580 ');
        }
        this.field_8715 = -1;
        (this.field_8761 as
            | { method_6540: (arg0: SpriteAtlasReference) => void; method_6541: (arg0: SpriteAtlasReference) => void }
            | {
                  // 789 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8665 = arg1;
        this.field_8762 = false;
        if (this.field_8761 !== null) {
            this.field_8715 = arg0.getID();
            this.method_6540();
            this.field_8762 = true;
        }
    }

    // 789 obf: f.eql._icq
    method_6652(): number {
        return this.field_8715;
    }

    // 789 obf: f.eql._icr
    method_6653(): { method_6540: (arg0: SpriteAtlasReference) => void; method_6541: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_8761;
    }

    // 789 obf: f.eql._ict
    method_6594(): unknown {
        return this.field_8665;
    }

    // 789 obf: f.eql._gao
    method_6540(): void;
    method_6540(this: SpriteAtlasReference): void {
        this.field_8761!.method_6540(this);
    }

    // 789 obf: f.eql._bwa
    isLoaded(): boolean {
        if (this.field_8761 === undefined || this.field_8761 === null || this.field_8665 === undefined) {
            return false;
        }
        return true;
    }

    // 789 obf: f.eql._icu
    method_6654(arg0: unknown): boolean {
        if (!this.field_8762) {
            return false;
        }
        if (arg0) {
            this.field_8762 = false;
        }
        return true;
    }

    // 789 obf: f.eql._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_8761!.method_6541(this);
        } else {
            (
                RGBAImage.method_6602 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_6602>) &
                    typeof RGBAImage.method_6602
            )(this);
        }
    }

    // 789 obf: f.eql._icw
    method_6595(arg0: {
        // 789 obf: f._bjx
        getID: () => number;
    }): void;
    method_6595(
        this: SpriteAtlasReference,
        arg0: {
            // 789 obf: f._bjx
            getID: () => number;
        }
    ): void {
        (this.field_8761 as
            | { method_6540: (arg0: SpriteAtlasReference) => void; method_6541: (arg0: SpriteAtlasReference) => void }
            | {
                  // 789 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8715 = arg0.getID();
        this.field_8761!.method_6540(this);
        this.field_8762 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.eql
export const SpriteAtlasReference = (
    arg0: {
        // 789 obf: f._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
