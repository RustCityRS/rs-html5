import { RGBAImage } from '../../../../image/RGBAImage';

// 783 obf: g.eql
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 783 obf: g.eql
class SpriteAtlasReferenceImpl {
    // 783 obf: g.eql._cfa
    field_8609: number;
    // 783 obf: g.eql._ico
    private field_8655:
        { method_6456: (arg0: SpriteAtlasReference) => void; method_6457: (arg0: SpriteAtlasReference) => void } | undefined;
    // 783 obf: g.eql._cej
    readonly field_8559: unknown;
    // 783 obf: g.eql._icp
    private field_8656: boolean;

    // 783 obf: g.eql.<init>
    constructor(
        arg0: {
            // 783 obf: g._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('2580 ');
        }
        this.field_8609 = -1;
        (this.field_8655 as
            | { method_6456: (arg0: SpriteAtlasReference) => void; method_6457: (arg0: SpriteAtlasReference) => void }
            | {
                  // 783 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8559 = arg1;
        this.field_8656 = false;
        if (this.field_8655 !== null) {
            this.field_8609 = arg0.getID();
            this.method_6456();
            this.field_8656 = true;
        }
    }

    // 783 obf: g.eql._icq
    method_6568(): number {
        return this.field_8609;
    }

    // 783 obf: g.eql._icr
    method_6569(): { method_6456: (arg0: SpriteAtlasReference) => void; method_6457: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_8655;
    }

    // 783 obf: g.eql._ict
    method_6510(): unknown {
        return this.field_8559;
    }

    // 783 obf: g.eql._gao
    method_6456(): void;
    method_6456(this: SpriteAtlasReference): void {
        this.field_8655!.method_6456(this);
    }

    // 783 obf: g.eql._bwa
    isLoaded(): boolean {
        if (this.field_8655 === undefined || this.field_8655 === null || this.field_8559 === undefined) {
            return false;
        }
        return true;
    }

    // 783 obf: g.eql._icu
    method_6570(arg0: unknown): boolean {
        if (!this.field_8656) {
            return false;
        }
        if (arg0) {
            this.field_8656 = false;
        }
        return true;
    }

    // 783 obf: g.eql._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_8655!.method_6457(this);
        } else {
            (
                RGBAImage.method_6518 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_6518>) &
                    typeof RGBAImage.method_6518
            )(this);
        }
    }

    // 783 obf: g.eql._icw
    method_6511(arg0: {
        // 783 obf: g._bjx
        getID: () => number;
    }): void;
    method_6511(
        this: SpriteAtlasReference,
        arg0: {
            // 783 obf: g._bjx
            getID: () => number;
        }
    ): void {
        (this.field_8655 as
            | { method_6456: (arg0: SpriteAtlasReference) => void; method_6457: (arg0: SpriteAtlasReference) => void }
            | {
                  // 783 obf: g._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8609 = arg0.getID();
        this.field_8655!.method_6456(this);
        this.field_8656 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: g.eql
export const SpriteAtlasReference = (
    arg0: {
        // 783 obf: g._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
