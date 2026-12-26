import { RGBAImage } from '../../../../image/RGBAImage';

// 831 obf: d.dvz
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 831 obf: d.dvz
class SpriteAtlasReferenceImpl {
    // 831 obf: d.dvz._cfa
    field_7649: number;
    // 831 obf: d.dvz._ico
    private field_7652:
        { method_5719: (arg0: SpriteAtlasReference) => void; method_5720: (arg0: SpriteAtlasReference) => void } | undefined;
    // 831 obf: d.dvz._cej
    readonly field_7601: unknown;
    // 831 obf: d.dvz._icp
    private field_7653: boolean;

    // 831 obf: d.dvz.<init>
    constructor(
        arg0: {
            // 831 obf: d._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1856 ');
        }
        this.field_7649 = -1;
        (this.field_7652 as
            | { method_5719: (arg0: SpriteAtlasReference) => void; method_5720: (arg0: SpriteAtlasReference) => void }
            | {
                  // 831 obf: d._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7601 = arg1;
        this.field_7653 = false;
        if (this.field_7652 !== null) {
            this.field_7649 = arg0.getID();
            this.method_5719();
            this.field_7653 = true;
        }
    }

    // 831 obf: d.dvz._icq
    method_5786(): number {
        return this.field_7649;
    }

    // 831 obf: d.dvz._icr
    method_5787(): { method_5719: (arg0: SpriteAtlasReference) => void; method_5720: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_7652;
    }

    // 831 obf: d.dvz._ict
    method_5769(): unknown {
        return this.field_7601;
    }

    // 831 obf: d.dvz._gao
    method_5719(): void;
    method_5719(this: SpriteAtlasReference): void {
        this.field_7652!.method_5719(this);
    }

    // 831 obf: d.dvz._bwa
    isLoaded(): boolean {
        if (this.field_7652 === undefined || this.field_7652 === null || this.field_7601 === undefined) {
            return false;
        }
        return true;
    }

    // 831 obf: d.dvz._icu
    method_5788(arg0: unknown): boolean {
        if (!this.field_7653) {
            return false;
        }
        if (arg0) {
            this.field_7653 = false;
        }
        return true;
    }

    // 831 obf: d.dvz._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_7652!.method_5720(this);
        } else {
            (
                RGBAImage.method_5777 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_5777>) &
                    typeof RGBAImage.method_5777
            )(this);
        }
    }

    // 831 obf: d.dvz._icw
    method_5770(arg0: {
        // 831 obf: d._bjx
        getID: () => number;
    }): void;
    method_5770(
        this: SpriteAtlasReference,
        arg0: {
            // 831 obf: d._bjx
            getID: () => number;
        }
    ): void {
        (this.field_7652 as
            | { method_5719: (arg0: SpriteAtlasReference) => void; method_5720: (arg0: SpriteAtlasReference) => void }
            | {
                  // 831 obf: d._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7649 = arg0.getID();
        this.field_7652!.method_5719(this);
        this.field_7653 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: d.dvz
export const SpriteAtlasReference = (
    arg0: {
        // 831 obf: d._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
