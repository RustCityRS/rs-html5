import type { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { class_170 } from '../../../unidentified/class_170';
import { class_30 } from '../../../unidentified/class_30';
import { SoundShape } from '../audio/SoundShape';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { SequencePlayback } from './SequencePlayback';

// Candidate method: _ia = build

// 783 obf: bootstrap.bbr
export class AnimationWrapper {
    // 783 obf: bootstrap.bbr._biu
    private field_2509: class_30 | undefined;
    // 783 obf: bootstrap.bbr._biv
    seq: number;
    // 783 obf: bootstrap.bbr._biw
    private field_2510: {
        method_2020: () => { method_2015: () => unknown };
        method_2021: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        method_2022: () => unknown;
        method_2023: () => unknown;
        method_2024: () => number;
        method_2025: () => number;
        method_2026: () => number[][];
        method_2027: () => number[];
        method_2028: (arg0: number) => unknown;
        method_2029: () => unknown;
    } | null;
    // 783 obf: bootstrap.bbr._ih
    field_2259: number;
    // 783 obf: bootstrap.bbr._hs
    field_2260: number;
    // 783 obf: bootstrap.bbr._bix
    field_2262: boolean;
    // 783 obf: bootstrap.bbr._biz
    field_2265: boolean;
    // 783 obf: bootstrap.bbr._bjb
    private field_2511: {
        method_1528: () => unknown;
        method_1094: () => boolean;
        method_1527: (
            arg0: {
                method_1350: () => boolean;
                method_388: (arg0: unknown, arg1: unknown) => void;
                method_1947: () => void;
                method_1945: () => unknown;
                method_1946: (arg0: unknown) => void;
                method_1948: (arg0: unknown) => void;
                method_1497: (arg0: unknown) => void;
                method_1524: () => number;
                method_1523: () => boolean;
            } | null,
            arg1: unknown,
            arg2: class_30 | undefined
        ) => void;
    } | null;
    // 783 obf: bootstrap.bbr._bjd
    readonly field_2512: {
        method_1350: () => boolean;
        method_388: (arg0: unknown, arg1: unknown) => void;
        method_1947: () => void;
        method_1945: () => unknown;
        method_1946: (arg0: unknown) => void;
        method_1948: (arg0: unknown) => void;
        method_1497: (arg0: unknown) => void;
        method_1524: () => number;
        method_1523: () => boolean;
    } | null;
    // 783 obf: bootstrap.bbr._bje
    private field_2513: boolean;
    // 783 obf: bootstrap.bbr._bjg
    private field_2514: boolean;
    // 783 obf: bootstrap.bbr._bji
    private field_2515: number;
    // 783 obf: bootstrap.bbr._bjj
    private method_2030: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: AnimationWrapper,
        arg6: null,
        arg7: null,
        arg8: unknown
    ) => void;
    // 783 obf: bootstrap.bbr._bjm
    private field_2516: { method_2031: unknown } | undefined;
    // 783 obf: bootstrap.bbr._hv
    field_2507:
        | {
              method_2032: (arg0: AnimationWrapper) => boolean;
              method_2033: (arg0: AnimationWrapper) => void;
              method_2034: (arg0: AnimationWrapper) => void;
          }
        | undefined;

    // 783 obf: bootstrap.bbr.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ij
        field_2506?: number;
        // 783 obf: bootstrap._ih
        field_2259?: number;
        // 783 obf: bootstrap._bix
        field_2262?: boolean;
        // 783 obf: bootstrap._biz
        field_2265?: boolean;
        // 783 obf: bootstrap.id
        id: number;
        // 783 obf: bootstrap._ie
        field_2052: unknown;
        // 783 obf: bootstrap._hv
        field_2507?: unknown;
        // 783 obf: bootstrap._bkq
        field_2497?: number;
        // 783 obf: bootstrap._ik
        method_2018?: unknown;
        // 783 obf: bootstrap._lnb
        field_2508: unknown;
    }) {
        this.field_2509 = undefined;
        this.seq = -1;
        this.field_2510 = null;
        this.field_2259 = AnimationConstants.field_861;
        this.field_2260 = 0;
        this.field_2262 = false;
        this.field_2265 = false;
        this.field_2511 = null;
        this.field_2512 = null;
        this.field_2513 = false;
        this.field_2514 = false;
        this.field_2515 = -1;
        this.method_2030 = AnimationWrapper.prototype.method_2035;
        this.field_2516 = undefined;
        this.field_2507 = undefined;
        this.method_2036(arg0);
    }

    // 783 obf: bootstrap.bbr._bjo
    method_2037(): number {
        return this.seq;
    }

    // 783 obf: bootstrap.bbr._bjp
    method_2038(): unknown {
        return this.field_2510;
    }

    // 783 obf: bootstrap.bbr._bjr
    method_2039(arg0: boolean): void {
        this.field_2513 = arg0;
    }

    // 783 obf: bootstrap.bbr._bjs
    method_2040(): boolean {
        return this.field_2513;
    }

    // 783 obf: bootstrap.bbr._bjt
    method_921(): boolean {
        if (this.field_2507 !== undefined) {
            return this.field_2507.method_2032(this);
        }
        return this.method_2041();
    }

    // 783 obf: bootstrap.bbr._bjv
    method_2041(): boolean {
        return this.field_2510 !== null && this.field_2511 !== null && this.field_2512 !== null;
    }

    // 783 obf: bootstrap.bbr._bjw
    method_2042(): void {
        if (this.field_2507 !== undefined) {
            this.field_2507.method_2033(this);
            this.field_2507 = undefined;
        }
    }

    // 783 obf: bootstrap.bbr._ia
    method_2043(
        arg0: {
            // 783 obf: bootstrap._elb
            method_2019: (arg0: number, arg1: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): boolean {
        if (!this.method_2041()) {
            if (this.field_2510 === null) {
                this.method_2044(arg0);
                if (this.field_2510 === null) {
                    return false;
                }
            }
            const var1 = this.field_2510.method_2020();
            if (var1 !== undefined) {
                const var2 = var1.method_2015();
                if (var2 === null) {
                    return false;
                }
                this.field_2509!.method_2016(var2);
            }
            this.method_2045(arg1, arg2, arg3, arg4, arg5);
        }
        return this.method_921();
    }

    // 783 obf: bootstrap.bbr._bjx
    method_2044(arg0: {
        // 783 obf: bootstrap._elb
        method_2019: (arg0: number, arg1: number) => unknown;
    }): void {
        this.field_2510 = arg0.method_2019(Js5ConfigGroup_.field_1128.field_634, this.seq) as {
            method_2020: () => { method_2015: () => unknown };
            method_2021: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
            method_2022: () => unknown;
            method_2023: () => unknown;
            method_2024: () => number;
            method_2025: () => number;
            method_2026: () => number[][];
            method_2027: () => number[];
            method_2028: (arg0: number) => unknown;
            method_2029: () => unknown;
        } | null;
    }

    // 783 obf: bootstrap.bbr._bjy
    method_2045(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): undefined {
        if (this.field_2511 !== null && this.field_2512 !== null) {
            return;
        }
        this.field_2511 = this.field_2510!.method_2021(arg0, arg1, arg2, arg3) as {
            method_1528: () => unknown;
            method_1094: () => boolean;
            method_1527: (
                arg0: {
                    method_1350: () => boolean;
                    method_388: (arg0: unknown, arg1: unknown) => void;
                    method_1947: () => void;
                    method_1945: () => unknown;
                    method_1946: (arg0: unknown) => void;
                    method_1948: (arg0: unknown) => void;
                    method_1497: (arg0: unknown) => void;
                    method_1524: () => number;
                    method_1523: () => boolean;
                } | null,
                arg1: unknown,
                arg2: class_30 | undefined
            ) => void;
        } | null;
        if (this.field_2511 === null) {
            return;
        }
        if (this.field_2512 === null) {
            (this.field_2512 as
                | {
                      method_1350: () => boolean;
                      method_388: (arg0: unknown, arg1: unknown) => void;
                      method_1947: () => void;
                      method_1945: () => unknown;
                      method_1946: (arg0: unknown) => void;
                      method_1948: (arg0: unknown) => void;
                      method_1497: (arg0: unknown) => void;
                      method_1524: () => number;
                      method_1523: () => boolean;
                  }
                | SequencePlayback
                | null) = (
                SequencePlayback as ((arg0: {
                    field_2258: unknown;
                    field_2259: number;
                    field_2260: number;
                    field_2261: unknown;
                    field_2262: boolean;
                    field_2263: unknown;
                    field_2264: unknown;
                    field_2265: boolean;
                }) => SequencePlayback) &
                    typeof SequencePlayback
            )({
                field_2258: this.field_2511.method_1528(),
                field_2259: this.field_2259,
                field_2260: this.field_2260,
                field_2261: arg4,
                field_2262: this.field_2262,
                field_2263: this.field_2510!.method_2022(),
                field_2264: this.field_2510!.method_2023(),
                field_2265: this.field_2265
            });
        }
    }

    // 783 obf: bootstrap.bbr._bkh
    method_2024(): number {
        if (this.field_2510 === null) {
            return -1;
        }
        return this.field_2510.method_2024();
    }

    // 783 obf: bootstrap.bbr._hy
    method_1350(): boolean {
        if (this.field_2514) {
            return true;
        }
        if (this.field_2512 === null) {
            return false;
        }
        return this.field_2512.method_1350();
    }

    // 783 obf: bootstrap.bbr._bki
    method_388(arg0: unknown, arg1: unknown): void {
        if (this.field_2512 !== null) {
            this.field_2512.method_388(arg0, arg1);
        }
    }

    // 783 obf: bootstrap.bbr._bkk
    method_1947(): void {
        this.field_2512!.method_1947();
    }

    // 783 obf: bootstrap.bbr._bkl
    method_1945(): unknown {
        return this.field_2512!.method_1945();
    }

    // 783 obf: bootstrap.bbr._bkm
    method_1946(arg0: unknown): void {
        this.field_2512!.method_1946(arg0);
    }

    // 783 obf: bootstrap.bbr._bkn
    method_1094(): boolean {
        if (this.field_2511 === null) {
            return false;
        }
        return this.field_2511.method_1094();
    }

    // 783 obf: bootstrap.bbr._bko
    method_2036(arg0: {
        // 783 obf: bootstrap._ij
        field_2506?: number;
        // 783 obf: bootstrap._ih
        field_2259?: number;
        // 783 obf: bootstrap._bix
        field_2262?: boolean;
        // 783 obf: bootstrap._biz
        field_2265?: boolean;
        // 783 obf: bootstrap.id
        id: number;
        // 783 obf: bootstrap._ie
        field_2052: unknown;
        // 783 obf: bootstrap._hv
        field_2507?: unknown;
        // 783 obf: bootstrap._bkq
        field_2497?: number;
        // 783 obf: bootstrap._ik
        method_2018?: unknown;
        // 783 obf: bootstrap._lnb
        field_2508: unknown;
    }): void {
        if (arg0.field_2506 === undefined) {
            arg0.field_2506 = 0;
        }
        if (arg0.field_2259 === undefined) {
            arg0.field_2259 = AnimationConstants.field_861;
        }
        if (arg0.field_2262 === undefined) {
            arg0.field_2262 = false;
        }
        if (arg0.field_2265 === undefined) {
            arg0.field_2265 = false;
        }
        if (arg0.id !== this.seq) {
            this.seq = arg0.id;
            this.method_2044(
                arg0.field_2052 as {
                    // 783 obf: bootstrap._elb
                    method_2019: (arg0: number, arg1: number) => unknown;
                }
            );
            this.field_2260 = arg0.field_2506;
            this.field_2259 = arg0.field_2259;
            this.field_2265 = arg0.field_2265;
            this.field_2262 = arg0.field_2262;
            this.method_2042();
            if (arg0.field_2507 !== undefined) {
                this.field_2507 = arg0.field_2507 as
                    | {
                          method_2032: (arg0: AnimationWrapper) => boolean;
                          method_2033: (arg0: AnimationWrapper) => void;
                          method_2034: (arg0: AnimationWrapper) => void;
                      }
                    | undefined;
                this.field_2507!.method_2034(this);
            }
        }
        let var1 = 0;
        if (arg0.field_2497 !== undefined) {
            var1 = arg0.field_2497;
        }
        this.field_2509 = new class_30(var1, undefined);
        if (arg0.method_2018 !== undefined) {
            this.method_2046(arg0.method_2018, arg0.field_2508);
        }
    }

    // 783 obf: bootstrap.bbr._bkr
    method_2047(arg0: unknown, arg1: unknown, arg2?: unknown): undefined {
        if (this.field_2511 === null) {
            return;
        }
        this.method_388(arg0, arg1);
        this.method_2042();
        if (arg2 !== undefined) {
            this.field_2507 = arg2 as
                | {
                      method_2032: (arg0: AnimationWrapper) => boolean;
                      method_2033: (arg0: AnimationWrapper) => void;
                      method_2034: (arg0: AnimationWrapper) => void;
                  }
                | undefined;
            this.field_2507!.method_2034(this);
        }
    }

    // 783 obf: bootstrap.bbr._jq
    method_1497(arg0: unknown, arg1: number): undefined {
        if (this.field_2512 === null) {
            return;
        }
        if (this.field_2510!.method_2025() === class_170.field_2488) {
            if (arg1 > 0) {
                this.field_2514 = true;
                return;
            }
        }
        if (this.field_2510!.method_2025() === class_170.field_2486) {
            if (arg1 > 0) {
                this.field_2512.method_1948(arg0);
            } else {
                this.field_2512.method_1946(0);
            }
        }
        this.field_2512.method_1497(arg0);
        this.method_2048();
    }

    // 783 obf: bootstrap.bbr._bks
    method_2048(): void {
        const var1 = this.field_2512!.method_1524();
        if (var1 !== this.field_2515) {
            let var2 = this.field_2515;
            let var3 = false;
            while (!var3) {
                ++var2;
                if (var2 >= var1) {
                    var3 = true;
                }
                const var4 = this.field_2510!.method_2026();
                if (this.field_2510 === null || var4 === null || var2 >= var4.length || var4[var2] === undefined) {
                    continue;
                }
                const var5 = var4[var2][0];
                let var6 = var5 >> 8;
                const var7 = (var5 >> 5) & 7;
                const var8 = var5 & 31;
                if (var4[var2].length > 1) {
                    const var9 = Math.floor(Math.random() * var4[var2].length);
                    if (var9 > 0) {
                        var6 = var4[var2][var9];
                    }
                }
                const var10 = this.field_2510.method_2027();
                const var11 = var10 === null ? 255 : var10[var2];
                const var12 = this.field_2510.method_2028(var2);
                if (this.field_2516 !== undefined) {
                    if (this.field_2516.method_2031 === undefined || (this.field_2516.method_2031 as (() => boolean) & typeof this.field_2516.method_2031)()) {
                        (
                            this.method_2030.call as ((
                                arg0: { method_2031: unknown },
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: AnimationWrapper,
                                arg7: unknown,
                                arg8: {
                                    method_1350: () => boolean;
                                    method_388: (arg0: unknown, arg1: unknown) => void;
                                    method_1947: () => void;
                                    method_1945: () => unknown;
                                    method_1946: (arg0: unknown) => void;
                                    method_1948: (arg0: unknown) => void;
                                    method_1497: (arg0: unknown) => void;
                                    method_1524: () => number;
                                    method_1523: () => boolean;
                                } | null,
                                arg9: typeof var12
                            ) => void) &
                                typeof this.method_2030.call
                        )(
                            this.field_2516,
                            var6,
                            var7,
                            var11,
                            this.field_2510.method_2029() as number,
                            var8,
                            this,
                            this.field_2511,
                            this.field_2512,
                            var12
                        );
                    }
                } else {
                    (
                        this.method_2030 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: AnimationWrapper,
                            arg6: unknown,
                            arg7: {
                                method_1350: () => boolean;
                                method_388: (arg0: unknown, arg1: unknown) => void;
                                method_1947: () => void;
                                method_1945: () => unknown;
                                method_1946: (arg0: unknown) => void;
                                method_1948: (arg0: unknown) => void;
                                method_1497: (arg0: unknown) => void;
                                method_1524: () => number;
                                method_1523: () => boolean;
                            } | null,
                            arg8: typeof var12
                        ) => void) &
                            typeof this.method_2030
                    )(var6, var7, var11, this.field_2510.method_2029() as number, var8, this, this.field_2511, this.field_2512, var12);
                }
            }
        }
        this.field_2515 = var1;
    }

    // 783 obf: bootstrap.bbr._bjk
    method_2035(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: AnimationWrapper,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown
    ): void {
        const var1 = arg3 != -1 ? (arg2 * arg3) / 100 : arg2;
        (
            SoundSystem.method_1625 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: undefined,
                arg7: null,
                arg8_2: number,
                arg9: typeof arg8
            ) => ReturnType<typeof SoundSystem.method_1625>) &
                typeof SoundSystem.method_1625
        )(SoundType.field_1478, arg0, arg1, var1, SubBussType.field_1460, SoundShape.field_1564, undefined, null, 0, arg8);
    }

    // 783 obf: bootstrap.bbr._bku
    method_2046(arg0: unknown, arg1: unknown): void {
        this.method_2030 = arg0 as (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: AnimationWrapper,
            arg6: null,
            arg7: null,
            arg8: unknown
        ) => void;
        this.field_2516 = arg1 as { method_2031: unknown } | undefined;
    }

    // 783 obf: bootstrap.bbr._bkv
    method_1527(arg0: AnimationBlender | null | undefined, arg1: boolean): void {
        if (!this.method_921()) {
            throw new Error('935 ');
        }
        this.field_2509!.method_2017(arg1);
        this.field_2511!.method_1527(this.field_2512, arg0, this.field_2509);
    }

    // 783 obf: bootstrap.bbr._jd
    method_2049(arg0: number): boolean {
        if (!this.method_921() || this.field_2512!.method_1523()) {
            return true;
        }
        if (arg0 > 0) {
            if (this.field_2510!.method_2025() === class_170.field_2485) {
                return false;
            }
        } else if (this.field_2510!.method_2024() === class_170.field_2489) {
            return false;
        }

        return true;
    }

    // 783 obf: bootstrap.bbr._jc
    method_2050(): boolean {
        if (this.field_2510 === null) {
            return false;
        }
        return this.field_2510.method_2024() === class_170.field_2490;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
