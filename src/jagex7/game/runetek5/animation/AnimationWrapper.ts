import type { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { class_13 } from '../../../unidentified/class_13';
import { SoundShape } from '../audio/SoundShape';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { SequenceConstants } from './SequenceConstants';
import { SequencePlayback } from './SequencePlayback';

// Candidate method: _ih = build
// Candidate method: _kc = update

// 831 obf: bootstrap.qt
export class AnimationWrapper {
    // 831 obf: bootstrap.qt._bjy
    private field_1949: class_13 | undefined;
    // 831 obf: bootstrap.qt._bjz
    seq: number;
    // 831 obf: bootstrap.qt._bka
    private field_1950: {
        method_1484: () => { method_1187: () => unknown };
        method_1485: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        method_1486: () => unknown;
        method_1487: () => unknown;
        method_1488: () => number;
        method_1489: () => number;
        method_1490: () => number[][];
        method_1491: () => number[];
        method_1492: (arg0: number) => unknown;
        method_1493: () => unknown;
    } | null;
    // 831 obf: bootstrap.qt._io
    field_1814: number;
    // 831 obf: bootstrap.qt._hw
    field_1815: number;
    // 831 obf: bootstrap.qt._bkb
    field_1817: boolean;
    // 831 obf: bootstrap.qt._bkd
    field_1820: boolean;
    // 831 obf: bootstrap.qt._bke
    private field_1951: {
        method_1089: () => unknown;
        method_651: () => boolean;
        method_1088: (
            arg0: {
                method_1083: () => boolean;
                method_154: (arg0: unknown, arg1: unknown) => void;
                method_1365: () => void;
                method_1363: () => unknown;
                method_1364: (arg0: unknown) => void;
                method_1366: (arg0: unknown) => void;
                method_1367: (arg0: unknown) => void;
                method_1084: () => unknown;
                method_1085: () => number;
            } | null,
            arg1: unknown,
            arg2: class_13 | undefined
        ) => void;
    } | null;
    // 831 obf: bootstrap.qt._bkf
    readonly field_1952: {
        method_1083: () => boolean;
        method_154: (arg0: unknown, arg1: unknown) => void;
        method_1365: () => void;
        method_1363: () => unknown;
        method_1364: (arg0: unknown) => void;
        method_1366: (arg0: unknown) => void;
        method_1367: (arg0: unknown) => void;
        method_1084: () => unknown;
        method_1085: () => number;
    } | null;
    // 831 obf: bootstrap.qt._bkh
    private field_1953: boolean;
    // 831 obf: bootstrap.qt._bki
    private field_1954: boolean;
    // 831 obf: bootstrap.qt._bkk
    private field_1955: number;
    // 831 obf: bootstrap.qt._bkm
    private method_1494: (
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
    // 831 obf: bootstrap.qt._bkq
    private field_1956: { method_1495: unknown } | undefined;
    // 831 obf: bootstrap.qt._hz
    field_1947:
        | {
              method_1496: (arg0: AnimationWrapper) => boolean;
              method_1497: (arg0: AnimationWrapper) => void;
              method_1498: (arg0: AnimationWrapper) => void;
          }
        | undefined;

    // 831 obf: bootstrap.qt.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._iq
        field_1945?: number;
        // 831 obf: bootstrap._io
        field_1814?: number;
        // 831 obf: bootstrap._bkb
        field_1817?: boolean;
        // 831 obf: bootstrap._bkd
        field_1820?: boolean;
        // 831 obf: bootstrap.id
        id: number;
        // 831 obf: bootstrap._il
        field_1946: unknown;
        // 831 obf: bootstrap._hz
        field_1947?: unknown;
        // 831 obf: bootstrap._blv
        field_1617?: number;
        // 831 obf: bootstrap._is
        method_1482?: unknown;
        // 831 obf: bootstrap._mdq
        field_1948: unknown;
    }) {
        this.field_1949 = undefined;
        this.seq = -1;
        this.field_1950 = null;
        this.field_1814 = AnimationConstants.field_953;
        this.field_1815 = 0;
        this.field_1817 = false;
        this.field_1820 = false;
        this.field_1951 = null;
        this.field_1952 = null;
        this.field_1953 = false;
        this.field_1954 = false;
        this.field_1955 = -1;
        this.method_1494 = AnimationWrapper.prototype.method_1499;
        this.field_1956 = undefined;
        this.field_1947 = undefined;
        this.method_1500(arg0);
    }

    // 831 obf: bootstrap.qt._bks
    method_1501(): number {
        return this.seq;
    }

    // 831 obf: bootstrap.qt._bku
    method_1502(): unknown {
        return this.field_1950;
    }

    // 831 obf: bootstrap.qt._bkv
    method_1503(arg0: boolean): void {
        this.field_1953 = arg0;
    }

    // 831 obf: bootstrap.qt._bkw
    method_1504(): boolean {
        return this.field_1953;
    }

    // 831 obf: bootstrap.qt._bkx
    method_815(): boolean {
        if (this.field_1947 !== undefined) {
            return this.field_1947.method_1496(this);
        }
        return this.method_1505();
    }

    // 831 obf: bootstrap.qt._bkz
    method_1505(): boolean {
        return this.field_1950 !== null && this.field_1951 !== null && this.field_1952 !== null;
    }

    // 831 obf: bootstrap.qt._bla
    method_1506(): void {
        if (this.field_1947 !== undefined) {
            this.field_1947.method_1497(this);
            this.field_1947 = undefined;
        }
    }

    // 831 obf: bootstrap.qt._ih
    method_1507(
        arg0: {
            // 831 obf: bootstrap._equ
            method_1483: (arg0: number, arg1: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): boolean {
        if (!this.method_1505()) {
            if (this.field_1950 === null) {
                this.method_1508(arg0);
                if (this.field_1950 === null) {
                    return false;
                }
            }
            const var1 = this.field_1950.method_1484();
            if (var1 !== undefined) {
                const var2 = var1.method_1187();
                if (var2 === null) {
                    return false;
                }
                this.field_1949!.method_1188(var2);
            }
            this.method_1509(arg1, arg2, arg3, arg4, arg5);
        }
        return this.method_815();
    }

    // 831 obf: bootstrap.qt._blc
    method_1508(arg0: {
        // 831 obf: bootstrap._equ
        method_1483: (arg0: number, arg1: number) => unknown;
    }): void {
        this.field_1950 = arg0.method_1483(Js5ConfigGroup_.field_1279.field_1267, this.seq) as {
            method_1484: () => { method_1187: () => unknown };
            method_1485: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
            method_1486: () => unknown;
            method_1487: () => unknown;
            method_1488: () => number;
            method_1489: () => number;
            method_1490: () => number[][];
            method_1491: () => number[];
            method_1492: (arg0: number) => unknown;
            method_1493: () => unknown;
        } | null;
    }

    // 831 obf: bootstrap.qt._bld
    method_1509(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): undefined {
        if (this.field_1951 !== null && this.field_1952 !== null) {
            return;
        }
        this.field_1951 = this.field_1950!.method_1485(arg0, arg1, arg2, arg3) as {
            method_1089: () => unknown;
            method_651: () => boolean;
            method_1088: (
                arg0: {
                    method_1083: () => boolean;
                    method_154: (arg0: unknown, arg1: unknown) => void;
                    method_1365: () => void;
                    method_1363: () => unknown;
                    method_1364: (arg0: unknown) => void;
                    method_1366: (arg0: unknown) => void;
                    method_1367: (arg0: unknown) => void;
                    method_1084: () => unknown;
                    method_1085: () => number;
                } | null,
                arg1: unknown,
                arg2: class_13 | undefined
            ) => void;
        } | null;
        if (this.field_1951 === null) {
            return;
        }
        if (this.field_1952 === null) {
            (this.field_1952 as
                | {
                      method_1083: () => boolean;
                      method_154: (arg0: unknown, arg1: unknown) => void;
                      method_1365: () => void;
                      method_1363: () => unknown;
                      method_1364: (arg0: unknown) => void;
                      method_1366: (arg0: unknown) => void;
                      method_1367: (arg0: unknown) => void;
                      method_1084: () => unknown;
                      method_1085: () => number;
                  }
                | SequencePlayback
                | null) = (
                SequencePlayback as ((arg0: {
                    field_1813: unknown;
                    field_1814: number;
                    field_1815: number;
                    field_1816: unknown;
                    field_1817: boolean;
                    field_1818: unknown;
                    field_1819: unknown;
                    field_1820: boolean;
                }) => SequencePlayback) &
                    typeof SequencePlayback
            )({
                field_1813: this.field_1951.method_1089(),
                field_1814: this.field_1814,
                field_1815: this.field_1815,
                field_1816: arg4,
                field_1817: this.field_1817,
                field_1818: this.field_1950!.method_1486(),
                field_1819: this.field_1950!.method_1487(),
                field_1820: this.field_1820
            });
        }
    }

    // 831 obf: bootstrap.qt._bll
    method_1488(): number {
        if (this.field_1950 === null) {
            return -1;
        }
        return this.field_1950.method_1488();
    }

    // 831 obf: bootstrap.qt._ie
    method_1083(): boolean {
        if (this.field_1954) {
            return true;
        }
        if (this.field_1952 === null) {
            return false;
        }
        return this.field_1952.method_1083();
    }

    // 831 obf: bootstrap.qt._bfn
    method_154(arg0: unknown, arg1: unknown): void {
        if (this.field_1952 !== null) {
            this.field_1952.method_154(arg0, arg1);
        }
    }

    // 831 obf: bootstrap.qt._blm
    method_1365(): void {
        this.field_1952!.method_1365();
    }

    // 831 obf: bootstrap.qt._bln
    method_1363(): unknown {
        return this.field_1952!.method_1363();
    }

    // 831 obf: bootstrap.qt._blp
    method_1364(arg0: unknown): void {
        this.field_1952!.method_1364(arg0);
    }

    // 831 obf: bootstrap.qt._blr
    method_651(): boolean {
        if (this.field_1951 === null) {
            return false;
        }
        return this.field_1951.method_651();
    }

    // 831 obf: bootstrap.qt._blt
    method_1500(arg0: {
        // 831 obf: bootstrap._iq
        field_1945?: number;
        // 831 obf: bootstrap._io
        field_1814?: number;
        // 831 obf: bootstrap._bkb
        field_1817?: boolean;
        // 831 obf: bootstrap._bkd
        field_1820?: boolean;
        // 831 obf: bootstrap.id
        id: number;
        // 831 obf: bootstrap._il
        field_1946: unknown;
        // 831 obf: bootstrap._hz
        field_1947?: unknown;
        // 831 obf: bootstrap._blv
        field_1617?: number;
        // 831 obf: bootstrap._is
        method_1482?: unknown;
        // 831 obf: bootstrap._mdq
        field_1948: unknown;
    }): void {
        if (arg0.field_1945 === undefined) {
            arg0.field_1945 = 0;
        }
        if (arg0.field_1814 === undefined) {
            arg0.field_1814 = AnimationConstants.field_953;
        }
        if (arg0.field_1817 === undefined) {
            arg0.field_1817 = false;
        }
        if (arg0.field_1820 === undefined) {
            arg0.field_1820 = false;
        }
        if (arg0.id !== this.seq) {
            this.seq = arg0.id;
            this.method_1508(
                arg0.field_1946 as {
                    // 831 obf: bootstrap._equ
                    method_1483: (arg0: number, arg1: number) => unknown;
                }
            );
            this.field_1815 = arg0.field_1945;
            this.field_1814 = arg0.field_1814;
            this.field_1820 = arg0.field_1820;
            this.field_1817 = arg0.field_1817;
            this.method_1506();
            if (arg0.field_1947 !== undefined) {
                this.field_1947 = arg0.field_1947 as
                    | {
                          method_1496: (arg0: AnimationWrapper) => boolean;
                          method_1497: (arg0: AnimationWrapper) => void;
                          method_1498: (arg0: AnimationWrapper) => void;
                      }
                    | undefined;
                this.field_1947!.method_1498(this);
            }
        }
        let var1 = 0;
        if (arg0.field_1617 !== undefined) {
            var1 = arg0.field_1617;
        }
        this.field_1949 = new class_13(var1, undefined);
        if (arg0.method_1482 !== undefined) {
            this.method_1510(arg0.method_1482, arg0.field_1948);
        }
    }

    // 831 obf: bootstrap.qt._blx
    method_1511(arg0: unknown, arg1: unknown, arg2?: unknown): undefined {
        if (this.field_1951 === null) {
            return;
        }
        this.method_154(arg0, arg1);
        this.method_1506();
        if (arg2 !== undefined) {
            this.field_1947 = arg2 as
                | {
                      method_1496: (arg0: AnimationWrapper) => boolean;
                      method_1497: (arg0: AnimationWrapper) => void;
                      method_1498: (arg0: AnimationWrapper) => void;
                  }
                | undefined;
            this.field_1947!.method_1498(this);
        }
    }

    // 831 obf: bootstrap.qt._kc
    method_1367(arg0: unknown, arg1: number): undefined {
        if (this.field_1952 === null) {
            return;
        }
        if (this.field_1950!.method_1489() === SequenceConstants.field_1938) {
            if (arg1 > 0) {
                this.field_1954 = true;
                return;
            }
        }
        if (this.field_1950!.method_1489() === SequenceConstants.field_1936) {
            if (arg1 > 0) {
                this.field_1952.method_1366(arg0);
            } else {
                this.field_1952.method_1364(0);
            }
        }
        this.field_1952.method_1367(arg0);
        if (!this.field_1952.method_1084()) {
            this.method_1512();
        }
    }

    // 831 obf: bootstrap.qt._blz
    method_1512(): void {
        const var1 = this.field_1952!.method_1085();
        if (var1 !== this.field_1955) {
            let var2 = this.field_1955;
            let var3 = false;
            while (!var3) {
                ++var2;
                if (var2 >= var1) {
                    var3 = true;
                }
                const var4 = this.field_1950!.method_1490();
                if (this.field_1950 === null || var4 === null || var2 >= var4.length || var4[var2] === undefined) {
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
                const var10 = this.field_1950.method_1491();
                const var11 = var10 === null ? 255 : var10[var2];
                const var12 = this.field_1950.method_1492(var2);
                if (this.field_1956 !== undefined) {
                    if (this.field_1956.method_1495 === undefined || (this.field_1956.method_1495 as (() => boolean) & typeof this.field_1956.method_1495)()) {
                        (
                            this.method_1494.call as ((
                                arg0: { method_1495: unknown },
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: AnimationWrapper,
                                arg7: unknown,
                                arg8: {
                                    method_1083: () => boolean;
                                    method_154: (arg0: unknown, arg1: unknown) => void;
                                    method_1365: () => void;
                                    method_1363: () => unknown;
                                    method_1364: (arg0: unknown) => void;
                                    method_1366: (arg0: unknown) => void;
                                    method_1367: (arg0: unknown) => void;
                                    method_1084: () => unknown;
                                    method_1085: () => number;
                                } | null,
                                arg9: typeof var12
                            ) => void) &
                                typeof this.method_1494.call
                        )(
                            this.field_1956,
                            var6,
                            var7,
                            var11,
                            this.field_1950.method_1493() as number,
                            var8,
                            this,
                            this.field_1951,
                            this.field_1952,
                            var12
                        );
                    }
                } else {
                    (
                        this.method_1494 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: AnimationWrapper,
                            arg6: unknown,
                            arg7: {
                                method_1083: () => boolean;
                                method_154: (arg0: unknown, arg1: unknown) => void;
                                method_1365: () => void;
                                method_1363: () => unknown;
                                method_1364: (arg0: unknown) => void;
                                method_1366: (arg0: unknown) => void;
                                method_1367: (arg0: unknown) => void;
                                method_1084: () => unknown;
                                method_1085: () => number;
                            } | null,
                            arg8: typeof var12
                        ) => void) &
                            typeof this.method_1494
                    )(var6, var7, var11, this.field_1950.method_1493() as number, var8, this, this.field_1951, this.field_1952, var12);
                }
            }
        }
        this.field_1955 = var1;
    }

    // 831 obf: bootstrap.qt._bko
    method_1499(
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
            SoundSystem.method_1479 as ((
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
            ) => ReturnType<typeof SoundSystem.method_1479>) &
                typeof SoundSystem.method_1479
        )(SoundType.field_1696, arg0, arg1, var1, SubBussType.field_1915, SoundShape.field_1855, undefined, null, 0, arg8);
    }

    // 831 obf: bootstrap.qt._bmb
    method_1510(arg0: unknown, arg1: unknown): void {
        this.method_1494 = arg0 as (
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
        this.field_1956 = arg1 as { method_1495: unknown } | undefined;
    }

    // 831 obf: bootstrap.qt._bmd
    method_1088(arg0: AnimationBlender | null | undefined, arg1: boolean): void {
        if (!this.method_815()) {
            throw new Error('31 ');
        }
        this.field_1949!.method_1189(arg1);
        this.field_1951!.method_1088(this.field_1952, arg0, this.field_1949);
    }

    // 831 obf: bootstrap.qt._jl
    method_1513(arg0: number): boolean {
        if (this.method_815() && !this.field_1952!.method_1084()) {
            return true;
        }
        if (arg0 > 0) {
            if (this.field_1950!.method_1489() === SequenceConstants.field_1935) {
                return false;
            }
        } else if (this.field_1950!.method_1488() === SequenceConstants.field_1939) {
            return false;
        }

        return true;
    }

    // 831 obf: bootstrap.qt._jh
    method_1514(): boolean {
        if (this.field_1950 === null) {
            return false;
        }
        return this.field_1950.method_1488() === SequenceConstants.field_1940;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
