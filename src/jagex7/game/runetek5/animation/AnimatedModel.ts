import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { AnimationBlender } from './AnimationBlender';
import { AnimationWrapper } from './AnimationWrapper';

// Candidate method: _bkx = isModifiesAlpha
// Candidate method: _fpf = setAnimation
// Candidate method: _iq = destroy

// 780 obf: bootstrap.btq.f
const field_5798 = 0;
// 780 obf: bootstrap.btq.b
const field_5799 = 1;
// 780 obf: bootstrap.btq.e
const field_5800 = false;
// 780 obf: bootstrap.btq
export class AnimatedModel {
    // 780 obf: bootstrap.btq._ib
    readonly field_1427: unknown;
    // 780 obf: bootstrap.btq._ckf
    readonly field_1458: unknown;
    // 780 obf: bootstrap.btq._lnh
    private readonly field_3285: LRUCache;
    // 780 obf: bootstrap.btq._foc
    field_1113: AnimationBlender;
    // 780 obf: bootstrap.btq._bjl
    field_1425: boolean;
    // 780 obf: bootstrap.btq._ic
    field_1419: number;
    // 780 obf: bootstrap.btq._ig
    readonly method_1445: unknown;
    // 780 obf: bootstrap.btq._lnj
    readonly field_1429: unknown;
    // 780 obf: bootstrap.btq._lnl
    readonly field_3286: {
        method_1464: () => number;
        method_1467: () => boolean;
        method_932: () => boolean;
        method_60: (arg0: unknown, arg1: unknown) => void;
        method_1139: () => unknown;
        method_179: (arg0: unknown) => void;
        method_1252: (arg0: AnimationBlender, arg1: boolean) => void;
        method_263: () => boolean;
    } | null;
    // 780 obf: bootstrap.btq._lnn
    private field_3287: number;
    // 780 obf: bootstrap.btq._lnp
    private field_3288: boolean;
    // 780 obf: bootstrap.btq._lnq
    private field_3289: AnimationWrapper | null;
    // 780 obf: bootstrap.btq._lns
    readonly field_3290: AnimationWrapper | null;
    // 780 obf: bootstrap.btq._lnt
    private field_3291: number;
    // 780 obf: bootstrap.btq._lnu
    private field_3292: number;
    // 780 obf: bootstrap.btq._lnw
    private field_3293: unknown;
    // 780 obf: bootstrap.btq._lny
    private field_3294: AnimationWrapper | null;
    // 780 obf: bootstrap.btq._jiy
    field_1353: ParticleSystem | null;
    // 780 obf: bootstrap.btq._bjj
    field_1422: boolean;
    // 780 obf: bootstrap.btq._loa
    private field_3295: boolean;
    // 780 obf: bootstrap.btq._lob
    field_3296: ModelRT7 | null;
    // 780 obf: bootstrap.btq._lof
    field_3297: ModelRT7 | null;
    // 780 obf: bootstrap.btq._loi
    private field_3298: ModelRT7 | null;
    // 780 obf: bootstrap.btq._loj
    private field_3299: Model | null;

