import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 789 obf: e.dfk.d
let method_6212: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 789 obf: e.dfk.b
let method_6213: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 789 obf: e.dfk.a
const field_8149 = 1;
// 789 obf: e.dfk
export class Animation {
    // 789 obf: e.dfk._che
    private readonly field_7521: unknown;
    // 789 obf: e.dfk._chf
    field_7522: AnimationFrameRT7[] | undefined;
    // 789 obf: e.dfk._bvr
    field_7520: number;
    // 789 obf: e.dfk._bvt
    modifiesAlpha: boolean;

    // 789 obf: e.dfk.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 789 obf: e._bvx
            storedFrames: unknown[];
            // 789 obf: e._bvr
            field_7520: number;
            // 789 obf: e._bvt
            modifiesAlpha: boolean;
        }
    );
    // 789 obf: e.dfk.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 789 obf: e._bvx
            storedFrames: unknown[];
            // 789 obf: e._bvr
            field_7520: number;
            // 789 obf: e._bvt
            modifiesAlpha: boolean;
        }
    ) {
        this.field_7521 = undefined;
        this.field_7522 = undefined;
        this.field_7520 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('1579 ');
                    } else {
                        this.field_7521 = arg0;
                        this.field_7522 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_7522.length; var1++) {
                            this.field_7522[var1] = new (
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
                        this.field_7520 = arg7.field_7520;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_7521 = arg0;
                    this.field_7522 = [];
                }
            } else {
                this.field_7521 = arg0;
                method_6213.call(this, arg4, arg5);
            }
        } else {
            this.field_7521 = arg0;
            method_6212.call(this, arg1, arg2, arg3);
        }
    }

    // 789 obf: e.dfk._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 789 obf: e.dfk._bxh
    method_5808(
        arg0: {
            // 789 obf: e._bwq
            method_5803: () => unknown;

            // 789 obf: e._qjc
            method_5804: () => unknown;

            // 789 obf: e._qjd
            method_5805: () => number;

            // 789 obf: e._qjj
            method_5806: () => number;

            // 789 obf: e._qjf
            method_5807: () => number;
        },
        arg1: {
            // 789 obf: e._cjq
            method_5440: (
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

        if (this.field_7522 === undefined || this.field_7522.length === 0) {
            (
                arg1.method_5440 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5440
            )(this.field_7521, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_5803()) {
            if (this.field_7522.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_7522[this.field_7522.length - 2].method_5795();
            }
            (
                arg1.method_5440 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5440
            )(
                this.field_7521,
                var1,
                var1,
                this.field_7520,
                this.field_7522[this.field_7522.length - 1],
                this.field_7522[this.field_7522.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_5804()) {
            (
                arg1.method_5440 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_5440
            )(this.field_7521, 0, 0, this.field_7520, this.field_7522[0], this.field_7522[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_5805() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_7522[arg0.method_5805() - 1].method_5795();
        }
        (
            arg1.method_5440 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_5440
        )(
            this.field_7521,
            var1 + arg0.method_5806(),
            var1,
            this.field_7520,
            this.field_7522[arg0.method_5805()],
            this.field_7522[arg0.method_5807()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 789 obf: e.dfk._chi
    method_5809(): number[] {
        const var1 = new Array<number>(this.field_7522!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_7522!.length; var3++) {
            const var4 = this.field_7522![var3].method_5795();
            var1[var3] = var4 - var2;
            var2 = var4;
        }
        return var1;
    }

    // 789 obf: e.dfk._rv
    serialize(arg0: unknown): { storedFrames: unknown[]; field_7520: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_7522!.length);
        for (let var2 = 0; var2 < this.field_7522!.length; var2++) {
            var1[var2] = this.field_7522![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_7520: this.field_7520,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: e.dfk.d
method_6212 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_7522 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_7522[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_7522[var2] !== undefined && this.field_7522[var2].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7520 = var1;
};

// 789 obf: e.dfk.b
method_6213 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_8149) {
        throw new Error('1580 ' + var1);
    }
    const var2 = arg0.gSmart1or2();
    this.field_7522 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_7522[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_7522[var3].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_7520 = this.field_7522[var2 - 1].method_5795();
};
