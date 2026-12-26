import type { AnimationBlender } from '../../../game/runetek5/animation/AnimationBlender';
import type { SequencePlayback } from '../../../game/runetek5/animation/SequencePlayback';
import type { Packet } from '../../../bytepacking/Packet';
import { AnimationFrameRT7 } from './AnimationFrameRT7';

// 822 obf: bootstrap.cal.d
let method_4489: (this: Animation, arg0: unknown[], arg1: number[], arg2: unknown) => void;
// 822 obf: bootstrap.cal.b
let method_4490: (this: Animation, arg0: Packet, arg1: unknown) => void;

// 822 obf: bootstrap.cal.a
const field_5046 = 1;
// 822 obf: bootstrap.cal
export class Animation {
    // 822 obf: bootstrap.cal._bvo
    readonly field_1155: unknown;
    // 822 obf: bootstrap.cal._bvq
    field_1245: AnimationFrameRT7[] | undefined;
    // 822 obf: bootstrap.cal._bvr
    field_1151: number;
    // 822 obf: bootstrap.cal._bvs
    modifiesAlpha: boolean;

    // 822 obf: bootstrap.cal.<init>
    constructor(
        arg0: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 822 obf: bootstrap._bvw
            storedFrames: unknown[];
            // 822 obf: bootstrap._bvr
            field_1151: number;
            // 822 obf: bootstrap._bvs
            modifiesAlpha: boolean;
        }
    );
    // 822 obf: bootstrap.cal.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown[],
        arg2?: number[],
        arg3?: unknown,
        arg4?: Packet,
        arg5?: unknown,
        arg6?: boolean,
        arg7?: {
            // 822 obf: bootstrap._bvw
            storedFrames: unknown[];
            // 822 obf: bootstrap._bvr
            field_1151: number;
            // 822 obf: bootstrap._bvs
            modifiesAlpha: boolean;
        }
    ) {
        this.field_1155 = undefined;
        this.field_1245 = undefined;
        this.field_1151 = -1;
        this.modifiesAlpha = false;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            if (arg0 === undefined || arg4 === undefined || arg5 === undefined) {
                if (arg0 === undefined || arg6 !== true) {
                    if (arg0 === undefined || arg7 === undefined) {
                        throw new Error('773 ');
                    } else {
                        this.field_1155 = arg0;
                        this.field_1245 = new Array<AnimationFrameRT7>(arg7.storedFrames.length);
                        for (let var1 = 0; var1 < this.field_1245.length; var1++) {
                            this.field_1245[var1] = new (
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
                        this.field_1151 = arg7.field_1151;
                        this.modifiesAlpha = arg7.modifiesAlpha;
                    }
                } else {
                    this.field_1155 = arg0;
                    this.field_1245 = [];
                }
            } else {
                this.field_1155 = arg0;
                method_4490.call(this, arg4, arg5);
            }
        } else {
            this.field_1155 = arg0;
            method_4489.call(this, arg1, arg2, arg3);
        }
    }

    // 822 obf: bootstrap.cal._bky
    method_739(): boolean {
        return this.modifiesAlpha;
    }

    // 822 obf: bootstrap.cal._bli
    method_1203(arg0: SequencePlayback, arg1: AnimationBlender, arg2: unknown): undefined {
        let var1: number;

        if (this.field_1245 === undefined || this.field_1245.length === 0) {
            (
                arg1.method_392 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: null,
                    arg5: null,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_392
            )(this.field_1155, -1, -1, -1, null, null, false, arg2);
            return;
        }
        if (arg0.method_1044()) {
            if (this.field_1245.length === 1) {
                var1 = 0;
            } else {
                var1 = this.field_1245[this.field_1245.length - 2].method_1148() as number;
            }
            (
                arg1.method_392 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_392
            )(
                this.field_1155,
                var1,
                var1,
                this.field_1151,
                this.field_1245[this.field_1245.length - 1],
                this.field_1245[this.field_1245.length - 1],
                this.modifiesAlpha,
                arg2
            );
            return;
        }
        if (arg0.method_1047()) {
            (
                arg1.method_392 as ((
                    arg0: unknown,
                    arg1: number,
                    arg2_2: number,
                    arg3: number,
                    arg4: AnimationFrameRT7,
                    arg5: AnimationFrameRT7,
                    arg6: boolean,
                    arg7: typeof arg2
                ) => void) &
                    typeof arg1.method_392
            )(this.field_1155, 0, 0, this.field_1151, this.field_1245[0], this.field_1245[0], this.modifiesAlpha, arg2);
            return;
        }
        if (arg0.method_1048() === 0) {
            var1 = 0;
        } else {
            var1 = this.field_1245[arg0.method_1048() - 1].method_1148() as number;
        }
        (
            arg1.method_392 as ((
                arg0: unknown,
                arg1: number,
                arg2_2: number,
                arg3: number,
                arg4: AnimationFrameRT7,
                arg5: AnimationFrameRT7,
                arg6: boolean,
                arg7: typeof arg2
            ) => void) &
                typeof arg1.method_392
        )(
            this.field_1155,
            var1 + arg0.method_1053(),
            var1,
            this.field_1151,
            this.field_1245[arg0.method_1048()],
            this.field_1245[arg0.method_1049()],
            this.modifiesAlpha,
            arg2
        );
    }

    // 822 obf: bootstrap.cal._bvt
    method_1204(): number[] {
        const var1 = new Array<number>(this.field_1245!.length);
        let var2 = 0;
        for (let var3 = 0; var3 < this.field_1245!.length; var3++) {
            const var4 = this.field_1245![var3].method_1148();
            var1[var3] = (var4 as number) - var2;
            var2 = var4 as number;
        }
        return var1;
    }

    // 822 obf: bootstrap.cal._bdd
    serialize(arg0: unknown): { storedFrames: unknown[]; field_1151: number; modifiesAlpha: boolean } {
        const var1 = new Array<unknown>(this.field_1245!.length);
        for (let var2 = 0; var2 < this.field_1245!.length; var2++) {
            var1[var2] = this.field_1245![var2].serialize(arg0 as unknown[]);
        }
        return {
            storedFrames: var1,
            field_1151: this.field_1151,
            modifiesAlpha: this.modifiesAlpha
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.cal.d
method_4489 = function initializeAnimation(this: Animation, arg0: unknown[], arg1: number[], arg2: unknown): void {
    this.field_1245 = new Array<AnimationFrameRT7>(arg0.length);
    let var1 = 0;
    for (let var2 = 0; var2 < arg0.length; var2++) {
        var1 += arg1[var2];
        this.field_1245[var2] = new (
            AnimationFrameRT7 as (new (arg0: unknown, arg1: number, arg2_2: typeof arg2) => AnimationFrameRT7) & typeof AnimationFrameRT7
        )(arg0[var2], var1, arg2);
        if (this.field_1245[var2] !== undefined && this.field_1245[var2].method_739()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1151 = var1;
};

// 822 obf: bootstrap.cal.b
method_4490 = function initializeAnimation(this: Animation, arg0: Packet, arg1: unknown): void {
    const var1 = arg0.g1();
    if (var1 !== field_5046) {
        throw new Error('774 ' + var1);
    }
    const var2 = arg0.method_833();
    this.field_1245 = new Array<AnimationFrameRT7>(var2);
    for (let var3 = 0; var3 < var2; var3++) {
        this.field_1245[var3] = new (
            AnimationFrameRT7 as (new (
                arg0_2: undefined,
                arg1_2: undefined,
                arg2: undefined,
                arg3: typeof arg0,
                arg4: typeof arg1
            ) => AnimationFrameRT7) &
                typeof AnimationFrameRT7
        )(undefined, undefined, undefined, arg0, arg1);
        if (this.field_1245[var3].method_739()) {
            this.modifiesAlpha = true;
        }
    }
    this.field_1151 = this.field_1245[var2 - 1].method_1148() as number;
};
