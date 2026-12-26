import type { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { class_64 } from '../../../unidentified/class_64';
import { SoundShape } from '../audio/SoundShape';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { SequenceConstants } from './SequenceConstants';
import { SequencePlayback } from './SequencePlayback';

// Candidate method: _ie = build
// Candidate method: _jz = update

// 855 obf: bootstrap.bdp
export class AnimationWrapper {
    // 855 obf: bootstrap.bdp._bis
    private field_1960: class_64 | undefined;
    // 855 obf: bootstrap.bdp._biv
    seq: number;
    // 855 obf: bootstrap.bdp._bix
    private field_1961: {
        method_1689: () => { method_1624: () => unknown };
        method_1690: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        method_1691: () => unknown;
        method_1692: () => unknown;
        method_1693: () => number;
        method_1694: () => number;
        method_1695: () => number[][];
        method_1696: () => number[];
        method_1697: (arg0: number) => unknown;
        method_1698: () => unknown;
    } | null;
    // 855 obf: bootstrap.bdp._io
    field_1810: number;
    // 855 obf: bootstrap.bdp._hv
    field_1811: number;
    // 855 obf: bootstrap.bdp._biy
    field_1813: boolean;
    // 855 obf: bootstrap.bdp._bja
    field_1816: boolean;
    // 855 obf: bootstrap.bdp._bjc
    private field_1962: {
        method_1059: () => unknown;
        method_948: () => boolean;
        method_1058: (
            arg0: {
                method_1053: () => boolean;
                method_380: (arg0: unknown, arg1: unknown) => void;
                method_1575: () => void;
                method_1573: () => unknown;
                method_1574: (arg0: unknown) => void;
                method_1576: (arg0: unknown) => void;
                method_356: (arg0: unknown) => void;
                method_1054: () => unknown;
                method_1055: () => number;
            } | null,
            arg1: unknown,
            arg2: class_64 | undefined
        ) => void;
    } | null;
    // 855 obf: bootstrap.bdp._bje
    readonly field_1963: {
        method_1053: () => boolean;
        method_380: (arg0: unknown, arg1: unknown) => void;
        method_1575: () => void;
        method_1573: () => unknown;
        method_1574: (arg0: unknown) => void;
        method_1576: (arg0: unknown) => void;
        method_356: (arg0: unknown) => void;
        method_1054: () => unknown;
        method_1055: () => number;
    } | null;
    // 855 obf: bootstrap.bdp._bjg
    private field_1964: boolean;
    // 855 obf: bootstrap.bdp._bjh
    private field_1965: boolean;
    // 855 obf: bootstrap.bdp._bjj
    private field_1966: number;
    // 855 obf: bootstrap.bdp._bjl
    private method_1699: (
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
    // 855 obf: bootstrap.bdp._bjp
    private field_1967: { method_1700: unknown } | undefined;
    // 855 obf: bootstrap.bdp._hx
    field_1958:
        | {
              method_1701: (arg0: AnimationWrapper) => boolean;
              method_1702: (arg0: AnimationWrapper) => void;
              method_1703: (arg0: AnimationWrapper) => void;
          }
        | undefined;

    // 855 obf: bootstrap.bdp.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._iq
        field_1957?: number;
        // 855 obf: bootstrap._io
        field_1810?: number;
        // 855 obf: bootstrap._biy
        field_1813?: boolean;
        // 855 obf: bootstrap._bja
        field_1816?: boolean;
        // 855 obf: bootstrap.id
        id: number;
        // 855 obf: bootstrap._il
        field_1634: unknown;
        // 855 obf: bootstrap._hx
        field_1958?: unknown;
        // 855 obf: bootstrap._bku
        field_1930?: number;
        // 855 obf: bootstrap._is
        method_1688?: unknown;
        // 855 obf: bootstrap._mcj
        field_1959: unknown;
    }) {
        this.field_1960 = undefined;
        this.seq = -1;
        this.field_1961 = null;
        this.field_1810 = AnimationConstants.field_676;
        this.field_1811 = 0;
        this.field_1813 = false;
        this.field_1816 = false;
        this.field_1962 = null;
        this.field_1963 = null;
        this.field_1964 = false;
        this.field_1965 = false;
        this.field_1966 = -1;
        this.method_1699 = AnimationWrapper.prototype.method_1704;
        this.field_1967 = undefined;
        this.field_1958 = undefined;
        this.method_1705(arg0);
    }

    // 855 obf: bootstrap.bdp._bjq
    method_1706(): number {
        return this.seq;
    }

    // 855 obf: bootstrap.bdp._bjr
    method_1707(): unknown {
        return this.field_1961;
    }

    // 855 obf: bootstrap.bdp._bjt
    method_1708(arg0: boolean): void {
        this.field_1964 = arg0;
    }

    // 855 obf: bootstrap.bdp._bjv
    method_1709(): boolean {
        return this.field_1964;
    }

    // 855 obf: bootstrap.bdp._bjx
    method_233(): boolean {
        if (this.field_1958 !== undefined) {
            return this.field_1958.method_1701(this);
        }
        return this.method_1710();
    }

    // 855 obf: bootstrap.bdp._bjz
    method_1710(): boolean {
        return this.field_1961 !== null && this.field_1962 !== null && this.field_1963 !== null;
    }

    // 855 obf: bootstrap.bdp._bka
    method_1711(): void {
        if (this.field_1958 !== undefined) {
            this.field_1958.method_1702(this);
            this.field_1958 = undefined;
        }
    }

    // 855 obf: bootstrap.bdp._ie
    method_1712(
        arg0: {
            // 855 obf: bootstrap._enb
            method_1317: (arg0: number, arg1: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): boolean {
        if (!this.method_1710()) {
            if (this.field_1961 === null) {
                this.method_1713(arg0);
                if (this.field_1961 === null) {
                    return false;
                }
            }
            const var1 = this.field_1961.method_1689();
            if (var1 !== undefined) {
                const var2 = var1.method_1624();
                if (var2 === null) {
                    return false;
                }
                this.field_1960!.method_1653(var2);
            }
            this.method_1714(arg1, arg2, arg3, arg4, arg5);
        }
        return this.method_233();
    }

    // 855 obf: bootstrap.bdp._bkb
    method_1713(arg0: {
        // 855 obf: bootstrap._enb
        method_1317: (arg0: number, arg1: number) => unknown;
    }): void {
        this.field_1961 = arg0.method_1317(Js5ConfigGroup_.field_342.field_330, this.seq) as {
            method_1689: () => { method_1624: () => unknown };
            method_1690: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
            method_1691: () => unknown;
            method_1692: () => unknown;
            method_1693: () => number;
            method_1694: () => number;
            method_1695: () => number[][];
            method_1696: () => number[];
            method_1697: (arg0: number) => unknown;
            method_1698: () => unknown;
        } | null;
    }

    // 855 obf: bootstrap.bdp._bkd
    method_1714(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): undefined {
        if (this.field_1962 !== null && this.field_1963 !== null) {
            return;
        }
        this.field_1962 = this.field_1961!.method_1690(arg0, arg1, arg2, arg3) as {
            method_1059: () => unknown;
            method_948: () => boolean;
            method_1058: (
                arg0: {
                    method_1053: () => boolean;
                    method_380: (arg0: unknown, arg1: unknown) => void;
                    method_1575: () => void;
                    method_1573: () => unknown;
                    method_1574: (arg0: unknown) => void;
                    method_1576: (arg0: unknown) => void;
                    method_356: (arg0: unknown) => void;
                    method_1054: () => unknown;
                    method_1055: () => number;
                } | null,
                arg1: unknown,
                arg2: class_64 | undefined
            ) => void;
        } | null;
        if (this.field_1962 === null) {
            return;
        }
        if (this.field_1963 === null) {
            (this.field_1963 as
                | {
                      method_1053: () => boolean;
                      method_380: (arg0: unknown, arg1: unknown) => void;
                      method_1575: () => void;
                      method_1573: () => unknown;
                      method_1574: (arg0: unknown) => void;
                      method_1576: (arg0: unknown) => void;
                      method_356: (arg0: unknown) => void;
                      method_1054: () => unknown;
                      method_1055: () => number;
                  }
                | SequencePlayback
                | null) = (
                SequencePlayback as ((arg0: {
                    field_1809: unknown;
                    field_1810: number;
                    field_1811: number;
                    field_1812: unknown;
                    field_1813: boolean;
                    field_1814: unknown;
                    field_1815: unknown;
                    field_1816: boolean;
                }) => SequencePlayback) &
                    typeof SequencePlayback
            )({
                field_1809: this.field_1962.method_1059(),
                field_1810: this.field_1810,
                field_1811: this.field_1811,
                field_1812: arg4,
                field_1813: this.field_1813,
                field_1814: this.field_1961!.method_1691(),
                field_1815: this.field_1961!.method_1692(),
                field_1816: this.field_1816
            });
        }
    }

    // 855 obf: bootstrap.bdp._bkl
    method_1693(): number {
        if (this.field_1961 === null) {
            return -1;
        }
        return this.field_1961.method_1693();
    }

    // 855 obf: bootstrap.bdp._ic
    method_1053(): boolean {
        if (this.field_1965) {
            return true;
        }
        if (this.field_1963 === null) {
            return false;
        }
        return this.field_1963.method_1053();
    }

    // 855 obf: bootstrap.bdp._bel
    method_380(arg0: unknown, arg1: unknown): void {
        if (this.field_1963 !== null) {
            this.field_1963.method_380(arg0, arg1);
        }
    }

    // 855 obf: bootstrap.bdp._bkm
    method_1575(): void {
        this.field_1963!.method_1575();
    }

    // 855 obf: bootstrap.bdp._bkn
    method_1573(): unknown {
        return this.field_1963!.method_1573();
    }

    // 855 obf: bootstrap.bdp._bkp
    method_1574(arg0: unknown): void {
        this.field_1963!.method_1574(arg0);
    }

    // 855 obf: bootstrap.bdp._bkr
    method_948(): boolean {
        if (this.field_1962 === null) {
            return false;
        }
        return this.field_1962.method_948();
    }

    // 855 obf: bootstrap.bdp._bks
    method_1705(arg0: {
        // 855 obf: bootstrap._iq
        field_1957?: number;
        // 855 obf: bootstrap._io
        field_1810?: number;
        // 855 obf: bootstrap._biy
        field_1813?: boolean;
        // 855 obf: bootstrap._bja
        field_1816?: boolean;
        // 855 obf: bootstrap.id
        id: number;
        // 855 obf: bootstrap._il
        field_1634: unknown;
        // 855 obf: bootstrap._hx
        field_1958?: unknown;
        // 855 obf: bootstrap._bku
        field_1930?: number;
        // 855 obf: bootstrap._is
        method_1688?: unknown;
        // 855 obf: bootstrap._mcj
        field_1959: unknown;
    }): void {
        if (arg0.field_1957 === undefined) {
            arg0.field_1957 = 0;
        }
        if (arg0.field_1810 === undefined) {
            arg0.field_1810 = AnimationConstants.field_676;
        }
        if (arg0.field_1813 === undefined) {
            arg0.field_1813 = false;
        }
        if (arg0.field_1816 === undefined) {
            arg0.field_1816 = false;
        }
        if (arg0.id !== this.seq) {
            this.seq = arg0.id;
            this.method_1713(
                arg0.field_1634 as {
                    // 855 obf: bootstrap._enb
                    method_1317: (arg0: number, arg1: number) => unknown;
                }
            );
            this.field_1811 = arg0.field_1957;
            this.field_1810 = arg0.field_1810;
            this.field_1816 = arg0.field_1816;
            this.field_1813 = arg0.field_1813;
            this.method_1711();
            if (arg0.field_1958 !== undefined) {
                this.field_1958 = arg0.field_1958 as
                    | {
                          method_1701: (arg0: AnimationWrapper) => boolean;
                          method_1702: (arg0: AnimationWrapper) => void;
                          method_1703: (arg0: AnimationWrapper) => void;
                      }
                    | undefined;
                this.field_1958!.method_1703(this);
            }
        }
        let var1 = 0;
        if (arg0.field_1930 !== undefined) {
            var1 = arg0.field_1930;
        }
        this.field_1960 = new class_64(var1, undefined);
        if (arg0.method_1688 !== undefined) {
            this.method_1715(arg0.method_1688, arg0.field_1959);
        }
    }

    // 855 obf: bootstrap.bdp._bkv
    method_1716(arg0: unknown, arg1: unknown, arg2?: unknown): undefined {
        if (this.field_1962 === null) {
            return;
        }
        this.method_380(arg0, arg1);
        this.method_1711();
        if (arg2 !== undefined) {
            this.field_1958 = arg2 as
                | {
                      method_1701: (arg0: AnimationWrapper) => boolean;
                      method_1702: (arg0: AnimationWrapper) => void;
                      method_1703: (arg0: AnimationWrapper) => void;
                  }
                | undefined;
            this.field_1958!.method_1703(this);
        }
    }

    // 855 obf: bootstrap.bdp._jz
    method_356(arg0: unknown, arg1: number): undefined {
        if (this.field_1963 === null) {
            return;
        }
        if (this.field_1961!.method_1694() === SequenceConstants.field_1858) {
            if (arg1 > 0) {
                this.field_1965 = true;
                return;
            }
        }
        if (this.field_1961!.method_1694() === SequenceConstants.field_1856) {
            if (arg1 > 0) {
                this.field_1963.method_1576(arg0);
            } else {
                this.field_1963.method_1574(0);
            }
        }
        this.field_1963.method_356(arg0);
        if (!this.field_1963.method_1054()) {
            this.method_1717();
        }
    }

    // 855 obf: bootstrap.bdp._bkx
    method_1717(): void {
        const var1 = this.field_1963!.method_1055();
        if (var1 !== this.field_1966) {
            let var2 = this.field_1966;
            let var3 = false;
            while (!var3) {
                ++var2;
                if (var2 >= var1) {
                    var3 = true;
                }
                const var4 = this.field_1961!.method_1695();
                if (this.field_1961 === null || var4 === null || var2 >= var4.length || var4[var2] === undefined) {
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
                const var10 = this.field_1961.method_1696();
                const var11 = var10 === null ? 255 : var10[var2];
                const var12 = this.field_1961.method_1697(var2);
                if (this.field_1967 !== undefined) {
                    if (this.field_1967.method_1700 === undefined || (this.field_1967.method_1700 as (() => boolean) & typeof this.field_1967.method_1700)()) {
                        (
                            this.method_1699.call as ((
                                arg0: { method_1700: unknown },
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: AnimationWrapper,
                                arg7: unknown,
                                arg8: {
                                    method_1053: () => boolean;
                                    method_380: (arg0: unknown, arg1: unknown) => void;
                                    method_1575: () => void;
                                    method_1573: () => unknown;
                                    method_1574: (arg0: unknown) => void;
                                    method_1576: (arg0: unknown) => void;
                                    method_356: (arg0: unknown) => void;
                                    method_1054: () => unknown;
                                    method_1055: () => number;
                                } | null,
                                arg9: typeof var12
                            ) => void) &
                                typeof this.method_1699.call
                        )(
                            this.field_1967,
                            var6,
                            var7,
                            var11,
                            this.field_1961.method_1698() as number,
                            var8,
                            this,
                            this.field_1962,
                            this.field_1963,
                            var12
                        );
                    }
                } else {
                    (
                        this.method_1699 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: AnimationWrapper,
                            arg6: unknown,
                            arg7: {
                                method_1053: () => boolean;
                                method_380: (arg0: unknown, arg1: unknown) => void;
                                method_1575: () => void;
                                method_1573: () => unknown;
                                method_1574: (arg0: unknown) => void;
                                method_1576: (arg0: unknown) => void;
                                method_356: (arg0: unknown) => void;
                                method_1054: () => unknown;
                                method_1055: () => number;
                            } | null,
                            arg8: typeof var12
                        ) => void) &
                            typeof this.method_1699
                    )(var6, var7, var11, this.field_1961.method_1698() as number, var8, this, this.field_1962, this.field_1963, var12);
                }
            }
        }
        this.field_1966 = var1;
    }

    // 855 obf: bootstrap.bdp._bjn
    method_1704(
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
            SoundSystem.method_1685 as ((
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
            ) => ReturnType<typeof SoundSystem.method_1685>) &
                typeof SoundSystem.method_1685
        )(SoundType.field_1679, arg0, arg1, var1, SubBussType.field_1717, SoundShape.field_1700, undefined, null, 0, arg8);
    }

    // 855 obf: bootstrap.bdp._bkz
    method_1715(arg0: unknown, arg1: unknown): void {
        this.method_1699 = arg0 as (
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
        this.field_1967 = arg1 as { method_1700: unknown } | undefined;
    }

    // 855 obf: bootstrap.bdp._blb
    method_1058(arg0: AnimationBlender | null | undefined, arg1: boolean): void {
        if (!this.method_233()) {
            throw new Error('817 ');
        }
        this.field_1960!.method_1654(arg1);
        this.field_1962!.method_1058(this.field_1963, arg0, this.field_1960);
    }

    // 855 obf: bootstrap.bdp._jk
    method_1718(arg0: number): boolean {
        if (this.method_233() && !this.field_1963!.method_1054()) {
            return true;
        }
        if (arg0 > 0) {
            if (this.field_1961!.method_1694() === SequenceConstants.field_1855) {
                return false;
            }
        } else if (this.field_1961!.method_1693() === SequenceConstants.field_1859) {
            return false;
        }

        return true;
    }

    // 855 obf: bootstrap.bdp._jh
    method_1719(): boolean {
        if (this.field_1961 === null) {
            return false;
        }
        return this.field_1961.method_1693() === SequenceConstants.field_1860;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
