import type { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { class_44 } from '../../../unidentified/class_44';
import { class_116 } from '../../../unidentified/class_116';
import { SoundShape } from '../audio/SoundShape';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { SequencePlayback } from './SequencePlayback';

// Candidate method: _hw = build

// 780 obf: bootstrap.sz
export class AnimationWrapper {
    // 780 obf: bootstrap.sz._bjf
    private field_1430: class_44 | undefined;
    // 780 obf: bootstrap.sz._bjg
    seq: number;
    // 780 obf: bootstrap.sz._bji
    private field_1431: {
        method_1447: () => { method_261: () => unknown };
        method_1448: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        method_1449: () => unknown;
        method_1450: () => unknown;
        method_1451: () => number;
        method_1452: () => number;
        method_1453: () => number[][];
        method_1454: () => number[];
        method_1455: (arg0: number) => unknown;
        method_1456: () => unknown;
    } | null;
    // 780 obf: bootstrap.sz._ic
    field_1419: number;
    // 780 obf: bootstrap.sz._hm
    field_1420: number;
    // 780 obf: bootstrap.sz._bjj
    field_1422: boolean;
    // 780 obf: bootstrap.sz._bjl
    field_1425: boolean;
    // 780 obf: bootstrap.sz._bjm
    private field_1432: {
        method_1253: () => unknown;
        method_263: () => boolean;
        method_1252: (
            arg0: {
                method_1139: () => boolean;
                method_179: (arg0: unknown, arg1: unknown) => void;
                method_1443: () => void;
                method_1441: () => unknown;
                method_1442: (arg0: unknown) => void;
                method_1444: (arg0: unknown) => void;
                method_60: (arg0: unknown) => void;
                method_1249: () => number;
                method_1248: () => boolean;
            } | null,
            arg1: unknown,
            arg2: class_44 | undefined
        ) => void;
    } | null;
    // 780 obf: bootstrap.sz._bjo
    readonly field_1433: {
        method_1139: () => boolean;
        method_179: (arg0: unknown, arg1: unknown) => void;
        method_1443: () => void;
        method_1441: () => unknown;
        method_1442: (arg0: unknown) => void;
        method_1444: (arg0: unknown) => void;
        method_60: (arg0: unknown) => void;
        method_1249: () => number;
        method_1248: () => boolean;
    } | null;
    // 780 obf: bootstrap.sz._bjp
    private field_1434: boolean;
    // 780 obf: bootstrap.sz._bjq
    private field_1435: boolean;
    // 780 obf: bootstrap.sz._bjr
    private field_1436: number;
    // 780 obf: bootstrap.sz._bjs
    private method_1457: (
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
    // 780 obf: bootstrap.sz._bjv
    private field_1437: { method_1458: unknown } | undefined;
    // 780 obf: bootstrap.sz._hq
    field_1428:
        | {
              method_1459: (arg0: AnimationWrapper) => boolean;
              method_1460: (arg0: AnimationWrapper) => void;
              method_1461: (arg0: AnimationWrapper) => void;
          }
        | undefined;

    // 780 obf: bootstrap.sz.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._ie
        field_1426?: number;
        // 780 obf: bootstrap._ic
        field_1419?: number;
        // 780 obf: bootstrap._bjj
        field_1422?: boolean;
        // 780 obf: bootstrap._bjl
        field_1425?: boolean;
        // 780 obf: bootstrap.id
        id: number;
        // 780 obf: bootstrap._ib
        field_1427: unknown;
        // 780 obf: bootstrap._hq
        field_1428?: unknown;
        // 780 obf: bootstrap._bla
        field_933?: number;
        // 780 obf: bootstrap._ig
        method_1445?: unknown;
        // 780 obf: bootstrap._lnj
        field_1429: unknown;
    }) {
        this.field_1430 = undefined;
        this.seq = -1;
        this.field_1431 = null;
        this.field_1419 = AnimationConstants.field_485;
        this.field_1420 = 0;
        this.field_1422 = false;
        this.field_1425 = false;
        this.field_1432 = null;
        this.field_1433 = null;
        this.field_1434 = false;
        this.field_1435 = false;
        this.field_1436 = -1;
        this.method_1457 = AnimationWrapper.prototype.method_1462;
        this.field_1437 = undefined;
        this.field_1428 = undefined;
        this.method_1463(arg0);
    }

    // 780 obf: bootstrap.sz._bjx
    method_1464(): number {
        return this.seq;
    }

    // 780 obf: bootstrap.sz._bjz
    method_1465(): unknown {
        return this.field_1431;
    }

    // 780 obf: bootstrap.sz._bka
    method_1466(arg0: boolean): void {
        this.field_1434 = arg0;
    }

    // 780 obf: bootstrap.sz._bkb
    method_1467(): boolean {
        return this.field_1434;
    }

    // 780 obf: bootstrap.sz._bkc
    method_932(): boolean {
        if (this.field_1428 !== undefined) {
            return this.field_1428.method_1459(this);
        }
        return this.method_1468();
    }

    // 780 obf: bootstrap.sz._bke
    method_1468(): boolean {
        return this.field_1431 !== null && this.field_1432 !== null && this.field_1433 !== null;
    }

    // 780 obf: bootstrap.sz._bkf
    method_1469(): void {
        if (this.field_1428 !== undefined) {
            this.field_1428.method_1460(this);
            this.field_1428 = undefined;
        }
    }

    // 780 obf: bootstrap.sz._hw
    method_1470(
        arg0: {
            // 780 obf: bootstrap._elu
            method_1446: (arg0: number, arg1: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): boolean {
        if (!this.method_1468()) {
            if (this.field_1431 === null) {
                this.method_1471(arg0);
                if (this.field_1431 === null) {
                    return false;
                }
            }
            const var1 = this.field_1431.method_1447();
            if (var1 !== undefined) {
                const var2 = var1.method_261();
                if (var2 === null) {
                    return false;
                }
                this.field_1430!.method_776(var2);
            }
            this.method_1472(arg1, arg2, arg3, arg4, arg5);
        }
        return this.method_932();
    }

    // 780 obf: bootstrap.sz._bkg
    method_1471(arg0: {
        // 780 obf: bootstrap._elu
        method_1446: (arg0: number, arg1: number) => unknown;
    }): void {
        this.field_1431 = arg0.method_1446(Js5ConfigGroup_.field_339.field_327, this.seq) as {
            method_1447: () => { method_261: () => unknown };
            method_1448: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
            method_1449: () => unknown;
            method_1450: () => unknown;
            method_1451: () => number;
            method_1452: () => number;
            method_1453: () => number[][];
            method_1454: () => number[];
            method_1455: (arg0: number) => unknown;
            method_1456: () => unknown;
        } | null;
    }

    // 780 obf: bootstrap.sz._bki
    method_1472(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): undefined {
        if (this.field_1432 !== null && this.field_1433 !== null) {
            return;
        }
        this.field_1432 = this.field_1431!.method_1448(arg0, arg1, arg2, arg3) as {
            method_1253: () => unknown;
            method_263: () => boolean;
            method_1252: (
                arg0: {
                    method_1139: () => boolean;
                    method_179: (arg0: unknown, arg1: unknown) => void;
                    method_1443: () => void;
                    method_1441: () => unknown;
                    method_1442: (arg0: unknown) => void;
                    method_1444: (arg0: unknown) => void;
                    method_60: (arg0: unknown) => void;
                    method_1249: () => number;
                    method_1248: () => boolean;
                } | null,
                arg1: unknown,
                arg2: class_44 | undefined
            ) => void;
        } | null;
        if (this.field_1432 === null) {
            return;
        }
        if (this.field_1433 === null) {
            (this.field_1433 as
                | {
                      method_1139: () => boolean;
                      method_179: (arg0: unknown, arg1: unknown) => void;
                      method_1443: () => void;
                      method_1441: () => unknown;
                      method_1442: (arg0: unknown) => void;
                      method_1444: (arg0: unknown) => void;
                      method_60: (arg0: unknown) => void;
                      method_1249: () => number;
                      method_1248: () => boolean;
                  }
                | SequencePlayback
                | null) = (
                SequencePlayback as ((arg0: {
                    field_1418: unknown;
                    field_1419: number;
                    field_1420: number;
                    field_1421: unknown;
                    field_1422: boolean;
                    field_1423: unknown;
                    field_1424: unknown;
                    field_1425: boolean;
                }) => SequencePlayback) &
                    typeof SequencePlayback
            )({
                field_1418: this.field_1432.method_1253(),
                field_1419: this.field_1419,
                field_1420: this.field_1420,
                field_1421: arg4,
                field_1422: this.field_1422,
                field_1423: this.field_1431!.method_1449(),
                field_1424: this.field_1431!.method_1450(),
                field_1425: this.field_1425
            });
        }
    }

    // 780 obf: bootstrap.sz._bkq
    method_1451(): number {
        if (this.field_1431 === null) {
            return -1;
        }
        return this.field_1431.method_1451();
    }

    // 780 obf: bootstrap.sz._hu
    method_1139(): boolean {
        if (this.field_1435) {
            return true;
        }
        if (this.field_1433 === null) {
            return false;
        }
        return this.field_1433.method_1139();
    }

    // 780 obf: bootstrap.sz._bkr
    method_179(arg0: unknown, arg1: unknown): void {
        if (this.field_1433 !== null) {
            this.field_1433.method_179(arg0, arg1);
        }
    }

    // 780 obf: bootstrap.sz._bks
    method_1443(): void {
        this.field_1433!.method_1443();
    }

    // 780 obf: bootstrap.sz._bku
    method_1441(): unknown {
        return this.field_1433!.method_1441();
    }

    // 780 obf: bootstrap.sz._bkv
    method_1442(arg0: unknown): void {
        this.field_1433!.method_1442(arg0);
    }

    // 780 obf: bootstrap.sz._bkx
    method_263(): boolean {
        if (this.field_1432 === null) {
            return false;
        }
        return this.field_1432.method_263();
    }

    // 780 obf: bootstrap.sz._bky
    method_1463(arg0: {
        // 780 obf: bootstrap._ie
        field_1426?: number;
        // 780 obf: bootstrap._ic
        field_1419?: number;
        // 780 obf: bootstrap._bjj
        field_1422?: boolean;
        // 780 obf: bootstrap._bjl
        field_1425?: boolean;
        // 780 obf: bootstrap.id
        id: number;
        // 780 obf: bootstrap._ib
        field_1427: unknown;
        // 780 obf: bootstrap._hq
        field_1428?: unknown;
        // 780 obf: bootstrap._bla
        field_933?: number;
        // 780 obf: bootstrap._ig
        method_1445?: unknown;
        // 780 obf: bootstrap._lnj
        field_1429: unknown;
    }): void {
        if (arg0.field_1426 === undefined) {
            arg0.field_1426 = 0;
        }
        if (arg0.field_1419 === undefined) {
            arg0.field_1419 = AnimationConstants.field_485;
        }
        if (arg0.field_1422 === undefined) {
            arg0.field_1422 = false;
        }
        if (arg0.field_1425 === undefined) {
            arg0.field_1425 = false;
        }
        if (arg0.id !== this.seq) {
            this.seq = arg0.id;
            this.method_1471(
                arg0.field_1427 as {
                    // 780 obf: bootstrap._elu
                    method_1446: (arg0: number, arg1: number) => unknown;
                }
            );
            this.field_1420 = arg0.field_1426;
            this.field_1419 = arg0.field_1419;
            this.field_1425 = arg0.field_1425;
            this.field_1422 = arg0.field_1422;
            this.method_1469();
            if (arg0.field_1428 !== undefined) {
                this.field_1428 = arg0.field_1428 as
                    | {
                          method_1459: (arg0: AnimationWrapper) => boolean;
                          method_1460: (arg0: AnimationWrapper) => void;
                          method_1461: (arg0: AnimationWrapper) => void;
                      }
                    | undefined;
                this.field_1428!.method_1461(this);
            }
        }
        let var1 = 0;
        if (arg0.field_933 !== undefined) {
            var1 = arg0.field_933;
        }
        this.field_1430 = new class_44(var1, undefined);
        if (arg0.method_1445 !== undefined) {
            this.method_1473(arg0.method_1445, arg0.field_1429);
        }
    }

    // 780 obf: bootstrap.sz._blb
    method_1474(arg0: unknown, arg1: unknown, arg2?: unknown): undefined {
        if (this.field_1432 === null) {
            return;
        }
        this.method_179(arg0, arg1);
        this.method_1469();
        if (arg2 !== undefined) {
            this.field_1428 = arg2 as
                | {
                      method_1459: (arg0: AnimationWrapper) => boolean;
                      method_1460: (arg0: AnimationWrapper) => void;
                      method_1461: (arg0: AnimationWrapper) => void;
                  }
                | undefined;
            this.field_1428!.method_1461(this);
        }
    }

    // 780 obf: bootstrap.sz._jl
    method_60(arg0: unknown, arg1: number): undefined {
        if (this.field_1433 === null) {
            return;
        }
        if (this.field_1431!.method_1452() === class_116.field_1411) {
            if (arg1 > 0) {
                this.field_1435 = true;
                return;
            }
        }
        if (this.field_1431!.method_1452() === class_116.field_1409) {
            if (arg1 > 0) {
                this.field_1433.method_1444(arg0);
            } else {
                this.field_1433.method_1442(0);
            }
        }
        this.field_1433.method_60(arg0);
        this.method_1475();
    }

    // 780 obf: bootstrap.sz._blc
    method_1475(): void {
        const var1 = this.field_1433!.method_1249();
        if (var1 !== this.field_1436) {
            let var2 = this.field_1436;
            let var3 = false;
            while (!var3) {
                ++var2;
                if (var2 >= var1) {
                    var3 = true;
                }
                const var4 = this.field_1431!.method_1453();
                if (this.field_1431 === null || var4 === null || var2 >= var4.length || var4[var2] === undefined) {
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
                const var10 = this.field_1431.method_1454();
                const var11 = var10 === null ? 255 : var10[var2];
                const var12 = this.field_1431.method_1455(var2);
                if (this.field_1437 !== undefined) {
                    if (this.field_1437.method_1458 === undefined || (this.field_1437.method_1458 as (() => boolean) & typeof this.field_1437.method_1458)()) {
                        (
                            this.method_1457.call as ((
                                arg0: { method_1458: unknown },
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: AnimationWrapper,
                                arg7: unknown,
                                arg8: {
                                    method_1139: () => boolean;
                                    method_179: (arg0: unknown, arg1: unknown) => void;
                                    method_1443: () => void;
                                    method_1441: () => unknown;
                                    method_1442: (arg0: unknown) => void;
                                    method_1444: (arg0: unknown) => void;
                                    method_60: (arg0: unknown) => void;
                                    method_1249: () => number;
                                    method_1248: () => boolean;
                                } | null,
                                arg9: typeof var12
                            ) => void) &
                                typeof this.method_1457.call
                        )(
                            this.field_1437,
                            var6,
                            var7,
                            var11,
                            this.field_1431.method_1456() as number,
                            var8,
                            this,
                            this.field_1432,
                            this.field_1433,
                            var12
                        );
                    }
                } else {
                    (
                        this.method_1457 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: AnimationWrapper,
                            arg6: unknown,
                            arg7: {
                                method_1139: () => boolean;
                                method_179: (arg0: unknown, arg1: unknown) => void;
                                method_1443: () => void;
                                method_1441: () => unknown;
                                method_1442: (arg0: unknown) => void;
                                method_1444: (arg0: unknown) => void;
                                method_60: (arg0: unknown) => void;
                                method_1249: () => number;
                                method_1248: () => boolean;
                            } | null,
                            arg8: typeof var12
                        ) => void) &
                            typeof this.method_1457
                    )(var6, var7, var11, this.field_1431.method_1456() as number, var8, this, this.field_1432, this.field_1433, var12);
                }
            }
        }
        this.field_1436 = var1;
    }

    // 780 obf: bootstrap.sz._bjt
    method_1462(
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
            SoundSystem.method_1390 as ((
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
            ) => ReturnType<typeof SoundSystem.method_1390>) &
                typeof SoundSystem.method_1390
        )(SoundType.field_1174, arg0, arg1, var1, SubBussType.field_1274, SoundShape.field_1373, undefined, null, 0, arg8);
    }

    // 780 obf: bootstrap.sz._ble
    method_1473(arg0: unknown, arg1: unknown): void {
        this.method_1457 = arg0 as (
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
        this.field_1437 = arg1 as { method_1458: unknown } | undefined;
    }

    // 780 obf: bootstrap.sz._blf
    method_1252(arg0: AnimationBlender | null | undefined, arg1: boolean): void {
        if (!this.method_932()) {
            throw new Error('659 ');
        }
        this.field_1430!.method_777(arg1);
        this.field_1432!.method_1252(this.field_1433, arg0, this.field_1430);
    }

    // 780 obf: bootstrap.sz._ja
    method_1476(arg0: number): boolean {
        if (!this.method_932() || this.field_1433!.method_1248()) {
            return true;
        }
        if (arg0 > 0) {
            if (this.field_1431!.method_1452() === class_116.field_1408) {
                return false;
            }
        } else if (this.field_1431!.method_1451() === class_116.field_1412) {
            return false;
        }

        return true;
    }

    // 780 obf: bootstrap.sz._iv
    method_1477(): boolean {
        if (this.field_1431 === null) {
            return false;
        }
        return this.field_1431.method_1451() === class_116.field_1413;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
