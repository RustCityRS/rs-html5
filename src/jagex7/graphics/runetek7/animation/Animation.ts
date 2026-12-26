import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 831 obf: bootstrap.zv.d
let method_4439: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 831 obf: bootstrap.zv.b
let method_4440: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 831 obf: bootstrap.zv.a
const field_5068 = 1;
// 831 obf: bootstrap.zv
export class Animation {
    // 831 obf: bootstrap.zv._bwh
    readonly field_1525: unknown;
    // 831 obf: bootstrap.zv._bwi
    field_1526: AnimationFrameRT7[] | undefined;
    // 831 obf: bootstrap.zv._bwj
    field_1524: number;
    // 831 obf: bootstrap.zv._bwl
    modifiesAlpha: boolean;

    // 831 obf: bootstrap.zv.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 831 obf: bootstrap._bwp
            storedFrames: unknown[];
            // 831 obf: bootstrap._bwj
            field_1524: number;
            // 831 obf: bootstrap._bwl
            modifiesAlpha: boolean;
        }
    );
    // 831 obf: bootstrap.zv.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 831 obf: bootstrap._bwp
            storedFrames: unknown[];
            // 831 obf: bootstrap._bwj
            field_1524: number;
            // 831 obf: bootstrap._bwl
            modifiesAlpha: boolean;
        }
    ) {
        this.field_1525 = undefined;
        this.field_1526 = undefined;
        this.field_1524 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('36 ');
                    } else {
                        this.field_1525 = arg0;
                        this.field_1526 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_1526.length; var1++) {
                            this.field_1526[var1] = new (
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
                        this.field_1524 = arg7.field_1524;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_1525 = arg0;
                    this.field_1526 = [];
                }
            } else {
                this.field_1525 = arg0;
                method_4440.call(this, arg4, arg5);
            }
        } else {
            this.field_1525 = arg0;
            method_4439.call(this, arg1, arg2, arg3);
        }
    }

    // 831 obf: bootstrap.zv._blr
    method_651(): boolean {
        return this.modifiesAlpha;
    }

    // 831 obf: bootstrap.zv._bmd
    method_1088(arg0: SequencePlayback, arg1: AnimationBlender, arg2: unknown): undefined {
        let var1: number;

        if (this.field_1526 === undefined || this.field_1526.length === 0) {
            (
                arg1.method_499 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_499
            )(this.field_1525, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_1083()) {
            if (this.field_1526.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_1526[this.field_1526.length - 2].method_648() as number;
            }
            (
                arg1.method_499 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_499
            )(
                this.field_1525,
                var1,
                var1,
                this.field_1524,
                this.field_1526[this.field_1526.length - 1],
                this.field_1526[this.field_1526.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_1084()) {
            (
                arg1.method_499 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_499
            )(this.field_1525, 0, 0, this.field_1524, this.field_1526[0], this.field_1526[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_1085() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_1526[arg0.method_1085() - 1].method_648() as number;
        }
        (
            arg1.method_499 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_499
        )(
            this.field_1525,
            var1 + arg0.method_1086(),
            var1,
            this.field_1524,
            this.field_1526[arg0.method_1085()],
            this.field_1526[arg0.method_1087()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 831 obf: bootstrap.zv._bwn
    method_1089(): number[] {
        const var1 = new Array<number>(this.field_1526!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_1526!.length; var3++) {
            const var4 = this.field_1526![var3].method_648();
            var1[var3] = (var4 as number) - var2;
            var2 = var4 as number;
        }
        return var1;
    }

    // 831 obf: bootstrap.zv._bdo
    serialize(arg0: unknown): { storedFrames: unknown[]; field_1524: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_1526!.length);
        for (let var2 = 0; var2 < this.field_1526!.length; var2++) {
            var1[var2] = this.field_1526![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_1524: this.field_1524,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.zv.d
method_4439 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_1526 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_1526[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_1526[var2] !== undefined && this.field_1526[var2].method_651()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1524 = var1;
};

// 831 obf: bootstrap.zv.b
method_4440 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_5068) {
        throw new Error('37 ' + var1);
    }
    const var2 = arg0.method_232();
    this.field_1526 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_1526[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_1526[var3].method_651()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1524 = this.field_1526[var2 - 1].method_648() as number;
};
