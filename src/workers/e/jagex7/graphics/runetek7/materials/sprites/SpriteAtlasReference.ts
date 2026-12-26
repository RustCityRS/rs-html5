import { RGBAImage } from '../../../../image/RGBAImage';

// 783 obf: e.dvz
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 783 obf: e.dvz
class SpriteAtlasReferenceImpl {
    // 783 obf: e.dvz._cfa
    field_7274: number;
    // 783 obf: e.dvz._ico
    private field_7277:
        { method_5505: (arg0: SpriteAtlasReference) => void; method_5506: (arg0: SpriteAtlasReference) => void } | undefined;
    // 783 obf: e.dvz._cej
    readonly field_7221: unknown;
    // 783 obf: e.dvz._icp
    private field_7278: boolean;

    // 783 obf: e.dvz.<init>
    constructor(
        arg0: {
            // 783 obf: e._bjx
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1856 ');
        }
        this.field_7274 = -1;
        (this.field_7277 as
            | { method_5505: (arg0: SpriteAtlasReference) => void; method_5506: (arg0: SpriteAtlasReference) => void }
            | {
                  // 783 obf: e._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7221 = arg1;
        this.field_7278 = false;
        if (this.field_7277 !== null) {
            this.field_7274 = arg0.getID();
            this.method_5505();
            this.field_7278 = true;
        }
    }

    // 783 obf: e.dvz._icq
    method_5575(): number {
        return this.field_7274;
    }

    // 783 obf: e.dvz._icr
    method_5576(): { method_5505: (arg0: SpriteAtlasReference) => void; method_5506: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_7277;
    }

    // 783 obf: e.dvz._ict
    method_5558(): unknown {
        return this.field_7221;
    }

    // 783 obf: e.dvz._gao
    method_5505(): void;
    method_5505(this: SpriteAtlasReference): void {
        this.field_7277!.method_5505(this);
    }

    // 783 obf: e.dvz._bwa
    isLoaded(): boolean {
        if (this.field_7277 === undefined || this.field_7277 === null || this.field_7221 === undefined) {
            return false;
        }
        return true;
    }

    // 783 obf: e.dvz._icu
    method_5577(arg0: unknown): boolean {
        if (!this.field_7278) {
            return false;
        }
        if (arg0) {
            this.field_7278 = false;
        }
        return true;
    }

    // 783 obf: e.dvz._kb
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_7277!.method_5506(this);
        } else {
            (
                RGBAImage.method_5566 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_5566>) &
                    typeof RGBAImage.method_5566
            )(this);
        }
    }

    // 783 obf: e.dvz._icw
    method_5559(arg0: {
        // 783 obf: e._bjx
        getID: () => number;
    }): void;
    method_5559(
        this: SpriteAtlasReference,
        arg0: {
            // 783 obf: e._bjx
            getID: () => number;
        }
    ): void {
        (this.field_7277 as
            | { method_5505: (arg0: SpriteAtlasReference) => void; method_5506: (arg0: SpriteAtlasReference) => void }
            | {
                  // 783 obf: e._bjx
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_7274 = arg0.getID();
        this.field_7277!.method_5505(this);
        this.field_7278 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: e.dvz
export const SpriteAtlasReference = (
    arg0: {
        // 783 obf: e._bjx
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
