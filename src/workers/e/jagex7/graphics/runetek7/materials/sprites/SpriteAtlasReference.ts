import { RGBAImage } from '../../../../image/RGBAImage';

// 789 obf: e.dvz
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 789 obf: e.dvz
class SpriteAtlasReferenceImpl {
    // 789 obf: e.dvz._cfa
    field_7384: number;
    // 789 obf: e.dvz._ico
    private field_7387:
        { method_5591: (arg0: SpriteAtlasReference) => void; method_5592: (arg0: SpriteAtlasReference) => void } | undefined;
    // 789 obf: e.dvz._cej
    readonly field_7334: unknown;
    // 789 obf: e.dvz._icp
    private field_7388: boolean;

    // 789 obf: e.dvz.<init>
    constructor(
        arg0: {
            // 789 obf: e._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1856 ');
        }
        this.field_7384 = -1;
        (this.field_7387 as
            | { method_5591: (arg0: SpriteAtlasReference) => void; method_5592: (arg0: SpriteAtlasReference) => void }
            | {
                  // 789 obf: e._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7334 = arg1;
        this.field_7388 = false;
        if (this.field_7387 !== null) {
            this.field_7384 = arg0.getID();
            this.method_5591();
            this.field_7388 = true;
        }
    }

    // 789 obf: e.dvz._icq
    method_5659(): number {
        return this.field_7384;
    }

    // 789 obf: e.dvz._icr
    method_5660(): { method_5591: (arg0: SpriteAtlasReference) => void; method_5592: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_7387;
    }

    // 789 obf: e.dvz._ict
    method_5642(): unknown {
        return this.field_7334;
    }

    // 789 obf: e.dvz._gao
    method_5591(): void;
    method_5591(this: SpriteAtlasReference): void {
        this.field_7387!.method_5591(this);
    }

    // 789 obf: e.dvz._bwa
    isLoaded(): boolean {
        if (this.field_7387 === undefined || this.field_7387 === null || this.field_7334 === undefined) {
            return false;
        }
        return true;
    }

    // 789 obf: e.dvz._icu
    method_5661(arg0: unknown): boolean {
        if (!this.field_7388) {
            return false;
        }
        if (arg0) {
            this.field_7388 = false;
        }
        return true;
    }

    // 789 obf: e.dvz._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_7387!.method_5592(this);
        } else {
            (
                RGBAImage.method_5650 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_5650>) &
                    typeof RGBAImage.method_5650
            )(this);
        }
    }

    // 789 obf: e.dvz._icw
    method_5643(arg0: {
        // 789 obf: e._bjx
        getID: () => number;
    }): void;
    method_5643(
        this: SpriteAtlasReference,
        arg0: {
            // 789 obf: e._bjx
            getID: () => number;
        }
    ): void {
        (this.field_7387 as
            | { method_5591: (arg0: SpriteAtlasReference) => void; method_5592: (arg0: SpriteAtlasReference) => void }
            | {
                  // 789 obf: e._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7384 = arg0.getID();
        this.field_7387!.method_5591(this);
        this.field_7388 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: e.dvz
export const SpriteAtlasReference = (
    arg0: {
        // 789 obf: e._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
