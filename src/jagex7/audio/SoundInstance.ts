import type { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import type { VoiceInstance } from '../hal/audio/VoiceInstance';
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

// 780 obf: bootstrap.sf
export interface SoundInstance {
    // 780 obf: bootstrap.sf._pis
    method_1138: () => BufferedSoundResource | undefined;

    // 780 obf: bootstrap.sf._btw
    method_1183: () => number;

    // 780 obf: bootstrap.sf._piu
    method_1134: (arg0: number) => void;

    // 780 obf: bootstrap.sf._piv
    method_1185: (arg0: boolean) => void;

    // 780 obf: bootstrap.sf._piw
    method_1186: () => boolean | undefined;

    // 780 obf: bootstrap.sf._piy
    method_1187: (arg0: boolean, arg1: number) => void;

    // 780 obf: bootstrap.sf._piz
    method_1188: () => boolean;

    // 780 obf: bootstrap.sf._pjb
    method_1145: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap.sf._pjc
    method_1189: (arg0: unknown) => void;

    // 780 obf: bootstrap.sf._pjd
    method_1190: () => unknown;

    // 780 obf: bootstrap.sf.setPosition
    setPosition: (arg0: unknown) => void;

    // 780 obf: bootstrap.sf._bdj
    method_842: () => unknown;

    // 780 obf: bootstrap.sf.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 780 obf: bootstrap.sf._pje
    method_1151: (arg0: number, arg1: number) => void;

    // 780 obf: bootstrap.sf._pjg
    method_1191: (arg0: number) => void;

    // 780 obf: bootstrap.sf._pji
    method_1192: (arg0: unknown) => void;

    // 780 obf: bootstrap.sf._pjk
    method_1193: () => unknown;

    // 780 obf: bootstrap.sf._pjm
    method_1194: (arg0: unknown) => void;

    // 780 obf: bootstrap.sf._pjo
    method_1195: () => unknown;

    // 780 obf: bootstrap.sf._dpr
    method_1142: () => number;

    // 780 obf: bootstrap.sf._pjp
    method_1137: (arg0: BufferedSoundResource) => void;

    // 780 obf: bootstrap.sf.start
    start: () => void;

    // 780 obf: bootstrap.sf._pjq
    method_1136: (arg0?: number) => void;

    // 780 obf: bootstrap.sf._pjr
    method_1196: () => void;

    // 780 obf: bootstrap.sf._pjt
    method_1197: () => void;

    // 780 obf: bootstrap.sf._bue
    method_1124: () => void;

    // 780 obf: bootstrap.sf._pju
    method_1144: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 780 obf: bootstrap.sf._pjw
    method_1132: () => boolean;
}

// 780 obf: bootstrap.sf.a
// 780 obf: bootstrap.sf
export const SoundInstance = (arg0: {
    method_1174: (arg0: unknown, arg1: SoundInstance) => unknown;
    method_1173: () => { method_1127: (arg0: unknown) => unknown };
}) => {
    let method_7525: () => void;

    let var2: VoiceInstance[] = [];
    let var3: BufferedSoundResource | undefined;

    let var4: number = SoundInstanceState.field_1168;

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

    let var18: unknown;

    let var19: unknown;

    let var20 = false;
    let var21 = 3e3;
    let var22 = 0;
    let var23 = 1;

    const method_7523 = (): void => {
        var2 = [];
        var3 = undefined;
        var4 = SoundInstanceState.field_1168;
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
        var17 = 1;
        var18 = undefined;
        var20 = false;
        var21 = 3e3;
        var22 = 0;
        var23 = 1;
    };

    const method_7524 = (arg0?: number): void => {
        if (arg0 === undefined || arg0 <= 0) {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2: VoiceInstance = var2[var1];
                var2_2.method_1136();
            }
            var4 = SoundInstanceState.STOPPED;
            var6 = false;
        } else {
            var4 = SoundInstanceState.field_1208;
            for (let var3 = 0; var3 < var2.length; var3++) {
                const var4_2: VoiceInstance = var2[var3];
                var4_2.method_1134(0, arg0);
            }
        }
    };

    method_7525 = (): void => {
        let var1:
            | {
                  // 780 obf: bootstrap._tgp
                  method_1141: () => unknown;

                  // 780 obf: bootstrap._tgg
                  method_1133: (
                      arg0: undefined,
                      arg1: undefined,
                      arg2: unknown,
                      arg3: number,
                      arg4: boolean | undefined,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean;

                  // 780 obf: bootstrap._pjb
                  method_1145: (arg0: undefined, arg1: undefined) => void;

                  // 780 obf: bootstrap.setPosition
                  setPosition: (arg0: undefined) => void;

                  // 780 obf: bootstrap.setVelocity
                  setVelocity: (arg0: undefined) => void;

                  // 780 obf: bootstrap._pje
                  method_1151: (arg0: number, arg1: number) => void;

                  // 780 obf: bootstrap._piu
                  method_1134: (arg0: number) => void;

                  // 780 obf: bootstrap.start
                  start: () => void;

                  // 780 obf: bootstrap._cux
                  method_9: () => void;

                  // 780 obf: bootstrap._pju
                  method_1144: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                  // 780 obf: bootstrap._hu
                  method_1139: () => unknown;

                  // 780 obf: bootstrap._tgn
                  method_1140: () => unknown;
              }
            | VoiceInstance;

        for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
            var1 = var2[var2_2];
            if (var1.method_1141() !== var25) {
                var2.splice(var2_2, 1);
                --var2_2;
                if (var2.length <= 0) {
                    var4 = SoundInstanceState.field_1188;
                }
            }
        }
        if (var4 === SoundInstanceState.field_1208) {
            if (var25.method_1132() === false) {
                method_7524();
            }
        }
        if (var4 === SoundInstanceState.LOADING) {
            const var3_2 = var3!.method_1183();
            if (var3_2 === SoundResourceState.field_1170) {
                var4 = SoundInstanceState.field_1187;
            }
        }
        if (var4 === SoundInstanceState.field_1187 && var6) {
            var1 = arg0.method_1174(var3!.method_1099(), var25) as {
                // 780 obf: bootstrap._tgp
                method_1141: () => unknown;

                // 780 obf: bootstrap._tgg
                method_1133: (
                    arg0: undefined,
                    arg1: undefined,
                    arg2: unknown,
                    arg3: number,
                    arg4: boolean | undefined,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean;

                // 780 obf: bootstrap._pjb
                method_1145: (arg0: undefined, arg1: undefined) => void;

                // 780 obf: bootstrap.setPosition
                setPosition: (arg0: undefined) => void;

                // 780 obf: bootstrap.setVelocity
                setVelocity: (arg0: undefined) => void;

                // 780 obf: bootstrap._pje
                method_1151: (arg0: number, arg1: number) => void;

                // 780 obf: bootstrap._piu
                method_1134: (arg0: number) => void;

                // 780 obf: bootstrap.start
                start: () => void;

                // 780 obf: bootstrap._cux
                method_9: () => void;

                // 780 obf: bootstrap._pju
                method_1144: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                // 780 obf: bootstrap._hu
                method_1139: () => unknown;

                // 780 obf: bootstrap._tgn
                method_1140: () => unknown;
            };
            if (var1 !== undefined) {
                const var4_2 = arg0.method_1173().method_1127(var19);
                const var5_2 = var3!.method_1184();
                const var6_2 = (
                    var1.method_1133 as ((
                        arg0: unknown,
                        arg1: (() => unknown) | undefined,
                        arg2: typeof var4_2,
                        arg3: number,
                        arg4: typeof var7,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean) &
                        typeof var1.method_1133
                )(var5_2 ? undefined : var3!.getData(), var5_2 ? var3!.getData : undefined, var4_2, 1, var7, var8, var9, var17);
                if (var6_2 === true) {
                    var4 = SoundInstanceState.PLAYING;
                    (var1.method_1145 as ((arg0: typeof var10, arg1: typeof var11) => void) & typeof var1.method_1145)(var10, var11);
                    (var1.setPosition as ((arg0: typeof var13) => void) & typeof var1.setPosition)(var13);
                    (var1.setVelocity as ((arg0: typeof var14) => void) & typeof var1.setVelocity)(var14);
                    var1.method_1151(var15, var16);
                    var1.method_1134(var5);
                    var1.start();
                    (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                    var6 = false;
                } else {
                    var1.method_9();
                }
            }
        }
        for (let var7_2 = 0; var7_2 < var2.length; var7_2++) {
            var1 = var2[var7_2];
            var1.method_1144(var20, var21, var22, var23);
            if (var1.method_1139() || var1.method_1140()) {
                var4 = SoundInstanceState.field_1188;
                var6 = false;
                var1.method_9();
                var2.splice(var7_2, 1);
                --var7_2;
            }
        }
    };

    const var25: SoundInstance = {
        // 780 obf: bootstrap.sf._pis
        method_1138() {
            return var3;
        },

        // 780 obf: bootstrap.sf._btw
        method_1183(): number {
            return var4;
        },

        // 780 obf: bootstrap.sf._piu
        method_1134(arg0: number): void {
            var5 = arg0;
        },

        // 780 obf: bootstrap.sf._piv
        method_1185(arg0: boolean): void {
            var7 = arg0;
        },

        // 780 obf: bootstrap.sf._piw
        method_1186() {
            return var7;
        },

        // 780 obf: bootstrap.sf._piy
        method_1187(arg0: boolean, arg1: number): void {
            var8 = arg0;
            var9 = arg1;
        },

        // 780 obf: bootstrap.sf._piz
        method_1188(): boolean {
            return var8;
        },

        // 780 obf: bootstrap.sf._pjb
        method_1145(arg0: unknown, arg1: unknown): void {
            var10 = arg0;
            var11 = arg1;
        },

        // 780 obf: bootstrap.sf._pjc
        method_1189(arg0: unknown): void {
            var12 = arg0;
        },

        // 780 obf: bootstrap.sf._pjd
        method_1190() {
            return var12;
        },

        // 780 obf: bootstrap.sf.setPosition
        setPosition(arg0: unknown): void {
            var13 = arg0;
        },

        // 780 obf: bootstrap.sf._bdj
        method_842() {
            return var13;
        },

        // 780 obf: bootstrap.sf.setVelocity
        setVelocity(arg0: unknown): void {
            var14 = arg0;
        },

        // 780 obf: bootstrap.sf._pje
        method_1151(arg0: number, arg1: number): void {
            var15 = arg0;
            var16 = arg1;
        },

        // 780 obf: bootstrap.sf._pjg
        method_1191(arg0: number): void {
            var17 = arg0;
        },

        // 780 obf: bootstrap.sf._pji
        method_1192(arg0: unknown): void {
            var18 = arg0;
        },

        // 780 obf: bootstrap.sf._pjk
        method_1193() {
            return var18;
        },

        // 780 obf: bootstrap.sf._pjm
        method_1194(arg0: unknown): void {
            var19 = arg0;
        },

        // 780 obf: bootstrap.sf._pjo
        method_1195() {
            return var19;
        },

        // 780 obf: bootstrap.sf._dpr
        method_1142(): number {
            let var1 = -1;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                const var3 = var2[var2_2];
                const var4 = var3.method_1142();
                if (var4 > var1) {
                    var1 = var4;
                }
            }
            return var1;
        },

        // 780 obf: bootstrap.sf._pjp
        method_1137(arg0: BufferedSoundResource): void {
            var3 = arg0;
            var5 = 1;
            var6 = false;
            var7 = false;
            var8 = false;
            var9 = -1;
            var15 = 10;
            var16 = 100;
            var17 = 1;
            var10 = undefined;
            var11 = undefined;
            var12 = undefined;
            var13 = undefined;
            var14 = undefined;
            var18 = undefined;
            var4 = SoundInstanceState.field_1207;
        },

        // 780 obf: bootstrap.sf.start
        start(): void {
            var6 = true;
            if (var4 >= SoundInstanceState.field_1207 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },
        method_1136: method_7524,

        // 780 obf: bootstrap.sf._pjr
        method_1196(): void {
            if (var4 >= SoundInstanceState.field_1207 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },

        // 780 obf: bootstrap.sf._pjt
        method_1197(): void {
            if (var4 !== SoundInstanceState.STOPPED && var4 !== SoundInstanceState.field_1188) {
                method_7524();
            }
            method_7523();
            var4 = SoundInstanceState.field_1209;
        },

        // 780 obf: bootstrap.sf._bue
        method_1124(): void {
            method_7525();
        },

        // 780 obf: bootstrap.sf._pju
        method_1144(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var20 = arg0;
            var21 = arg1;
            var22 = arg2;
            var23 = arg3;
        },

        method_1132(): boolean {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.method_1132()) {
                    return true;
                }
            }
            return false;
        }
    };

    return var25;
};
