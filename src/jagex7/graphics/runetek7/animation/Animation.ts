import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 858 obf: bootstrap.zm.d
let method_3111: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 858 obf: bootstrap.zm.b
let method_3112: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 858 obf: bootstrap.zm.a
const field_3021 = 1;
// 858 obf: bootstrap.zm
export class Animation {
    // 858 obf: bootstrap.zm._bwl
    readonly field_597: unknown;
    // 858 obf: bootstrap.zm._bwm
    field_598: AnimationFrameRT7[] | undefined;
    // 858 obf: bootstrap.zm._bwn
    field_596: number;
    // 858 obf: bootstrap.zm._bwo
    modifiesAlpha: boolean;

    // 858 obf: bootstrap.zm.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 858 obf: bootstrap._bwt
            storedFrames: unknown[];
            // 858 obf: bootstrap._bwn
            field_596: number;
            // 858 obf: bootstrap._bwo
            modifiesAlpha: boolean;
        }
    );
    // 858 obf: bootstrap.zm.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 858 obf: bootstrap._bwt
            storedFrames: unknown[];
            // 858 obf: bootstrap._bwn
            field_596: number;
            // 858 obf: bootstrap._bwo
            modifiesAlpha: boolean;
        }
    ) {
        this.field_597 = undefined;
        this.field_598 = undefined;
        this.field_596 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('895 ');
                    } else {
                        this.field_597 = arg0;
                        this.field_598 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_598.length; var1++) {
                            this.field_598[var1] = new (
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
                        this.field_596 = arg7.field_596;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_597 = arg0;
                    this.field_598 = [];
                }
            } else {
                this.field_597 = arg0;
                method_3112.call(this, arg4, arg5);
            }
        } else {
            this.field_597 = arg0;
            method_3111.call(this, arg1, arg2, arg3);
        }
    }

    // 858 obf: bootstrap.zm._blr
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 858 obf: bootstrap.zm._bma
    method_592(arg0: SequencePlayback, arg1: AnimationBlender, arg2: unknown): undefined {
        let var1: number;

        if (this.field_598 === undefined || this.field_598.length === 0) {
            (
                arg1.method_387 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_387
            )(this.field_597, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_587()) {
            if (this.field_598.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_598[this.field_598.length - 2].method_579();
            }
            (
                arg1.method_387 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_387
            )(
                this.field_597,
                var1,
                var1,
                this.field_596,
                this.field_598[this.field_598.length - 1],
                this.field_598[this.field_598.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_588()) {
            (
                arg1.method_387 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_387
            )(this.field_597, 0, 0, this.field_596, this.field_598[0], this.field_598[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_589() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_598[arg0.method_589() - 1].method_579();
        }
        (
            arg1.method_387 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_387
        )(
            this.field_597,
            var1 + arg0.method_590(),
            var1,
            this.field_596,
            this.field_598[arg0.method_589()],
            this.field_598[arg0.method_591()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 858 obf: bootstrap.zm._bwq
    method_593(): number[] {
        const var1 = new Array<number>(this.field_598!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_598!.length; var3++) {
            const var4 = this.field_598![var3].method_579();
            var1[var3] = var4 - var2;
            var2 = var4;
        }
        return var1;
    }

    // 858 obf: bootstrap.zm._bdb
    serialize(arg0: unknown): { storedFrames: unknown[]; field_596: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_598!.length);
        for (let var2 = 0; var2 < this.field_598!.length; var2++) {
            var1[var2] = this.field_598![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_596: this.field_596,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.zm.d
method_3111 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_598 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_598[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_598[var2] !== undefined && this.field_598[var2].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_596 = var1;
};

// 858 obf: bootstrap.zm.b
method_3112 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_3021) {
        throw new Error('896 ' + var1);
    }
    const var2 = arg0.gSmart1or2();
    this.field_598 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_598[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_598[var3].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_596 = this.field_598[var2 - 1].method_579();
};
