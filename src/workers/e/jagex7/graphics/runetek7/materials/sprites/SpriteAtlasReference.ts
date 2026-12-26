import { RGBAImage } from '../../../../image/RGBAImage';

// 822 obf: e.dvz
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 822 obf: e.dvz
class SpriteAtlasReferenceImpl {
    // 822 obf: e.dvz._cfa
    field_7605: number;
    // 822 obf: e.dvz._ico
    private field_7608:
        { method_5740: (arg0: SpriteAtlasReference) => void; method_5741: (arg0: SpriteAtlasReference) => void } | undefined;
    // 822 obf: e.dvz._cej
    readonly field_7554: unknown;
    // 822 obf: e.dvz._icp
    private field_7609: boolean;

    // 822 obf: e.dvz.<init>
    constructor(
        arg0: {
            // 822 obf: e._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1856 ');
        }
        this.field_7605 = -1;
        (this.field_7608 as
            | { method_5740: (arg0: SpriteAtlasReference) => void; method_5741: (arg0: SpriteAtlasReference) => void }
            | {
                  // 822 obf: e._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7554 = arg1;
        this.field_7609 = false;
        if (this.field_7608 !== null) {
            this.field_7605 = arg0.getID();
            this.method_5740();
            this.field_7609 = true;
        }
    }

    // 822 obf: e.dvz._icq
    method_5810(): number {
        return this.field_7605;
    }

    // 822 obf: e.dvz._icr
    method_5811(): { method_5740: (arg0: SpriteAtlasReference) => void; method_5741: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_7608;
    }

    // 822 obf: e.dvz._ict
    method_5793(): unknown {
        return this.field_7554;
    }

    // 822 obf: e.dvz._gao
    method_5740(): void;
    method_5740(this: SpriteAtlasReference): void {
        this.field_7608!.method_5740(this);
    }

    // 822 obf: e.dvz._bwa
    isLoaded(): boolean {
        if (this.field_7608 === undefined || this.field_7608 === null || this.field_7554 === undefined) {
            return false;
        }
        return true;
    }

    // 822 obf: e.dvz._icu
    method_5812(arg0: unknown): boolean {
        if (!this.field_7609) {
            return false;
        }
        if (arg0) {
            this.field_7609 = false;
        }
        return true;
    }

    // 822 obf: e.dvz._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_7608!.method_5741(this);
        } else {
            (
                RGBAImage.method_5801 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_5801>) &
                    typeof RGBAImage.method_5801
            )(this);
        }
    }

    // 822 obf: e.dvz._icw
    method_5794(arg0: {
        // 822 obf: e._bjx
        getID: () => number;
    }): void;
    method_5794(
        this: SpriteAtlasReference,
        arg0: {
            // 822 obf: e._bjx
            getID: () => number;
        }
    ): void {
        (this.field_7608 as
            | { method_5740: (arg0: SpriteAtlasReference) => void; method_5741: (arg0: SpriteAtlasReference) => void }
            | {
                  // 822 obf: e._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7605 = arg0.getID();
        this.field_7608!.method_5740(this);
        this.field_7609 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: e.dvz
export const SpriteAtlasReference = (
    arg0: {
        // 822 obf: e._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
