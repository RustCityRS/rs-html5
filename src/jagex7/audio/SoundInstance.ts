import type { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import type { VoiceInstance } from '../hal/audio/VoiceInstance';
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

// 831 obf: bootstrap.btg
export interface SoundInstance {
    // 831 obf: bootstrap.btg._qfs
    method_1212: () => BufferedSoundResource | undefined;

    // 831 obf: bootstrap.btg._buu
    method_1210: () => number;

    // 831 obf: bootstrap.btg._qfu
    method_1213: (arg0: number) => void;

    // 831 obf: bootstrap.btg._qfv
    method_1214: (arg0: boolean) => void;

    // 831 obf: bootstrap.btg._qfw
    method_1215: () => boolean | undefined;

    // 831 obf: bootstrap.btg._qfx
    method_1216: (arg0: boolean, arg1: number) => void;

    // 831 obf: bootstrap.btg._qfy
    method_1217: () => boolean;

    // 831 obf: bootstrap.btg._qga
    method_1218: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap.btg._qgb
    method_1219: (arg0: unknown) => void;

    // 831 obf: bootstrap.btg._qgc
    method_1220: () => unknown;

    // 831 obf: bootstrap.btg.setPosition
    setPosition: (arg0: unknown) => void;

    // 831 obf: bootstrap.btg._bdx
    method_942: () => unknown;

    // 831 obf: bootstrap.btg.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 831 obf: bootstrap.btg._qge
    method_1221: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.btg._qgg
    method_1222: (arg0: number) => void;

    // 831 obf: bootstrap.btg._qgi
    method_1223: (arg0: unknown) => void;

    // 831 obf: bootstrap.btg._qgj
    method_1224: () => unknown;

    // 831 obf: bootstrap.btg._qgk
    method_1225: (arg0: unknown) => void;

    // 831 obf: bootstrap.btg._qgl
    method_1226: () => unknown;

    // 831 obf: bootstrap.btg._drr
    method_1227: () => number;

    // 831 obf: bootstrap.btg._qgn
    method_1228: (arg0: BufferedSoundResource) => void;

    // 831 obf: bootstrap.btg.start
    start: () => void;

    // 831 obf: bootstrap.btg._qgp
    method_1229: (arg0?: number) => void;

    // 831 obf: bootstrap.btg._qgr
    method_1230: (arg0: number) => void;

    // 831 obf: bootstrap.btg._qgs
    method_1231: () => void;

    // 831 obf: bootstrap.btg._qgu
    method_1232: () => void;

    // 831 obf: bootstrap.btg._bvb
    method_1177: () => void;

    // 831 obf: bootstrap.btg._qgw
    method_1233: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 831 obf: bootstrap.btg._qgy
    method_1234: () => boolean;

    // 831 obf: bootstrap.btg._qha
    method_1235: (arg0: number, arg1: boolean) => void;

    // 831 obf: bootstrap.btg._qhb
    method_1236: () => boolean;

    // 831 obf: bootstrap.btg._qhd
    method_1237: () => void;

    // 831 obf: bootstrap.btg._qhf
    method_1238: () => void;
}

// 831 obf: bootstrap.btg.a
// 831 obf: bootstrap.btg
export const SoundInstance = (arg0: {
    method_1242: (arg0: unknown, arg1: SoundInstance) => unknown;
    method_1243: () => { method_1180: (arg0: unknown) => unknown };
}) => {
    let method_7679: () => void;

    let var2: VoiceInstance[] = [];
    let var3: BufferedSoundResource | undefined;

    let var4: number = SoundInstanceState.field_1626;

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

    const method_7677 = (): void => {
        var2 = [];
        var3 = undefined;
        var4 = SoundInstanceState.field_1626;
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

    const method_7678 = (arg0?: number): void => {
        if (arg0 === undefined || arg0 <= 0) {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2: VoiceInstance = var2[var1];
                var2_2.method_1229();
            }
            var4 = SoundInstanceState.STOPPED;
            var6 = false;
        } else {
            var4 = SoundInstanceState.field_1648;
            for (let var3 = 0; var3 < var2.length; var3++) {
                const var4_2: VoiceInstance = var2[var3];
                var4_2.method_1213(0, arg0);
            }
        }
    };

    method_7679 = (): void => {
        let var1:
            | {
                  // 831 obf: bootstrap._urt
                  method_1239: () => unknown;

                  // 831 obf: bootstrap._uri
                  method_1240: (
                      arg0: undefined,
                      arg1: undefined,
                      arg2: unknown,
                      arg3: number,
                      arg4: boolean | undefined,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean;

                  // 831 obf: bootstrap._qga
                  method_1218: (arg0: undefined, arg1: undefined) => void;

                  // 831 obf: bootstrap.setPosition
                  setPosition: (arg0: undefined) => void;

                  // 831 obf: bootstrap.setVelocity
                  setVelocity: (arg0: undefined) => void;

                  // 831 obf: bootstrap._qge
                  method_1221: (arg0: number, arg1: number) => void;

                  // 831 obf: bootstrap._qfu
                  method_1213: (arg0: number) => void;

                  // 831 obf: bootstrap.start
                  start: () => void;

                  // 831 obf: bootstrap._cww
                  method_23: () => void;

                  // 831 obf: bootstrap._qgw
                  method_1233: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                  // 831 obf: bootstrap._ie
                  method_1083: () => unknown;

                  // 831 obf: bootstrap._urs
                  method_1241: () => unknown;
              }
            | VoiceInstance;

        for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
            var1 = var2[var2_2];
            if (var1.method_1239() !== var28) {
                var2.splice(var2_2, 1);
                --var2_2;
                if (var2.length <= 0) {
                    var4 = SoundInstanceState.field_1630;
                }
            }
        }
        if (var4 === SoundInstanceState.field_1648) {
            if (var28.method_1234() === false) {
                method_7678();
            }
        }
        if (var4 === SoundInstanceState.LOADING) {
            const var3_2 = var3!.method_1210();
            if (var3_2 === SoundResourceState.field_1710) {
                var4 = SoundInstanceState.field_1629;
            }
        }
        if (var4 === SoundInstanceState.field_1629 && var6) {
            var1 = arg0.method_1242(var3!.method_1163(), var28) as {
                // 831 obf: bootstrap._urt
                method_1239: () => unknown;

                // 831 obf: bootstrap._uri
                method_1240: (
                    arg0: undefined,
                    arg1: undefined,
                    arg2: unknown,
                    arg3: number,
                    arg4: boolean | undefined,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean;

                // 831 obf: bootstrap._qga
                method_1218: (arg0: undefined, arg1: undefined) => void;

                // 831 obf: bootstrap.setPosition
                setPosition: (arg0: undefined) => void;

                // 831 obf: bootstrap.setVelocity
                setVelocity: (arg0: undefined) => void;

                // 831 obf: bootstrap._qge
                method_1221: (arg0: number, arg1: number) => void;

                // 831 obf: bootstrap._qfu
                method_1213: (arg0: number) => void;

                // 831 obf: bootstrap.start
                start: () => void;

                // 831 obf: bootstrap._cww
                method_23: () => void;

                // 831 obf: bootstrap._qgw
                method_1233: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                // 831 obf: bootstrap._ie
                method_1083: () => unknown;

                // 831 obf: bootstrap._urs
                method_1241: () => unknown;
            };
            if (var1 !== undefined) {
                const var4_2 = arg0.method_1243().method_1180(var22);
                const var5_2 = var3!.method_1211();
                const var6_2 = (
                    var1.method_1240 as ((
                        arg0: unknown,
                        arg1: (() => unknown) | undefined,
                        arg2: typeof var4_2,
                        arg3: number,
                        arg4: typeof var7,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean) &
                        typeof var1.method_1240
                )(var5_2 ? undefined : var3!.getData(), var5_2 ? var3!.getData : undefined, var4_2, 1, var7, var8, var9, var20);
                if (var6_2 === true) {
                    var4 = SoundInstanceState.PLAYING;
                    (var1.method_1218 as ((arg0: typeof var10, arg1: typeof var11) => void) & typeof var1.method_1218)(var10, var11);
                    (var1.setPosition as ((arg0: typeof var13) => void) & typeof var1.setPosition)(var13);
                    (var1.setVelocity as ((arg0: typeof var14) => void) & typeof var1.setVelocity)(var14);
                    var1.method_1221(var15, var16);
                    var1.method_1213(var5);
                    var1.start();
                    (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                    var6 = false;
                } else {
                    var1.method_23();
                }
            }
        }
        for (let var7_2 = 0; var7_2 < var2.length; var7_2++) {
            var1 = var2[var7_2];
            var1.method_1233(var23, var24, var25, var26);
            if (var1.method_1083() || var1.method_1241()) {
                var4 = SoundInstanceState.field_1630;
                var6 = false;
                var1.method_23();
                var2.splice(var7_2, 1);
                --var7_2;
            }
        }
    };

    const var28: SoundInstance = {
        // 831 obf: bootstrap.btg._qfs
        method_1212() {
            return var3;
        },

        // 831 obf: bootstrap.btg._buu
        method_1210(): number {
            return var4;
        },

        // 831 obf: bootstrap.btg._qfu
        method_1213(arg0: number): void {
            var5 = arg0;
        },

        // 831 obf: bootstrap.btg._qfv
        method_1214(arg0: boolean): void {
            var7 = arg0;
        },

        // 831 obf: bootstrap.btg._qfw
        method_1215() {
            return var7;
        },

        // 831 obf: bootstrap.btg._qfx
        method_1216(arg0: boolean, arg1: number): void {
            var8 = arg0;
            var9 = arg1;
        },

        // 831 obf: bootstrap.btg._qfy
        method_1217(): boolean {
            return var8;
        },

        // 831 obf: bootstrap.btg._qga
        method_1218(arg0: unknown, arg1: unknown): void {
            var10 = arg0;
            var11 = arg1;
        },

        // 831 obf: bootstrap.btg._qgb
        method_1219(arg0: unknown): void {
            var12 = arg0;
        },

        // 831 obf: bootstrap.btg._qgc
        method_1220() {
            return var12;
        },

        // 831 obf: bootstrap.btg.setPosition
        setPosition(arg0: unknown): void {
            var13 = arg0;
        },

        // 831 obf: bootstrap.btg._bdx
        method_942() {
            return var13;
        },

        // 831 obf: bootstrap.btg.setVelocity
        setVelocity(arg0: unknown): void {
            var14 = arg0;
        },

        // 831 obf: bootstrap.btg._qge
        method_1221(arg0: number, arg1: number): void {
            var15 = arg0;
            var16 = arg1;
        },

        // 831 obf: bootstrap.btg._qgg
        method_1222(arg0: number): void {
            var20 = arg0;
        },

        // 831 obf: bootstrap.btg._qgi
        method_1223(arg0: unknown): void {
            var21 = arg0;
        },

        // 831 obf: bootstrap.btg._qgj
        method_1224() {
            return var21;
        },

        // 831 obf: bootstrap.btg._qgk
        method_1225(arg0: unknown): void {
            var22 = arg0;
        },

        // 831 obf: bootstrap.btg._qgl
        method_1226() {
            return var22;
        },

        // 831 obf: bootstrap.btg._drr
        method_1227(): number {
            let var1 = -1;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                const var3 = var2[var2_2];
                const var4 = var3.method_1227();
                if (var4 > var1) {
                    var1 = var4;
                }
            }
            return var1;
        },

        // 831 obf: bootstrap.btg._qgn
        method_1228(arg0: BufferedSoundResource): void {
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
            var4 = SoundInstanceState.field_1647;
        },

        // 831 obf: bootstrap.btg.start
        start(): void {
            var6 = true;
            if (var4 >= SoundInstanceState.field_1647 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },
        method_1229: method_7678,

        // 831 obf: bootstrap.btg._qgr
        method_1230(arg0: number): void {
            var19 = arg0;
            if (arg0 > 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1244();
                }
            }
        },

        // 831 obf: bootstrap.btg._qgs
        method_1231(): void {
            if (var4 >= SoundInstanceState.field_1647 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },

        // 831 obf: bootstrap.btg._qgu
        method_1232(): void {
            if (var4 !== SoundInstanceState.STOPPED && var4 !== SoundInstanceState.field_1630) {
                method_7678();
            }
            method_7677();
            var4 = SoundInstanceState.field_1649;
        },

        // 831 obf: bootstrap.btg._bvb
        method_1177(): void {
            method_7679();
        },

        // 831 obf: bootstrap.btg._qgw
        method_1233(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var23 = arg0;
            var24 = arg1;
            var25 = arg2;
            var26 = arg3;
        },

        // 831 obf: bootstrap.btg._qgy
        method_1234(): boolean {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.method_1234()) {
                    return true;
                }
            }
            return false;
        },

        // 831 obf: bootstrap.btg._qha
        method_1235(arg0: number, arg1: boolean): void {
            var18 = arg1;
            var17 = arg0;
        },

        // 831 obf: bootstrap.btg._qhb
        method_1236(): boolean {
            var18 = false;
            return var17 !== 0;
        },

        // 831 obf: bootstrap.btg._qhd
        method_1237(): void {
            if (var17 > -1 && !var18) {
                var17--;
            }
            if (var17 === 0) {
                this.start();
            }
        },

        // 831 obf: bootstrap.btg._qhf
        method_1238(): void {
            if (var19 > -1) {
                var19--;
            }
            if (var19 === 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1245();
                }
            }
        }
    };

    return var28;
};
