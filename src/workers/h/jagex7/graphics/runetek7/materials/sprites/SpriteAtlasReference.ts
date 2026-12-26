import { RGBAImage } from '../../../../image/RGBAImage';

// 855 obf: h.eql
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 855 obf: h.eql
class SpriteAtlasReferenceImpl {
    // 855 obf: h.eql._cfa
    field_8917: number;
    // 855 obf: h.eql._ico
    private field_8963:
        { method_6684: (arg0: SpriteAtlasReference) => void; method_6685: (arg0: SpriteAtlasReference) => void } | undefined;
    // 855 obf: h.eql._cej
    readonly field_8867: unknown;
    // 855 obf: h.eql._icp
    private field_8964: boolean;

    // 855 obf: h.eql.<init>
    constructor(
        arg0: {
            // 855 obf: h._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('2580 ');
        }
        this.field_8917 = -1;
        (this.field_8963 as
            | { method_6684: (arg0: SpriteAtlasReference) => void; method_6685: (arg0: SpriteAtlasReference) => void }
            | {
                  // 855 obf: h._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8867 = arg1;
        this.field_8964 = false;
        if (this.field_8963 !== null) {
            this.field_8917 = arg0.getID();
            this.method_6684();
            this.field_8964 = true;
        }
    }

    // 855 obf: h.eql._icq
    method_6796(): number {
        return this.field_8917;
    }

    // 855 obf: h.eql._icr
    method_6797(): { method_6684: (arg0: SpriteAtlasReference) => void; method_6685: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_8963;
    }

    // 855 obf: h.eql._ict
    method_6738(): unknown {
        return this.field_8867;
    }

    // 855 obf: h.eql._gao
    method_6684(): void;
    method_6684(this: SpriteAtlasReference): void {
        this.field_8963!.method_6684(this);
    }

    // 855 obf: h.eql._bwa
    isLoaded(): boolean {
        if (this.field_8963 === undefined || this.field_8963 === null || this.field_8867 === undefined) {
            return false;
        }
        return true;
    }

    // 855 obf: h.eql._icu
    method_6798(arg0: unknown): boolean {
        if (!this.field_8964) {
            return false;
        }
        if (arg0) {
            this.field_8964 = false;
        }
        return true;
    }

    // 855 obf: h.eql._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_8963!.method_6685(this);
        } else {
            (
                RGBAImage.method_6746 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_6746>) &
                    typeof RGBAImage.method_6746
            )(this);
        }
    }

    // 855 obf: h.eql._icw
    method_6739(arg0: {
        // 855 obf: h._bjx
        getID: () => number;
    }): void;
    method_6739(
        this: SpriteAtlasReference,
        arg0: {
            // 855 obf: h._bjx
            getID: () => number;
        }
    ): void {
        (this.field_8963 as
            | { method_6684: (arg0: SpriteAtlasReference) => void; method_6685: (arg0: SpriteAtlasReference) => void }
            | {
                  // 855 obf: h._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8917 = arg0.getID();
        this.field_8963!.method_6684(this);
        this.field_8964 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.eql
export const SpriteAtlasReference = (
    arg0: {
        // 855 obf: h._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
