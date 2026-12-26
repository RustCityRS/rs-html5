import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 789 obf: bootstrap.bui.d
let method_4462: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 789 obf: bootstrap.bui.b
let method_4463: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 789 obf: bootstrap.bui.a
const field_5092 = 1;
// 789 obf: bootstrap.bui
export class Animation {
    // 789 obf: bootstrap.bui._bvo
    readonly field_1306: unknown;
    // 789 obf: bootstrap.bui._bvp
    field_1307: AnimationFrameRT7[] | undefined;
    // 789 obf: bootstrap.bui._bvr
    field_1305: number;
    // 789 obf: bootstrap.bui._bvt
    modifiesAlpha: boolean;

    // 789 obf: bootstrap.bui.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 789 obf: bootstrap._bvx
            storedFrames: unknown[];
            // 789 obf: bootstrap._bvr
            field_1305: number;
            // 789 obf: bootstrap._bvt
            modifiesAlpha: boolean;
        }
    );
    // 789 obf: bootstrap.bui.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 789 obf: bootstrap._bvx
            storedFrames: unknown[];
            // 789 obf: bootstrap._bvr
            field_1305: number;
            // 789 obf: bootstrap._bvt
            modifiesAlpha: boolean;
        }
    ) {
        this.field_1306 = undefined;
        this.field_1307 = undefined;
        this.field_1305 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('478 ');
                    } else {
                        this.field_1306 = arg0;
                        this.field_1307 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_1307.length; var1++) {
                            this.field_1307[var1] = new (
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
                        this.field_1305 = arg7.field_1305;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_1306 = arg0;
                    this.field_1307 = [];
                }
            } else {
                this.field_1306 = arg0;
                method_4463.call(this, arg4, arg5);
            }
        } else {
            this.field_1306 = arg0;
            method_4462.call(this, arg1, arg2, arg3);
        }
    }

    // 789 obf: bootstrap.bui._bkn
    method_977(): boolean {
        return this.modifiesAlpha;
    }

    // 789 obf: bootstrap.bui._bkw
    method_1254(arg0: SequencePlayback, arg1: AnimationBlender, arg2: unknown): undefined {
        let var1: number;

        if (this.field_1307 === undefined || this.field_1307.length === 0) {
            (
                arg1.method_517 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_517
            )(this.field_1306, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_1237()) {
            if (this.field_1307.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_1307[this.field_1307.length - 2].method_1116() as number;
            }
            (
                arg1.method_517 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_517
            )(
                this.field_1306,
                var1,
                var1,
                this.field_1305,
                this.field_1307[this.field_1307.length - 1],
                this.field_1307[this.field_1307.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_1250()) {
            (
                arg1.method_517 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_517
            )(this.field_1306, 0, 0, this.field_1305, this.field_1307[0], this.field_1307[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_1251() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_1307[arg0.method_1251() - 1].method_1116() as number;
        }
        (
            arg1.method_517 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_517
        )(
            this.field_1306,
            var1 + arg0.method_1252(),
            var1,
            this.field_1305,
            this.field_1307[arg0.method_1251()],
            this.field_1307[arg0.method_1253()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 789 obf: bootstrap.bui._bvv
    method_1255(): number[] {
        const var1 = new Array<number>(this.field_1307!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_1307!.length; var3++) {
            const var4 = this.field_1307![var3].method_1116();
            var1[var3] = (var4 as number) - var2;
            var2 = var4 as number;
        }
        return var1;
    }

    // 789 obf: bootstrap.bui._bch
    serialize(arg0: unknown): { storedFrames: unknown[]; field_1305: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_1307!.length);
        for (let var2 = 0; var2 < this.field_1307!.length; var2++) {
            var1[var2] = this.field_1307![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_1305: this.field_1305,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.bui.d
method_4462 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_1307 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_1307[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_1307[var2] !== undefined && this.field_1307[var2].method_977()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1305 = var1;
};

// 789 obf: bootstrap.bui.b
method_4463 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_5092) {
        throw new Error('479 ' + var1);
    }
    const var2 = arg0.method_296();
    this.field_1307 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_1307[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_1307[var3].method_977()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1305 = this.field_1307[var2 - 1].method_1116() as number;
};
