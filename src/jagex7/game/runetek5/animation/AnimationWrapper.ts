import type { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { class_186 } from '../../../unidentified/class_186';
import { SoundShape } from '../audio/SoundShape';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { SequenceConstants } from './SequenceConstants';
import { SequencePlayback } from './SequencePlayback';

// Candidate method: _ic = build
// Candidate method: _jw = update

// 789 obf: bootstrap.vx
export class AnimationWrapper {
    // 789 obf: bootstrap.vx._bil
    private field_1547: class_186 | undefined;
    // 789 obf: bootstrap.vx._bim
    seq: number;
    // 789 obf: bootstrap.vx._bip
    private field_1548: {
        method_1514: () => { method_441: () => unknown };
        method_1515: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        method_1516: () => unknown;
        method_1517: () => unknown;
        method_1518: () => number;
        method_1519: () => number;
        method_1520: () => number[][];
        method_1521: () => number[];
        method_1522: (arg0: number) => unknown;
        method_1523: () => unknown;
    } | null;
    // 789 obf: bootstrap.vx._ik
    field_1527: number;
    // 789 obf: bootstrap.vx._hs
    field_1528: number;
    // 789 obf: bootstrap.vx._bir
    field_1530: boolean;
    // 789 obf: bootstrap.vx._biv
    field_1533: boolean;
    // 789 obf: bootstrap.vx._bix
    private field_1549: {
        method_1255: () => unknown;
        method_977: () => boolean;
        method_1254: (
            arg0: {
                method_1237: () => boolean;
                method_444: (arg0: unknown, arg1: unknown) => void;
                method_1510: () => void;
                method_1508: () => unknown;
                method_1509: (arg0: unknown) => void;
                method_1511: (arg0: unknown) => void;
                method_1512: (arg0: unknown) => void;
                method_1250: () => unknown;
                method_1251: () => number;
            } | null,
            arg1: unknown,
            arg2: class_186 | undefined
        ) => void;
    } | null;
    // 789 obf: bootstrap.vx._biy
    readonly field_1550: {
        method_1237: () => boolean;
        method_444: (arg0: unknown, arg1: unknown) => void;
        method_1510: () => void;
        method_1508: () => unknown;
        method_1509: (arg0: unknown) => void;
        method_1511: (arg0: unknown) => void;
        method_1512: (arg0: unknown) => void;
        method_1250: () => unknown;
        method_1251: () => number;
    } | null;
    // 789 obf: bootstrap.vx._biz
    private field_1551: boolean;
    // 789 obf: bootstrap.vx._bjb
    private field_1552: boolean;
    // 789 obf: bootstrap.vx._bjd
    private field_1553: number;
    // 789 obf: bootstrap.vx._bjf
    private method_1524: (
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
    // 789 obf: bootstrap.vx._bjh
    private field_1554: { method_1525: unknown } | undefined;
    // 789 obf: bootstrap.vx._hw
    field_1545:
        | {
              method_1526: (arg0: AnimationWrapper) => boolean;
              method_1527: (arg0: AnimationWrapper) => void;
              method_1528: (arg0: AnimationWrapper) => void;
          }
        | undefined;

    // 789 obf: bootstrap.vx.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._il
        field_1544?: number;
        // 789 obf: bootstrap._ik
        field_1527?: number;
        // 789 obf: bootstrap._bir
        field_1530?: boolean;
        // 789 obf: bootstrap._biv
        field_1533?: boolean;
        // 789 obf: bootstrap.id
        id: number;
        // 789 obf: bootstrap._ih
        field_1523: unknown;
        // 789 obf: bootstrap._hw
        field_1545?: unknown;
        // 789 obf: bootstrap._bkr
        field_589?: number;
        // 789 obf: bootstrap._io
        method_1513?: unknown;
        // 789 obf: bootstrap._lsf
        field_1546: unknown;
    }) {
        this.field_1547 = undefined;
        this.seq = -1;
        this.field_1548 = null;
        this.field_1527 = AnimationConstants.field_644;
        this.field_1528 = 0;
        this.field_1530 = false;
        this.field_1533 = false;
        this.field_1549 = null;
        this.field_1550 = null;
        this.field_1551 = false;
        this.field_1552 = false;
        this.field_1553 = -1;
        this.method_1524 = AnimationWrapper.prototype.method_1529;
        this.field_1554 = undefined;
        this.field_1545 = undefined;
        this.method_1530(arg0);
    }

    // 789 obf: bootstrap.vx._bjj
    method_1531(): number {
        return this.seq;
    }

    // 789 obf: bootstrap.vx._bjl
    method_1532(): unknown {
        return this.field_1548;
    }

    // 789 obf: bootstrap.vx._bjn
    method_1533(arg0: boolean): void {
        this.field_1551 = arg0;
    }

    // 789 obf: bootstrap.vx._bjp
    method_1534(): boolean {
        return this.field_1551;
    }

    // 789 obf: bootstrap.vx._bjq
    method_856(): boolean {
        if (this.field_1545 !== undefined) {
            return this.field_1545.method_1526(this);
        }
        return this.method_1535();
    }

    // 789 obf: bootstrap.vx._bjs
    method_1535(): boolean {
        return this.field_1548 !== null && this.field_1549 !== null && this.field_1550 !== null;
    }

    // 789 obf: bootstrap.vx._bju
    method_1536(): void {
        if (this.field_1545 !== undefined) {
            this.field_1545.method_1527(this);
            this.field_1545 = undefined;
        }
    }

    // 789 obf: bootstrap.vx._ic
    method_1537(
        arg0: {
            // 789 obf: bootstrap._enp
            method_1493: (arg0: number, arg1: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): boolean {
        if (!this.method_1535()) {
            if (this.field_1548 === null) {
                this.method_1538(arg0);
                if (this.field_1548 === null) {
                    return false;
                }
            }
            const var1 = this.field_1548.method_1514();
            if (var1 !== undefined) {
                const var2 = var1.method_441();
                if (var2 === null) {
                    return false;
                }
                this.field_1547!.method_442(var2);
            }
            this.method_1539(arg1, arg2, arg3, arg4, arg5);
        }
        return this.method_856();
    }

    // 789 obf: bootstrap.vx._bjw
    method_1538(arg0: {
        // 789 obf: bootstrap._enp
        method_1493: (arg0: number, arg1: number) => unknown;
    }): void {
        this.field_1548 = arg0.method_1493(Js5ConfigGroup_.field_492.field_480, this.seq) as {
            method_1514: () => { method_441: () => unknown };
            method_1515: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
            method_1516: () => unknown;
            method_1517: () => unknown;
            method_1518: () => number;
            method_1519: () => number;
            method_1520: () => number[][];
            method_1521: () => number[];
            method_1522: (arg0: number) => unknown;
            method_1523: () => unknown;
        } | null;
    }

    // 789 obf: bootstrap.vx._bjx
    method_1539(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): undefined {
        if (this.field_1549 !== null && this.field_1550 !== null) {
            return;
        }
        this.field_1549 = this.field_1548!.method_1515(arg0, arg1, arg2, arg3) as {
            method_1255: () => unknown;
            method_977: () => boolean;
            method_1254: (
                arg0: {
                    method_1237: () => boolean;
                    method_444: (arg0: unknown, arg1: unknown) => void;
                    method_1510: () => void;
                    method_1508: () => unknown;
                    method_1509: (arg0: unknown) => void;
                    method_1511: (arg0: unknown) => void;
                    method_1512: (arg0: unknown) => void;
                    method_1250: () => unknown;
                    method_1251: () => number;
                } | null,
                arg1: unknown,
                arg2: class_186 | undefined
            ) => void;
        } | null;
        if (this.field_1549 === null) {
            return;
        }
        if (this.field_1550 === null) {
            (this.field_1550 as
                | {
                      method_1237: () => boolean;
                      method_444: (arg0: unknown, arg1: unknown) => void;
                      method_1510: () => void;
                      method_1508: () => unknown;
                      method_1509: (arg0: unknown) => void;
                      method_1511: (arg0: unknown) => void;
                      method_1512: (arg0: unknown) => void;
                      method_1250: () => unknown;
                      method_1251: () => number;
                  }
                | SequencePlayback
                | null) = (
                SequencePlayback as ((arg0: {
                    field_1526: unknown;
                    field_1527: number;
                    field_1528: number;
                    field_1529: unknown;
                    field_1530: boolean;
                    field_1531: unknown;
                    field_1532: unknown;
                    field_1533: boolean;
                }) => SequencePlayback) &
                    typeof SequencePlayback
            )({
                field_1526: this.field_1549.method_1255(),
                field_1527: this.field_1527,
                field_1528: this.field_1528,
                field_1529: arg4,
                field_1530: this.field_1530,
                field_1531: this.field_1548!.method_1516(),
                field_1532: this.field_1548!.method_1517(),
                field_1533: this.field_1533
            });
        }
    }

    // 789 obf: bootstrap.vx._bkg
    method_1518(): number {
        if (this.field_1548 === null) {
            return -1;
        }
        return this.field_1548.method_1518();
    }

    // 789 obf: bootstrap.vx._ia
    method_1237(): boolean {
        if (this.field_1552) {
            return true;
        }
        if (this.field_1550 === null) {
            return false;
        }
        return this.field_1550.method_1237();
    }

    // 789 obf: bootstrap.vx._bkh
    method_444(arg0: unknown, arg1: unknown): void {
        if (this.field_1550 !== null) {
            this.field_1550.method_444(arg0, arg1);
        }
    }

    // 789 obf: bootstrap.vx._bkj
    method_1510(): void {
        this.field_1550!.method_1510();
    }

    // 789 obf: bootstrap.vx._bkk
    method_1508(): unknown {
        return this.field_1550!.method_1508();
    }

    // 789 obf: bootstrap.vx._bkl
    method_1509(arg0: unknown): void {
        this.field_1550!.method_1509(arg0);
    }

    // 789 obf: bootstrap.vx._bkn
    method_977(): boolean {
        if (this.field_1549 === null) {
            return false;
        }
        return this.field_1549.method_977();
    }

    // 789 obf: bootstrap.vx._bkp
    method_1530(arg0: {
        // 789 obf: bootstrap._il
        field_1544?: number;
        // 789 obf: bootstrap._ik
        field_1527?: number;
        // 789 obf: bootstrap._bir
        field_1530?: boolean;
        // 789 obf: bootstrap._biv
        field_1533?: boolean;
        // 789 obf: bootstrap.id
        id: number;
        // 789 obf: bootstrap._ih
        field_1523: unknown;
        // 789 obf: bootstrap._hw
        field_1545?: unknown;
        // 789 obf: bootstrap._bkr
        field_589?: number;
        // 789 obf: bootstrap._io
        method_1513?: unknown;
        // 789 obf: bootstrap._lsf
        field_1546: unknown;
    }): void {
        if (arg0.field_1544 === undefined) {
            arg0.field_1544 = 0;
        }
        if (arg0.field_1527 === undefined) {
            arg0.field_1527 = AnimationConstants.field_644;
        }
        if (arg0.field_1530 === undefined) {
            arg0.field_1530 = false;
        }
        if (arg0.field_1533 === undefined) {
            arg0.field_1533 = false;
        }
        if (arg0.id !== this.seq) {
            this.seq = arg0.id;
            this.method_1538(
                arg0.field_1523 as {
                    // 789 obf: bootstrap._enp
                    method_1493: (arg0: number, arg1: number) => unknown;
                }
            );
            this.field_1528 = arg0.field_1544;
            this.field_1527 = arg0.field_1527;
            this.field_1533 = arg0.field_1533;
            this.field_1530 = arg0.field_1530;
            this.method_1536();
            if (arg0.field_1545 !== undefined) {
                this.field_1545 = arg0.field_1545 as
                    | {
                          method_1526: (arg0: AnimationWrapper) => boolean;
                          method_1527: (arg0: AnimationWrapper) => void;
                          method_1528: (arg0: AnimationWrapper) => void;
                      }
                    | undefined;
                this.field_1545!.method_1528(this);
            }
        }
        let var1 = 0;
        if (arg0.field_589 !== undefined) {
            var1 = arg0.field_589;
        }
        this.field_1547 = new class_186(var1, undefined);
        if (arg0.method_1513 !== undefined) {
            this.method_1540(arg0.method_1513, arg0.field_1546);
        }
    }

    // 789 obf: bootstrap.vx._bks
    method_1541(arg0: unknown, arg1: unknown, arg2?: unknown): undefined {
        if (this.field_1549 === null) {
            return;
        }
        this.method_444(arg0, arg1);
        this.method_1536();
        if (arg2 !== undefined) {
            this.field_1545 = arg2 as
                | {
                      method_1526: (arg0: AnimationWrapper) => boolean;
                      method_1527: (arg0: AnimationWrapper) => void;
                      method_1528: (arg0: AnimationWrapper) => void;
                  }
                | undefined;
            this.field_1545!.method_1528(this);
        }
    }

    // 789 obf: bootstrap.vx._jw
    method_1512(arg0: unknown, arg1: number): undefined {
        if (this.field_1550 === null) {
            return;
        }
        if (this.field_1548!.method_1519() === SequenceConstants.field_1537) {
            if (arg1 > 0) {
                this.field_1552 = true;
                return;
            }
        }
        if (this.field_1548!.method_1519() === SequenceConstants.field_1535) {
            if (arg1 > 0) {
                this.field_1550.method_1511(arg0);
            } else {
                this.field_1550.method_1509(0);
            }
        }
        this.field_1550.method_1512(arg0);
        if (!this.field_1550.method_1250()) {
            this.method_1542();
        }
    }

    // 789 obf: bootstrap.vx._bku
    method_1542(): void {
        const var1 = this.field_1550!.method_1251();
        if (var1 !== this.field_1553) {
            let var2 = this.field_1553;
            let var3 = false;
            while (!var3) {
                ++var2;
                if (var2 >= var1) {
                    var3 = true;
                }
                const var4 = this.field_1548!.method_1520();
                if (this.field_1548 === null || var4 === null || var2 >= var4.length || var4[var2] === undefined) {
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
                const var10 = this.field_1548.method_1521();
                const var11 = var10 === null ? 255 : var10[var2];
                const var12 = this.field_1548.method_1522(var2);
                if (this.field_1554 !== undefined) {
                    if (this.field_1554.method_1525 === undefined || (this.field_1554.method_1525 as (() => boolean) & typeof this.field_1554.method_1525)()) {
                        (
                            this.method_1524.call as ((
                                arg0: { method_1525: unknown },
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: AnimationWrapper,
                                arg7: unknown,
                                arg8: {
                                    method_1237: () => boolean;
                                    method_444: (arg0: unknown, arg1: unknown) => void;
                                    method_1510: () => void;
                                    method_1508: () => unknown;
                                    method_1509: (arg0: unknown) => void;
                                    method_1511: (arg0: unknown) => void;
                                    method_1512: (arg0: unknown) => void;
                                    method_1250: () => unknown;
                                    method_1251: () => number;
                                } | null,
                                arg9: typeof var12
                            ) => void) &
                                typeof this.method_1524.call
                        )(
                            this.field_1554,
                            var6,
                            var7,
                            var11,
                            this.field_1548.method_1523() as number,
                            var8,
                            this,
                            this.field_1549,
                            this.field_1550,
                            var12
                        );
                    }
                } else {
                    (
                        this.method_1524 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: AnimationWrapper,
                            arg6: unknown,
                            arg7: {
                                method_1237: () => boolean;
                                method_444: (arg0: unknown, arg1: unknown) => void;
                                method_1510: () => void;
                                method_1508: () => unknown;
                                method_1509: (arg0: unknown) => void;
                                method_1511: (arg0: unknown) => void;
                                method_1512: (arg0: unknown) => void;
                                method_1250: () => unknown;
                                method_1251: () => number;
                            } | null,
                            arg8: typeof var12
                        ) => void) &
                            typeof this.method_1524
                    )(var6, var7, var11, this.field_1548.method_1523() as number, var8, this, this.field_1549, this.field_1550, var12);
                }
            }
        }
        this.field_1553 = var1;
    }

    // 789 obf: bootstrap.vx._bjg
    method_1529(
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
            SoundSystem.method_1385 as ((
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
            ) => ReturnType<typeof SoundSystem.method_1385>) &
                typeof SoundSystem.method_1385
        )(SoundType.field_1366, arg0, arg1, var1, SubBussType.field_1335, SoundShape.field_1166, undefined, null, 0, arg8);
    }

    // 789 obf: bootstrap.vx._bkv
    method_1540(arg0: unknown, arg1: unknown): void {
        this.method_1524 = arg0 as (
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
        this.field_1554 = arg1 as { method_1525: unknown } | undefined;
    }

    // 789 obf: bootstrap.vx._bkw
    method_1254(arg0: AnimationBlender | null | undefined, arg1: boolean): void {
        if (!this.method_856()) {
            throw new Error('473 ');
        }
        this.field_1547!.method_443(arg1);
        this.field_1549!.method_1254(this.field_1550, arg0, this.field_1547);
    }

    // 789 obf: bootstrap.vx._ji
    method_1543(arg0: number): boolean {
        if (!this.method_856() || this.field_1550!.method_1250()) {
            return true;
        }
        if (arg0 > 0) {
            if (this.field_1548!.method_1519() === SequenceConstants.field_1534) {
                return false;
            }
        } else if (this.field_1548!.method_1518() === SequenceConstants.field_1538) {
            return false;
        }

        return true;
    }

    // 789 obf: bootstrap.vx._jh
    method_1544(): boolean {
        if (this.field_1548 === null) {
            return false;
        }
        return this.field_1548.method_1518() === SequenceConstants.field_1539;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
