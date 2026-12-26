import type { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import type { VoiceInstance } from '../hal/audio/VoiceInstance';
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

// 822 obf: bootstrap.bzi
export interface SoundInstance {
    // 822 obf: bootstrap.bzi._pya
    method_1296: () => BufferedSoundResource | undefined;

    // 822 obf: bootstrap.bzi._bue
    method_1294: () => number;

    // 822 obf: bootstrap.bzi._pyc
    method_1297: (arg0: number) => void;

    // 822 obf: bootstrap.bzi._pye
    method_1298: (arg0: boolean) => void;

    // 822 obf: bootstrap.bzi._pyg
    method_1299: () => boolean | undefined;

    // 822 obf: bootstrap.bzi._pyi
    method_1300: (arg0: boolean, arg1: number) => void;

    // 822 obf: bootstrap.bzi._pyk
    method_1301: () => boolean;

    // 822 obf: bootstrap.bzi._pym
    method_1302: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap.bzi._pyn
    method_1303: (arg0: unknown) => void;

    // 822 obf: bootstrap.bzi._pyo
    method_1304: () => unknown;

    // 822 obf: bootstrap.bzi.setPosition
    setPosition: (arg0: unknown) => void;

    // 822 obf: bootstrap.bzi._bdn
    method_347: () => unknown;

    // 822 obf: bootstrap.bzi.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 822 obf: bootstrap.bzi._pyq
    method_1305: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.bzi._pyr
    method_1306: (arg0: number) => void;

    // 822 obf: bootstrap.bzi._pyt
    method_1307: (arg0: unknown) => void;

    // 822 obf: bootstrap.bzi._pyv
    method_1308: () => unknown;

    // 822 obf: bootstrap.bzi._pyx
    method_1309: (arg0: unknown) => void;

    // 822 obf: bootstrap.bzi._pyz
    method_1310: () => unknown;

    // 822 obf: bootstrap.bzi._dro
    method_1058: () => number;

    // 822 obf: bootstrap.bzi._pzb
    method_1311: (arg0: BufferedSoundResource) => void;

    // 822 obf: bootstrap.bzi.start
    start: () => void;

    // 822 obf: bootstrap.bzi._pzd
    method_1312: (arg0?: number) => void;

    // 822 obf: bootstrap.bzi._pze
    method_1313: (arg0: number) => void;

    // 822 obf: bootstrap.bzi._pzg
    method_1314: () => void;

    // 822 obf: bootstrap.bzi._pzh
    method_1315: () => void;

    // 822 obf: bootstrap.bzi._bul
    method_1316: () => void;

    // 822 obf: bootstrap.bzi._pzj
    method_1317: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: bootstrap.bzi._pzk
    method_1318: () => boolean;

    // 822 obf: bootstrap.bzi._pzm
    method_1319: (arg0: number, arg1: boolean) => void;

    // 822 obf: bootstrap.bzi._pzo
    method_1320: () => boolean;

    // 822 obf: bootstrap.bzi._pzp
    method_1321: () => void;

    // 822 obf: bootstrap.bzi._pzq
    method_1322: () => void;
}

// 822 obf: bootstrap.bzi.a
// 822 obf: bootstrap.bzi
export const SoundInstance = (arg0: {
    method_1326: (arg0: unknown, arg1: SoundInstance) => unknown;
    method_1327: () => { method_1328: (arg0: unknown) => unknown };
}) => {
    let method_7720: () => void;

    let var2: VoiceInstance[] = [];
    let var3: BufferedSoundResource | undefined;

    let var4: number = SoundInstanceState.field_1054;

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

    const method_7718 = (): void => {
        var2 = [];
        var3 = undefined;
        var4 = SoundInstanceState.field_1054;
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

    const method_7719 = (arg0?: number): void => {
        if (arg0 === undefined || arg0 <= 0) {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2: VoiceInstance = var2[var1];
                var2_2.method_1312();
            }
            var4 = SoundInstanceState.STOPPED;
            var6 = false;
        } else {
            var4 = SoundInstanceState.field_1057;
            for (let var3 = 0; var3 < var2.length; var3++) {
                const var4_2: VoiceInstance = var2[var3];
                var4_2.method_1297(0, arg0);
            }
        }
    };

    method_7720 = (): void => {
        let var1:
            | {
                  // 822 obf: bootstrap._uhp
                  method_1323: () => unknown;

                  // 822 obf: bootstrap._uhe
                  method_1324: (
                      arg0: undefined,
                      arg1: undefined,
                      arg2: unknown,
                      arg3: number,
                      arg4: boolean | undefined,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean;

                  // 822 obf: bootstrap._pym
                  method_1302: (arg0: undefined, arg1: undefined) => void;

                  // 822 obf: bootstrap.setPosition
                  setPosition: (arg0: undefined) => void;

                  // 822 obf: bootstrap.setVelocity
                  setVelocity: (arg0: undefined) => void;

                  // 822 obf: bootstrap._pyq
                  method_1305: (arg0: number, arg1: number) => void;

                  // 822 obf: bootstrap._pyc
                  method_1297: (arg0: number) => void;

                  // 822 obf: bootstrap.start
                  start: () => void;

                  // 822 obf: bootstrap._cwn
                  method_3: () => void;

                  // 822 obf: bootstrap._pzj
                  method_1317: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                  // 822 obf: bootstrap._ic
                  method_1044: () => unknown;

                  // 822 obf: bootstrap._uho
                  method_1325: () => unknown;
              }
            | VoiceInstance;

        for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
            var1 = var2[var2_2];
            if (var1.method_1323() !== var28) {
                var2.splice(var2_2, 1);
                --var2_2;
                if (var2.length <= 0) {
                    var4 = SoundInstanceState.field_1058;
                }
            }
        }
        if (var4 === SoundInstanceState.field_1057) {
            if (var28.method_1318() === false) {
                method_7719();
            }
        }
        if (var4 === SoundInstanceState.LOADING) {
            const var3_2 = var3!.method_1294();
            if (var3_2 === SoundResourceState.field_1099) {
                var4 = SoundInstanceState.field_1056;
            }
        }
        if (var4 === SoundInstanceState.field_1056 && var6) {
            var1 = arg0.method_1326(var3!.method_24(), var28) as {
                // 822 obf: bootstrap._uhp
                method_1323: () => unknown;

                // 822 obf: bootstrap._uhe
                method_1324: (
                    arg0: undefined,
                    arg1: undefined,
                    arg2: unknown,
                    arg3: number,
                    arg4: boolean | undefined,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean;

                // 822 obf: bootstrap._pym
                method_1302: (arg0: undefined, arg1: undefined) => void;

                // 822 obf: bootstrap.setPosition
                setPosition: (arg0: undefined) => void;

                // 822 obf: bootstrap.setVelocity
                setVelocity: (arg0: undefined) => void;

                // 822 obf: bootstrap._pyq
                method_1305: (arg0: number, arg1: number) => void;

                // 822 obf: bootstrap._pyc
                method_1297: (arg0: number) => void;

                // 822 obf: bootstrap.start
                start: () => void;

                // 822 obf: bootstrap._cwn
                method_3: () => void;

                // 822 obf: bootstrap._pzj
                method_1317: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                // 822 obf: bootstrap._ic
                method_1044: () => unknown;

                // 822 obf: bootstrap._uho
                method_1325: () => unknown;
            };
            if (var1 !== undefined) {
                const var4_2 = arg0.method_1327().method_1328(var22);
                const var5_2 = var3!.method_1295();
                const var6_2 = (
                    var1.method_1324 as ((
                        arg0: unknown,
                        arg1: (() => unknown) | undefined,
                        arg2: typeof var4_2,
                        arg3: number,
                        arg4: typeof var7,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean) &
                        typeof var1.method_1324
                )(var5_2 ? undefined : var3!.getData(), var5_2 ? var3!.getData : undefined, var4_2, 1, var7, var8, var9, var20);
                if (var6_2 === true) {
                    var4 = SoundInstanceState.PLAYING;
                    (var1.method_1302 as ((arg0: typeof var10, arg1: typeof var11) => void) & typeof var1.method_1302)(var10, var11);
                    (var1.setPosition as ((arg0: typeof var13) => void) & typeof var1.setPosition)(var13);
                    (var1.setVelocity as ((arg0: typeof var14) => void) & typeof var1.setVelocity)(var14);
                    var1.method_1305(var15, var16);
                    var1.method_1297(var5);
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
            var1.method_1317(var23, var24, var25, var26);
            if (var1.method_1044() || var1.method_1325()) {
                var4 = SoundInstanceState.field_1058;
                var6 = false;
                var1.method_3();
                var2.splice(var7_2, 1);
                --var7_2;
            }
        }
    };

    const var28: SoundInstance = {
        // 822 obf: bootstrap.bzi._pya
        method_1296() {
            return var3;
        },

        // 822 obf: bootstrap.bzi._bue
        method_1294(): number {
            return var4;
        },

        // 822 obf: bootstrap.bzi._pyc
        method_1297(arg0: number): void {
            var5 = arg0;
        },

        // 822 obf: bootstrap.bzi._pye
        method_1298(arg0: boolean): void {
            var7 = arg0;
        },

        // 822 obf: bootstrap.bzi._pyg
        method_1299() {
            return var7;
        },

        // 822 obf: bootstrap.bzi._pyi
        method_1300(arg0: boolean, arg1: number): void {
            var8 = arg0;
            var9 = arg1;
        },

        // 822 obf: bootstrap.bzi._pyk
        method_1301(): boolean {
            return var8;
        },

        // 822 obf: bootstrap.bzi._pym
        method_1302(arg0: unknown, arg1: unknown): void {
            var10 = arg0;
            var11 = arg1;
        },

        // 822 obf: bootstrap.bzi._pyn
        method_1303(arg0: unknown): void {
            var12 = arg0;
        },

        // 822 obf: bootstrap.bzi._pyo
        method_1304() {
            return var12;
        },

        // 822 obf: bootstrap.bzi.setPosition
        setPosition(arg0: unknown): void {
            var13 = arg0;
        },

        // 822 obf: bootstrap.bzi._bdn
        method_347() {
            return var13;
        },

        // 822 obf: bootstrap.bzi.setVelocity
        setVelocity(arg0: unknown): void {
            var14 = arg0;
        },

        // 822 obf: bootstrap.bzi._pyq
        method_1305(arg0: number, arg1: number): void {
            var15 = arg0;
            var16 = arg1;
        },

        // 822 obf: bootstrap.bzi._pyr
        method_1306(arg0: number): void {
            var20 = arg0;
        },

        // 822 obf: bootstrap.bzi._pyt
        method_1307(arg0: unknown): void {
            var21 = arg0;
        },

        // 822 obf: bootstrap.bzi._pyv
        method_1308() {
            return var21;
        },

        // 822 obf: bootstrap.bzi._pyx
        method_1309(arg0: unknown): void {
            var22 = arg0;
        },

        // 822 obf: bootstrap.bzi._pyz
        method_1310() {
            return var22;
        },

        // 822 obf: bootstrap.bzi._dro
        method_1058(): number {
            let var1 = -1;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                const var3 = var2[var2_2];
                const var4 = var3.method_1058();
                if (var4 > var1) {
                    var1 = var4;
                }
            }
            return var1;
        },

        // 822 obf: bootstrap.bzi._pzb
        method_1311(arg0: BufferedSoundResource): void {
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
            var4 = SoundInstanceState.field_1055;
        },

        // 822 obf: bootstrap.bzi.start
        start(): void {
            var6 = true;
            if (var4 >= SoundInstanceState.field_1055 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },
        method_1312: method_7719,

        // 822 obf: bootstrap.bzi._pze
        method_1313(arg0: number): void {
            var19 = arg0;
            if (arg0 > 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1329();
                }
            }
        },

        // 822 obf: bootstrap.bzi._pzg
        method_1314(): void {
            if (var4 >= SoundInstanceState.field_1055 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },

        // 822 obf: bootstrap.bzi._pzh
        method_1315(): void {
            if (var4 !== SoundInstanceState.STOPPED && var4 !== SoundInstanceState.field_1058) {
                method_7719();
            }
            method_7718();
            var4 = SoundInstanceState.field_1059;
        },

        // 822 obf: bootstrap.bzi._bul
        method_1316(): void {
            method_7720();
        },

        // 822 obf: bootstrap.bzi._pzj
        method_1317(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var23 = arg0;
            var24 = arg1;
            var25 = arg2;
            var26 = arg3;
        },

        // 822 obf: bootstrap.bzi._pzk
        method_1318(): boolean {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.method_1318()) {
                    return true;
                }
            }
            return false;
        },

        // 822 obf: bootstrap.bzi._pzm
        method_1319(arg0: number, arg1: boolean): void {
            var18 = arg1;
            var17 = arg0;
        },

        // 822 obf: bootstrap.bzi._pzo
        method_1320(): boolean {
            var18 = false;
            return var17 !== 0;
        },

        // 822 obf: bootstrap.bzi._pzp
        method_1321(): void {
            if (var17 > -1 && !var18) {
                var17--;
            }
            if (var17 === 0) {
                this.start();
            }
        },

        // 822 obf: bootstrap.bzi._pzq
        method_1322(): void {
            if (var19 > -1) {
                var19--;
            }
            if (var19 === 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1330();
                }
            }
        }
    };

    return var28;
};
