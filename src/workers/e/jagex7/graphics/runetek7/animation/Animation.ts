import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 780 obf: e.dfk.d
let method_6101: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 780 obf: e.dfk.b
let method_6102: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 780 obf: e.dfk.a
const field_8012 = 1;
// 780 obf: e.dfk
export class Animation {
    // 780 obf: e.dfk._che
    private readonly field_7383: unknown;
    // 780 obf: e.dfk._chf
    field_7384: AnimationFrameRT7[] | undefined;
    // 780 obf: e.dfk._bvh
    field_7382: number;
    // 780 obf: e.dfk._bvj
    modifiesAlpha: boolean;

    // 780 obf: e.dfk.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 780 obf: e._bvp
            storedFrames: unknown[];
            // 780 obf: e._bvh
            field_7382: number;
            // 780 obf: e._bvj
            modifiesAlpha: boolean;
        }
    );
    // 780 obf: e.dfk.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 780 obf: e._bvp
            storedFrames: unknown[];
            // 780 obf: e._bvh
            field_7382: number;
            // 780 obf: e._bvj
            modifiesAlpha: boolean;
        }
    ) {
        this.field_7383 = undefined;
        this.field_7384 = undefined;
        this.field_7382 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('1579 ');
                    } else {
                        this.field_7383 = arg0;
                        this.field_7384 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_7384.length; var1++) {
                            this.field_7384[var1] = new (
                                AnimationFrameRT7 as (new (
                                    arg0: undefined,
                                    arg1: undefined,
                                    arg2: undefined,
                                    arg3: undefined,
                                    arg4: undefined,
                                    arg5: unknown
                                ) => AnimationFrameRT7) &
                                    typeof AnimationFrameRT7
                            )(undefined, undefined, undefined, undefined, undefined, arg7.storedFrames[var1]);
                        }
                        this.field_7382 = arg7.field_7382;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_7383 = arg0;
                    this.field_7384 = [];
                }
            } else {
                this.field_7383 = arg0;
                method_6102.call(this, arg4, arg5);
            }
        } else {
            this.field_7383 = arg0;
            method_6101.call(this, arg1, arg2, arg3);
        }
    }

    // 780 obf: e.dfk._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 780 obf: e.dfk._bxh
    method_5697(
        arg0: {
            // 780 obf: e._bwq
            method_5692: () => unknown;

            // 780 obf: e._qjc
            method_5693: () => unknown;

            // 780 obf: e._qjd
            method_5694: () => number;

            // 780 obf: e._qjj
            method_5695: () => number;

            // 780 obf: e._qjf
            method_5696: () => number;
        },
        arg1: {
            // 780 obf: e._cjq
            method_5327: (
                arg0: undefined,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: AnimationFrameRT7 | null,
                arg5: AnimationFrameRT7 | null,
                arg6: boolean,
                arg7: unknown
            ) => void;
        },
        arg2: unknown
    ): undefined {
        let var1: number;

        if (this.field_7384 === undefined || this.field_7384.length === 0) {
            (
                arg1.method_5327 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5327
            )(this.field_7383, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_5692()) {
            if (this.field_7384.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_7384[this.field_7384.length - 2].method_5684();
            }
            (
                arg1.method_5327 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5327
            )(
                this.field_7383,
                var1,
                var1,
                this.field_7382,
                this.field_7384[this.field_7384.length - 1],
                this.field_7384[this.field_7384.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_5693()) {
            (
                arg1.method_5327 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5327
            )(this.field_7383, 0, 0, this.field_7382, this.field_7384[0], this.field_7384[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_5694() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_7384[arg0.method_5694() - 1].method_5684();
        }
        (
            arg1.method_5327 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_5327
        )(
            this.field_7383,
            var1 + arg0.method_5695(),
            var1,
            this.field_7382,
            this.field_7384[arg0.method_5694()],
            this.field_7384[arg0.method_5696()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 780 obf: e.dfk._chi
    method_5698(): number[] {
        const var1 = new Array<number>(this.field_7384!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_7384!.length; var3++) {
            const var4 = this.field_7384![var3].method_5684();
            var1[var3] = var4 - var2;
            var2 = var4;
        }
        return var1;
    }

    // 780 obf: e.dfk._rv
    serialize(arg0: unknown): { storedFrames: unknown[]; field_7382: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_7384!.length);
        for (let var2 = 0; var2 < this.field_7384!.length; var2++) {
            var1[var2] = this.field_7384![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_7382: this.field_7382,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: e.dfk.d
method_6101 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_7384 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_7384[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_7384[var2] !== undefined && this.field_7384[var2].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7382 = var1;
};

// 780 obf: e.dfk.b
method_6102 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_8012) {
        throw new Error('1580 ' + var1);
    }
    const var2 = arg0.gSmart1or2();
    this.field_7384 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_7384[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_7384[var3].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7382 = this.field_7384[var2 - 1].method_5684();
};
