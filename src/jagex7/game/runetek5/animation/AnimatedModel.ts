import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { AnimationBlender } from './AnimationBlender';
import { AnimationWrapper } from './AnimationWrapper';

// Candidate method: _bkr = isModifiesAlpha
// Candidate method: _fta = setAnimation
// Candidate method: _ie = build
// Candidate method: _jd = destroy

// 855 obf: bootstrap.bzw.g
const field_5608 = 0;
// 855 obf: bootstrap.bzw.b
const field_5609 = 1;
// 855 obf: bootstrap.bzw.e
const field_5610 = false;
// 855 obf: bootstrap.bzw
export class AnimatedModel {
    // 855 obf: bootstrap.bzw._il
    readonly field_1634: unknown;
    // 855 obf: bootstrap.bzw._ckr
    readonly field_2016: unknown;
    // 855 obf: bootstrap.bzw._mch
    private readonly field_2017: LRUCache;
    // 855 obf: bootstrap.bzw._fry
    field_893: AnimationBlender;
    // 855 obf: bootstrap.bzw._bja
    field_1816: boolean;
    // 855 obf: bootstrap.bzw._io
    field_1810: number;
    // 855 obf: bootstrap.bzw._is
    readonly method_1688: unknown;
    // 855 obf: bootstrap.bzw._mcj
    readonly field_1959: unknown;
    // 855 obf: bootstrap.bzw._mck
    field_2018: {
        method_1706: () => number;
        method_1709: () => boolean;
        method_233: () => boolean;
        method_356: (arg0: unknown, arg1: unknown) => void;
        method_1053: () => unknown;
        method_380: (arg0: unknown) => void;
        method_1058: (arg0: AnimationBlender, arg1: boolean) => void;
        method_948: () => boolean;
    } | null;
    // 855 obf: bootstrap.bzw._mcl
    private field_2019: number;
    // 855 obf: bootstrap.bzw._mcm
    private field_2020: boolean;
    // 855 obf: bootstrap.bzw._mcn
    private field_2021: AnimationWrapper | null;
    // 855 obf: bootstrap.bzw._mco
    readonly field_2022: AnimationWrapper | null;
    // 855 obf: bootstrap.bzw._mcq
    private field_2023: number;
    // 855 obf: bootstrap.bzw._mcs
    private field_2024: number;
    // 855 obf: bootstrap.bzw._mcu
    private field_2025: unknown;
    // 855 obf: bootstrap.bzw._mcw
    private field_2026: AnimationWrapper | null;
    // 855 obf: bootstrap.bzw._jtg
    field_1990: ParticleSystem | null;
    // 855 obf: bootstrap.bzw._biy
    field_1813: boolean;
    // 855 obf: bootstrap.bzw._mcx
    private field_2027: boolean;
    // 855 obf: bootstrap.bzw._mcz
    field_2028: ModelRT7 | null;
    // 855 obf: bootstrap.bzw._mdb
    field_2029: ModelRT7 | null;
    // 855 obf: bootstrap.bzw._mdd
    private field_2030: ModelRT7 | null;
    // 855 obf: bootstrap.bzw._mdf
    private field_2031: Model | null;
    // 855 obf: bootstrap.bzw._hv
    field_1811: number;

