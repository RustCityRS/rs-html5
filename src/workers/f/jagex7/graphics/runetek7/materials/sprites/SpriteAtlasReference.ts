import { RGBAImage } from '../../../../image/RGBAImage';

// 855 obf: f.dvz
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 855 obf: f.dvz
class SpriteAtlasReferenceImpl {
    // 855 obf: f.dvz._cfa
    field_7578: number;
    // 855 obf: f.dvz._ico
    private field_7581:
        { method_5737: (arg0: SpriteAtlasReference) => void; method_5738: (arg0: SpriteAtlasReference) => void } | undefined;
    // 855 obf: f.dvz._cej
    readonly field_7526: unknown;
    // 855 obf: f.dvz._icp
    private field_7582: boolean;

    // 855 obf: f.dvz.<init>
    constructor(
        arg0: {
            // 855 obf: f._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1856 ');
        }
        this.field_7578 = -1;
        (this.field_7581 as
            | { method_5737: (arg0: SpriteAtlasReference) => void; method_5738: (arg0: SpriteAtlasReference) => void }
            | {
                  // 855 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7526 = arg1;
        this.field_7582 = false;
        if (this.field_7581 !== null) {
            this.field_7578 = arg0.getID();
            this.method_5737();
            this.field_7582 = true;
        }
    }

    // 855 obf: f.dvz._icq
    method_5807(): number {
        return this.field_7578;
    }

    // 855 obf: f.dvz._icr
    method_5808(): { method_5737: (arg0: SpriteAtlasReference) => void; method_5738: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_7581;
    }

    // 855 obf: f.dvz._ict
    method_5790(): unknown {
        return this.field_7526;
    }

    // 855 obf: f.dvz._gao
    method_5737(): void;
    method_5737(this: SpriteAtlasReference): void {
        this.field_7581!.method_5737(this);
    }

    // 855 obf: f.dvz._bwa
    isLoaded(): boolean {
        if (this.field_7581 === undefined || this.field_7581 === null || this.field_7526 === undefined) {
            return false;
        }
        return true;
    }

    // 855 obf: f.dvz._icu
    method_5809(arg0: unknown): boolean {
        if (!this.field_7582) {
            return false;
        }
        if (arg0) {
            this.field_7582 = false;
        }
        return true;
    }

    // 855 obf: f.dvz._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_7581!.method_5738(this);
        } else {
            (
                RGBAImage.method_5798 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_5798>) &
                    typeof RGBAImage.method_5798
            )(this);
        }
    }

    // 855 obf: f.dvz._icw
    method_5791(arg0: {
        // 855 obf: f._bjx
        getID: () => number;
    }): void;
    method_5791(
        this: SpriteAtlasReference,
        arg0: {
            // 855 obf: f._bjx
            getID: () => number;
        }
    ): void {
        (this.field_7581 as
            | { method_5737: (arg0: SpriteAtlasReference) => void; method_5738: (arg0: SpriteAtlasReference) => void }
            | {
                  // 855 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7578 = arg0.getID();
        this.field_7581!.method_5737(this);
        this.field_7582 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.dvz
export const SpriteAtlasReference = (
    arg0: {
        // 855 obf: f._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
