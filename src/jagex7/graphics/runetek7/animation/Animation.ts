import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 780 obf: bootstrap.bpc.d
let method_4326: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 780 obf: bootstrap.bpc.b
let method_4327: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 780 obf: bootstrap.bpc.a
const field_4935 = 1;
// 780 obf: bootstrap.bpc
export class Animation {
    // 780 obf: bootstrap.bpc._bvf
    readonly field_507: unknown;
    // 780 obf: bootstrap.bpc._bvg
    field_1250: AnimationFrameRT7[] | undefined;
    // 780 obf: bootstrap.bpc._bvh
    field_503: number;
    // 780 obf: bootstrap.bpc._bvj
    modifiesAlpha: boolean;

    // 780 obf: bootstrap.bpc.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 780 obf: bootstrap._bvp
            storedFrames: unknown[];
            // 780 obf: bootstrap._bvh
            field_503: number;
            // 780 obf: bootstrap._bvj
            modifiesAlpha: boolean;
        }
    );
    // 780 obf: bootstrap.bpc.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 780 obf: bootstrap._bvp
            storedFrames: unknown[];
            // 780 obf: bootstrap._bvh
            field_503: number;
            // 780 obf: bootstrap._bvj
            modifiesAlpha: boolean;
        }
    ) {
        this.field_507 = undefined;
        this.field_1250 = undefined;
        this.field_503 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('664 ');
                    } else {
                        this.field_507 = arg0;
                        this.field_1250 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_1250.length; var1++) {
                            this.field_1250[var1] = new (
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
                        this.field_503 = arg7.field_503;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_507 = arg0;
                    this.field_1250 = [];
                }
            } else {
                this.field_507 = arg0;
                method_4327.call(this, arg4, arg5);
            }
        } else {
            this.field_507 = arg0;
            method_4326.call(this, arg1, arg2, arg3);
        }
    }

    // 780 obf: bootstrap.bpc._bkx
    method_263(): boolean {
        return this.modifiesAlpha;
    }

    // 780 obf: bootstrap.bpc._blf
    method_1252(arg0: SequencePlayback, arg1: AnimationBlender, arg2: unknown): undefined {
        let var1: number;

        if (this.field_1250 === undefined || this.field_1250.length === 0) {
            (
                arg1.method_262 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_262
            )(this.field_507, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_1139()) {
            if (this.field_1250.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_1250[this.field_1250.length - 2].method_273() as number;
            }
            (
                arg1.method_262 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_262
            )(
                this.field_507,
                var1,
                var1,
                this.field_503,
                this.field_1250[this.field_1250.length - 1],
                this.field_1250[this.field_1250.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_1248()) {
            (
                arg1.method_262 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_262
            )(this.field_507, 0, 0, this.field_503, this.field_1250[0], this.field_1250[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_1249() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_1250[arg0.method_1249() - 1].method_273() as number;
        }
        (
            arg1.method_262 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_262
        )(
            this.field_507,
            var1 + arg0.method_1250(),
            var1,
            this.field_503,
            this.field_1250[arg0.method_1249()],
            this.field_1250[arg0.method_1251()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 780 obf: bootstrap.bpc._bvl
    method_1253(): number[] {
        const var1 = new Array<number>(this.field_1250!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_1250!.length; var3++) {
            const var4 = this.field_1250![var3].method_273();
            var1[var3] = (var4 as number) - var2;
            var2 = var4 as number;
        }
        return var1;
    }

    // 780 obf: bootstrap.bpc._bcy
    serialize(arg0: unknown): { storedFrames: unknown[]; field_503: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_1250!.length);
        for (let var2 = 0; var2 < this.field_1250!.length; var2++) {
            var1[var2] = this.field_1250![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_503: this.field_503,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bpc.d
method_4326 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_1250 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_1250[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_1250[var2] !== undefined && this.field_1250[var2].method_263()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_503 = var1;
};

// 780 obf: bootstrap.bpc.b
method_4327 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_4935) {
        throw new Error('665 ' + var1);
    }
    const var2 = arg0.method_306();
    this.field_1250 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_1250[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_1250[var3].method_263()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_503 = this.field_1250[var2 - 1].method_273() as number;
};
