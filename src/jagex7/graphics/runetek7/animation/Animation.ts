import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 854 obf: bootstrap.bmf.d
let method_4304: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 854 obf: bootstrap.bmf.b
let method_4305: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 854 obf: bootstrap.bmf.a
const field_4727 = 1;
// 854 obf: bootstrap.bmf
export class Animation {
    // 854 obf: bootstrap.bmf._bvr
    readonly field_816: unknown;
    // 854 obf: bootstrap.bmf._bvs
    field_817: AnimationFrameRT7[] | undefined;
    // 854 obf: bootstrap.bmf._bvu
    field_815: number;
    // 854 obf: bootstrap.bmf._bvw
    modifiesAlpha: boolean;

    // 854 obf: bootstrap.bmf.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 854 obf: bootstrap._bwb
            storedFrames: unknown[];
            // 854 obf: bootstrap._bvu
            field_815: number;
            // 854 obf: bootstrap._bvw
            modifiesAlpha: boolean;
        }
    );
    // 854 obf: bootstrap.bmf.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 854 obf: bootstrap._bwb
            storedFrames: unknown[];
            // 854 obf: bootstrap._bvu
            field_815: number;
            // 854 obf: bootstrap._bvw
            modifiesAlpha: boolean;
        }
    ) {
        this.field_816 = undefined;
        this.field_817 = undefined;
        this.field_815 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('1031 ');
                    } else {
                        this.field_816 = arg0;
                        this.field_817 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_817.length; var1++) {
                            this.field_817[var1] = new (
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
                        this.field_815 = arg7.field_815;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_816 = arg0;
                    this.field_817 = [];
                }
            } else {
                this.field_816 = arg0;
                method_4305.call(this, arg4, arg5);
            }
        } else {
            this.field_816 = arg0;
            method_4304.call(this, arg1, arg2, arg3);
        }
    }

    // 854 obf: bootstrap.bmf._bkw
    method_729(): boolean {
        return this.modifiesAlpha;
    }

    // 854 obf: bootstrap.bmf._blf
    method_794(arg0: SequencePlayback, arg1: AnimationBlender, arg2: unknown): undefined {
        let var1: number;

        if (this.field_817 === undefined || this.field_817.length === 0) {
            (
                arg1.method_683 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_683
            )(this.field_816, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_789()) {
            if (this.field_817.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_817[this.field_817.length - 2].method_781() as number;
            }
            (
                arg1.method_683 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_683
            )(
                this.field_816,
                var1,
                var1,
                this.field_815,
                this.field_817[this.field_817.length - 1],
                this.field_817[this.field_817.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_790()) {
            (
                arg1.method_683 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_683
            )(this.field_816, 0, 0, this.field_815, this.field_817[0], this.field_817[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_791() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_817[arg0.method_791() - 1].method_781() as number;
        }
        (
            arg1.method_683 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_683
        )(
            this.field_816,
            var1 + arg0.method_792(),
            var1,
            this.field_815,
            this.field_817[arg0.method_791()],
            this.field_817[arg0.method_793()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 854 obf: bootstrap.bmf._bvx
    method_795(): number[] {
        const var1 = new Array<number>(this.field_817!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_817!.length; var3++) {
            const var4 = this.field_817![var3].method_781();
            var1[var3] = (var4 as number) - var2;
            var2 = var4 as number;
        }
        return var1;
    }

    // 854 obf: bootstrap.bmf._bcw
    serialize(arg0: unknown): { storedFrames: unknown[]; field_815: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_817!.length);
        for (let var2 = 0; var2 < this.field_817!.length; var2++) {
            var1[var2] = this.field_817![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_815: this.field_815,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bmf.d
method_4304 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_817 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_817[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_817[var2] !== undefined && this.field_817[var2].method_729()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_815 = var1;
};

// 854 obf: bootstrap.bmf.b
method_4305 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_4727) {
        throw new Error('1032 ' + var1);
    }
    const var2 = arg0.method_167();
    this.field_817 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_817[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_817[var3].method_729()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_815 = this.field_817[var2 - 1].method_781() as number;
};
