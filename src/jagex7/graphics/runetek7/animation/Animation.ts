import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 855 obf: bootstrap.bcc.d
let method_4421: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 855 obf: bootstrap.bcc.b
let method_4422: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 855 obf: bootstrap.bcc.a
const field_4911 = 1;
// 855 obf: bootstrap.bcc
export class Animation {
    // 855 obf: bootstrap.bcc._bve
    readonly field_1089: unknown;
    // 855 obf: bootstrap.bcc._bvg
    field_1090: AnimationFrameRT7[] | undefined;
    // 855 obf: bootstrap.bcc._bvi
    field_1088: number;
    // 855 obf: bootstrap.bcc._bvj
    modifiesAlpha: boolean;

    // 855 obf: bootstrap.bcc.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 855 obf: bootstrap._bvp
            storedFrames: unknown[];
            // 855 obf: bootstrap._bvi
            field_1088: number;
            // 855 obf: bootstrap._bvj
            modifiesAlpha: boolean;
        }
    );
    // 855 obf: bootstrap.bcc.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 855 obf: bootstrap._bvp
            storedFrames: unknown[];
            // 855 obf: bootstrap._bvi
            field_1088: number;
            // 855 obf: bootstrap._bvj
            modifiesAlpha: boolean;
        }
    ) {
        this.field_1089 = undefined;
        this.field_1090 = undefined;
        this.field_1088 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('822 ');
                    } else {
                        this.field_1089 = arg0;
                        this.field_1090 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_1090.length; var1++) {
                            this.field_1090[var1] = new (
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
                        this.field_1088 = arg7.field_1088;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_1089 = arg0;
                    this.field_1090 = [];
                }
            } else {
                this.field_1089 = arg0;
                method_4422.call(this, arg4, arg5);
            }
        } else {
            this.field_1089 = arg0;
            method_4421.call(this, arg1, arg2, arg3);
        }
    }

    // 855 obf: bootstrap.bcc._bkr
    method_948(): boolean {
        return this.modifiesAlpha;
    }

    // 855 obf: bootstrap.bcc._blb
    method_1058(arg0: SequencePlayback, arg1: AnimationBlender, arg2: unknown): undefined {
        let var1: number;

        if (this.field_1090 === undefined || this.field_1090.length === 0) {
            (
                arg1.method_588 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_588
            )(this.field_1089, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_1053()) {
            if (this.field_1090.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_1090[this.field_1090.length - 2].method_1045() as number;
            }
            (
                arg1.method_588 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_588
            )(
                this.field_1089,
                var1,
                var1,
                this.field_1088,
                this.field_1090[this.field_1090.length - 1],
                this.field_1090[this.field_1090.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_1054()) {
            (
                arg1.method_588 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_588
            )(this.field_1089, 0, 0, this.field_1088, this.field_1090[0], this.field_1090[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_1055() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_1090[arg0.method_1055() - 1].method_1045() as number;
        }
        (
            arg1.method_588 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_588
        )(
            this.field_1089,
            var1 + arg0.method_1056(),
            var1,
            this.field_1088,
            this.field_1090[arg0.method_1055()],
            this.field_1090[arg0.method_1057()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 855 obf: bootstrap.bcc._bvl
    method_1059(): number[] {
        const var1 = new Array<number>(this.field_1090!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_1090!.length; var3++) {
            const var4 = this.field_1090![var3].method_1045();
            var1[var3] = (var4 as number) - var2;
            var2 = var4 as number;
        }
        return var1;
    }

    // 855 obf: bootstrap.bcc._bcq
    serialize(arg0: unknown): { storedFrames: unknown[]; field_1088: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_1090!.length);
        for (let var2 = 0; var2 < this.field_1090!.length; var2++) {
            var1[var2] = this.field_1090![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_1088: this.field_1088,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bcc.d
method_4421 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_1090 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_1090[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_1090[var2] !== undefined && this.field_1090[var2].method_948()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1088 = var1;
};

// 855 obf: bootstrap.bcc.b
method_4422 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_4911) {
        throw new Error('823 ' + var1);
    }
    const var2 = arg0.method_652();
    this.field_1090 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_1090[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_1090[var3].method_948()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1088 = this.field_1090[var2 - 1].method_1045() as number;
};
