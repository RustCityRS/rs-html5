import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 855 obf: f.dfk.d
let method_6356: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 855 obf: f.dfk.b
let method_6357: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 855 obf: f.dfk.a
const field_8348 = 1;
// 855 obf: f.dfk
export class Animation {
    // 855 obf: f.dfk._che
    private readonly field_7718: unknown;
    // 855 obf: f.dfk._chf
    field_7719: AnimationFrameRT7[] | undefined;
    // 855 obf: f.dfk._bvi
    field_7717: number;
    // 855 obf: f.dfk._bvj
    modifiesAlpha: boolean;

    // 855 obf: f.dfk.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 855 obf: f._bvp
            storedFrames: unknown[];
            // 855 obf: f._bvi
            field_7717: number;
            // 855 obf: f._bvj
            modifiesAlpha: boolean;
        }
    );
    // 855 obf: f.dfk.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 855 obf: f._bvp
            storedFrames: unknown[];
            // 855 obf: f._bvi
            field_7717: number;
            // 855 obf: f._bvj
            modifiesAlpha: boolean;
        }
    ) {
        this.field_7718 = undefined;
        this.field_7719 = undefined;
        this.field_7717 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('1579 ');
                    } else {
                        this.field_7718 = arg0;
                        this.field_7719 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_7719.length; var1++) {
                            this.field_7719[var1] = new (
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
                        this.field_7717 = arg7.field_7717;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_7718 = arg0;
                    this.field_7719 = [];
                }
            } else {
                this.field_7718 = arg0;
                method_6357.call(this, arg4, arg5);
            }
        } else {
            this.field_7718 = arg0;
            method_6356.call(this, arg1, arg2, arg3);
        }
    }

    // 855 obf: f.dfk._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 855 obf: f.dfk._bxh
    method_5953(
        arg0: {
            // 855 obf: f._bwq
            method_5948: () => unknown;

            // 855 obf: f._qjc
            method_5949: () => unknown;

            // 855 obf: f._qjd
            method_5950: () => number;

            // 855 obf: f._qjj
            method_5951: () => number;

            // 855 obf: f._qjf
            method_5952: () => number;
        },
        arg1: {
            // 855 obf: f._cjq
            method_5588: (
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

        if (this.field_7719 === undefined || this.field_7719.length === 0) {
            (
                arg1.method_5588 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5588
            )(this.field_7718, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_5948()) {
            if (this.field_7719.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_7719[this.field_7719.length - 2].method_5940();
            }
            (
                arg1.method_5588 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5588
            )(
                this.field_7718,
                var1,
                var1,
                this.field_7717,
                this.field_7719[this.field_7719.length - 1],
                this.field_7719[this.field_7719.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_5949()) {
            (
                arg1.method_5588 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5588
            )(this.field_7718, 0, 0, this.field_7717, this.field_7719[0], this.field_7719[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_5950() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_7719[arg0.method_5950() - 1].method_5940();
        }
        (
            arg1.method_5588 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_5588
        )(
            this.field_7718,
            var1 + arg0.method_5951(),
            var1,
            this.field_7717,
            this.field_7719[arg0.method_5950()],
            this.field_7719[arg0.method_5952()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 855 obf: f.dfk._chi
    method_5954(): number[] {
        const var1 = new Array<number>(this.field_7719!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_7719!.length; var3++) {
            const var4 = this.field_7719![var3].method_5940();
            var1[var3] = var4 - var2;
            var2 = var4;
        }
        return var1;
    }

    // 855 obf: f.dfk._rv
    serialize(arg0: unknown): { storedFrames: unknown[]; field_7717: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_7719!.length);
        for (let var2 = 0; var2 < this.field_7719!.length; var2++) {
            var1[var2] = this.field_7719![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_7717: this.field_7717,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.dfk.d
method_6356 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_7719 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_7719[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_7719[var2] !== undefined && this.field_7719[var2].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7717 = var1;
};

// 855 obf: f.dfk.b
method_6357 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_8348) {
        throw new Error('1580 ' + var1);
    }
    const var2 = arg0.gSmart1or2();
    this.field_7719 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_7719[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_7719[var3].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7717 = this.field_7719[var2 - 1].method_5940();
};
