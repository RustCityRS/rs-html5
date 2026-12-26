import { RGBAImage } from '../../../../image/RGBAImage';

// 831 obf: f.eql
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 831 obf: f.eql
class SpriteAtlasReferenceImpl {
    // 831 obf: f.eql._cfa
    field_8987: number;
    // 831 obf: f.eql._ico
    private field_9033:
        { method_6672: (arg0: SpriteAtlasReference) => void; method_6673: (arg0: SpriteAtlasReference) => void } | undefined;
    // 831 obf: f.eql._cej
    readonly field_8937: unknown;
    // 831 obf: f.eql._icp
    private field_9034: boolean;

    // 831 obf: f.eql.<init>
    constructor(
        arg0: {
            // 831 obf: f._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('2580 ');
        }
        this.field_8987 = -1;
        (this.field_9033 as
            | { method_6672: (arg0: SpriteAtlasReference) => void; method_6673: (arg0: SpriteAtlasReference) => void }
            | {
                  // 831 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8937 = arg1;
        this.field_9034 = false;
        if (this.field_9033 !== null) {
            this.field_8987 = arg0.getID();
            this.method_6672();
            this.field_9034 = true;
        }
    }

    // 831 obf: f.eql._icq
    method_6783(): number {
        return this.field_8987;
    }

    // 831 obf: f.eql._icr
    method_6784(): { method_6672: (arg0: SpriteAtlasReference) => void; method_6673: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_9033;
    }

    // 831 obf: f.eql._ict
    method_6725(): unknown {
        return this.field_8937;
    }

    // 831 obf: f.eql._gao
    method_6672(): void;
    method_6672(this: SpriteAtlasReference): void {
        this.field_9033!.method_6672(this);
    }

    // 831 obf: f.eql._bwa
    isLoaded(): boolean {
        if (this.field_9033 === undefined || this.field_9033 === null || this.field_8937 === undefined) {
            return false;
        }
        return true;
    }

    // 831 obf: f.eql._icu
    method_6785(arg0: unknown): boolean {
        if (!this.field_9034) {
            return false;
        }
        if (arg0) {
            this.field_9034 = false;
        }
        return true;
    }

    // 831 obf: f.eql._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_9033!.method_6673(this);
        } else {
            (
                RGBAImage.method_6733 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_6733>) &
                    typeof RGBAImage.method_6733
            )(this);
        }
    }

    // 831 obf: f.eql._icw
    method_6726(arg0: {
        // 831 obf: f._bjx
        getID: () => number;
    }): void;
    method_6726(
        this: SpriteAtlasReference,
        arg0: {
            // 831 obf: f._bjx
            getID: () => number;
        }
    ): void {
        (this.field_9033 as
            | { method_6672: (arg0: SpriteAtlasReference) => void; method_6673: (arg0: SpriteAtlasReference) => void }
            | {
                  // 831 obf: f._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_8987 = arg0.getID();
        this.field_9033!.method_6672(this);
        this.field_9034 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: f.eql
export const SpriteAtlasReference = (
    arg0: {
        // 831 obf: f._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
