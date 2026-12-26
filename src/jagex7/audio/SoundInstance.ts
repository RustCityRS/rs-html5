import type { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import type { VoiceInstance } from '../hal/audio/VoiceInstance';
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

// 854 obf: bootstrap.byi
export interface SoundInstance {
    // 854 obf: bootstrap.byi._qhg
    method_1027: () => BufferedSoundResource | undefined;

    // 854 obf: bootstrap.byi._buk
    method_1025: () => number;

    // 854 obf: bootstrap.byi._qhi
    method_1028: (arg0: number) => void;

    // 854 obf: bootstrap.byi._qhk
    method_1029: (arg0: boolean) => void;

    // 854 obf: bootstrap.byi._qhm
    method_1030: () => boolean | undefined;

    // 854 obf: bootstrap.byi._qhn
    method_1031: (arg0: boolean, arg1: number) => void;

    // 854 obf: bootstrap.byi._qho
    method_1032: () => boolean;

    // 854 obf: bootstrap.byi._qhq
    method_1033: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap.byi._qhs
    method_1034: (arg0: unknown) => void;

    // 854 obf: bootstrap.byi._qhu
    method_1035: () => unknown;

    // 854 obf: bootstrap.byi.setPosition
    setPosition: (arg0: unknown) => void;

    // 854 obf: bootstrap.byi._bdg
    method_828: () => unknown;

    // 854 obf: bootstrap.byi.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 854 obf: bootstrap.byi._qhw
    method_1036: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.byi._qhy
    method_1037: (arg0: number) => void;

    // 854 obf: bootstrap.byi._qia
    method_1038: (arg0: unknown) => void;

    // 854 obf: bootstrap.byi._qib
    method_1039: () => unknown;

    // 854 obf: bootstrap.byi._qid
    method_1040: (arg0: unknown) => void;

    // 854 obf: bootstrap.byi._qie
    method_1041: () => unknown;

    // 854 obf: bootstrap.byi._dpn
    method_976: () => number;

    // 854 obf: bootstrap.byi._qif
    method_1042: (arg0: BufferedSoundResource) => void;

    // 854 obf: bootstrap.byi.start
    start: () => void;

    // 854 obf: bootstrap.byi._qih
    method_1043: (arg0?: number) => void;

    // 854 obf: bootstrap.byi._qii
    method_1044: (arg0: number) => void;

    // 854 obf: bootstrap.byi._qij
    method_1045: () => void;

    // 854 obf: bootstrap.byi._qil
    method_1046: () => void;

    // 854 obf: bootstrap.byi._bur
    method_1047: () => void;

    // 854 obf: bootstrap.byi._qin
    method_1048: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: bootstrap.byi._qip
    method_1049: () => boolean;

    // 854 obf: bootstrap.byi._qiq
    method_1050: (arg0: number, arg1: boolean) => void;

    // 854 obf: bootstrap.byi._qir
    method_1051: () => boolean;

    // 854 obf: bootstrap.byi._qit
    method_1052: () => void;

    // 854 obf: bootstrap.byi._qiv
    method_1053: () => void;
}

// 854 obf: bootstrap.byi.a
// 854 obf: bootstrap.byi
export const SoundInstance = (arg0: {
    method_1057: (arg0: unknown, arg1: SoundInstance) => unknown;
    method_1058: () => { method_1059: (arg0: unknown) => unknown };
}) => {
    let method_7665: () => void;

    let var2: VoiceInstance[] = [];
    let var3: BufferedSoundResource | undefined;

    let var4: number = SoundInstanceState.field_936;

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

    const method_7663 = (): void => {
        var2 = [];
        var3 = undefined;
        var4 = SoundInstanceState.field_936;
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

    const method_7664 = (arg0?: number): void => {
        if (arg0 === undefined || arg0 <= 0) {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2: VoiceInstance = var2[var1];
                var2_2.method_1043();
            }
            var4 = SoundInstanceState.STOPPED;
            var6 = false;
        } else {
            var4 = SoundInstanceState.field_1101;
            for (let var3 = 0; var3 < var2.length; var3++) {
                const var4_2: VoiceInstance = var2[var3];
                var4_2.method_1028(0, arg0);
            }
        }
    };

    method_7665 = (): void => {
        let var1:
            | {
                  // 854 obf: bootstrap._uur
                  method_1054: () => unknown;

                  // 854 obf: bootstrap._uug
                  method_1055: (
                      arg0: undefined,
                      arg1: undefined,
                      arg2: unknown,
                      arg3: number,
                      arg4: boolean | undefined,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean;

                  // 854 obf: bootstrap._qhq
                  method_1033: (arg0: undefined, arg1: undefined) => void;

                  // 854 obf: bootstrap.setPosition
                  setPosition: (arg0: undefined) => void;

                  // 854 obf: bootstrap.setVelocity
                  setVelocity: (arg0: undefined) => void;

                  // 854 obf: bootstrap._qhw
                  method_1036: (arg0: number, arg1: number) => void;

                  // 854 obf: bootstrap._qhi
                  method_1028: (arg0: number) => void;

                  // 854 obf: bootstrap.start
                  start: () => void;

                  // 854 obf: bootstrap._cws
                  method_3: () => void;

                  // 854 obf: bootstrap._qin
                  method_1048: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                  // 854 obf: bootstrap._ir
                  method_789: () => unknown;

                  // 854 obf: bootstrap._uuq
                  method_1056: () => unknown;
              }
            | VoiceInstance;

        for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
            var1 = var2[var2_2];
            if (var1.method_1054() !== var28) {
                var2.splice(var2_2, 1);
                --var2_2;
                if (var2.length <= 0) {
                    var4 = SoundInstanceState.field_940;
                }
            }
        }
        if (var4 === SoundInstanceState.field_1101) {
            if (var28.method_1049() === false) {
                method_7664();
            }
        }
        if (var4 === SoundInstanceState.LOADING) {
            const var3_2 = var3!.method_1025();
            if (var3_2 === SoundResourceState.field_1112) {
                var4 = SoundInstanceState.field_939;
            }
        }
        if (var4 === SoundInstanceState.field_939 && var6) {
            var1 = arg0.method_1057(var3!.method_353(), var28) as {
                // 854 obf: bootstrap._uur
                method_1054: () => unknown;

                // 854 obf: bootstrap._uug
                method_1055: (
                    arg0: undefined,
                    arg1: undefined,
                    arg2: unknown,
                    arg3: number,
                    arg4: boolean | undefined,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean;

                // 854 obf: bootstrap._qhq
                method_1033: (arg0: undefined, arg1: undefined) => void;

                // 854 obf: bootstrap.setPosition
                setPosition: (arg0: undefined) => void;

                // 854 obf: bootstrap.setVelocity
                setVelocity: (arg0: undefined) => void;

                // 854 obf: bootstrap._qhw
                method_1036: (arg0: number, arg1: number) => void;

                // 854 obf: bootstrap._qhi
                method_1028: (arg0: number) => void;

                // 854 obf: bootstrap.start
                start: () => void;

                // 854 obf: bootstrap._cws
                method_3: () => void;

                // 854 obf: bootstrap._qin
                method_1048: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                // 854 obf: bootstrap._ir
                method_789: () => unknown;

                // 854 obf: bootstrap._uuq
                method_1056: () => unknown;
            };
            if (var1 !== undefined) {
                const var4_2 = arg0.method_1058().method_1059(var22);
                const var5_2 = var3!.method_1026();
                const var6_2 = (
                    var1.method_1055 as ((
                        arg0: unknown,
                        arg1: (() => unknown) | undefined,
                        arg2: typeof var4_2,
                        arg3: number,
                        arg4: typeof var7,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean) &
                        typeof var1.method_1055
                )(var5_2 ? undefined : var3!.getData(), var5_2 ? var3!.getData : undefined, var4_2, 1, var7, var8, var9, var20);
                if (var6_2 === true) {
                    var4 = SoundInstanceState.PLAYING;
                    (var1.method_1033 as ((arg0: typeof var10, arg1: typeof var11) => void) & typeof var1.method_1033)(var10, var11);
                    (var1.setPosition as ((arg0: typeof var13) => void) & typeof var1.setPosition)(var13);
                    (var1.setVelocity as ((arg0: typeof var14) => void) & typeof var1.setVelocity)(var14);
                    var1.method_1036(var15, var16);
                    var1.method_1028(var5);
                    var1.start();
                    (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                    var6 = false;
                } else {
                    var1.method_3();
                }
            }
        }
        for (let var7_2 = 0; var7_2 < var2.length; var7_2++) {
            var1 = var2[var7_2];
            var1.method_1048(var23, var24, var25, var26);
            if (var1.method_789() || var1.method_1056()) {
                var4 = SoundInstanceState.field_940;
                var6 = false;
                var1.method_3();
                var2.splice(var7_2, 1);
                --var7_2;
            }
        }
    };

    const var28: SoundInstance = {
        // 854 obf: bootstrap.byi._qhg
        method_1027() {
            return var3;
        },

        // 854 obf: bootstrap.byi._buk
        method_1025(): number {
            return var4;
        },

        // 854 obf: bootstrap.byi._qhi
        method_1028(arg0: number): void {
            var5 = arg0;
        },

        // 854 obf: bootstrap.byi._qhk
        method_1029(arg0: boolean): void {
            var7 = arg0;
        },

        // 854 obf: bootstrap.byi._qhm
        method_1030() {
            return var7;
        },

        // 854 obf: bootstrap.byi._qhn
        method_1031(arg0: boolean, arg1: number): void {
            var8 = arg0;
            var9 = arg1;
        },

        // 854 obf: bootstrap.byi._qho
        method_1032(): boolean {
            return var8;
        },

        // 854 obf: bootstrap.byi._qhq
        method_1033(arg0: unknown, arg1: unknown): void {
            var10 = arg0;
            var11 = arg1;
        },

        // 854 obf: bootstrap.byi._qhs
        method_1034(arg0: unknown): void {
            var12 = arg0;
        },

        // 854 obf: bootstrap.byi._qhu
        method_1035() {
            return var12;
        },

        // 854 obf: bootstrap.byi.setPosition
        setPosition(arg0: unknown): void {
            var13 = arg0;
        },

        // 854 obf: bootstrap.byi._bdg
        method_828() {
            return var13;
        },

        // 854 obf: bootstrap.byi.setVelocity
        setVelocity(arg0: unknown): void {
            var14 = arg0;
        },

        // 854 obf: bootstrap.byi._qhw
        method_1036(arg0: number, arg1: number): void {
            var15 = arg0;
            var16 = arg1;
        },

        // 854 obf: bootstrap.byi._qhy
        method_1037(arg0: number): void {
            var20 = arg0;
        },

        // 854 obf: bootstrap.byi._qia
        method_1038(arg0: unknown): void {
            var21 = arg0;
        },

        // 854 obf: bootstrap.byi._qib
        method_1039() {
            return var21;
        },

        // 854 obf: bootstrap.byi._qid
        method_1040(arg0: unknown): void {
            var22 = arg0;
        },

        // 854 obf: bootstrap.byi._qie
        method_1041() {
            return var22;
        },

        // 854 obf: bootstrap.byi._dpn
        method_976(): number {
            let var1 = -1;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                const var3 = var2[var2_2];
                const var4 = var3.method_976();
                if (var4 > var1) {
                    var1 = var4;
                }
            }
            return var1;
        },

        // 854 obf: bootstrap.byi._qif
        method_1042(arg0: BufferedSoundResource): void {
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
            var4 = SoundInstanceState.field_1100;
        },

        // 854 obf: bootstrap.byi.start
        start(): void {
            var6 = true;
            if (var4 >= SoundInstanceState.field_1100 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },
        method_1043: method_7664,

        // 854 obf: bootstrap.byi._qii
        method_1044(arg0: number): void {
            var19 = arg0;
            if (arg0 > 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1060();
                }
            }
        },

        // 854 obf: bootstrap.byi._qij
        method_1045(): void {
            if (var4 >= SoundInstanceState.field_1100 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },

        // 854 obf: bootstrap.byi._qil
        method_1046(): void {
            if (var4 !== SoundInstanceState.STOPPED && var4 !== SoundInstanceState.field_940) {
                method_7664();
            }
            method_7663();
            var4 = SoundInstanceState.field_1102;
        },

        // 854 obf: bootstrap.byi._bur
        method_1047(): void {
            method_7665();
        },

        // 854 obf: bootstrap.byi._qin
        method_1048(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var23 = arg0;
            var24 = arg1;
            var25 = arg2;
            var26 = arg3;
        },

        // 854 obf: bootstrap.byi._qip
        method_1049(): boolean {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.method_1049()) {
                    return true;
                }
            }
            return false;
        },

        // 854 obf: bootstrap.byi._qiq
        method_1050(arg0: number, arg1: boolean): void {
            var18 = arg1;
            var17 = arg0;
        },

        // 854 obf: bootstrap.byi._qir
        method_1051(): boolean {
            var18 = false;
            return var17 !== 0;
        },

        // 854 obf: bootstrap.byi._qit
        method_1052(): void {
            if (var17 > -1 && !var18) {
                var17--;
            }
            if (var17 === 0) {
                this.start();
            }
        },

        // 854 obf: bootstrap.byi._qiv
        method_1053(): void {
            if (var19 > -1) {
                var19--;
            }
            if (var19 === 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1061();
                }
            }
        }
    };

    return var28;
};
