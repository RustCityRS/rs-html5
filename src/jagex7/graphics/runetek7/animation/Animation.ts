import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 783 obf: bootstrap.brr.d
let method_4355: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 783 obf: bootstrap.brr.b
let method_4356: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 783 obf: bootstrap.brr.a
const field_4938 = 1;
// 783 obf: bootstrap.brr
export class Animation {
    // 783 obf: bootstrap.brr._bvd
    readonly field_1558: unknown;
    // 783 obf: bootstrap.brr._bvf
    field_1559: AnimationFrameRT7[] | undefined;
    // 783 obf: bootstrap.brr._bvg
    field_1557: number;
    // 783 obf: bootstrap.brr._bvh
    modifiesAlpha: boolean;

    // 783 obf: bootstrap.brr.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 783 obf: bootstrap._bvl
            storedFrames: unknown[];
            // 783 obf: bootstrap._bvg
            field_1557: number;
            // 783 obf: bootstrap._bvh
            modifiesAlpha: boolean;
        }
    );
    // 783 obf: bootstrap.brr.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 783 obf: bootstrap._bvl
            storedFrames: unknown[];
            // 783 obf: bootstrap._bvg
            field_1557: number;
            // 783 obf: bootstrap._bvh
            modifiesAlpha: boolean;
        }
    ) {
        this.field_1558 = undefined;
        this.field_1559 = undefined;
        this.field_1557 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('940 ');
                    } else {
                        this.field_1558 = arg0;
                        this.field_1559 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_1559.length; var1++) {
                            this.field_1559[var1] = new (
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
                        this.field_1557 = arg7.field_1557;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_1558 = arg0;
                    this.field_1559 = [];
                }
            } else {
                this.field_1558 = arg0;
                method_4356.call(this, arg4, arg5);
            }
        } else {
            this.field_1558 = arg0;
            method_4355.call(this, arg1, arg2, arg3);
        }
    }

    // 783 obf: bootstrap.brr._bkn
    method_1094(): boolean {
        return this.modifiesAlpha;
    }

    // 783 obf: bootstrap.brr._bkv
    method_1527(arg0: SequencePlayback, arg1: AnimationBlender, arg2: unknown): undefined {
        let var1: number;

        if (this.field_1559 === undefined || this.field_1559.length === 0) {
            (
                arg1.method_799 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_799
            )(this.field_1558, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_1350()) {
            if (this.field_1559.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_1559[this.field_1559.length - 2].method_1515() as number;
            }
            (
                arg1.method_799 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_799
            )(
                this.field_1558,
                var1,
                var1,
                this.field_1557,
                this.field_1559[this.field_1559.length - 1],
                this.field_1559[this.field_1559.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_1523()) {
            (
                arg1.method_799 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_799
            )(this.field_1558, 0, 0, this.field_1557, this.field_1559[0], this.field_1559[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_1524() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_1559[arg0.method_1524() - 1].method_1515() as number;
        }
        (
            arg1.method_799 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_799
        )(
            this.field_1558,
            var1 + arg0.method_1525(),
            var1,
            this.field_1557,
            this.field_1559[arg0.method_1524()],
            this.field_1559[arg0.method_1526()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 783 obf: bootstrap.brr._bvi
    method_1528(): number[] {
        const var1 = new Array<number>(this.field_1559!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_1559!.length; var3++) {
            const var4 = this.field_1559![var3].method_1515();
            var1[var3] = (var4 as number) - var2;
            var2 = var4 as number;
        }
        return var1;
    }

    // 783 obf: bootstrap.brr._bcp
    serialize(arg0: unknown): { storedFrames: unknown[]; field_1557: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_1559!.length);
        for (let var2 = 0; var2 < this.field_1559!.length; var2++) {
            var1[var2] = this.field_1559![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_1557: this.field_1557,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.brr.d
method_4355 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_1559 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_1559[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_1559[var2] !== undefined && this.field_1559[var2].method_1094()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1557 = var1;
};

// 783 obf: bootstrap.brr.b
method_4356 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_4938) {
        throw new Error('941 ' + var1);
    }
    const var2 = arg0.method_473();
    this.field_1559 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_1559[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_1559[var3].method_1094()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1557 = this.field_1559[var2 - 1].method_1515() as number;
};
