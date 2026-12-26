import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 854 obf: f.dfk.d
let method_6351: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 854 obf: f.dfk.b
let method_6352: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 854 obf: f.dfk.a
const field_8356 = 1;
// 854 obf: f.dfk
export class Animation {
    // 854 obf: f.dfk._che
    private readonly field_7725: unknown;
    // 854 obf: f.dfk._chf
    field_7726: AnimationFrameRT7[] | undefined;
    // 854 obf: f.dfk._bvu
    field_7724: number;
    // 854 obf: f.dfk._bvw
    modifiesAlpha: boolean;

    // 854 obf: f.dfk.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 854 obf: f._bwb
            storedFrames: unknown[];
            // 854 obf: f._bvu
            field_7724: number;
            // 854 obf: f._bvw
            modifiesAlpha: boolean;
        }
    );
    // 854 obf: f.dfk.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 854 obf: f._bwb
            storedFrames: unknown[];
            // 854 obf: f._bvu
            field_7724: number;
            // 854 obf: f._bvw
            modifiesAlpha: boolean;
        }
    ) {
        this.field_7725 = undefined;
        this.field_7726 = undefined;
        this.field_7724 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('1579 ');
                    } else {
                        this.field_7725 = arg0;
                        this.field_7726 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_7726.length; var1++) {
                            this.field_7726[var1] = new (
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
                        this.field_7724 = arg7.field_7724;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_7725 = arg0;
                    this.field_7726 = [];
                }
            } else {
                this.field_7725 = arg0;
                method_6352.call(this, arg4, arg5);
            }
        } else {
            this.field_7725 = arg0;
            method_6351.call(this, arg1, arg2, arg3);
        }
    }

    // 854 obf: f.dfk._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 854 obf: f.dfk._bxh
    method_5943(
        arg0: {
            // 854 obf: f._bwq
            method_5941: () => unknown;

            // 854 obf: f._qjc
            method_5942: () => unknown;

            // 854 obf: f._internal_qjd
            _internal_qjd: () => number;

            // 854 obf: f._internal_qjj
            _internal_qjj: () => number;

            // 854 obf: f._internal_qjf
            _internal_qjf: () => number;
        },
        arg1: {
            // 854 obf: f._cjq
            method_5580: (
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

        if (this.field_7726 === undefined || this.field_7726.length === 0) {
            (
                arg1.method_5580 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5580
            )(this.field_7725, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_5941()) {
            if (this.field_7726.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_7726[this.field_7726.length - 2].method_5933();
            }
            (
                arg1.method_5580 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5580
            )(
                this.field_7725,
                var1,
                var1,
                this.field_7724,
                this.field_7726[this.field_7726.length - 1],
                this.field_7726[this.field_7726.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_5942()) {
            (
                arg1.method_5580 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5580
            )(this.field_7725, 0, 0, this.field_7724, this.field_7726[0], this.field_7726[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0._internal_qjd() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_7726[arg0._internal_qjd() - 1].method_5933();
        }
        (
            arg1.method_5580 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_5580
        )(
            this.field_7725,
            var1 + arg0._internal_qjj(),
            var1,
            this.field_7724,
            this.field_7726[arg0._internal_qjd()],
            this.field_7726[arg0._internal_qjf()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 854 obf: f.dfk._chi
    method_5944(): number[] {
        const var1 = new Array<number>(this.field_7726!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_7726!.length; var3++) {
            const var4 = this.field_7726![var3].method_5933();
            var1[var3] = var4 - var2;
            var2 = var4;
        }
        return var1;
    }

    // 854 obf: f.dfk._rv
    serialize(arg0: unknown): { storedFrames: unknown[]; field_7724: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_7726!.length);
        for (let var2 = 0; var2 < this.field_7726!.length; var2++) {
            var1[var2] = this.field_7726![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_7724: this.field_7724,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: f.dfk.d
method_6351 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_7726 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_7726[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_7726[var2] !== undefined && this.field_7726[var2].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7724 = var1;
};

// 854 obf: f.dfk.b
method_6352 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_8356) {
        throw new Error('1580 ' + var1);
    }
    const var2 = arg0.gSmart1or2();
    this.field_7726 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_7726[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_7726[var3].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7724 = this.field_7726[var2 - 1].method_5933();
};
