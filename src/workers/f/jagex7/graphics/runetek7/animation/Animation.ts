import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 858 obf: f.dfk.d
let method_5168: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 858 obf: f.dfk.b
let method_5169: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 858 obf: f.dfk.a
const field_6632 = 1;
// 858 obf: f.dfk
export class Animation {
    // 858 obf: f.dfk._che
    private readonly field_6001: unknown;
    // 858 obf: f.dfk._chf
    field_6002: AnimationFrameRT7[] | undefined;
    // 858 obf: f.dfk._chh
    field_6000: number;
    // 858 obf: f.dfk._qt
    modifiesAlpha: boolean;

    // 858 obf: f.dfk.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 858 obf: f._chl
            storedFrames: unknown[];
            // 858 obf: f._chh
            field_6000: number;
            // 858 obf: f._qt
            modifiesAlpha: boolean;
        }
    );
    // 858 obf: f.dfk.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 858 obf: f._chl
            storedFrames: unknown[];
            // 858 obf: f._chh
            field_6000: number;
            // 858 obf: f._qt
            modifiesAlpha: boolean;
        }
    ) {
        this.field_6001 = undefined;
        this.field_6002 = undefined;
        this.field_6000 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('1579 ');
                    } else {
                        this.field_6001 = arg0;
                        this.field_6002 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_6002.length; var1++) {
                            this.field_6002[var1] = new (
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
                        this.field_6000 = arg7.field_6000;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_6001 = arg0;
                    this.field_6002 = [];
                }
            } else {
                this.field_6001 = arg0;
                method_5169.call(this, arg4, arg5);
            }
        } else {
            this.field_6001 = arg0;
            method_5168.call(this, arg1, arg2, arg3);
        }
    }

    // 858 obf: f.dfk._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 858 obf: f.dfk._bxh
    method_4760(
        arg0: {
            // 858 obf: f._bwq
            method_4755: () => unknown;

            // 858 obf: f._qjc
            method_4756: () => unknown;

            // 858 obf: f._qjd
            method_4757: () => number;

            // 858 obf: f._qjj
            method_4758: () => number;

            // 858 obf: f._qjf
            method_4759: () => number;
        },
        arg1: {
            // 858 obf: f._cjq
            method_4388: (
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

        if (this.field_6002 === undefined || this.field_6002.length === 0) {
            (
                arg1.method_4388 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_4388
            )(this.field_6001, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_4755()) {
            if (this.field_6002.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_6002[this.field_6002.length - 2].method_4747();
            }
            (
                arg1.method_4388 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_4388
            )(
                this.field_6001,
                var1,
                var1,
                this.field_6000,
                this.field_6002[this.field_6002.length - 1],
                this.field_6002[this.field_6002.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_4756()) {
            (
                arg1.method_4388 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_4388
            )(this.field_6001, 0, 0, this.field_6000, this.field_6002[0], this.field_6002[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_4757() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_6002[arg0.method_4757() - 1].method_4747();
        }
        (
            arg1.method_4388 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_4388
        )(
            this.field_6001,
            var1 + arg0.method_4758(),
            var1,
            this.field_6000,
            this.field_6002[arg0.method_4757()],
            this.field_6002[arg0.method_4759()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 858 obf: f.dfk._chi
    method_4761(): number[] {
        const var1 = new Array<number>(this.field_6002!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_6002!.length; var3++) {
            const var4 = this.field_6002![var3].method_4747();
            var1[var3] = var4 - var2;
            var2 = var4;
        }
        return var1;
    }

    // 858 obf: f.dfk._rv
    serialize(arg0: unknown): { storedFrames: unknown[]; field_6000: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_6002!.length);
        for (let var2 = 0; var2 < this.field_6002!.length; var2++) {
            var1[var2] = this.field_6002![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_6000: this.field_6000,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.dfk.d
method_5168 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_6002 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_6002[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_6002[var2] !== undefined && this.field_6002[var2].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_6000 = var1;
};

// 858 obf: f.dfk.b
method_5169 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_6632) {
        throw new Error('1580 ' + var1);
    }
    const var2 = arg0.gSmart1or2();
    this.field_6002 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_6002[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_6002[var3].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_6000 = this.field_6002[var2 - 1].method_4747();
};
