import { RGBAImage } from '../../../../image/RGBAImage';

// 822 obf: g.eql
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 822 obf: g.eql
class SpriteAtlasReferenceImpl {
    // 822 obf: g.eql._cfa
    field_8944: number;
    // 822 obf: g.eql._ico
    private field_8990:
        { method_6695: (arg0: SpriteAtlasReference) => void; method_6696: (arg0: SpriteAtlasReference) => void } | undefined;
    // 822 obf: g.eql._cej
    readonly field_8894: unknown;
    // 822 obf: g.eql._icp
    private field_8991: boolean;

    // 822 obf: g.eql.<init>
    constructor(
        arg0: {
            // 822 obf: g._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('2580 ');
        }
        this.field_8944 = -1;
        (this.field_8990 as
            | { method_6695: (arg0: SpriteAtlasReference) => void; method_6696: (arg0: SpriteAtlasReference) => void }
            | {
                  // 822 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8894 = arg1;
        this.field_8991 = false;
        if (this.field_8990 !== null) {
            this.field_8944 = arg0.getID();
            this.method_6695();
            this.field_8991 = true;
        }
    }

    // 822 obf: g.eql._icq
    method_6807(): number {
        return this.field_8944;
    }

    // 822 obf: g.eql._icr
    method_6808(): { method_6695: (arg0: SpriteAtlasReference) => void; method_6696: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_8990;
    }

    // 822 obf: g.eql._ict
    method_6749(): unknown {
        return this.field_8894;
    }

    // 822 obf: g.eql._gao
    method_6695(): void;
    method_6695(this: SpriteAtlasReference): void {
        this.field_8990!.method_6695(this);
    }

    // 822 obf: g.eql._bwa
    isLoaded(): boolean {
        if (this.field_8990 === undefined || this.field_8990 === null || this.field_8894 === undefined) {
            return false;
        }
        return true;
    }

    // 822 obf: g.eql._icu
    method_6809(arg0: unknown): boolean {
        if (!this.field_8991) {
            return false;
        }
        if (arg0) {
            this.field_8991 = false;
        }
        return true;
    }

    // 822 obf: g.eql._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_8990!.method_6696(this);
        } else {
            (
                RGBAImage.method_6757 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_6757>) &
                    typeof RGBAImage.method_6757
            )(this);
        }
    }

    // 822 obf: g.eql._icw
    method_6750(arg0: {
        // 822 obf: g._bjx
        getID: () => number;
    }): void;
    method_6750(
        this: SpriteAtlasReference,
        arg0: {
            // 822 obf: g._bjx
            getID: () => number;
        }
    ): void {
        (this.field_8990 as
            | { method_6695: (arg0: SpriteAtlasReference) => void; method_6696: (arg0: SpriteAtlasReference) => void }
            | {
                  // 822 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8944 = arg0.getID();
        this.field_8990!.method_6695(this);
        this.field_8991 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.eql
export const SpriteAtlasReference = (
    arg0: {
        // 822 obf: g._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
