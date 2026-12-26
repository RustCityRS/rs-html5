import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 822 obf: e.dfk.d
let method_6367: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 822 obf: e.dfk.b
let method_6368: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 822 obf: e.dfk.a
const field_8376 = 1;
// 822 obf: e.dfk
export class Animation {
    // 822 obf: e.dfk._che
    private readonly field_7745: unknown;
    // 822 obf: e.dfk._chf
    field_7746: AnimationFrameRT7[] | undefined;
    // 822 obf: e.dfk._bvr
    field_7744: number;
    // 822 obf: e.dfk._bvs
    modifiesAlpha: boolean;

    // 822 obf: e.dfk.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 822 obf: e._bvw
            storedFrames: unknown[];
            // 822 obf: e._bvr
            field_7744: number;
            // 822 obf: e._bvs
            modifiesAlpha: boolean;
        }
    );
    // 822 obf: e.dfk.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 822 obf: e._bvw
            storedFrames: unknown[];
            // 822 obf: e._bvr
            field_7744: number;
            // 822 obf: e._bvs
            modifiesAlpha: boolean;
        }
    ) {
        this.field_7745 = undefined;
        this.field_7746 = undefined;
        this.field_7744 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('1579 ');
                    } else {
                        this.field_7745 = arg0;
                        this.field_7746 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_7746.length; var1++) {
                            this.field_7746[var1] = new (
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
                        this.field_7744 = arg7.field_7744;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_7745 = arg0;
                    this.field_7746 = [];
                }
            } else {
                this.field_7745 = arg0;
                method_6368.call(this, arg4, arg5);
            }
        } else {
            this.field_7745 = arg0;
            method_6367.call(this, arg1, arg2, arg3);
        }
    }

    // 822 obf: e.dfk._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 822 obf: e.dfk._bxh
    method_5961(
        arg0: {
            // 822 obf: e._bwq
            method_5956: () => unknown;

            // 822 obf: e._qjc
            method_5957: () => unknown;

            // 822 obf: e._qjd
            method_5958: () => number;

            // 822 obf: e._qjj
            method_5959: () => number;

            // 822 obf: e._qjf
            method_5960: () => number;
        },
        arg1: {
            // 822 obf: e._cjq
            method_5592: (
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

        if (this.field_7746 === undefined || this.field_7746.length === 0) {
            (
                arg1.method_5592 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5592
            )(this.field_7745, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_5956()) {
            if (this.field_7746.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_7746[this.field_7746.length - 2].method_5948();
            }
            (
                arg1.method_5592 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5592
            )(
                this.field_7745,
                var1,
                var1,
                this.field_7744,
                this.field_7746[this.field_7746.length - 1],
                this.field_7746[this.field_7746.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_5957()) {
            (
                arg1.method_5592 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5592
            )(this.field_7745, 0, 0, this.field_7744, this.field_7746[0], this.field_7746[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_5958() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_7746[arg0.method_5958() - 1].method_5948();
        }
        (
            arg1.method_5592 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_5592
        )(
            this.field_7745,
            var1 + arg0.method_5959(),
            var1,
            this.field_7744,
            this.field_7746[arg0.method_5958()],
            this.field_7746[arg0.method_5960()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 822 obf: e.dfk._chi
    method_5962(): number[] {
        const var1 = new Array<number>(this.field_7746!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_7746!.length; var3++) {
            const var4 = this.field_7746![var3].method_5948();
            var1[var3] = var4 - var2;
            var2 = var4;
        }
        return var1;
    }

    // 822 obf: e.dfk._rv
    serialize(arg0: unknown): { storedFrames: unknown[]; field_7744: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_7746!.length);
        for (let var2 = 0; var2 < this.field_7746!.length; var2++) {
            var1[var2] = this.field_7746![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_7744: this.field_7744,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: e.dfk.d
method_6367 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_7746 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_7746[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_7746[var2] !== undefined && this.field_7746[var2].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7744 = var1;
};

// 822 obf: e.dfk.b
method_6368 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_8376) {
        throw new Error('1580 ' + var1);
    }
    const var2 = arg0.gSmart1or2();
    this.field_7746 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_7746[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_7746[var3].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7744 = this.field_7746[var2 - 1].method_5948();
};
