import type { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { class_106 } from '../../../unidentified/class_106';
import { SoundShape } from '../audio/SoundShape';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { SequenceConstants } from './SequenceConstants';
import { SequencePlayback } from './SequencePlayback';

// Candidate method: _ih = build
// Candidate method: _kd = update

// 822 obf: bootstrap.bri
export class AnimationWrapper {
    // 822 obf: bootstrap.bri._bjb
    private field_1491: class_106 | undefined;
    // 822 obf: bootstrap.bri._bjc
    seq: number;
    // 822 obf: bootstrap.bri._bjd
    private field_1492: {
        method_1506: () => { method_1157: () => unknown };
        method_1507: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        method_1508: () => unknown;
        method_1509: () => unknown;
        method_1510: () => number;
        method_1511: () => number;
        method_1512: () => number[][];
        method_1513: () => number[];
        method_1514: (arg0: number) => unknown;
        method_1515: () => unknown;
    } | null;
    // 822 obf: bootstrap.bri._it
    field_1061: number;
    // 822 obf: bootstrap.bri._hv
    field_1062: number;
    // 822 obf: bootstrap.bri._bjf
    field_1064: boolean;
    // 822 obf: bootstrap.bri._bjg
    field_1067: boolean;
    // 822 obf: bootstrap.bri._bji
    private field_1493: {
        method_1204: () => unknown;
        method_739: () => boolean;
        method_1203: (
            arg0: {
                method_1044: () => boolean;
                method_33: (arg0: unknown, arg1: unknown) => void;
                method_1050: () => void;
                method_1045: () => unknown;
                method_1046: (arg0: unknown) => void;
                method_1051: (arg0: unknown) => void;
                method_1052: (arg0: unknown) => void;
                method_1047: () => unknown;
                method_1048: () => number;
            } | null,
            arg1: unknown,
            arg2: class_106 | undefined
        ) => void;
    } | null;
    // 822 obf: bootstrap.bri._bjk
    readonly field_1494: {
        method_1044: () => boolean;
        method_33: (arg0: unknown, arg1: unknown) => void;
        method_1050: () => void;
        method_1045: () => unknown;
        method_1046: (arg0: unknown) => void;
        method_1051: (arg0: unknown) => void;
        method_1052: (arg0: unknown) => void;
        method_1047: () => unknown;
        method_1048: () => number;
    } | null;
    // 822 obf: bootstrap.bri._bjm
    private field_1495: boolean;
    // 822 obf: bootstrap.bri._bjo
    private field_1496: boolean;
    // 822 obf: bootstrap.bri._bjp
    private field_1497: number;
    // 822 obf: bootstrap.bri._bjr
    private method_1516: (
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
    // 822 obf: bootstrap.bri._bju
    private field_1498: { method_1517: unknown } | undefined;
    // 822 obf: bootstrap.bri._hx
    field_1489:
        | {
              method_1518: (arg0: AnimationWrapper) => boolean;
              method_1519: (arg0: AnimationWrapper) => void;
              method_1520: (arg0: AnimationWrapper) => void;
          }
        | undefined;

    // 822 obf: bootstrap.bri.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._iv
        field_1487?: number;
        // 822 obf: bootstrap._it
        field_1061?: number;
        // 822 obf: bootstrap._bjf
        field_1064?: boolean;
        // 822 obf: bootstrap._bjg
        field_1067?: boolean;
        // 822 obf: bootstrap.id
        id: number;
        // 822 obf: bootstrap._ir
        field_1488: unknown;
        // 822 obf: bootstrap._hx
        field_1489?: unknown;
        // 822 obf: bootstrap._blc
        field_1475?: number;
        // 822 obf: bootstrap._jb
        method_1504?: unknown;
        // 822 obf: bootstrap._lxi
        field_1490: unknown;
    }) {
        this.field_1491 = undefined;
        this.seq = -1;
        this.field_1492 = null;
        this.field_1061 = AnimationConstants.field_423;
        this.field_1062 = 0;
        this.field_1064 = false;
        this.field_1067 = false;
        this.field_1493 = null;
        this.field_1494 = null;
        this.field_1495 = false;
        this.field_1496 = false;
        this.field_1497 = -1;
        this.method_1516 = AnimationWrapper.prototype.method_1521;
        this.field_1498 = undefined;
        this.field_1489 = undefined;
        this.method_1522(arg0);
    }

    // 822 obf: bootstrap.bri._bjv
    method_1523(): number {
        return this.seq;
    }

    // 822 obf: bootstrap.bri._bjx
    method_1524(): unknown {
        return this.field_1492;
    }

    // 822 obf: bootstrap.bri._bjz
    method_1525(arg0: boolean): void {
        this.field_1495 = arg0;
    }

    // 822 obf: bootstrap.bri._bkb
    method_1526(): boolean {
        return this.field_1495;
    }

    // 822 obf: bootstrap.bri._bkc
    method_570(): boolean {
        if (this.field_1489 !== undefined) {
            return this.field_1489.method_1518(this);
        }
        return this.method_1527();
    }

    // 822 obf: bootstrap.bri._bkd
    method_1527(): boolean {
        return this.field_1492 !== null && this.field_1493 !== null && this.field_1494 !== null;
    }

    // 822 obf: bootstrap.bri._bkf
    method_1528(): void {
        if (this.field_1489 !== undefined) {
            this.field_1489.method_1519(this);
            this.field_1489 = undefined;
        }
    }

    // 822 obf: bootstrap.bri._ih
    method_1529(
        arg0: {
            // 822 obf: bootstrap._eqe
            method_1505: (arg0: number, arg1: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): boolean {
        if (!this.method_1527()) {
            if (this.field_1492 === null) {
                this.method_1530(arg0);
                if (this.field_1492 === null) {
                    return false;
                }
            }
            const var1 = this.field_1492.method_1506();
            if (var1 !== undefined) {
                const var2 = var1.method_1157();
                if (var2 === null) {
                    return false;
                }
                this.field_1491!.method_1502(var2);
            }
            this.method_1531(arg1, arg2, arg3, arg4, arg5);
        }
        return this.method_570();
    }

    // 822 obf: bootstrap.bri._bkh
    method_1530(arg0: {
        // 822 obf: bootstrap._eqe
        method_1505: (arg0: number, arg1: number) => unknown;
    }): void {
        this.field_1492 = arg0.method_1505(Js5ConfigGroup_.field_626.field_614, this.seq) as {
            method_1506: () => { method_1157: () => unknown };
            method_1507: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
            method_1508: () => unknown;
            method_1509: () => unknown;
            method_1510: () => number;
            method_1511: () => number;
            method_1512: () => number[][];
            method_1513: () => number[];
            method_1514: (arg0: number) => unknown;
            method_1515: () => unknown;
        } | null;
    }

    // 822 obf: bootstrap.bri._bkj
    method_1531(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): undefined {
        if (this.field_1493 !== null && this.field_1494 !== null) {
            return;
        }
        this.field_1493 = this.field_1492!.method_1507(arg0, arg1, arg2, arg3) as {
            method_1204: () => unknown;
            method_739: () => boolean;
            method_1203: (
                arg0: {
                    method_1044: () => boolean;
                    method_33: (arg0: unknown, arg1: unknown) => void;
                    method_1050: () => void;
                    method_1045: () => unknown;
                    method_1046: (arg0: unknown) => void;
                    method_1051: (arg0: unknown) => void;
                    method_1052: (arg0: unknown) => void;
                    method_1047: () => unknown;
                    method_1048: () => number;
                } | null,
                arg1: unknown,
                arg2: class_106 | undefined
            ) => void;
        } | null;
        if (this.field_1493 === null) {
            return;
        }
        if (this.field_1494 === null) {
            (this.field_1494 as
                | {
                      method_1044: () => boolean;
                      method_33: (arg0: unknown, arg1: unknown) => void;
                      method_1050: () => void;
                      method_1045: () => unknown;
                      method_1046: (arg0: unknown) => void;
                      method_1051: (arg0: unknown) => void;
                      method_1052: (arg0: unknown) => void;
                      method_1047: () => unknown;
                      method_1048: () => number;
                  }
                | SequencePlayback
                | null) = (
                SequencePlayback as ((arg0: {
                    field_1060: unknown;
                    field_1061: number;
                    field_1062: number;
                    field_1063: unknown;
                    field_1064: boolean;
                    field_1065: unknown;
                    field_1066: unknown;
                    field_1067: boolean;
                }) => SequencePlayback) &
                    typeof SequencePlayback
            )({
                field_1060: this.field_1493.method_1204(),
                field_1061: this.field_1061,
                field_1062: this.field_1062,
                field_1063: arg4,
                field_1064: this.field_1064,
                field_1065: this.field_1492!.method_1508(),
                field_1066: this.field_1492!.method_1509(),
                field_1067: this.field_1067
            });
        }
    }

    // 822 obf: bootstrap.bri._bkp
    method_1510(): number {
        if (this.field_1492 === null) {
            return -1;
        }
        return this.field_1492.method_1510();
    }

    // 822 obf: bootstrap.bri._ic
    method_1044(): boolean {
        if (this.field_1496) {
            return true;
        }
        if (this.field_1494 === null) {
            return false;
        }
        return this.field_1494.method_1044();
    }

    // 822 obf: bootstrap.bri._bkr
    method_33(arg0: unknown, arg1: unknown): void {
        if (this.field_1494 !== null) {
            this.field_1494.method_33(arg0, arg1);
        }
    }

    // 822 obf: bootstrap.bri._bks
    method_1050(): void {
        this.field_1494!.method_1050();
    }

    // 822 obf: bootstrap.bri._bku
    method_1045(): unknown {
        return this.field_1494!.method_1045();
    }

    // 822 obf: bootstrap.bri._bkw
    method_1046(arg0: unknown): void {
        this.field_1494!.method_1046(arg0);
    }

    // 822 obf: bootstrap.bri._bky
    method_739(): boolean {
        if (this.field_1493 === null) {
            return false;
        }
        return this.field_1493.method_739();
    }

    // 822 obf: bootstrap.bri._bla
    method_1522(arg0: {
        // 822 obf: bootstrap._iv
        field_1487?: number;
        // 822 obf: bootstrap._it
        field_1061?: number;
        // 822 obf: bootstrap._bjf
        field_1064?: boolean;
        // 822 obf: bootstrap._bjg
        field_1067?: boolean;
        // 822 obf: bootstrap.id
        id: number;
        // 822 obf: bootstrap._ir
        field_1488: unknown;
        // 822 obf: bootstrap._hx
        field_1489?: unknown;
        // 822 obf: bootstrap._blc
        field_1475?: number;
        // 822 obf: bootstrap._jb
        method_1504?: unknown;
        // 822 obf: bootstrap._lxi
        field_1490: unknown;
    }): void {
        if (arg0.field_1487 === undefined) {
            arg0.field_1487 = 0;
        }
        if (arg0.field_1061 === undefined) {
            arg0.field_1061 = AnimationConstants.field_423;
        }
        if (arg0.field_1064 === undefined) {
            arg0.field_1064 = false;
        }
        if (arg0.field_1067 === undefined) {
            arg0.field_1067 = false;
        }
        if (arg0.id !== this.seq) {
            this.seq = arg0.id;
            this.method_1530(
                arg0.field_1488 as {
                    // 822 obf: bootstrap._eqe
                    method_1505: (arg0: number, arg1: number) => unknown;
                }
            );
            this.field_1062 = arg0.field_1487;
            this.field_1061 = arg0.field_1061;
            this.field_1067 = arg0.field_1067;
            this.field_1064 = arg0.field_1064;
            this.method_1528();
            if (arg0.field_1489 !== undefined) {
                this.field_1489 = arg0.field_1489 as
                    | {
                          method_1518: (arg0: AnimationWrapper) => boolean;
                          method_1519: (arg0: AnimationWrapper) => void;
                          method_1520: (arg0: AnimationWrapper) => void;
                      }
                    | undefined;
                this.field_1489!.method_1520(this);
            }
        }
        let var1 = 0;
        if (arg0.field_1475 !== undefined) {
            var1 = arg0.field_1475;
        }
        this.field_1491 = new class_106(var1, undefined);
        if (arg0.method_1504 !== undefined) {
            this.method_1532(arg0.method_1504, arg0.field_1490);
        }
    }

    // 822 obf: bootstrap.bri._ble
    method_1533(arg0: unknown, arg1: unknown, arg2?: unknown): undefined {
        if (this.field_1493 === null) {
            return;
        }
        this.method_33(arg0, arg1);
        this.method_1528();
        if (arg2 !== undefined) {
            this.field_1489 = arg2 as
                | {
                      method_1518: (arg0: AnimationWrapper) => boolean;
                      method_1519: (arg0: AnimationWrapper) => void;
                      method_1520: (arg0: AnimationWrapper) => void;
                  }
                | undefined;
            this.field_1489!.method_1520(this);
        }
    }

    // 822 obf: bootstrap.bri._kd
    method_1052(arg0: unknown, arg1: number): undefined {
        if (this.field_1494 === null) {
            return;
        }
        if (this.field_1492!.method_1511() === SequenceConstants.field_1480) {
            if (arg1 > 0) {
                this.field_1496 = true;
                return;
            }
        }
        if (this.field_1492!.method_1511() === SequenceConstants.field_1478) {
            if (arg1 > 0) {
                this.field_1494.method_1051(arg0);
            } else {
                this.field_1494.method_1046(0);
            }
        }
        this.field_1494.method_1052(arg0);
        if (!this.field_1494.method_1047()) {
            this.method_1534();
        }
    }

    // 822 obf: bootstrap.bri._blf
    method_1534(): void {
        const var1 = this.field_1494!.method_1048();
        if (var1 !== this.field_1497) {
            let var2 = this.field_1497;
            let var3 = false;
            while (!var3) {
                ++var2;
                if (var2 >= var1) {
                    var3 = true;
                }
                const var4 = this.field_1492!.method_1512();
                if (this.field_1492 === null || var4 === null || var2 >= var4.length || var4[var2] === undefined) {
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
                const var10 = this.field_1492.method_1513();
                const var11 = var10 === null ? 255 : var10[var2];
                const var12 = this.field_1492.method_1514(var2);
                if (this.field_1498 !== undefined) {
                    if (this.field_1498.method_1517 === undefined || (this.field_1498.method_1517 as (() => boolean) & typeof this.field_1498.method_1517)()) {
                        (
                            this.method_1516.call as ((
                                arg0: { method_1517: unknown },
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: AnimationWrapper,
                                arg7: unknown,
                                arg8: {
                                    method_1044: () => boolean;
                                    method_33: (arg0: unknown, arg1: unknown) => void;
                                    method_1050: () => void;
                                    method_1045: () => unknown;
                                    method_1046: (arg0: unknown) => void;
                                    method_1051: (arg0: unknown) => void;
                                    method_1052: (arg0: unknown) => void;
                                    method_1047: () => unknown;
                                    method_1048: () => number;
                                } | null,
                                arg9: typeof var12
                            ) => void) &
                                typeof this.method_1516.call
                        )(
                            this.field_1498,
                            var6,
                            var7,
                            var11,
                            this.field_1492.method_1515() as number,
                            var8,
                            this,
                            this.field_1493,
                            this.field_1494,
                            var12
                        );
                    }
                } else {
                    (
                        this.method_1516 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: AnimationWrapper,
                            arg6: unknown,
                            arg7: {
                                method_1044: () => boolean;
                                method_33: (arg0: unknown, arg1: unknown) => void;
                                method_1050: () => void;
                                method_1045: () => unknown;
                                method_1046: (arg0: unknown) => void;
                                method_1051: (arg0: unknown) => void;
                                method_1052: (arg0: unknown) => void;
                                method_1047: () => unknown;
                                method_1048: () => number;
                            } | null,
                            arg8: typeof var12
                        ) => void) &
                            typeof this.method_1516
                    )(var6, var7, var11, this.field_1492.method_1515() as number, var8, this, this.field_1493, this.field_1494, var12);
                }
            }
        }
        this.field_1497 = var1;
    }

    // 822 obf: bootstrap.bri._bjt
    method_1521(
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
            SoundSystem.method_1499 as ((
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
            ) => ReturnType<typeof SoundSystem.method_1499>) &
                typeof SoundSystem.method_1499
        )(SoundType.field_1451, arg0, arg1, var1, SubBussType.field_1444, SoundShape.field_1431, undefined, null, 0, arg8);
    }

    // 822 obf: bootstrap.bri._blg
    method_1532(arg0: unknown, arg1: unknown): void {
        this.method_1516 = arg0 as (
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
        this.field_1498 = arg1 as { method_1517: unknown } | undefined;
    }

    // 822 obf: bootstrap.bri._bli
    method_1203(arg0: AnimationBlender | null | undefined, arg1: boolean): void {
        if (!this.method_570()) {
            throw new Error('768 ');
        }
        this.field_1491!.method_1503(arg1);
        this.field_1493!.method_1203(this.field_1494, arg0, this.field_1491);
    }

    // 822 obf: bootstrap.bri._jp
    method_1535(arg0: number): boolean {
        if (!this.method_570() || this.field_1494!.method_1047()) {
            return true;
        }
        if (arg0 > 0) {
            if (this.field_1492!.method_1511() === SequenceConstants.field_1477) {
                return false;
            }
        } else if (this.field_1492!.method_1510() === SequenceConstants.field_1481) {
            return false;
        }

        return true;
    }

    // 822 obf: bootstrap.bri._jo
    method_1536(): boolean {
        if (this.field_1492 === null) {
            return false;
        }
        return this.field_1492.method_1510() === SequenceConstants.field_1482;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
