import { RGBAImage } from '../../../../image/RGBAImage';

// 858 obf: bootstrap.bzx
export type SpriteAtlasReference = SpriteAtlasReferenceImpl;
// 858 obf: bootstrap.bzx
class SpriteAtlasReferenceImpl {
    // 858 obf: bootstrap.bzx._btt
    field_479: number;
    // 858 obf: bootstrap.bzx._tqr
    private field_481: { method_317: (arg0: SpriteAtlasReference) => void; method_318: (arg0: SpriteAtlasReference) => void } | undefined;
    // 858 obf: bootstrap.bzx._bsy
    readonly field_400: unknown;
    // 858 obf: bootstrap.bzx._tqs
    field_482: boolean;

    // 858 obf: bootstrap.bzx.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        },
        arg1?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1612 ');
        }
        this.field_479 = -1;
        (this.field_481 as
            | { method_317: (arg0: SpriteAtlasReference) => void; method_318: (arg0: SpriteAtlasReference) => void }
            | {
                  // 858 obf: bootstrap._bfv
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_400 = arg1;
        this.field_482 = false;
        if (this.field_481 !== null) {
            this.field_479 = arg0.getID();
            this.method_317();
            this.field_482 = true;
        }
    }

    // 858 obf: bootstrap.bzx._tqu
    method_408(): number {
        return this.field_479;
    }

    // 858 obf: bootstrap.bzx._tqw
    method_409(): { method_317: (arg0: SpriteAtlasReference) => void; method_318: (arg0: SpriteAtlasReference) => void } | undefined {
        return this.field_481;
    }

    // 858 obf: bootstrap.bzx._tqx
    method_394(): unknown {
        return this.field_400;
    }

    // 858 obf: bootstrap.bzx._pvw
    method_317(): void;
    method_317(this: SpriteAtlasReference): void {
        this.field_481!.method_317(this);
    }

    // 858 obf: bootstrap.bzx._bkx
    isLoaded(): boolean {
        if (this.field_481 === undefined || this.field_481 === null || this.field_400 === undefined) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.bzx._tqz
    method_410(arg0: unknown): boolean {
        if (!this.field_482) {
            return false;
        }
        if (arg0) {
            this.field_482 = false;
        }
        return true;
    }

    // 858 obf: bootstrap.bzx._iv
    destroy(): void;
    destroy(this: SpriteAtlasReference): void {
        if (this.isLoaded()) {
            this.field_481!.method_318(this);
        } else {
            (
                RGBAImage.method_402 as ((arg0: SpriteAtlasReference) => ReturnType<typeof RGBAImage.method_402>) &
                    typeof RGBAImage.method_402
            )(this);
        }
    }

    // 858 obf: bootstrap.bzx._trb
    method_395(arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;
    }): void;
    method_395(
        this: SpriteAtlasReference,
        arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;
        }
    ): void {
        (this.field_481 as
            | { method_317: (arg0: SpriteAtlasReference) => void; method_318: (arg0: SpriteAtlasReference) => void }
            | {
                  // 858 obf: bootstrap._bfv
                  getID: () => number;
              }
            | undefined) = arg0;
        this.field_479 = arg0.getID();
        this.field_481!.method_317(this);
        this.field_482 = true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.bzx
export const SpriteAtlasReference = (
    arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;
    },
    arg1: unknown
) => {
    return new SpriteAtlasReferenceImpl(arg0, arg1);
};
