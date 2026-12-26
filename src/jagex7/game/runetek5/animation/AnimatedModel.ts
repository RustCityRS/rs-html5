import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { AnimationBlender } from './AnimationBlender';
import { AnimationWrapper } from './AnimationWrapper';

// Candidate method: _bkn = isModifiesAlpha
// Candidate method: _fpg = setAnimation
// Candidate method: _it = destroy

// 783 obf: bootstrap.bio.f
const field_5426 = 0;
// 783 obf: bootstrap.bio.b
const field_5427 = 1;
// 783 obf: bootstrap.bio.e
const field_5428 = false;
// 783 obf: bootstrap.bio
export class AnimatedModel {
    // 783 obf: bootstrap.bio._ie
    readonly field_2052: unknown;
    // 783 obf: bootstrap.bio._cju
    readonly field_2517: unknown;
    // 783 obf: bootstrap.bio._lna
    private readonly field_2518: LRUCache;
    // 783 obf: bootstrap.bio._foa
    field_1252: AnimationBlender;
    // 783 obf: bootstrap.bio._biz
    field_2265: boolean;
    // 783 obf: bootstrap.bio._ih
    field_2259: number;
    // 783 obf: bootstrap.bio._ik
    readonly method_2018: unknown;
    // 783 obf: bootstrap.bio._lnb
    readonly field_2508: unknown;
    // 783 obf: bootstrap.bio._lnc
    field_2519: {
        method_2037: () => number;
        method_2040: () => boolean;
        method_921: () => boolean;
        method_1497: (arg0: unknown, arg1: unknown) => void;
        method_1350: () => unknown;
        method_388: (arg0: unknown) => void;
        method_1527: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1094: () => boolean;
    } | null;
    // 783 obf: bootstrap.bio._lne
    private field_2520: number;
    // 783 obf: bootstrap.bio._lnf
    private field_2521: boolean;
    // 783 obf: bootstrap.bio._lnh
    private field_2522: AnimationWrapper | null;
    // 783 obf: bootstrap.bio._lni
    readonly field_2523: AnimationWrapper | null;
    // 783 obf: bootstrap.bio._lnk
    private field_2524: number;
    // 783 obf: bootstrap.bio._lnl
    private field_2525: number;
    // 783 obf: bootstrap.bio._lnn
    private field_2526: unknown;
    // 783 obf: bootstrap.bio._lnp
    private field_2527: AnimationWrapper | null;
    // 783 obf: bootstrap.bio._jin
    field_2333: ParticleSystem | null;
    // 783 obf: bootstrap.bio._bix
    field_2262: boolean;
    // 783 obf: bootstrap.bio._lnq
    private field_2528: boolean;
    // 783 obf: bootstrap.bio._lnr
    field_2529: ModelRT7 | null;
    // 783 obf: bootstrap.bio._lns
    field_2530: ModelRT7 | null;
    // 783 obf: bootstrap.bio._lnu
    private field_2531: ModelRT7 | null;
    // 783 obf: bootstrap.bio._lnv
    private field_2532: Model | null;
    // 783 obf: bootstrap.bio._hs
    field_2260: number;

