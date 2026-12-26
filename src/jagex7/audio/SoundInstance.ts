import type { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import type { VoiceInstance } from '../hal/audio/VoiceInstance';
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

// 789 obf: bootstrap.bpi
export interface SoundInstance {
    // 789 obf: bootstrap.bpi._ppu
    method_1208: () => BufferedSoundResource | undefined;

    // 789 obf: bootstrap.bpi._bua
    method_1206: () => number;

    // 789 obf: bootstrap.bpi._ppv
    method_1209: (arg0: number) => void;

    // 789 obf: bootstrap.bpi._ppw
    method_1210: (arg0: boolean) => void;

    // 789 obf: bootstrap.bpi._ppx
    method_1211: () => boolean | undefined;

    // 789 obf: bootstrap.bpi._ppy
    method_1212: (arg0: boolean, arg1: number) => void;

    // 789 obf: bootstrap.bpi._ppz
    method_1213: () => boolean;

    // 789 obf: bootstrap.bpi._pqb
    method_1214: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap.bpi._pqd
    method_1215: (arg0: unknown) => void;

    // 789 obf: bootstrap.bpi._pqf
    method_1216: () => unknown;

    // 789 obf: bootstrap.bpi.setPosition
    setPosition: (arg0: unknown) => void;

    // 789 obf: bootstrap.bpi._bct
    method_573: () => unknown;

    // 789 obf: bootstrap.bpi.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 789 obf: bootstrap.bpi._pqh
    method_1217: (arg0: number, arg1: number) => void;

    // 789 obf: bootstrap.bpi._pqi
    method_1218: (arg0: number) => void;

    // 789 obf: bootstrap.bpi._pqk
    method_1219: (arg0: unknown) => void;

    // 789 obf: bootstrap.bpi._pql
    method_1220: () => unknown;

    // 789 obf: bootstrap.bpi._pqn
    method_1221: (arg0: unknown) => void;

    // 789 obf: bootstrap.bpi._pqp
    method_1222: () => unknown;

    // 789 obf: bootstrap.bpi._dpz
    method_1223: () => number;

    // 789 obf: bootstrap.bpi._pqr
    method_1224: (arg0: BufferedSoundResource) => void;

    // 789 obf: bootstrap.bpi.start
    start: () => void;

    // 789 obf: bootstrap.bpi._pqs
    method_1225: (arg0?: number) => void;

    // 789 obf: bootstrap.bpi._pqu
    method_1226: (arg0: number) => void;

    // 789 obf: bootstrap.bpi._pqw
    method_1227: () => void;

    // 789 obf: bootstrap.bpi._pqy
    method_1228: () => void;

    // 789 obf: bootstrap.bpi._buh
    method_1086: () => void;

    // 789 obf: bootstrap.bpi._pqz
    method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: bootstrap.bpi._pra
    method_1230: () => boolean;

    // 789 obf: bootstrap.bpi._prb
    method_1231: (arg0: number, arg1: boolean) => void;

    // 789 obf: bootstrap.bpi._prd
    method_1232: () => boolean;

    // 789 obf: bootstrap.bpi._prf
    method_1233: () => void;

    // 789 obf: bootstrap.bpi._prh
    method_1234: () => void;
}

// 789 obf: bootstrap.bpi.a
// 789 obf: bootstrap.bpi
export const SoundInstance = (arg0: {
    method_1239: (arg0: unknown, arg1: SoundInstance) => unknown;
    method_1240: () => { method_1089: (arg0: unknown) => unknown };
}) => {
    let method_7586: () => void;

    let var2: VoiceInstance[] = [];
    let var3: BufferedSoundResource | undefined;

    let var4: number = SoundInstanceState.field_1159;

    let var5: number;

    let var6: boolean;
    let var7: boolean | undefined;

    let var8: boolean;
    let var9: number;

    let var10: unknown;
    let var11: unknown;

    let var12: unknown;

    let var13: unknown;

    let var14: unknown;

    let var15: number;
    let var16: number;

    let var17: number;
    let var18: boolean;
    let var19: number;
    let var20: number;

    let var21: unknown;

    let var22: unknown;

    let var23 = false;
    let var24 = 3e3;
    let var25 = 0;
    let var26 = 1;

    const method_7584 = (): void => {
        var2 = [];
        var3 = undefined;
        var4 = SoundInstanceState.field_1159;
        var5 = 1;
        var6 = false;
        var7 = undefined;
        var8 = false;
        var9 = 0;
        var10 = undefined;
        var11 = undefined;
        var12 = undefined;
        var13 = undefined;
        var14 = undefined;
        var15 = 0;
        var16 = 0;
        var17 = 0;
        var18 = false;
        var20 = 1;
        var21 = undefined;
        var23 = false;
        var24 = 3e3;
        var25 = 0;
        var26 = 1;
    };

    const method_7585 = (arg0?: number): void => {
        if (arg0 === undefined || arg0 <= 0) {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2: VoiceInstance = var2[var1];
                var2_2.method_1225();
            }
            var4 = SoundInstanceState.STOPPED;
            var6 = false;
        } else {
            var4 = SoundInstanceState.field_1302;
            for (let var3 = 0; var3 < var2.length; var3++) {
                const var4_2: VoiceInstance = var2[var3];
                var4_2.method_1209(0, arg0);
            }
        }
    };

    method_7586 = (): void => {
        let var1:
            | {
                  // 789 obf: bootstrap._tsz
                  method_1235: () => unknown;

                  // 789 obf: bootstrap._tso
                  method_1236: (
                      arg0: undefined,
                      arg1: undefined,
                      arg2: unknown,
                      arg3: number,
                      arg4: boolean | undefined,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean;

                  // 789 obf: bootstrap._pqb
                  method_1214: (arg0: undefined, arg1: undefined) => void;

                  // 789 obf: bootstrap.setPosition
                  setPosition: (arg0: undefined) => void;

                  // 789 obf: bootstrap.setVelocity
                  setVelocity: (arg0: undefined) => void;

                  // 789 obf: bootstrap._pqh
                  method_1217: (arg0: number, arg1: number) => void;

                  // 789 obf: bootstrap._ppv
                  method_1209: (arg0: number) => void;

                  // 789 obf: bootstrap.start
                  start: () => void;

                  // 789 obf: bootstrap._cvr
                  method_29: () => void;

                  // 789 obf: bootstrap._pqz
                  method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                  // 789 obf: bootstrap._ia
                  method_1237: () => unknown;

                  // 789 obf: bootstrap._tsx
                  method_1238: () => unknown;
              }
            | VoiceInstance;

        for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
            var1 = var2[var2_2];
            if (var1.method_1235() !== var28) {
                var2.splice(var2_2, 1);
                --var2_2;
                if (var2.length <= 0) {
                    var4 = SoundInstanceState.field_1303;
                }
            }
        }
        if (var4 === SoundInstanceState.field_1302) {
            if (var28.method_1230() === false) {
                method_7585();
            }
        }
        if (var4 === SoundInstanceState.LOADING) {
            const var3_2 = var3!.method_1206();
            if (var3_2 === SoundResourceState.field_1161) {
                var4 = SoundInstanceState.field_1301;
            }
        }
        if (var4 === SoundInstanceState.field_1301 && var6) {
            var1 = arg0.method_1239(var3!.method_1072(), var28) as {
                // 789 obf: bootstrap._tsz
                method_1235: () => unknown;

                // 789 obf: bootstrap._tso
                method_1236: (
                    arg0: undefined,
                    arg1: undefined,
                    arg2: unknown,
                    arg3: number,
                    arg4: boolean | undefined,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean;

                // 789 obf: bootstrap._pqb
                method_1214: (arg0: undefined, arg1: undefined) => void;

                // 789 obf: bootstrap.setPosition
                setPosition: (arg0: undefined) => void;

                // 789 obf: bootstrap.setVelocity
                setVelocity: (arg0: undefined) => void;

                // 789 obf: bootstrap._pqh
                method_1217: (arg0: number, arg1: number) => void;

                // 789 obf: bootstrap._ppv
                method_1209: (arg0: number) => void;

                // 789 obf: bootstrap.start
                start: () => void;

                // 789 obf: bootstrap._cvr
                method_29: () => void;

                // 789 obf: bootstrap._pqz
                method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                // 789 obf: bootstrap._ia
                method_1237: () => unknown;

                // 789 obf: bootstrap._tsx
                method_1238: () => unknown;
            };
            if (var1 !== undefined) {
                const var4_2 = arg0.method_1240().method_1089(var22);
                const var5_2 = var3!.method_1207();
                const var6_2 = (
                    var1.method_1236 as ((
                        arg0: unknown,
                        arg1: (() => unknown) | undefined,
                        arg2: typeof var4_2,
                        arg3: number,
                        arg4: typeof var7,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean) &
                        typeof var1.method_1236
                )(var5_2 ? undefined : var3!.getData(), var5_2 ? var3!.getData : undefined, var4_2, 1, var7, var8, var9, var20);
                if (var6_2 === true) {
                    var4 = SoundInstanceState.PLAYING;
                    (var1.method_1214 as ((arg0: typeof var10, arg1: typeof var11) => void) & typeof var1.method_1214)(var10, var11);
                    (var1.setPosition as ((arg0: typeof var13) => void) & typeof var1.setPosition)(var13);
                    (var1.setVelocity as ((arg0: typeof var14) => void) & typeof var1.setVelocity)(var14);
                    var1.method_1217(var15, var16);
                    var1.method_1209(var5);
                    var1.start();
                    (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                    var6 = false;
                } else {
                    var1.method_29();
                }
            }
        }
        for (let var7_2 = 0; var7_2 < var2.length; var7_2++) {
            var1 = var2[var7_2];
            var1.method_1229(var23, var24, var25, var26);
            if (var1.method_1237() || var1.method_1238()) {
                var4 = SoundInstanceState.field_1303;
                var6 = false;
                var1.method_29();
                var2.splice(var7_2, 1);
                --var7_2;
            }
        }
    };

    const var28: SoundInstance = {
        // 789 obf: bootstrap.bpi._ppu
        method_1208() {
            return var3;
        },

        // 789 obf: bootstrap.bpi._bua
        method_1206(): number {
            return var4;
        },

        // 789 obf: bootstrap.bpi._ppv
        method_1209(arg0: number): void {
            var5 = arg0;
        },

        // 789 obf: bootstrap.bpi._ppw
        method_1210(arg0: boolean): void {
            var7 = arg0;
        },

        // 789 obf: bootstrap.bpi._ppx
        method_1211() {
            return var7;
        },

        // 789 obf: bootstrap.bpi._ppy
        method_1212(arg0: boolean, arg1: number): void {
            var8 = arg0;
            var9 = arg1;
        },

        // 789 obf: bootstrap.bpi._ppz
        method_1213(): boolean {
            return var8;
        },

        // 789 obf: bootstrap.bpi._pqb
        method_1214(arg0: unknown, arg1: unknown): void {
            var10 = arg0;
            var11 = arg1;
        },

        // 789 obf: bootstrap.bpi._pqd
        method_1215(arg0: unknown): void {
            var12 = arg0;
        },

        // 789 obf: bootstrap.bpi._pqf
        method_1216() {
            return var12;
        },

        // 789 obf: bootstrap.bpi.setPosition
        setPosition(arg0: unknown): void {
            var13 = arg0;
        },

        // 789 obf: bootstrap.bpi._bct
        method_573() {
            return var13;
        },

        // 789 obf: bootstrap.bpi.setVelocity
        setVelocity(arg0: unknown): void {
            var14 = arg0;
        },

        // 789 obf: bootstrap.bpi._pqh
        method_1217(arg0: number, arg1: number): void {
            var15 = arg0;
            var16 = arg1;
        },

        // 789 obf: bootstrap.bpi._pqi
        method_1218(arg0: number): void {
            var20 = arg0;
        },

        // 789 obf: bootstrap.bpi._pqk
        method_1219(arg0: unknown): void {
            var21 = arg0;
        },

        // 789 obf: bootstrap.bpi._pql
        method_1220() {
            return var21;
        },

        // 789 obf: bootstrap.bpi._pqn
        method_1221(arg0: unknown): void {
            var22 = arg0;
        },

        // 789 obf: bootstrap.bpi._pqp
        method_1222() {
            return var22;
        },

        // 789 obf: bootstrap.bpi._dpz
        method_1223(): number {
            let var1 = -1;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                const var3 = var2[var2_2];
                const var4 = var3.method_1223();
                if (var4 > var1) {
                    var1 = var4;
                }
            }
            return var1;
        },

        // 789 obf: bootstrap.bpi._pqr
        method_1224(arg0: BufferedSoundResource): void {
            var3 = arg0;
            var5 = 1;
            var6 = false;
            var7 = false;
            var8 = false;
            var9 = -1;
            var15 = 10;
            var16 = 100;
            var20 = 1;
            var10 = undefined;
            var11 = undefined;
            var12 = undefined;
            var13 = undefined;
            var14 = undefined;
            var21 = undefined;
            var4 = SoundInstanceState.field_1300;
        },

        // 789 obf: bootstrap.bpi.start
        start(): void {
            var6 = true;
            if (var4 >= SoundInstanceState.field_1300 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },
        method_1225: method_7585,

        // 789 obf: bootstrap.bpi._pqu
        method_1226(arg0: number): void {
            var19 = arg0;
            if (arg0 > 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1241();
                }
            }
        },

        // 789 obf: bootstrap.bpi._pqw
        method_1227(): void {
            if (var4 >= SoundInstanceState.field_1300 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },

        // 789 obf: bootstrap.bpi._pqy
        method_1228(): void {
            if (var4 !== SoundInstanceState.STOPPED && var4 !== SoundInstanceState.field_1303) {
                method_7585();
            }
            method_7584();
            var4 = SoundInstanceState.field_1304;
        },

        // 789 obf: bootstrap.bpi._buh
        method_1086(): void {
            method_7586();
        },

        // 789 obf: bootstrap.bpi._pqz
        method_1229(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var23 = arg0;
            var24 = arg1;
            var25 = arg2;
            var26 = arg3;
        },

        // 789 obf: bootstrap.bpi._pra
        method_1230(): boolean {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.method_1230()) {
                    return true;
                }
            }
            return false;
        },

        // 789 obf: bootstrap.bpi._prb
        method_1231(arg0: number, arg1: boolean): void {
            var18 = arg1;
            var17 = arg0;
        },

        // 789 obf: bootstrap.bpi._prd
        method_1232(): boolean {
            var18 = false;
            return var17 !== 0;
        },

        // 789 obf: bootstrap.bpi._prf
        method_1233(): void {
            if (var17 > -1 && !var18) {
                var17--;
            }
            if (var17 === 0) {
                this.start();
            }
        },

        // 789 obf: bootstrap.bpi._prh
        method_1234(): void {
            if (var19 > -1) {
                var19--;
            }
            if (var19 === 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1242();
                }
            }
        }
    };

    return var28;
};