    // 855 obf: bootstrap.bzw.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: boolean, arg3: number, arg4: unknown, arg5: unknown, arg6?: boolean) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1261 ');
        }
        this.field_1634 = arg0;
        this.field_2016 = arg1;
        this.field_2017 = new LRUCache({ cacheSize: 16 });
        this.field_893 = new AnimationBlender();
        this.field_1816 = arg2 ?? false;
        this.field_1810 = AnimationConstants.field_676;
        if (arg3 !== undefined) {
            this.field_1810 = arg3;
        }
        this.method_1688 = arg4;
        this.field_1959 = arg5;
        this.field_2018 = null;
        this.field_2019 = -1;
        this.field_2020 = false;
        this.field_2021 = null;
        this.field_2022 = null;
        this.field_2023 = -1;
        this.field_2024 = 0;
        this.field_2025 = undefined;
        this.field_2026 = null;
        this.field_1990 = null;
        this.field_1813 = arg6 ?? false;
        this.field_2027 = false;
        this.field_2028 = null;
        this.field_2029 = null;
        this.field_2030 = null;
        this.field_2031 = null;
        this.field_1811 = 0;
    }

    // 855 obf: bootstrap.bzw._mdg
    method_1749(): {
        method_1706: () => number;
        method_1709: () => boolean;
        method_233: () => boolean;
        method_356: (arg0: unknown, arg1: unknown) => void;
        method_1053: () => unknown;
        method_380: (arg0: unknown) => void;
        method_1058: (arg0: AnimationBlender, arg1: boolean) => void;
        method_948: () => boolean;
    } | null {
        if (this.field_2027) {
            return null;
        }
        return this.field_2018;
    }

    // 855 obf: bootstrap.bzw._mdi
    method_1750(): AnimationWrapper | null {
        return this.field_2021;
    }

    // 855 obf: bootstrap.bzw._mdk
    method_1751(): boolean {
        return this.field_2019 !== -1;
    }

    // 855 obf: bootstrap.bzw._mdm
    method_1752(): number {
        return this.field_2019;
    }

    // 855 obf: bootstrap.bzw._mdn
    method_1753(): {
        method_1706: () => number;
        method_233: () => boolean;
        method_1574: (arg0: number) => void;
        method_356: (arg0: unknown, arg1: number) => void;
        method_1053: () => boolean;
        method_1058: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1719: () => boolean;
        method_948: () => boolean;
    } | null {
        return this.field_2022;
    }

    // 855 obf: bootstrap.bzw._mdp
    method_1754(): AnimationWrapper | null {
        return this.field_2026;
    }

    // 855 obf: bootstrap.bzw._mdq
    method_1755(): boolean {
        return this.field_2023 !== -1;
    }

    // 855 obf: bootstrap.bzw._mdr
    method_1756(): number {
        return this.field_2023;
    }

    // 855 obf: bootstrap.bzw._mdt
    method_1757(): ParticleSystem | null {
        return this.field_1990;
    }

    // 855 obf: bootstrap.bzw._mdv
    method_1758(): void {
        if (this.field_2026 !== null) {
            this.field_2026.method_1711();
            this.field_2026 = null;
        }
    }

    // 855 obf: bootstrap.bzw._mdx
    method_1759(): void {
        this.method_1758();
        this.field_2023 = -1;
        this.field_2024 = 0;
        this.field_2025 = undefined;
    }

    // 855 obf: bootstrap.bzw._mdz
    method_1760():
        | {
              method_1706: () => number;
              method_1709: () => boolean;
              method_233: () => boolean;
              method_356: (arg0: unknown, arg1: unknown) => void;
              method_1053: () => unknown;
              method_380: (arg0: unknown) => void;
              method_1058: (arg0: AnimationBlender, arg1: boolean) => void;
              method_948: () => boolean;
          }
        | AnimationWrapper
        | null {
        return this.field_2022 ?? this.field_2018;
    }

    // 855 obf: bootstrap.bzw._mea
    method_1761(): ModelRT7 | null {
        if (this.field_2022 !== null) {
            return this.field_2029;
        }
        return this.field_2028;
    }

    // 855 obf: bootstrap.bzw._fta
    method_1762(arg0: number, arg1: unknown, arg2: unknown): boolean;
    method_1762(this: AnimatedModel, arg0: number, arg1: number, arg2: unknown): boolean {
        if (arg0 === null) {
            this.method_1759();
            method_4679(this, null, null);
            this.field_893.method_441();
            return false;
        }
        if (arg0 === -1) {
            return false;
        }
        if (this.field_2023 === arg0) {
            return true;
        }
        this.method_1759();
        if (this.field_2022 !== null && this.field_2022.method_1706() === arg0) {
            return false;
        }
        this.field_2023 = arg0;
        this.field_2024 = 0;
        this.field_2025 = arg2;
        return true;
    }

    // 855 obf: bootstrap.bzw._mec
    method_1763(arg0: number, arg1?: boolean): undefined {
        if (arg0 === null) {
            this.field_2021 = null;
            this.field_2019 = -1;
            return;
        }
        if (arg0 === -1) {
            return;
        }
        if (this.field_2019 === arg0) {
            this.field_2020 = arg1 === true;
            return;
        }
        if (this.field_2018 !== null && this.field_2018.method_1706() === arg0) {
            return;
        }
        this.field_2021 = null;
        this.field_2019 = arg0;
        this.field_2020 = arg1 === true;
        return;
    }

    // 855 obf: bootstrap.bzw._gwx
    method_1549(): boolean {
        return (
            this.field_2018 !== null ||
            this.field_2021 !== null ||
            this.field_2019 !== -1 ||
            this.field_2022 !== null ||
            this.field_2026 !== null ||
            this.field_2023 !== -1
        );
    }

    // 855 obf: bootstrap.bzw._mee
    method_1764(): void;
    method_1764(this: AnimatedModel): void {
        this.field_2027 = true;
        this.field_2021 = null;
        this.field_2019 = -1;
        if (this.field_2022 !== null) {
            this.field_893.method_441();
        }
        method_4679(this, null, null);
        this.method_1759();
    }

    // 855 obf: bootstrap.bzw._meg
    method_1765(arg0: number, arg1: number): number {
        return arg1 + Math.pow(2, 33) * arg0;
    }

    // 855 obf: bootstrap.bzw._mei
    method_1766(arg0: number, arg1: number): unknown {
        return this.field_2017.find(this.method_1765(arg0, arg1));
    }

    // 855 obf: bootstrap.bzw._mej
    method_1767(
        arg0: {
            // 855 obf: bootstrap._bjq
            method_1706: () => number;
        } | null,
        arg1: number
    ): void {
        (this.field_2017.put as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof this.field_2017.put)(
            arg0,
            1,
            this.method_1765(arg0!.method_1706(), arg1)
        );
    }

    // 855 obf: bootstrap.bzw._mel
    method_1768(arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void;
    method_1768(this: AnimatedModel, arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void {
        if (this.field_2019 !== -1 && this.field_2021 === null) {
            const var1: unknown = this.method_1766(this.field_2019, arg1);
            if (var1 !== null) {
                (this.field_2021 as AnimationWrapper | {} | null | undefined) = var1;
            } else {
                this.field_2021 = new AnimationWrapper({
                    id: this.field_2019,
                    field_1634: this.field_1634,
                    field_1816: this.field_1816,
                    method_1688: this.method_1688,
                    field_1959: this.field_1959,
                    field_1810: this.field_1810,
                    field_1930: field_5608,
                    field_1813: this.field_1813
                });
            }
            this.field_2021!.method_1708(this.field_2020);
        }
        if (this.field_2021 !== null) {
            if ((this.field_2021.method_1712 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_2021.method_1712)(this.field_1634, this.field_2016, AssetPriority.field_636, arg1, arg3, arg0)) {
                if (this.field_2027 && (this.field_2018 === null || this.field_2018.method_1706() !== this.field_2021.method_1706())) {
                    this.field_2027 = false;
                }
                method_4678(this, this.field_2021, arg2);
                this.method_1767(this.field_2018, arg1);
                this.field_2021 = null;
                this.field_2019 = -1;
            }
        }
        if (this.field_2023 !== -1 && this.field_2026 === null) {
            const var2: unknown = this.method_1766(this.field_2023, arg1);
            if (var2 !== null) {
                (this.field_2026 as AnimationWrapper | {} | null | undefined) = var2;
                this.field_2026!.method_1716(arg0, this.field_2024, this.field_2025);
            } else {
                this.field_2026 = new AnimationWrapper({
                    id: this.field_2023,
                    field_1634: this.field_1634,
                    field_1816: this.field_1816,
                    method_1688: this.method_1688,
                    field_1959: this.field_1959,
                    field_1810: this.field_1810,
                    field_1957: this.field_2024,
                    field_1930: field_5609,
                    field_1958: this.field_2025
                });
            }
            this.field_2026!.method_1708(false);
        }
        if (this.field_2026 !== null) {
            if ((this.field_2026.method_1712 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_2026.method_1712)(this.field_1634, this.field_2016, AssetPriority.field_636, arg1, arg3, arg0)) {
                (this.field_2026.method_356 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof this.field_2026.method_356)(
                    arg0,
                    false
                );
                if (!this.field_2026.field_1963!.method_1054()) {
                    method_4679(this, this.field_2026, arg2);
                    this.method_1767(this.field_2022, arg1);
                    this.method_1759();
                    this.field_893.method_441();
                }
            }
        }
    }

    // 855 obf: bootstrap.bzw._ie
    method_1712(arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean;
    method_1712(this: AnimatedModel, arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean {
        if (arg2 !== this.field_2030 || arg3 !== this.field_2031) {
            this.field_2030 = arg2;
            this.field_2031 = arg3;
            this.field_2021 = null;
            this.method_1758();
            if (!this.method_1755() && this.field_2022 !== null) {
                this.field_2023 = this.field_2022.method_1706();
            }
            if (!this.method_1751() && this.field_2018 !== null) {
                this.field_2019 = this.field_2018.method_1706();
                this.field_2020 = this.field_2018.method_1709();
            } else if (!this.method_1751()) {
                (
                    method_4678 as ((
                        arg0: AnimatedModel,
                        arg1: {
                            method_1706: () => number;
                            method_1709: () => boolean;
                            method_233: () => boolean;
                            method_356: (arg0: unknown, arg1: unknown) => void;
                            method_1053: () => unknown;
                            method_380: (arg0: unknown) => void;
                            method_1058: (arg0: AnimationBlender, arg1: boolean) => void;
                            method_948: () => boolean;
                        } | null,
                        arg2_2: typeof arg2
                    ) => void) &
                        typeof method_4678
                )(this, this.field_2018, arg2);
            }
        }
        if (arg2 !== null && arg2.method_979() !== undefined) {
            if (this.field_1990 === null) {
                this.field_1990 = new ParticleSystem({ field_129: arg1 });
            }
        } else if (this.field_1990 !== null) {
            this.field_1990.method_93();
            this.field_1990 = null;
        }

        if (arg3 !== null && arg2 !== null && (this.method_1755() || this.method_1751())) {
            this.method_1768(arg0, arg3.method_1748(), arg2, arg3);
            return (this.field_2022 !== null && this.field_2022.method_233()) || (this.field_2018 !== null && this.field_2018.method_233());
        }
        return true;
    }

    // 855 obf: bootstrap.bzw._men
    method_1769(arg0: unknown, arg1: unknown): AnimationBlender | null;
    method_1769(this: AnimatedModel, arg0: number, arg1: number): AnimationBlender | null {
        if (this.field_2022 !== null && this.field_2022.method_233()) {
            if (this.field_1811 > 0) {
                this.field_2022.method_1574(this.field_1811);
            }
            this.field_1811 = 0;
            this.field_2022.method_356(arg0, arg1);
            if (this.field_2022.method_1053()) {
                this.field_893.method_441();
                method_4679(this, null, null);
            }
        }
        if (this.field_2018 !== null && this.field_2018.method_233()) {
            this.field_2018.method_356(arg0, arg1);
            if (this.field_2018.method_1053()) {
                this.field_2018.method_380(arg0);
            }
        }
        return this.method_1770();
    }

    // 855 obf: bootstrap.bzw._mep
    method_1770(): AnimationBlender | null {
        let var1 = false;
        if (this.field_2018 !== null && this.field_2018.method_233() && (this.field_2022 === null || !this.field_2018.method_1709())) {
            this.field_2018.method_1058(this.field_893, false);
            var1 = true;
        }
        if (this.field_2022 !== null && this.field_2022.method_233()) {
            const var2 = this.field_2018 !== null && !this.field_2018.method_1709();
            this.field_2022.method_1058(this.field_893, var2);
            var1 = true;
        }
        if (var1) {
            return this.field_893;
        } else {
            return null;
        }
    }

    // 855 obf: bootstrap.bzw._meq
    method_1771(arg0: unknown, arg1: unknown): void {
        this.method_1772(arg1);
        this.method_1774(arg0);
    }

    // 855 obf: bootstrap.bzw._met
    method_1772(arg0: unknown): void;
    method_1772(this: AnimatedModel, arg0: Float32Array | undefined): void {
        if (this.field_1990 !== null && this.method_1761() !== null && this.field_2021 === null && this.field_2026 === null) {
            (
                this.method_1761() as ReturnType<typeof this.method_1761> & {
                    method_1003: (arg0: ParticleSystem, arg1: Float32Array | undefined, arg2: AnimationBlender | null) => void;
                }
            ).method_1003(this.field_1990, arg0, this.method_1770());
        }
    }

    // 855 obf: bootstrap.bzw._meu
    method_1773(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (this.field_1990 !== null && this.method_1761() !== null && this.field_2021 === null && this.field_2026 === null) {
            (
                this.field_1990.method_561 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                    typeof this.field_1990.method_561
            )(arg0, arg1, arg2);
        }
    }

    // 855 obf: bootstrap.bzw._mew
    method_1774(arg0: unknown): void {
        if (this.field_1990 !== null && this.method_1761() !== null && this.field_2021 === null && this.field_2026 === null) {
            (this.field_1990.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1990.mainDraw)(arg0);
        }
    }

    // 855 obf: bootstrap.bzw._mex
    method_1775(): boolean;
    method_1775(this: AnimatedModel): boolean {
        let var1 = false;
        if (this.field_2026 !== null && this.field_2026.method_1719()) {
            this.method_1759();
            var1 = true;
        }
        if (this.field_2022 !== null && this.field_2022.method_1719()) {
            method_4679(this, null, null);
            this.field_893.method_441();
            if (this.field_2026 === null) {
                var1 = true;
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.bzw._bkr
    method_948(): boolean {
        if (this.field_2022 !== null) {
            return this.field_2022.method_948();
        }
        if (this.field_2018 !== null) {
            return this.field_2018.method_948();
        }
        return false;
    }

    // 855 obf: bootstrap.bzw._mez
    method_1776(arg0: number): void {
        this.field_1811 = arg0;
    }

    // 855 obf: bootstrap.bzw._jd
    method_93(): void;
    method_93(this: AnimatedModel): void {
        if (this.field_1990 !== null) {
            this.field_1990.method_93();
            this.field_1990 = null;
        }
        method_4679(this, null, null);
        method_4678(this, null, null);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bzw.a
const method_4678 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1990 !== null) {
        arg0.field_1990.method_1747();
    }
    const var1 = arg0.field_2028;
    (arg0.field_2018 as
        | {
              method_1706: () => number;
              method_1709: () => boolean;
              method_233: () => boolean;
              method_356: (arg0: unknown, arg1: unknown) => void;
              method_1053: () => unknown;
              method_380: (arg0: unknown) => void;
              method_1058: (arg0: AnimationBlender, arg1: boolean) => void;
              method_948: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_2028 = arg2;
    if (arg2 !== null) {
        arg2.method_90();
    }
    if (var1 !== null) {
        var1.method_91();
    }
};

// 855 obf: bootstrap.bzw.c
const method_4679 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1990 !== null) {
        arg0.field_1990.method_1747();
    }
    const var1 = arg0.field_2029;
    (arg0.field_2022 as
        | {
              method_1706: () => number;
              method_233: () => boolean;
              method_1574: (arg0: number) => void;
              method_356: (arg0: unknown, arg1: unknown) => void;
              method_1053: () => unknown;
              method_1058: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1719: () => boolean;
              method_948: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_2029 = arg2;
    if (arg2 !== null) {
        arg2.method_90();
    }
    if (var1 !== null) {
        var1.method_91();
    }
};
