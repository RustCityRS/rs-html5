import type { AnimationBlender } from './AnimationBlender';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { SoundShape } from '../audio/SoundShape';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundType } from '../audio/SoundType';
import { SubBussType } from '../audio/SubBussType';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { SequenceConstants } from './SequenceConstants';
import { SequencePlayback } from './SequencePlayback';
import { SequenceRequest } from './SequenceRequest';

// 858 obf: bootstrap.bks
export class AnimationWrapper {
    // 858 obf: bootstrap.bks._bjy
    private field_1174: SequenceRequest | undefined;
    // 858 obf: bootstrap.bks._bka
    seq: number;
    // 858 obf: bootstrap.bks._bkc
    private field_1175: {
        method_618: () => { method_617: () => unknown };
        method_635: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        method_625: () => unknown;
        method_628: () => unknown;
        method_630: () => number;
        method_629: () => number;
        method_624: () => number[][];
        method_632: () => number[];
        method_633: (arg0: number) => unknown;
        method_634: () => unknown;
    } | null;
    // 858 obf: bootstrap.bks._ic
    field_1158: number;
    // 858 obf: bootstrap.bks._hm
    field_1159: number;
    // 858 obf: bootstrap.bks._bke
    field_1161: boolean;
    // 858 obf: bootstrap.bks._bkf
    field_1164: boolean;
    // 858 obf: bootstrap.bks._bkg
    private field_1176: {
        method_593: () => unknown;
        isModifiesAlpha: () => boolean;
        method_592: (
            arg0: {
                method_587: () => boolean;
                reset: (arg0: unknown, arg1: unknown) => void;
                method_1207: () => void;
                method_1205: () => unknown;
                method_1206: (arg0: unknown) => void;
                method_1208: (arg0: unknown) => void;
                update: (arg0: unknown) => void;
                method_588: () => unknown;
                method_589: () => number;
            } | null,
            arg1: unknown,
            arg2: SequenceRequest | undefined
        ) => void;
    } | null;
    // 858 obf: bootstrap.bks._bkh
    readonly field_1177: {
        method_587: () => boolean;
        reset: (arg0: unknown, arg1: unknown) => void;
        method_1207: () => void;
        method_1205: () => unknown;
        method_1206: (arg0: unknown) => void;
        method_1208: (arg0: unknown) => void;
        update: (arg0: unknown) => void;
        method_588: () => unknown;
        method_589: () => number;
    } | null;
    // 858 obf: bootstrap.bks._bki
    private field_1178: boolean;
    // 858 obf: bootstrap.bks._bkk
    private field_1179: boolean;
    // 858 obf: bootstrap.bks._bkl
    private field_1180: number;
    // 858 obf: bootstrap.bks._bkm
    private method_1210: (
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
    // 858 obf: bootstrap.bks._bkp
    private field_1181: { method_1211: unknown } | undefined;
    // 858 obf: bootstrap.bks._hq
    field_1172:
        | {
              method_1212: (arg0: AnimationWrapper) => boolean;
              method_1213: (arg0: AnimationWrapper) => void;
              method_1214: (arg0: AnimationWrapper) => void;
          }
        | undefined;

    // 858 obf: bootstrap.bks.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._ie
        field_1171?: number;
        // 858 obf: bootstrap._ic
        field_1158?: number;
        // 858 obf: bootstrap._bke
        field_1161?: boolean;
        // 858 obf: bootstrap._bkf
        field_1164?: boolean;
        // 858 obf: bootstrap.id
        id: number;
        // 858 obf: bootstrap._ib
        configProvider: unknown;
        // 858 obf: bootstrap._hq
        field_1172?: unknown;
        // 858 obf: bootstrap._blu
        field_1154?: number;
        // 858 obf: bootstrap._ig
        method_1209?: unknown;
        // 858 obf: bootstrap._mci
        field_1173: unknown;
    }) {
        this.field_1174 = undefined;
        this.seq = -1;
        this.field_1175 = null;
        this.field_1158 = AnimationConstants.field_275;
        this.field_1159 = 0;
        this.field_1161 = false;
        this.field_1164 = false;
        this.field_1176 = null;
        this.field_1177 = null;
        this.field_1178 = false;
        this.field_1179 = false;
        this.field_1180 = -1;
        this.method_1210 = AnimationWrapper.prototype.method_1215;
        this.field_1181 = undefined;
        this.field_1172 = undefined;
        this.method_1216(arg0);
    }

    // 858 obf: bootstrap.bks._bkr
    method_1217(): number {
        return this.seq;
    }

    // 858 obf: bootstrap.bks._bks
    method_1218(): unknown {
        return this.field_1175;
    }

    // 858 obf: bootstrap.bks._bku
    method_1219(arg0: boolean): void {
        this.field_1178 = arg0;
    }

    // 858 obf: bootstrap.bks._bkw
    method_1220(): boolean {
        return this.field_1178;
    }

    // 858 obf: bootstrap.bks._bkx
    isLoaded(): boolean {
        if (this.field_1172 !== undefined) {
            return this.field_1172.method_1212(this);
        }
        return this.method_1221();
    }

    // 858 obf: bootstrap.bks._bkz
    method_1221(): boolean {
        return this.field_1175 !== null && this.field_1176 !== null && this.field_1177 !== null;
    }

    // 858 obf: bootstrap.bks._bla
    method_1222(): void {
        if (this.field_1172 !== undefined) {
            this.field_1172.method_1213(this);
            this.field_1172 = undefined;
        }
    }

    // 858 obf: bootstrap.bks._hw
    build(
        arg0: {
            // 858 obf: bootstrap._enn
            getConfigType: (arg0: number, arg1: number) => unknown;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): boolean {
        if (!this.method_1221()) {
            if (this.field_1175 === null) {
                this.method_1223(arg0);
                if (this.field_1175 === null) {
                    return false;
                }
            }
            const var1 = this.field_1175.method_618();
            if (var1 !== undefined) {
                const var2 = var1.method_617();
                if (var2 === null) {
                    return false;
                }
                this.field_1174!.method_1202(var2);
            }
            this.method_1224(arg1, arg2, arg3, arg4, arg5);
        }
        return this.isLoaded();
    }

    // 858 obf: bootstrap.bks._blc
    method_1223(arg0: {
        // 858 obf: bootstrap._enn
        getConfigType: (arg0: number, arg1: number) => unknown;
    }): void {
        this.field_1175 = arg0.getConfigType(Js5ConfigGroup_.SEQTYPE.groupId, this.seq) as {
            method_618: () => { method_617: () => unknown };
            method_635: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
            method_625: () => unknown;
            method_628: () => unknown;
            method_630: () => number;
            method_629: () => number;
            method_624: () => number[][];
            method_632: () => number[];
            method_633: (arg0: number) => unknown;
            method_634: () => unknown;
        } | null;
    }

    // 858 obf: bootstrap.bks._ble
    method_1224(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): undefined {
        if (this.field_1176 !== null && this.field_1177 !== null) {
            return;
        }
        this.field_1176 = this.field_1175!.method_635(arg0, arg1, arg2, arg3) as {
            method_593: () => unknown;
            isModifiesAlpha: () => boolean;
            method_592: (
                arg0: {
                    method_587: () => boolean;
                    reset: (arg0: unknown, arg1: unknown) => void;
                    method_1207: () => void;
                    method_1205: () => unknown;
                    method_1206: (arg0: unknown) => void;
                    method_1208: (arg0: unknown) => void;
                    update: (arg0: unknown) => void;
                    method_588: () => unknown;
                    method_589: () => number;
                } | null,
                arg1: unknown,
                arg2: SequenceRequest | undefined
            ) => void;
        } | null;
        if (this.field_1176 === null) {
            return;
        }
        if (this.field_1177 === null) {
            (this.field_1177 as
                | {
                      method_587: () => boolean;
                      reset: (arg0: unknown, arg1: unknown) => void;
                      method_1207: () => void;
                      method_1205: () => unknown;
                      method_1206: (arg0: unknown) => void;
                      method_1208: (arg0: unknown) => void;
                      update: (arg0: unknown) => void;
                      method_588: () => unknown;
                      method_589: () => number;
                  }
                | SequencePlayback
                | null) = (
                SequencePlayback as ((arg0: {
                    field_1157: unknown;
                    field_1158: number;
                    field_1159: number;
                    field_1160: unknown;
                    field_1161: boolean;
                    field_1162: unknown;
                    field_1163: unknown;
                    field_1164: boolean;
                }) => SequencePlayback) &
                    typeof SequencePlayback
            )({
                field_1157: this.field_1176.method_593(),
                field_1158: this.field_1158,
                field_1159: this.field_1159,
                field_1160: arg4,
                field_1161: this.field_1161,
                field_1162: this.field_1175!.method_625(),
                field_1163: this.field_1175!.method_628(),
                field_1164: this.field_1164
            });
        }
    }

    // 858 obf: bootstrap.bks._blm
    method_630(): number {
        if (this.field_1175 === null) {
            return -1;
        }
        return this.field_1175.method_630();
    }

    // 858 obf: bootstrap.bks._hu
    method_587(): boolean {
        if (this.field_1179) {
            return true;
        }
        if (this.field_1177 === null) {
            return false;
        }
        return this.field_1177.method_587();
    }

    // 858 obf: bootstrap.bks._bff
    reset(arg0: unknown, arg1: number): void {
        if (this.field_1177 !== null) {
            this.field_1177.reset(arg0, arg1);
        }
    }

    // 858 obf: bootstrap.bks._bln
    method_1207(): void {
        this.field_1177!.method_1207();
    }

    // 858 obf: bootstrap.bks._blp
    method_1205(): unknown {
        return this.field_1177!.method_1205();
    }

    // 858 obf: bootstrap.bks._blq
    method_1206(arg0: unknown): void {
        this.field_1177!.method_1206(arg0);
    }

    // 858 obf: bootstrap.bks._blr
    isModifiesAlpha(): boolean {
        if (this.field_1176 === null) {
            return false;
        }
        return this.field_1176.isModifiesAlpha();
    }

    // 858 obf: bootstrap.bks._bls
    method_1216(arg0: {
        // 858 obf: bootstrap._ie
        field_1171?: number;
        // 858 obf: bootstrap._ic
        field_1158?: number;
        // 858 obf: bootstrap._bke
        field_1161?: boolean;
        // 858 obf: bootstrap._bkf
        field_1164?: boolean;
        // 858 obf: bootstrap.id
        id: number;
        // 858 obf: bootstrap._ib
        configProvider: unknown;
        // 858 obf: bootstrap._hq
        field_1172?: unknown;
        // 858 obf: bootstrap._blu
        field_1154?: number;
        // 858 obf: bootstrap._ig
        method_1209?: unknown;
        // 858 obf: bootstrap._mci
        field_1173: unknown;
    }): void {
        if (arg0.field_1171 === undefined) {
            arg0.field_1171 = 0;
        }
        if (arg0.field_1158 === undefined) {
            arg0.field_1158 = AnimationConstants.field_275;
        }
        if (arg0.field_1161 === undefined) {
            arg0.field_1161 = false;
        }
        if (arg0.field_1164 === undefined) {
            arg0.field_1164 = false;
        }
        if (arg0.id !== this.seq) {
            this.seq = arg0.id;
            this.method_1223(
                arg0.configProvider as {
                    // 858 obf: bootstrap._enn
                    getConfigType: (arg0: number, arg1: number) => unknown;
                }
            );
            this.field_1159 = arg0.field_1171;
            this.field_1158 = arg0.field_1158;
            this.field_1164 = arg0.field_1164;
            this.field_1161 = arg0.field_1161;
            this.method_1222();
            if (arg0.field_1172 !== undefined) {
                this.field_1172 = arg0.field_1172 as
                    | {
                          method_1212: (arg0: AnimationWrapper) => boolean;
                          method_1213: (arg0: AnimationWrapper) => void;
                          method_1214: (arg0: AnimationWrapper) => void;
                      }
                    | undefined;
                this.field_1172!.method_1214(this);
            }
        }
        let var1 = 0;
        if (arg0.field_1154 !== undefined) {
            var1 = arg0.field_1154;
        }
        this.field_1174 = new SequenceRequest(var1, undefined);
        if (arg0.method_1209 !== undefined) {
            this.method_1225(arg0.method_1209, arg0.field_1173);
        }
    }

    // 858 obf: bootstrap.bks._blv
    method_1226(arg0: unknown, arg1: number, arg2?: unknown): undefined {
        if (this.field_1176 === null) {
            return;
        }
        this.reset(arg0, arg1);
        this.method_1222();
        if (arg2 !== undefined) {
            this.field_1172 = arg2 as
                | {
                      method_1212: (arg0: AnimationWrapper) => boolean;
                      method_1213: (arg0: AnimationWrapper) => void;
                      method_1214: (arg0: AnimationWrapper) => void;
                  }
                | undefined;
            this.field_1172!.method_1214(this);
        }
    }

    // 858 obf: bootstrap.bks._jp
    update(arg0: unknown, arg1: number): undefined {
        if (this.field_1177 === null) {
            return;
        }
        if (this.field_1175!.method_629() === SequenceConstants.field_363) {
            if (arg1 > 0) {
                this.field_1179 = true;
                return;
            }
        }
        if (this.field_1175!.method_629() === SequenceConstants.field_361) {
            if (arg1 > 0) {
                this.field_1177.method_1208(arg0);
            } else {
                this.field_1177.method_1206(0);
            }
        }
        this.field_1177.update(arg0);
        if (!this.field_1177.method_588()) {
            this.method_1227();
        }
    }

    // 858 obf: bootstrap.bks._blx
    method_1227(): void {
        const var1 = this.field_1177!.method_589();
        if (var1 !== this.field_1180) {
            let var2 = this.field_1180;
            let var3 = false;
            while (!var3) {
                ++var2;
                if (var2 >= var1) {
                    var3 = true;
                }
                const var4 = this.field_1175!.method_624();
                if (this.field_1175 === null || var4 === null || var2 >= var4.length || var4[var2] === undefined) {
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
                const var10 = this.field_1175.method_632();
                const var11 = var10 === null ? 255 : var10[var2];
                const var12 = this.field_1175.method_633(var2);
                if (this.field_1181 !== undefined) {
                    if (this.field_1181.method_1211 === undefined || (this.field_1181.method_1211 as (() => boolean) & typeof this.field_1181.method_1211)()) {
                        (
                            this.method_1210.call as ((
                                arg0: { method_1211: unknown },
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: number,
                                arg6: AnimationWrapper,
                                arg7: unknown,
                                arg8: {
                                    method_587: () => boolean;
                                    reset: (arg0: unknown, arg1: unknown) => void;
                                    method_1207: () => void;
                                    method_1205: () => unknown;
                                    method_1206: (arg0: unknown) => void;
                                    method_1208: (arg0: unknown) => void;
                                    update: (arg0: unknown) => void;
                                    method_588: () => unknown;
                                    method_589: () => number;
                                } | null,
                                arg9: typeof var12
                            ) => void) &
                                typeof this.method_1210.call
                        )(
                            this.field_1181,
                            var6,
                            var7,
                            var11,
                            this.field_1175.method_634() as number,
                            var8,
                            this,
                            this.field_1176,
                            this.field_1177,
                            var12
                        );
                    }
                } else {
                    (
                        this.method_1210 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: AnimationWrapper,
                            arg6: unknown,
                            arg7: {
                                method_587: () => boolean;
                                reset: (arg0: unknown, arg1: unknown) => void;
                                method_1207: () => void;
                                method_1205: () => unknown;
                                method_1206: (arg0: unknown) => void;
                                method_1208: (arg0: unknown) => void;
                                update: (arg0: unknown) => void;
                                method_588: () => unknown;
                                method_589: () => number;
                            } | null,
                            arg8: typeof var12
                        ) => void) &
                            typeof this.method_1210
                    )(var6, var7, var11, this.field_1175.method_634() as number, var8, this, this.field_1176, this.field_1177, var12);
                }
            }
        }
        this.field_1180 = var1;
    }

    // 858 obf: bootstrap.bks._bko
    method_1215(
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
            SoundSystem.playSound as ((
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
            ) => ReturnType<typeof SoundSystem.playSound>) &
                typeof SoundSystem.playSound
        )(SoundType.field_964, arg0, arg1, var1, SubBussType.GENERAL_ANIMATION_SUB, SoundShape.field_1040, undefined, null, 0, arg8);
    }

    // 858 obf: bootstrap.bks._bly
    method_1225(arg0: unknown, arg1: unknown): void {
        this.method_1210 = arg0 as (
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
        this.field_1181 = arg1 as { method_1211: unknown } | undefined;
    }

    // 858 obf: bootstrap.bks._bma
    method_592(arg0: AnimationBlender | null | undefined, arg1: boolean): void {
        if (!this.isLoaded()) {
            throw new Error('890 ');
        }
        this.field_1174!.method_1203(arg1);
        this.field_1176!.method_592(this.field_1177, arg0, this.field_1174);
    }

    // 858 obf: bootstrap.bks._je
    method_1228(arg0: number): boolean {
        if (this.isLoaded() && !this.field_1177!.method_588()) {
            return true;
        }
        if (arg0 > 0) {
            if (this.field_1175!.method_629() === SequenceConstants.field_360) {
                return false;
            }
        } else if (this.field_1175!.method_630() === SequenceConstants.field_364) {
            return false;
        }

        return true;
    }

    // 858 obf: bootstrap.bks._jd
    method_1229(): boolean {
        if (this.field_1175 === null) {
            return false;
        }
        return this.field_1175.method_630() === SequenceConstants.field_365;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
