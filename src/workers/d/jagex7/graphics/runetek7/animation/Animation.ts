import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 831 obf: d.dfk.d
let method_6344: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 831 obf: d.dfk.b
let method_6345: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 831 obf: d.dfk.a
const field_8420 = 1;
// 831 obf: d.dfk
export class Animation {
    // 831 obf: d.dfk._che
    private readonly field_7789: unknown;
    // 831 obf: d.dfk._chf
    field_7790: AnimationFrameRT7[] | undefined;
    // 831 obf: d.dfk._bwj
    field_7788: number;
    // 831 obf: d.dfk._bwl
    modifiesAlpha: boolean;

    // 831 obf: d.dfk.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 831 obf: d._bwp
            storedFrames: unknown[];
            // 831 obf: d._bwj
            field_7788: number;
            // 831 obf: d._bwl
            modifiesAlpha: boolean;
        }
    );
    // 831 obf: d.dfk.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 831 obf: d._bwp
            storedFrames: unknown[];
            // 831 obf: d._bwj
            field_7788: number;
            // 831 obf: d._bwl
            modifiesAlpha: boolean;
        }
    ) {
        this.field_7789 = undefined;
        this.field_7790 = undefined;
        this.field_7788 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('1579 ');
                    } else {
                        this.field_7789 = arg0;
                        this.field_7790 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_7790.length; var1++) {
                            this.field_7790[var1] = new (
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
                        this.field_7788 = arg7.field_7788;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_7789 = arg0;
                    this.field_7790 = [];
                }
            } else {
                this.field_7789 = arg0;
                method_6345.call(this, arg4, arg5);
            }
        } else {
            this.field_7789 = arg0;
            method_6344.call(this, arg1, arg2, arg3);
        }
    }

    // 831 obf: d.dfk._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 831 obf: d.dfk._bxh
    method_5936(
        arg0: {
            // 831 obf: d._bwq
            method_5931: () => unknown;

            // 831 obf: d._qjc
            method_5932: () => unknown;

            // 831 obf: d._qjd
            method_5933: () => number;

            // 831 obf: d._qjj
            method_5934: () => number;

            // 831 obf: d._qjf
            method_5935: () => number;
        },
        arg1: {
            // 831 obf: d._cjq
            method_5570: (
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

        if (this.field_7790 === undefined || this.field_7790.length === 0) {
            (
                arg1.method_5570 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5570
            )(this.field_7789, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_5931()) {
            if (this.field_7790.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_7790[this.field_7790.length - 2].method_5923();
            }
            (
                arg1.method_5570 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5570
            )(
                this.field_7789,
                var1,
                var1,
                this.field_7788,
                this.field_7790[this.field_7790.length - 1],
                this.field_7790[this.field_7790.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_5932()) {
            (
                arg1.method_5570 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5570
            )(this.field_7789, 0, 0, this.field_7788, this.field_7790[0], this.field_7790[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_5933() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_7790[arg0.method_5933() - 1].method_5923();
        }
        (
            arg1.method_5570 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_5570
        )(
            this.field_7789,
            var1 + arg0.method_5934(),
            var1,
            this.field_7788,
            this.field_7790[arg0.method_5933()],
            this.field_7790[arg0.method_5935()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 831 obf: d.dfk._chi
    method_5937(): number[] {
        const var1 = new Array<number>(this.field_7790!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_7790!.length; var3++) {
            const var4 = this.field_7790![var3].method_5923();
            var1[var3] = var4 - var2;
            var2 = var4;
        }
        return var1;
    }

    // 831 obf: d.dfk._rv
    serialize(arg0: unknown): { storedFrames: unknown[]; field_7788: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_7790!.length);
        for (let var2 = 0; var2 < this.field_7790!.length; var2++) {
            var1[var2] = this.field_7790![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_7788: this.field_7788,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: d.dfk.d
method_6344 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_7790 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_7790[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_7790[var2] !== undefined && this.field_7790[var2].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7788 = var1;
};

// 831 obf: d.dfk.b
method_6345 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_8420) {
        throw new Error('1580 ' + var1);
    }
    const var2 = arg0.gSmart1or2();
    this.field_7790 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_7790[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_7790[var3].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7788 = this.field_7790[var2 - 1].method_5923();
};