    // 780 obf: bootstrap.btq.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: boolean, arg3: number, arg4: unknown, arg5: unknown, arg6?: boolean) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1083 ');
        }
        this.field_1427 = arg0;
        this.field_1458 = arg1;
        this.field_3285 = new LRUCache({ cacheSize: 16 });
        this.field_1113 = new AnimationBlender();
        this.field_1425 = arg2 ?? false;
        this.field_1419 = AnimationConstants.field_485;
        if (arg3 !== undefined) {
            this.field_1419 = arg3;
        }
        this.method_1445 = arg4;
        this.field_1429 = arg5;
        this.field_3286 = null;
        this.field_3287 = -1;
        this.field_3288 = false;
        this.field_3289 = null;
        this.field_3290 = null;
        this.field_3291 = -1;
        this.field_3292 = 0;
        this.field_3293 = undefined;
        this.field_3294 = null;
        this.field_1353 = null;
        this.field_1422 = arg6 ?? false;
        this.field_3295 = false;
        this.field_3296 = null;
        this.field_3297 = null;
        this.field_3298 = null;
        this.field_3299 = null;
    }

    // 780 obf: bootstrap.btq._lok
    method_1981(): {
        method_1464: () => number;
        method_1467: () => boolean;
        method_932: () => boolean;
        method_60: (arg0: unknown, arg1: unknown) => void;
        method_1139: () => unknown;
        method_179: (arg0: unknown) => void;
        method_1252: (arg0: AnimationBlender, arg1: boolean) => void;
        method_263: () => boolean;
    } | null {
        if (this.field_3295) {
            return null;
        }
        return this.field_3286;
    }

    // 780 obf: bootstrap.btq._lol
    method_2936(): AnimationWrapper | null {
        return this.field_3289;
    }

    // 780 obf: bootstrap.btq._lon
    method_2937(): boolean {
        return this.field_3287 !== -1;
    }

    // 780 obf: bootstrap.btq._loo
    method_2938(): number {
        return this.field_3287;
    }

    // 780 obf: bootstrap.btq._loq
    method_2939(): {
        method_1464: () => number;
        method_932: () => boolean;
        method_60: (arg0: unknown, arg1: number) => void;
        method_1139: () => boolean;
        method_1252: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1477: () => boolean;
        method_263: () => boolean;
    } | null {
        return this.field_3290;
    }

    // 780 obf: bootstrap.btq._los
    method_2940(): AnimationWrapper | null {
        return this.field_3294;
    }

    // 780 obf: bootstrap.btq._lou
    method_2941(): boolean {
        return this.field_3291 !== -1;
    }

    // 780 obf: bootstrap.btq._low
    method_2942(): number {
        return this.field_3291;
    }

    // 780 obf: bootstrap.btq._loy
    method_2943(): ParticleSystem | null {
        return this.field_1353;
    }

    // 780 obf: bootstrap.btq._lpa
    method_2944(): void {
        if (this.field_3294 !== null) {
            this.field_3294.method_1469();
            this.field_3294 = null;
        }
    }

    // 780 obf: bootstrap.btq._lpc
    method_2945(): void {
        this.method_2944();
        this.field_3291 = -1;
        this.field_3292 = 0;
        this.field_3293 = undefined;
    }

    // 780 obf: bootstrap.btq._lpe
    method_2946():
        | {
              method_1464: () => number;
              method_1467: () => boolean;
              method_932: () => boolean;
              method_60: (arg0: unknown, arg1: unknown) => void;
              method_1139: () => unknown;
              method_179: (arg0: unknown) => void;
              method_1252: (arg0: AnimationBlender, arg1: boolean) => void;
              method_263: () => boolean;
          }
        | AnimationWrapper
        | null {
        return this.field_3290 ?? this.field_3286;
    }

    // 780 obf: bootstrap.btq._lpg
    method_2947(): ModelRT7 | null {
        if (this.field_3290 !== null) {
            return this.field_3297;
        }
        return this.field_3296;
    }

    // 780 obf: bootstrap.btq._fpf
    method_2948(arg0: number, arg1: unknown, arg2: unknown): boolean;
    method_2948(this: AnimatedModel, arg0: number, arg1: number, arg2: unknown): boolean {
        if (arg0 === null) {
            this.method_2945();
            method_4625(this, null, null);
            this.field_1113.method_264();
            return false;
        }
        if (arg0 === -1) {
            return false;
        }
        if (this.field_3291 === arg0) {
            return true;
        }
        this.method_2945();
        if (this.field_3290 !== null && this.field_3290.method_1464() === arg0) {
            return false;
        }
        this.field_3291 = arg0;
        this.field_3292 = 0;
        this.field_3293 = arg2;
        return true;
    }

    // 780 obf: bootstrap.btq._lph
    method_2949(arg0: number, arg1?: boolean): undefined {
        if (arg0 === null) {
            this.field_3289 = null;
            this.field_3287 = -1;
            return;
        }
        if (arg0 === -1) {
            return;
        }
        if (this.field_3287 === arg0) {
            this.field_3288 = arg1 === true;
            return;
        }
        if (this.field_3286 !== null && this.field_3286.method_1464() === arg0) {
            return;
        }
        this.field_3289 = null;
        this.field_3287 = arg0;
        this.field_3288 = arg1 === true;
        return;
    }

    // 780 obf: bootstrap.btq._gpk
    method_2950(): boolean {
        return (
            this.field_3286 !== null ||
            this.field_3289 !== null ||
            this.field_3287 !== -1 ||
            this.field_3290 !== null ||
            this.field_3294 !== null ||
            this.field_3291 !== -1
        );
    }

    // 780 obf: bootstrap.btq._lpj
    method_2951(): void;
    method_2951(this: AnimatedModel): void {
        this.field_3295 = true;
        this.field_3289 = null;
        this.field_3287 = -1;
        if (this.field_3290 !== null) {
            this.field_1113.method_264();
        }
        method_4625(this, null, null);
        this.method_2945();
    }

    // 780 obf: bootstrap.btq._lpk
    method_2952(arg0: number, arg1: number): number {
        return arg1 + Math.pow(2, 33) * arg0;
    }

    // 780 obf: bootstrap.btq._lpl
    method_2953(arg0: number, arg1: number): unknown {
        return this.field_3285.find(this.method_2952(arg0, arg1));
    }

    // 780 obf: bootstrap.btq._lpn
    method_2954(
        arg0: {
            // 780 obf: bootstrap._bjx
            method_1464: () => number;
        } | null,
        arg1: number
    ): void {
        (this.field_3285.put as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof this.field_3285.put)(
            arg0,
            1,
            this.method_2952(arg0!.method_1464(), arg1)
        );
    }

    // 780 obf: bootstrap.btq._lpp
    method_2955(arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void;
    method_2955(this: AnimatedModel, arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void {
        if (this.field_3287 !== -1 && this.field_3289 === null) {
            const var1: unknown = this.method_2953(this.field_3287, arg1);
            if (var1 !== null) {
                (this.field_3289 as AnimationWrapper | {} | null | undefined) = var1;
            } else {
                this.field_3289 = new AnimationWrapper({
                    id: this.field_3287,
                    field_1427: this.field_1427,
                    field_1425: this.field_1425,
                    method_1445: this.method_1445,
                    field_1429: this.field_1429,
                    field_1419: this.field_1419,
                    field_933: field_5798,
                    field_1422: this.field_1422
                });
            }
            this.field_3289!.method_1466(this.field_3288);
        }
        if (this.field_3289 !== null) {
            if ((this.field_3289.method_1470 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_3289.method_1470)(this.field_1427, this.field_1458, AssetPriority.field_299, arg1, arg3, arg0)) {
                if (this.field_3295 && (this.field_3286 === null || this.field_3286.method_1464() !== this.field_3289.method_1464())) {
                    this.field_3295 = false;
                }
                method_4624(this, this.field_3289, arg2);
                this.method_2954(this.field_3286, arg1);
                this.field_3289 = null;
                this.field_3287 = -1;
            }
        }
        if (this.field_3291 !== -1 && this.field_3294 === null) {
            const var2: unknown = this.method_2953(this.field_3291, arg1);
            if (var2 !== null) {
                (this.field_3294 as AnimationWrapper | {} | null | undefined) = var2;
                this.field_3294!.method_1474(arg0, this.field_3292, this.field_3293);
            } else {
                this.field_3294 = new AnimationWrapper({
                    id: this.field_3291,
                    field_1427: this.field_1427,
                    field_1425: this.field_1425,
                    method_1445: this.method_1445,
                    field_1429: this.field_1429,
                    field_1419: this.field_1419,
                    field_1426: this.field_3292,
                    field_933: field_5799,
                    field_1428: this.field_3293
                });
            }
            this.field_3294!.method_1466(false);
        }
        if (this.field_3294 !== null) {
            if ((this.field_3294.method_1470 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_3294.method_1470)(this.field_1427, this.field_1458, AssetPriority.field_299, arg1, arg3, arg0)) {
                (this.field_3294.method_60 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof this.field_3294.method_60)(
                    arg0,
                    false
                );
                if (!this.field_3294.field_1433!.method_1248()) {
                    method_4625(this, this.field_3294, arg2);
                    this.method_2954(this.field_3290, arg1);
                    this.method_2945();
                    this.field_1113.method_264();
                }
            }
        }
    }

    // 780 obf: bootstrap.btq._hw
    method_1470(arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean;
    method_1470(this: AnimatedModel, arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean {
        if (arg2 !== this.field_3298 || arg3 !== this.field_3299) {
            this.field_3298 = arg2;
            this.field_3299 = arg3;
            this.field_3289 = null;
            this.method_2944();
            if (!this.method_2941() && this.field_3290 !== null) {
                this.field_3291 = this.field_3290.method_1464();
            }
            if (!this.method_2937() && this.field_3286 !== null) {
                this.field_3287 = this.field_3286.method_1464();
                this.field_3288 = this.field_3286.method_1467();
            } else if (!this.method_2937()) {
                (
                    method_4624 as ((
                        arg0: AnimatedModel,
                        arg1: {
                            method_1464: () => number;
                            method_1467: () => boolean;
                            method_932: () => boolean;
                            method_60: (arg0: unknown, arg1: unknown) => void;
                            method_1139: () => unknown;
                            method_179: (arg0: unknown) => void;
                            method_1252: (arg0: AnimationBlender, arg1: boolean) => void;
                            method_263: () => boolean;
                        } | null,
                        arg2_2: typeof arg2
                    ) => void) &
                        typeof method_4624
                )(this, this.field_3286, arg2);
            }
        }
        if (this.method_2947() !== null) {
            if (this.method_2947()!.method_1061() !== undefined) {
                if (this.field_1353 === null) {
                    this.field_1353 = new ParticleSystem({ field_266: arg1 });
                }
            } else if (this.field_1353 !== null) {
                this.field_1353.method_607();
                this.field_1353 = null;
            }
        }
        if (arg3 !== null && arg2 !== null && (this.method_2941() || this.method_2937())) {
            this.method_2955(arg0, arg3.method_1901(), arg2, arg3);
            return (this.field_3290 !== null && this.field_3290.method_932()) || (this.field_3286 !== null && this.field_3286.method_932());
        }
        return true;
    }

    // 780 obf: bootstrap.btq._lpr
    method_2956(arg0: unknown, arg1: unknown): AnimationBlender | null;
    method_2956(this: AnimatedModel, arg0: number, arg1: number): AnimationBlender | null {
        if (this.field_3290 !== null && this.field_3290.method_932()) {
            this.field_3290.method_60(arg0, arg1);
            if (this.field_3290.method_1139()) {
                this.field_1113.method_264();
                method_4625(this, null, null);
            }
        }
        if (this.field_3286 !== null && this.field_3286.method_932()) {
            this.field_3286.method_60(arg0, arg1);
            if (this.field_3286.method_1139()) {
                this.field_3286.method_179(arg0);
            }
        }
        return this.method_2479();
    }

    // 780 obf: bootstrap.btq._lpt
    method_2479(): AnimationBlender | null {
        let var1 = false;
        if (this.field_3286 !== null && this.field_3286.method_932() && (this.field_3290 === null || !this.field_3286.method_1467())) {
            this.field_3286.method_1252(this.field_1113, false);
            var1 = true;
        }
        if (this.field_3290 !== null && this.field_3290.method_932()) {
            const var2 = this.field_3286 !== null && !this.field_3286.method_1467();
            this.field_3290.method_1252(this.field_1113, var2);
            var1 = true;
        }
        if (var1) {
            return this.field_1113;
        } else {
            return null;
        }
    }

    // 780 obf: bootstrap.btq._lpv
    method_2480(arg0: unknown, arg1: unknown): void {
        this.method_2957(arg1);
        this.method_2959(arg0);
    }

    // 780 obf: bootstrap.btq._lpw
    method_2957(arg0: unknown): void;
    method_2957(this: AnimatedModel, arg0: Float32Array | undefined): void {
        if (this.field_1353 !== null) {
            (
                this.method_2947() as ReturnType<typeof this.method_2947> & {
                    method_1084: (arg0: ParticleSystem, arg1: Float32Array | undefined, arg2: AnimationBlender | null) => void;
                }
            ).method_1084(this.field_1353, arg0, this.method_2479());
        }
    }

    // 780 obf: bootstrap.btq._lqa
    method_2958(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (this.field_1353 !== null) {
            (
                this.field_1353.method_707 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                    typeof this.field_1353.method_707
            )(arg0, arg1, arg2);
        }
    }

    // 780 obf: bootstrap.btq._lqc
    method_2959(arg0: unknown): void {
        if (this.field_1353 !== null) {
            (this.field_1353.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1353.mainDraw)(arg0);
        }
    }

    // 780 obf: bootstrap.btq._lqd
    method_2960(): boolean;
    method_2960(this: AnimatedModel): boolean {
        let var1 = false;
        if (this.field_3294 !== null && this.field_3294.method_1477()) {
            this.method_2945();
            var1 = true;
        }
        if (this.field_3290 !== null && this.field_3290.method_1477()) {
            method_4625(this, null, null);
            this.field_1113.method_264();
            if (this.field_3294 === null) {
                var1 = true;
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.btq._bkx
    method_263(): boolean {
        if (this.field_3290 !== null) {
            return this.field_3290.method_263();
        }
        if (this.field_3286 !== null) {
            return this.field_3286.method_263();
        }
        return false;
    }

    // 780 obf: bootstrap.btq._iq
    method_607(): void;
    method_607(this: AnimatedModel): void {
        if (this.field_1353 !== null) {
            this.field_1353.method_607();
            this.field_1353 = null;
        }
        method_4625(this, null, null);
        method_4624(this, null, null);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.btq.a
const method_4624 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    const var1 = arg0.field_3296;
    (arg0.field_3286 as
        | {
              method_1464: () => number;
              method_1467: () => boolean;
              method_932: () => boolean;
              method_60: (arg0: unknown, arg1: unknown) => void;
              method_1139: () => unknown;
              method_179: (arg0: unknown) => void;
              method_1252: (arg0: AnimationBlender, arg1: boolean) => void;
              method_263: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_3296 = arg2;
    if (arg2 !== null) {
        arg2.method_574();
    }
    if (var1 !== null) {
        var1.method_582();
    }
};

// 780 obf: bootstrap.btq.c
const method_4625 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    const var1 = arg0.field_3297;
    (arg0.field_3290 as
        | {
              method_1464: () => number;
              method_932: () => boolean;
              method_60: (arg0: unknown, arg1: unknown) => void;
              method_1139: () => unknown;
              method_1252: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1477: () => boolean;
              method_263: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_3297 = arg2;
    if (arg2 !== null) {
        arg2.method_574();
    }
    if (var1 !== null) {
        var1.method_582();
    }
};
