import type { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { class_2 } from '../../../unidentified/class_2';
import { SoundShape } from '../audio/SoundShape';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { SequenceConstants } from './SequenceConstants';
import { SequencePlayback } from './SequencePlayback';

// Candidate method: _is = build
// Candidate method: _kf = update

// 854 obf: bootstrap.bbk
export class AnimationWrapper {
    // 854 obf: bootstrap.bbk._bjc
    private field_1665: class_2 | undefined;
    // 854 obf: bootstrap.bbk._bjd
    seq: number;
    // 854 obf: bootstrap.bbk._bje
    private field_1666: {
        method_1593: () => { method_1584: () => unknown };
        method_1594: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        method_1595: () => unknown;
        method_1596: () => unknown;
        method_1597: () => number;
        method_1598: () => number;
        method_1599: () => number[][];
        method_1600: () => number[];
        method_1601: (arg0: number) => unknown;
        method_1602: () => unknown;
    } | null;
    // 854 obf: bootstrap.bbk._ja
    field_1654: number;
    // 854 obf: bootstrap.bbk._ia
    field_1655: number;
    // 854 obf: bootstrap.bbk._bjg
    field_1657: boolean;
    // 854 obf: bootstrap.bbk._bjh
    field_1660: boolean;
    // 854 obf: bootstrap.bbk._bji
    private field_1667: {
        method_795: () => unknown;
        method_729: () => boolean;
        method_794: (
            arg0: {
                method_789: () => boolean;
                method_64: (arg0: unknown, arg1: unknown) => void;
                method_1590: () => void;
                method_1588: () => unknown;
                method_1589: (arg0: unknown) => void;
                method_1591: (arg0: unknown) => void;
                method_87: (arg0: unknown) => void;
                method_790: () => unknown;
                method_791: () => number;
            } | null,
            arg1: unknown,
            arg2: class_2 | undefined
        ) => void;
    } | null;
    // 854 obf: bootstrap.bbk._bjj
    readonly field_1668: {
        method_789: () => boolean;
        method_64: (arg0: unknown, arg1: unknown) => void;
        method_1590: () => void;
        method_1588: () => unknown;
        method_1589: (arg0: unknown) => void;
        method_1591: (arg0: unknown) => void;
        method_87: (arg0: unknown) => void;
        method_790: () => unknown;
        method_791: () => number;
    } | null;
    // 854 obf: bootstrap.bbk._bjk
    private field_1669: boolean;
    // 854 obf: bootstrap.bbk._bjl
    private field_1670: boolean;
    // 854 obf: bootstrap.bbk._bjn
    private field_1671: number;
    // 854 obf: bootstrap.bbk._bjo
    private method_1603: (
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
    // 854 obf: bootstrap.bbk._bjr
    private field_1672: { method_1604: unknown } | undefined;
    // 854 obf: bootstrap.bbk._ie
    field_1663:
        | {
              method_1605: (arg0: AnimationWrapper) => boolean;
              method_1606: (arg0: AnimationWrapper) => void;
              method_1607: (arg0: AnimationWrapper) => void;
          }
        | undefined;

    // 854 obf: bootstrap.bbk.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._jc
        field_1661?: number;
        // 854 obf: bootstrap._ja
        field_1654?: number;
        // 854 obf: bootstrap._bjg
        field_1657?: boolean;
        // 854 obf: bootstrap._bjh
        field_1660?: boolean;
        // 854 obf: bootstrap.id
        id: number;
        // 854 obf: bootstrap._iv
        field_1662: unknown;
        // 854 obf: bootstrap._ie
        field_1663?: unknown;
        // 854 obf: bootstrap._bkz
        field_1651?: number;
        // 854 obf: bootstrap._jd
        method_1592?: unknown;
        // 854 obf: bootstrap._mck
        field_1664: unknown;
    }) {
        this.field_1665 = undefined;
        this.seq = -1;
        this.field_1666 = null;
        this.field_1654 = AnimationConstants.field_353;
        this.field_1655 = 0;
        this.field_1657 = false;
        this.field_1660 = false;
        this.field_1667 = null;
        this.field_1668 = null;
        this.field_1669 = false;
        this.field_1670 = false;
        this.field_1671 = -1;
        this.method_1603 = AnimationWrapper.prototype.method_1608;
        this.field_1672 = undefined;
        this.field_1663 = undefined;
        this.method_1609(arg0);
    }

    // 854 obf: bootstrap.bbk._bjt
    method_1610(): number {
        return this.seq;
    }

    // 854 obf: bootstrap.bbk._bjv
    method_1611(): unknown {
        return this.field_1666;
    }

    // 854 obf: bootstrap.bbk._bjx
    method_1612(arg0: boolean): void {
        this.field_1669 = arg0;
    }

    // 854 obf: bootstrap.bbk._bjz
    method_1613(): boolean {
        return this.field_1669;
    }

    // 854 obf: bootstrap.bbk._bkb
    method_587(): boolean {
        if (this.field_1663 !== undefined) {
            return this.field_1663.method_1605(this);
        }
        return this.method_1614();
    }

    // 854 obf: bootstrap.bbk._bkc
    method_1614(): boolean {
        return this.field_1666 !== null && this.field_1667 !== null && this.field_1668 !== null;
    }

    // 854 obf: bootstrap.bbk._bke
    method_1615(): void {
        if (this.field_1663 !== undefined) {
            this.field_1663.method_1606(this);
            this.field_1663 = undefined;
        }
    }

    // 854 obf: bootstrap.bbk._is
    method_1616(
        arg0: {
            // 854 obf: bootstrap._eog
            method_1522: (arg0: number, arg1: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): boolean {
        if (!this.method_1614()) {
            if (this.field_1666 === null) {
                this.method_1617(arg0);
                if (this.field_1666 === null) {
                    return false;
                }
            }
            const var1 = this.field_1666.method_1593();
            if (var1 !== undefined) {
                const var2 = var1.method_1584();
                if (var2 === null) {
                    return false;
                }
                this.field_1665!.method_1585(var2);
            }
            this.method_1618(arg1, arg2, arg3, arg4, arg5);
        }
        return this.method_587();
    }

    // 854 obf: bootstrap.bbk._bkg
    method_1617(arg0: {
        // 854 obf: bootstrap._eog
        method_1522: (arg0: number, arg1: number) => unknown;
    }): void {
        this.field_1666 = arg0.method_1522(Js5ConfigGroup_.field_599.field_587, this.seq) as {
            method_1593: () => { method_1584: () => unknown };
            method_1594: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
            method_1595: () => unknown;
            method_1596: () => unknown;
            method_1597: () => number;
            method_1598: () => number;
            method_1599: () => number[][];
            method_1600: () => number[];
            method_1601: (arg0: number) => unknown;
            method_1602: () => unknown;
        } | null;
    }

    // 854 obf: bootstrap.bbk._bkh
    method_1618(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): undefined {
        if (this.field_1667 !== null && this.field_1668 !== null) {
            return;
        }
        this.field_1667 = this.field_1666!.method_1594(arg0, arg1, arg2, arg3) as {
            method_795: () => unknown;
            method_729: () => boolean;
            method_794: (
                arg0: {
                    method_789: () => boolean;
                    method_64: (arg0: unknown, arg1: unknown) => void;
                    method_1590: () => void;
                    method_1588: () => unknown;
                    method_1589: (arg0: unknown) => void;
                    method_1591: (arg0: unknown) => void;
                    method_87: (arg0: unknown) => void;
                    method_790: () => unknown;
                    method_791: () => number;
                } | null,
                arg1: unknown,
                arg2: class_2 | undefined
            ) => void;
        } | null;
        if (this.field_1667 === null) {
            return;
        }
        if (this.field_1668 === null) {
            (this.field_1668 as
                | {
                      method_789: () => boolean;
                      method_64: (arg0: unknown, arg1: unknown) => void;
                      method_1590: () => void;
                      method_1588: () => unknown;
                      method_1589: (arg0: unknown) => void;
                      method_1591: (arg0: unknown) => void;
                      method_87: (arg0: unknown) => void;
                      method_790: () => unknown;
                      method_791: () => number;
                  }
                | SequencePlayback
                | null) = (
                SequencePlayback as ((arg0: {
                    field_1653: unknown;
                    field_1654: number;
                    field_1655: number;
                    field_1656: unknown;
                    field_1657: boolean;
                    field_1658: unknown;
                    field_1659: unknown;
                    field_1660: boolean;
                }) => SequencePlayback) &
                    typeof SequencePlayback
            )({
                field_1653: this.field_1667.method_795(),
                field_1654: this.field_1654,
                field_1655: this.field_1655,
                field_1656: arg4,
                field_1657: this.field_1657,
                field_1658: this.field_1666!.method_1595(),
                field_1659: this.field_1666!.method_1596(),
                field_1660: this.field_1660
            });
        }
    }

    // 854 obf: bootstrap.bbk._bkp
    method_1597(): number {
        if (this.field_1666 === null) {
            return -1;
        }
        return this.field_1666.method_1597();
    }

    // 854 obf: bootstrap.bbk._ir
    method_789(): boolean {
        if (this.field_1670) {
            return true;
        }
        if (this.field_1668 === null) {
            return false;
        }
        return this.field_1668.method_789();
    }

    // 854 obf: bootstrap.bbk._beq
    method_64(arg0: unknown, arg1: unknown): void {
        if (this.field_1668 !== null) {
            this.field_1668.method_64(arg0, arg1);
        }
    }

    // 854 obf: bootstrap.bbk._bkr
    method_1590(): void {
        this.field_1668!.method_1590();
    }

    // 854 obf: bootstrap.bbk._bkt
    method_1588(): unknown {
        return this.field_1668!.method_1588();
    }

    // 854 obf: bootstrap.bbk._bkv
    method_1589(arg0: unknown): void {
        this.field_1668!.method_1589(arg0);
    }

    // 854 obf: bootstrap.bbk._bkw
    method_729(): boolean {
        if (this.field_1667 === null) {
            return false;
        }
        return this.field_1667.method_729();
    }

    // 854 obf: bootstrap.bbk._bkx
    method_1609(arg0: {
        // 854 obf: bootstrap._jc
        field_1661?: number;
        // 854 obf: bootstrap._ja
        field_1654?: number;
        // 854 obf: bootstrap._bjg
        field_1657?: boolean;
        // 854 obf: bootstrap._bjh
        field_1660?: boolean;
        // 854 obf: bootstrap.id
        id: number;
        // 854 obf: bootstrap._iv
        field_1662: unknown;
        // 854 obf: bootstrap._ie
        field_1663?: unknown;
        // 854 obf: bootstrap._bkz
        field_1651?: number;
        // 854 obf: bootstrap._jd
        method_1592?: unknown;
        // 854 obf: bootstrap._mck
        field_1664: unknown;
    }): void {
        if (arg0.field_1661 === undefined) {
            arg0.field_1661 = 0;
        }
        if (arg0.field_1654 === undefined) {
            arg0.field_1654 = AnimationConstants.field_353;
        }
        if (arg0.field_1657 === undefined) {
            arg0.field_1657 = false;
        }
        if (arg0.field_1660 === undefined) {
            arg0.field_1660 = false;
        }
        if (arg0.id !== this.seq) {
            this.seq = arg0.id;
            this.method_1617(
                arg0.field_1662 as {
                    // 854 obf: bootstrap._eog
                    method_1522: (arg0: number, arg1: number) => unknown;
                }
            );
            this.field_1655 = arg0.field_1661;
            this.field_1654 = arg0.field_1654;
            this.field_1660 = arg0.field_1660;
            this.field_1657 = arg0.field_1657;
            this.method_1615();
            if (arg0.field_1663 !== undefined) {
                this.field_1663 = arg0.field_1663 as
                    | {
                          method_1605: (arg0: AnimationWrapper) => boolean;
                          method_1606: (arg0: AnimationWrapper) => void;
                          method_1607: (arg0: AnimationWrapper) => void;
                      }
                    | undefined;
                this.field_1663!.method_1607(this);
            }
        }
        let var1 = 0;
        if (arg0.field_1651 !== undefined) {
            var1 = arg0.field_1651;
        }
        this.field_1665 = new class_2(var1, undefined);
        if (arg0.method_1592 !== undefined) {
            this.method_1619(arg0.method_1592, arg0.field_1664);
        }
    }

    // 854 obf: bootstrap.bbk._blb
    method_1620(arg0: unknown, arg1: unknown, arg2?: unknown): undefined {
        if (this.field_1667 === null) {
            return;
        }
        this.method_64(arg0, arg1);
        this.method_1615();
        if (arg2 !== undefined) {
            this.field_1663 = arg2 as
                | {
                      method_1605: (arg0: AnimationWrapper) => boolean;
                      method_1606: (arg0: AnimationWrapper) => void;
                      method_1607: (arg0: AnimationWrapper) => void;
                  }
                | undefined;
            this.field_1663!.method_1607(this);
        }
    }

    // 854 obf: bootstrap.bbk._kf
    method_87(arg0: unknown, arg1: number): undefined {
        if (this.field_1668 === null) {
            return;
        }
        if (this.field_1666!.method_1598() === SequenceConstants.field_1635) {
            if (arg1 > 0) {
                this.field_1670 = true;
                return;
            }
        }
        if (this.field_1666!.method_1598() === SequenceConstants.field_1633) {
            if (arg1 > 0) {
                this.field_1668.method_1591(arg0);
            } else {
                this.field_1668.method_1589(0);
            }
        }
        this.field_1668.method_87(arg0);
        if (!this.field_1668.method_790()) {
            this.method_1621();
        }
    }

    // 854 obf: bootstrap.bbk._bld
    method_1621(): void {
        const var1 = this.field_1668!.method_791();
        if (var1 !== this.field_1671) {
            let var2 = this.field_1671;
            let var3 = false;
            while (!var3) {
                ++var2;
                if (var2 >= var1) {
                    var3 = true;
                }
                const var4 = this.field_1666!.method_1599();
                if (this.field_1666 === null || var4 === null || var2 >= var4.length || var4[var2] === undefined) {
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
                const var10 = this.field_1666.method_1600();
                const var11 = var10 === null ? 255 : var10[var2];
                const var12 = this.field_1666.method_1601(var2);
                if (this.field_1672 !== undefined) {
                    if (this.field_1672.method_1604 === undefined || (this.field_1672.method_1604 as (() => boolean) & typeof this.field_1672.method_1604)()) {
                        (
                            this.method_1603.call as ((
                                arg0: { method_1604: unknown },
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: AnimationWrapper,
                                arg7: unknown,
                                arg8: {
                                    method_789: () => boolean;
                                    method_64: (arg0: unknown, arg1: unknown) => void;
                                    method_1590: () => void;
                                    method_1588: () => unknown;
                                    method_1589: (arg0: unknown) => void;
                                    method_1591: (arg0: unknown) => void;
                                    method_87: (arg0: unknown) => void;
                                    method_790: () => unknown;
                                    method_791: () => number;
                                } | null,
                                arg9: typeof var12
                            ) => void) &
                                typeof this.method_1603.call
                        )(
                            this.field_1672,
                            var6,
                            var7,
                            var11,
                            this.field_1666.method_1602() as number,
                            var8,
                            this,
                            this.field_1667,
                            this.field_1668,
                            var12
                        );
                    }
                } else {
                    (
                        this.method_1603 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: AnimationWrapper,
                            arg6: unknown,
                            arg7: {
                                method_789: () => boolean;
                                method_64: (arg0: unknown, arg1: unknown) => void;
                                method_1590: () => void;
                                method_1588: () => unknown;
                                method_1589: (arg0: unknown) => void;
                                method_1591: (arg0: unknown) => void;
                                method_87: (arg0: unknown) => void;
                                method_790: () => unknown;
                                method_791: () => number;
                            } | null,
                            arg8: typeof var12
                        ) => void) &
                            typeof this.method_1603
                    )(var6, var7, var11, this.field_1666.method_1602() as number, var8, this, this.field_1667, this.field_1668, var12);
                }
            }
        }
        this.field_1671 = var1;
    }

    // 854 obf: bootstrap.bbk._bjq
    method_1608(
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
            SoundSystem.method_1439 as ((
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
            ) => ReturnType<typeof SoundSystem.method_1439>) &
                typeof SoundSystem.method_1439
        )(SoundType.field_1453, arg0, arg1, var1, SubBussType.field_1139, SoundShape.field_1444, undefined, null, 0, arg8);
    }

    // 854 obf: bootstrap.bbk._ble
    method_1619(arg0: unknown, arg1: unknown): void {
        this.method_1603 = arg0 as (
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
        this.field_1672 = arg1 as { method_1604: unknown } | undefined;
    }

    // 854 obf: bootstrap.bbk._blf
    method_794(arg0: AnimationBlender | null | undefined, arg1: boolean): void {
        if (!this.method_587()) {
            throw new Error('1026 ');
        }
        this.field_1665!.method_1586(arg1);
        this.field_1667!.method_794(this.field_1668, arg0, this.field_1665);
    }

    // 854 obf: bootstrap.bbk._jq
    method_1622(arg0: number): boolean {
        if (this.method_587() && !this.field_1668!.method_790()) {
            return true;
        }
        if (arg0 > 0) {
            if (this.field_1666!.method_1598() === SequenceConstants.field_1632) {
                return false;
            }
        } else if (this.field_1666!.method_1597() === SequenceConstants.field_1636) {
            return false;
        }

        return true;
    }

    // 854 obf: bootstrap.bbk._jp
    method_1623(): boolean {
        if (this.field_1666 === null) {
            return false;
        }
        return this.field_1666.method_1597() === SequenceConstants.field_1637;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
