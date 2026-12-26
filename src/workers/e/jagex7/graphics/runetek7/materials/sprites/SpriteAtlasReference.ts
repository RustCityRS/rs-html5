import { RGBAImage } from '../../../../image/RGBAImage';

// 780 obf: e.dvz
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 780 obf: e.dvz
class SpriteAtlasReferenceImpl {
    // 780 obf: e.dvz._cfa
    field_7244: number;
    // 780 obf: e.dvz._ico
    private field_7246:
        { method_5478: (arg0: SpriteAtlasReference) => void; method_5479: (arg0: SpriteAtlasReference) => void } | undefined;
    // 780 obf: e.dvz._cej
    readonly field_7191: unknown;
    // 780 obf: e.dvz._icp
    private field_7247: boolean;

    // 780 obf: e.dvz.<init>
    constructor(
        arg0: {
            // 780 obf: e._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1856 ');
        }
        this.field_7244 = -1;
        (this.field_7246 as
            | { method_5478: (arg0: SpriteAtlasReference) => void; method_5479: (arg0: SpriteAtlasReference) => void }
            | {
                  // 780 obf: e._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7191 = arg1;
        this.field_7247 = false;
        if (this.field_7246 !== null) {
            this.field_7244 = arg0.getID();
            this.method_5478();
            this.field_7247 = true;
        }
    }

    // 780 obf: e.dvz._icq
    method_5547(): number {
        return this.field_7244;
    }

    // 780 obf: e.dvz._icr
    method_5548(): { method_5478: (arg0: SpriteAtlasReference) => void; method_5479: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_7246;
    }

    // 780 obf: e.dvz._ict
    method_5530(): unknown {
        return this.field_7191;
    }

    // 780 obf: e.dvz._gao
    method_5478(): void;
    method_5478(this: SpriteAtlasReference): void {
        this.field_7246!.method_5478(this);
    }

    // 780 obf: e.dvz._bwa
    isLoaded(): boolean {
        if (this.field_7246 === undefined || this.field_7246 === null || this.field_7191 === undefined) {
            return false;
        }
        return true;
    }

    // 780 obf: e.dvz._icu
    method_5549(arg0: unknown): boolean {
        if (!this.field_7247) {
            return false;
        }
        if (arg0) {
            this.field_7247 = false;
        }
        return true;
    }

    // 780 obf: e.dvz._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_7246!.method_5479(this);
        } else {
            (
                RGBAImage.method_5538 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_5538>) &
                    typeof RGBAImage.method_5538
            )(this);
        }
    }

    // 780 obf: e.dvz._icw
    method_5531(arg0: {
        // 780 obf: e._bjx
        getID: () => number;
    }): void;
    method_5531(
        this: SpriteAtlasReference,
        arg0: {
            // 780 obf: e._bjx
            getID: () => number;
        }
    ): void {
        (this.field_7246 as
            | { method_5478: (arg0: SpriteAtlasReference) => void; method_5479: (arg0: SpriteAtlasReference) => void }
            | {
                  // 780 obf: e._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7244 = arg0.getID();
        this.field_7246!.method_5478(this);
        this.field_7247 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: e.dvz
export const SpriteAtlasReference = (
    arg0: {
        // 780 obf: e._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
