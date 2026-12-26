import { RGBAImage } from '../../../../image/RGBAImage';

// 854 obf: f.dvz
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 854 obf: f.dvz
class SpriteAtlasReferenceImpl {
    // 854 obf: f.dvz._cfa
    field_7586: number;
    // 854 obf: f.dvz._ico
    private field_7589:
        { method_5730: (arg0: SpriteAtlasReference) => void; method_5731: (arg0: SpriteAtlasReference) => void } | undefined;
    // 854 obf: f.dvz._cej
    readonly field_7533: unknown;
    // 854 obf: f.dvz._icp
    private field_7590: boolean;

    // 854 obf: f.dvz.<init>
    constructor(
        arg0: {
            // 854 obf: f._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1856 ');
        }
        this.field_7586 = -1;
        (this.field_7589 as
            | { method_5730: (arg0: SpriteAtlasReference) => void; method_5731: (arg0: SpriteAtlasReference) => void }
            | {
                  // 854 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7533 = arg1;
        this.field_7590 = false;
        if (this.field_7589 !== null) {
            this.field_7586 = arg0.getID();
            this.method_5730();
            this.field_7590 = true;
        }
    }

    // 854 obf: f.dvz._icq
    method_5800(): number {
        return this.field_7586;
    }

    // 854 obf: f.dvz._icr
    method_5801(): { method_5730: (arg0: SpriteAtlasReference) => void; method_5731: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_7589;
    }

    // 854 obf: f.dvz._ict
    method_5783(): unknown {
        return this.field_7533;
    }

    // 854 obf: f.dvz._gao
    method_5730(): void;
    method_5730(this: SpriteAtlasReference): void {
        this.field_7589!.method_5730(this);
    }

    // 854 obf: f.dvz._bwa
    isLoaded(): boolean {
        if (this.field_7589 === undefined || this.field_7589 === null || this.field_7533 === undefined) {
            return false;
        }
        return true;
    }

    // 854 obf: f.dvz._icu
    method_5802(arg0: unknown): boolean {
        if (!this.field_7590) {
            return false;
        }
        if (arg0) {
            this.field_7590 = false;
        }
        return true;
    }

    // 854 obf: f.dvz._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_7589!.method_5731(this);
        } else {
            (
                RGBAImage.method_5791 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_5791>) &
                    typeof RGBAImage.method_5791
            )(this);
        }
    }

    // 854 obf: f.dvz._icw
    method_5784(arg0: {
        // 854 obf: f._bjx
        getID: () => number;
    }): void;
    method_5784(
        this: SpriteAtlasReference,
        arg0: {
            // 854 obf: f._bjx
            getID: () => number;
        }
    ): void {
        (this.field_7589 as
            | { method_5730: (arg0: SpriteAtlasReference) => void; method_5731: (arg0: SpriteAtlasReference) => void }
            | {
                  // 854 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7586 = arg0.getID();
        this.field_7589!.method_5730(this);
        this.field_7590 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: f.dvz
export const SpriteAtlasReference = (
    arg0: {
        // 854 obf: f._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