    // 783 obf: bootstrap.bio.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: boolean, arg3: number, arg4: unknown, arg5: unknown, arg6?: boolean) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1360 ');
        }
        this.field_2052 = arg0;
        this.field_2517 = arg1;
        this.field_2518 = new LRUCache({ cacheSize: 16 });
        this.field_1252 = new AnimationBlender();
        this.field_2265 = arg2 ?? false;
        this.field_2259 = AnimationConstants.field_861;
        if (arg3 !== undefined) {
            this.field_2259 = arg3;
        }
        this.method_2018 = arg4;
        this.field_2508 = arg5;
        this.field_2519 = null;
        this.field_2520 = -1;
        this.field_2521 = false;
        this.field_2522 = null;
        this.field_2523 = null;
        this.field_2524 = -1;
        this.field_2525 = 0;
        this.field_2526 = undefined;
        this.field_2527 = null;
        this.field_2333 = null;
        this.field_2262 = arg6 ?? false;
        this.field_2528 = false;
        this.field_2529 = null;
        this.field_2530 = null;
        this.field_2531 = null;
        this.field_2532 = null;
        this.field_2260 = 0;
    }

    // 783 obf: bootstrap.bio._lnw
    method_2051(): {
        method_2037: () => number;
        method_2040: () => boolean;
        method_921: () => boolean;
        method_1497: (arg0: unknown, arg1: unknown) => void;
        method_1350: () => unknown;
        method_388: (arg0: unknown) => void;
        method_1527: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1094: () => boolean;
    } | null {
        if (this.field_2528) {
            return null;
        }
        return this.field_2519;
    }

    // 783 obf: bootstrap.bio._lny
    method_2052(): AnimationWrapper | null {
        return this.field_2522;
    }

    // 783 obf: bootstrap.bio._loa
    method_2053(): boolean {
        return this.field_2520 !== -1;
    }

    // 783 obf: bootstrap.bio._lob
    method_2054(): number {
        return this.field_2520;
    }

    // 783 obf: bootstrap.bio._loe
    method_2055(): {
        method_2037: () => number;
        method_921: () => boolean;
        method_1946: (arg0: number) => void;
        method_1497: (arg0: unknown, arg1: number) => void;
        method_1350: () => boolean;
        method_1527: (arg0: AnimationBlender, arg1: boolean) => void;
        method_2050: () => boolean;
        method_1094: () => boolean;
    } | null {
        return this.field_2523;
    }

    // 783 obf: bootstrap.bio._lof
    method_2056(): AnimationWrapper | null {
        return this.field_2527;
    }

    // 783 obf: bootstrap.bio._loh
    method_2057(): boolean {
        return this.field_2524 !== -1;
    }

    // 783 obf: bootstrap.bio._loj
    method_2058(): number {
        return this.field_2524;
    }

    // 783 obf: bootstrap.bio._lok
    method_2059(): ParticleSystem | null {
        return this.field_2333;
    }

    // 783 obf: bootstrap.bio._lol
    method_2060(): void {
        if (this.field_2527 !== null) {
            this.field_2527.method_2042();
            this.field_2527 = null;
        }
    }

    // 783 obf: bootstrap.bio._lom
    method_2061(): void {
        this.method_2060();
        this.field_2524 = -1;
        this.field_2525 = 0;
        this.field_2526 = undefined;
    }

    // 783 obf: bootstrap.bio._loo
    method_2062():
        | {
              method_2037: () => number;
              method_2040: () => boolean;
              method_921: () => boolean;
              method_1497: (arg0: unknown, arg1: unknown) => void;
              method_1350: () => unknown;
              method_388: (arg0: unknown) => void;
              method_1527: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1094: () => boolean;
          }
        | AnimationWrapper
        | null {
        return this.field_2523 ?? this.field_2519;
    }

    // 783 obf: bootstrap.bio._lop
    method_2063(): ModelRT7 | null {
        if (this.field_2523 !== null) {
            return this.field_2530;
        }
        return this.field_2529;
    }

    // 783 obf: bootstrap.bio._fpg
    method_2064(arg0: number, arg1: unknown, arg2: unknown): boolean;
    method_2064(this: AnimatedModel, arg0: number, arg1: number, arg2: unknown): boolean {
        if (arg0 === null) {
            this.method_2061();
            method_4465(this, null, null);
            this.field_1252.method_722();
            return false;
        }
        if (arg0 === -1) {
            return false;
        }
        if (this.field_2524 === arg0) {
            return true;
        }
        this.method_2061();
        if (this.field_2523 !== null && this.field_2523.method_2037() === arg0) {
            return false;
        }
        this.field_2524 = arg0;
        this.field_2525 = 0;
        this.field_2526 = arg2;
        return true;
    }

    // 783 obf: bootstrap.bio._loq
    method_2065(arg0: number, arg1?: boolean): undefined {
        if (arg0 === null) {
            this.field_2522 = null;
            this.field_2520 = -1;
            return;
        }
        if (arg0 === -1) {
            return;
        }
        if (this.field_2520 === arg0) {
            this.field_2521 = arg1 === true;
            return;
        }
        if (this.field_2519 !== null && this.field_2519.method_2037() === arg0) {
            return;
        }
        this.field_2522 = null;
        this.field_2520 = arg0;
        this.field_2521 = arg1 === true;
        return;
    }

    // 783 obf: bootstrap.bio._gph
    method_2066(): boolean {
        return (
            this.field_2519 !== null ||
            this.field_2522 !== null ||
            this.field_2520 !== -1 ||
            this.field_2523 !== null ||
            this.field_2527 !== null ||
            this.field_2524 !== -1
        );
    }

    // 783 obf: bootstrap.bio._los
    method_2067(): void;
    method_2067(this: AnimatedModel): void {
        this.field_2528 = true;
        this.field_2522 = null;
        this.field_2520 = -1;
        if (this.field_2523 !== null) {
            this.field_1252.method_722();
        }
        method_4465(this, null, null);
        this.method_2061();
    }

    // 783 obf: bootstrap.bio._lou
    method_2068(arg0: number, arg1: number): number {
        return arg1 + Math.pow(2, 33) * arg0;
    }

    // 783 obf: bootstrap.bio._lov
    method_2069(arg0: number, arg1: number): unknown {
        return this.field_2518.find(this.method_2068(arg0, arg1));
    }

    // 783 obf: bootstrap.bio._lox
    method_2070(
        arg0: {
            // 783 obf: bootstrap._bjo
            method_2037: () => number;
        } | null,
        arg1: number
    ): void {
        (this.field_2518.put as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof this.field_2518.put)(
            arg0,
            1,
            this.method_2068(arg0!.method_2037(), arg1)
        );
    }

    // 783 obf: bootstrap.bio._loy
    method_2071(arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void;
    method_2071(this: AnimatedModel, arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void {
        if (this.field_2520 !== -1 && this.field_2522 === null) {
            const var1: unknown = this.method_2069(this.field_2520, arg1);
            if (var1 !== null) {
                (this.field_2522 as AnimationWrapper | {} | null | undefined) = var1;
            } else {
                this.field_2522 = new AnimationWrapper({
                    id: this.field_2520,
                    field_2052: this.field_2052,
                    field_2265: this.field_2265,
                    method_2018: this.method_2018,
                    field_2508: this.field_2508,
                    field_2259: this.field_2259,
                    field_2497: field_5426,
                    field_2262: this.field_2262
                });
            }
            this.field_2522!.method_2039(this.field_2521);
        }
        if (this.field_2522 !== null) {
            if ((this.field_2522.method_2043 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_2522.method_2043)(this.field_2052, this.field_2517, AssetPriority.field_408, arg1, arg3, arg0)) {
                if (this.field_2528 && (this.field_2519 === null || this.field_2519.method_2037() !== this.field_2522.method_2037())) {
                    this.field_2528 = false;
                }
                method_4464(this, this.field_2522, arg2);
                this.method_2070(this.field_2519, arg1);
                this.field_2522 = null;
                this.field_2520 = -1;
            }
        }
        if (this.field_2524 !== -1 && this.field_2527 === null) {
            const var2: unknown = this.method_2069(this.field_2524, arg1);
            if (var2 !== null) {
                (this.field_2527 as AnimationWrapper | {} | null | undefined) = var2;
                this.field_2527!.method_2047(arg0, this.field_2525, this.field_2526);
            } else {
                this.field_2527 = new AnimationWrapper({
                    id: this.field_2524,
                    field_2052: this.field_2052,
                    field_2265: this.field_2265,
                    method_2018: this.method_2018,
                    field_2508: this.field_2508,
                    field_2259: this.field_2259,
                    field_2506: this.field_2525,
                    field_2497: field_5427,
                    field_2507: this.field_2526
                });
            }
            this.field_2527!.method_2039(false);
        }
        if (this.field_2527 !== null) {
            if ((this.field_2527.method_2043 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_2527.method_2043)(this.field_2052, this.field_2517, AssetPriority.field_408, arg1, arg3, arg0)) {
                (this.field_2527.method_1497 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof this.field_2527.method_1497)(
                    arg0,
                    false
                );
                if (!this.field_2527.field_2512!.method_1523()) {
                    method_4465(this, this.field_2527, arg2);
                    this.method_2070(this.field_2523, arg1);
                    this.method_2061();
                    this.field_1252.method_722();
                }
            }
        }
    }

    // 783 obf: bootstrap.bio._ia
    method_2043(arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean;
    method_2043(this: AnimatedModel, arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean {
        if (arg2 !== this.field_2531 || arg3 !== this.field_2532) {
            this.field_2531 = arg2;
            this.field_2532 = arg3;
            this.field_2522 = null;
            this.method_2060();
            if (!this.method_2057() && this.field_2523 !== null) {
                this.field_2524 = this.field_2523.method_2037();
            }
            if (!this.method_2053() && this.field_2519 !== null) {
                this.field_2520 = this.field_2519.method_2037();
                this.field_2521 = this.field_2519.method_2040();
            } else if (!this.method_2053()) {
                (
                    method_4464 as ((
                        arg0: AnimatedModel,
                        arg1: {
                            method_2037: () => number;
                            method_2040: () => boolean;
                            method_921: () => boolean;
                            method_1497: (arg0: unknown, arg1: unknown) => void;
                            method_1350: () => unknown;
                            method_388: (arg0: unknown) => void;
                            method_1527: (arg0: AnimationBlender, arg1: boolean) => void;
                            method_1094: () => boolean;
                        } | null,
                        arg2_2: typeof arg2
                    ) => void) &
                        typeof method_4464
                )(this, this.field_2519, arg2);
            }
        }
        if (arg3 !== null && arg2 !== null && (this.method_2057() || this.method_2053())) {
            if (arg2.method_1290() !== undefined) {
                if (this.field_2333 === null) {
                    this.field_2333 = new ParticleSystem({ field_159: arg1 });
                }
            } else if (this.field_2333 !== null) {
                this.field_2333.method_68();
                this.field_2333 = null;
            }

            this.method_2071(arg0, arg3.method_1820(), arg2, arg3);
            return (this.field_2523 !== null && this.field_2523.method_921()) || (this.field_2519 !== null && this.field_2519.method_921());
        }
        return true;
    }

    // 783 obf: bootstrap.bio._lpa
    method_2072(arg0: unknown, arg1: unknown): AnimationBlender | null;
    method_2072(this: AnimatedModel, arg0: number, arg1: number): AnimationBlender | null {
        if (this.field_2523 !== null && this.field_2523.method_921()) {
            if (this.field_2260 > 0) {
                this.field_2523.method_1946(this.field_2260);
            }
            this.field_2260 = 0;
            this.field_2523.method_1497(arg0, arg1);
            if (this.field_2523.method_1350()) {
                this.field_1252.method_722();
                method_4465(this, null, null);
            }
        }
        if (this.field_2519 !== null && this.field_2519.method_921()) {
            this.field_2519.method_1497(arg0, arg1);
            if (this.field_2519.method_1350()) {
                this.field_2519.method_388(arg0);
            }
        }
        return this.method_2073();
    }

    // 783 obf: bootstrap.bio._lpc
    method_2073(): AnimationBlender | null {
        let var1 = false;
        if (this.field_2519 !== null && this.field_2519.method_921() && (this.field_2523 === null || !this.field_2519.method_2040())) {
            this.field_2519.method_1527(this.field_1252, false);
            var1 = true;
        }
        if (this.field_2523 !== null && this.field_2523.method_921()) {
            const var2 = this.field_2519 !== null && !this.field_2519.method_2040();
            this.field_2523.method_1527(this.field_1252, var2);
            var1 = true;
        }
        if (var1) {
            return this.field_1252;
        } else {
            return null;
        }
    }

    // 783 obf: bootstrap.bio._lpd
    method_2074(arg0: unknown, arg1: unknown): void {
        this.method_2075(arg1);
        this.method_2077(arg0);
    }

    // 783 obf: bootstrap.bio._lpe
    method_2075(arg0: unknown): void;
    method_2075(this: AnimatedModel, arg0: Float32Array | undefined): void {
        if (this.field_2333 !== null && this.method_2063() !== null) {
            (
                this.method_2063() as ReturnType<typeof this.method_2063> & {
                    method_1314: (arg0: ParticleSystem, arg1: Float32Array | undefined, arg2: AnimationBlender | null) => void;
                }
            ).method_1314(this.field_2333, arg0, this.method_2073());
        }
    }

    // 783 obf: bootstrap.bio._lpf
    method_2076(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (this.field_2333 !== null && this.method_2063() !== null) {
            (
                this.field_2333.method_1009 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                    typeof this.field_2333.method_1009
            )(arg0, arg1, arg2);
        }
    }

    // 783 obf: bootstrap.bio._lpg
    method_2077(arg0: unknown): void {
        if (this.field_2333 !== null) {
            (this.field_2333.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_2333.mainDraw)(arg0);
        }
    }

    // 783 obf: bootstrap.bio._lph
    method_2078(): boolean;
    method_2078(this: AnimatedModel): boolean {
        let var1 = false;
        if (this.field_2527 !== null && this.field_2527.method_2050()) {
            this.method_2061();
            var1 = true;
        }
        if (this.field_2523 !== null && this.field_2523.method_2050()) {
            method_4465(this, null, null);
            this.field_1252.method_722();
            if (this.field_2527 === null) {
                var1 = true;
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.bio._bkn
    method_1094(): boolean {
        if (this.field_2523 !== null) {
            return this.field_2523.method_1094();
        }
        if (this.field_2519 !== null) {
            return this.field_2519.method_1094();
        }
        return false;
    }

    // 783 obf: bootstrap.bio._lpj
    method_2079(arg0: number): void {
        this.field_2260 = arg0;
    }

    // 783 obf: bootstrap.bio._it
    method_68(): void;
    method_68(this: AnimatedModel): void {
        if (this.field_2333 !== null) {
            this.field_2333.method_68();
            this.field_2333 = null;
        }
        method_4465(this, null, null);
        method_4464(this, null, null);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bio.a
const method_4464 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    const var1 = arg0.field_2529;
    (arg0.field_2519 as
        | {
              method_2037: () => number;
              method_2040: () => boolean;
              method_921: () => boolean;
              method_1497: (arg0: unknown, arg1: unknown) => void;
              method_1350: () => unknown;
              method_388: (arg0: unknown) => void;
              method_1527: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1094: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_2529 = arg2;
    if (arg2 !== null) {
        arg2.method_65();
    }
    if (var1 !== null) {
        var1.method_66();
    }
};

// 783 obf: bootstrap.bio.c
const method_4465 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    const var1 = arg0.field_2530;
    (arg0.field_2523 as
        | {
              method_2037: () => number;
              method_921: () => boolean;
              method_1946: (arg0: number) => void;
              method_1497: (arg0: unknown, arg1: unknown) => void;
              method_1350: () => unknown;
              method_1527: (arg0: AnimationBlender, arg1: boolean) => void;
              method_2050: () => boolean;
              method_1094: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_2530 = arg2;
    if (arg2 !== null) {
        arg2.method_65();
    }
    if (var1 !== null) {
        var1.method_66();
    }
};
