import type { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import type { VoiceInstance } from '../hal/audio/VoiceInstance';
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

// 783 obf: bootstrap.bim
export interface SoundInstance {
    // 783 obf: bootstrap.bim._pik
    method_1349: () => BufferedSoundResource | undefined;

    // 783 obf: bootstrap.bim._btr
    method_1396: () => number;

    // 783 obf: bootstrap.bim._pil
    method_1343: (arg0: number) => void;

    // 783 obf: bootstrap.bim._pim
    method_1398: (arg0: boolean) => void;

    // 783 obf: bootstrap.bim._pio
    method_1399: () => boolean | undefined;

    // 783 obf: bootstrap.bim._piq
    method_1400: (arg0: boolean, arg1: number) => void;

    // 783 obf: bootstrap.bim._pis
    method_1401: () => boolean;

    // 783 obf: bootstrap.bim._pit
    method_1356: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap.bim._piu
    method_1402: (arg0: unknown) => void;

    // 783 obf: bootstrap.bim._piw
    method_1403: () => unknown;

    // 783 obf: bootstrap.bim.setPosition
    setPosition: (arg0: unknown) => void;

    // 783 obf: bootstrap.bim._bda
    method_745: () => unknown;

    // 783 obf: bootstrap.bim.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 783 obf: bootstrap.bim._pix
    method_1362: (arg0: number, arg1: number) => void;

    // 783 obf: bootstrap.bim._piy
    method_1404: (arg0: number) => void;

    // 783 obf: bootstrap.bim._piz
    method_1405: (arg0: unknown) => void;

    // 783 obf: bootstrap.bim._pja
    method_1406: () => unknown;

    // 783 obf: bootstrap.bim._pjc
    method_1407: (arg0: unknown) => void;

    // 783 obf: bootstrap.bim._pje
    method_1408: () => unknown;

    // 783 obf: bootstrap.bim._dow
    method_1353: () => number;

    // 783 obf: bootstrap.bim._pjf
    method_1348: (arg0: BufferedSoundResource) => void;

    // 783 obf: bootstrap.bim.start
    start: () => void;

    // 783 obf: bootstrap.bim._pjg
    method_1347: (arg0?: number) => void;

    // 783 obf: bootstrap.bim._pjh
    method_1409: (arg0: number) => void;

    // 783 obf: bootstrap.bim._pjj
    method_1410: () => void;

    // 783 obf: bootstrap.bim._pjk
    method_1411: () => void;

    // 783 obf: bootstrap.bim._bty
    method_740: () => void;

    // 783 obf: bootstrap.bim._pjm
    method_1355: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 783 obf: bootstrap.bim._pjo
    method_1341: () => boolean;

    // 783 obf: bootstrap.bim._pjp
    method_1412: (arg0: number, arg1: boolean) => void;

    // 783 obf: bootstrap.bim._pjr
    method_1413: () => boolean;

    // 783 obf: bootstrap.bim._pjt
    method_1414: () => void;

    // 783 obf: bootstrap.bim._pjv
    method_1415: () => void;
}

// 783 obf: bootstrap.bim.a
// 783 obf: bootstrap.bim
export const SoundInstance = (arg0: {
    method_1387: (arg0: unknown, arg1: SoundInstance) => unknown;
    method_1386: () => { method_1335: (arg0: unknown) => unknown };
}) => {
    let method_7563: () => void;

    let var2: VoiceInstance[] = [];
    let var3: BufferedSoundResource | undefined;

    let var4: number = SoundInstanceState.field_1423;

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

    const method_7561 = (): void => {
        var2 = [];
        var3 = undefined;
        var4 = SoundInstanceState.field_1423;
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

    const method_7562 = (arg0?: number): void => {
        if (arg0 === undefined || arg0 <= 0) {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2: VoiceInstance = var2[var1];
                var2_2.method_1347();
            }
            var4 = SoundInstanceState.STOPPED;
            var6 = false;
        } else {
            var4 = SoundInstanceState.field_1448;
            for (let var3 = 0; var3 < var2.length; var3++) {
                const var4_2: VoiceInstance = var2[var3];
                var4_2.method_1343(0, arg0);
            }
        }
    };

    method_7563 = (): void => {
        let var1:
            | {
                  // 783 obf: bootstrap._thu
                  method_1352: () => unknown;

                  // 783 obf: bootstrap._thg
                  method_1342: (
                      arg0: undefined,
                      arg1: undefined,
                      arg2: unknown,
                      arg3: number,
                      arg4: boolean | undefined,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean;

                  // 783 obf: bootstrap._pit
                  method_1356: (arg0: undefined, arg1: undefined) => void;

                  // 783 obf: bootstrap.setPosition
                  setPosition: (arg0: undefined) => void;

                  // 783 obf: bootstrap.setVelocity
                  setVelocity: (arg0: undefined) => void;

                  // 783 obf: bootstrap._pix
                  method_1362: (arg0: number, arg1: number) => void;

                  // 783 obf: bootstrap._pil
                  method_1343: (arg0: number) => void;

                  // 783 obf: bootstrap.start
                  start: () => void;

                  // 783 obf: bootstrap._cux
                  method_3: () => void;

                  // 783 obf: bootstrap._pjm
                  method_1355: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                  // 783 obf: bootstrap._hy
                  method_1350: () => unknown;

                  // 783 obf: bootstrap._ths
                  method_1351: () => unknown;
              }
            | VoiceInstance;

        for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
            var1 = var2[var2_2];
            if (var1.method_1352() !== var28) {
                var2.splice(var2_2, 1);
                --var2_2;
                if (var2.length <= 0) {
                    var4 = SoundInstanceState.field_1427;
                }
            }
        }
        if (var4 === SoundInstanceState.field_1448) {
            if (var28.method_1341() === false) {
                method_7562();
            }
        }
        if (var4 === SoundInstanceState.LOADING) {
            const var3_2 = var3!.method_1396();
            if (var3_2 === SoundResourceState.field_1451) {
                var4 = SoundInstanceState.field_1426;
            }
        }
        if (var4 === SoundInstanceState.field_1426 && var6) {
            var1 = arg0.method_1387(var3!.method_199(), var28) as {
                // 783 obf: bootstrap._thu
                method_1352: () => unknown;

                // 783 obf: bootstrap._thg
                method_1342: (
                    arg0: undefined,
                    arg1: undefined,
                    arg2: unknown,
                    arg3: number,
                    arg4: boolean | undefined,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean;

                // 783 obf: bootstrap._pit
                method_1356: (arg0: undefined, arg1: undefined) => void;

                // 783 obf: bootstrap.setPosition
                setPosition: (arg0: undefined) => void;

                // 783 obf: bootstrap.setVelocity
                setVelocity: (arg0: undefined) => void;

                // 783 obf: bootstrap._pix
                method_1362: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._pil
                method_1343: (arg0: number) => void;

                // 783 obf: bootstrap.start
                start: () => void;

                // 783 obf: bootstrap._cux
                method_3: () => void;

                // 783 obf: bootstrap._pjm
                method_1355: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                // 783 obf: bootstrap._hy
                method_1350: () => unknown;

                // 783 obf: bootstrap._ths
                method_1351: () => unknown;
            };
            if (var1 !== undefined) {
                const var4_2 = arg0.method_1386().method_1335(var22);
                const var5_2 = var3!.method_1397();
                const var6_2 = (
                    var1.method_1342 as ((
                        arg0: unknown,
                        arg1: (() => unknown) | undefined,
                        arg2: typeof var4_2,
                        arg3: number,
                        arg4: typeof var7,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean) &
                        typeof var1.method_1342
                )(var5_2 ? undefined : var3!.getData(), var5_2 ? var3!.getData : undefined, var4_2, 1, var7, var8, var9, var20);
                if (var6_2 === true) {
                    var4 = SoundInstanceState.PLAYING;
                    (var1.method_1356 as ((arg0: typeof var10, arg1: typeof var11) => void) & typeof var1.method_1356)(var10, var11);
                    (var1.setPosition as ((arg0: typeof var13) => void) & typeof var1.setPosition)(var13);
                    (var1.setVelocity as ((arg0: typeof var14) => void) & typeof var1.setVelocity)(var14);
                    var1.method_1362(var15, var16);
                    var1.method_1343(var5);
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
            var1.method_1355(var23, var24, var25, var26);
            if (var1.method_1350() || var1.method_1351()) {
                var4 = SoundInstanceState.field_1427;
                var6 = false;
                var1.method_3();
                var2.splice(var7_2, 1);
                --var7_2;
            }
        }
    };

    const var28: SoundInstance = {
        // 783 obf: bootstrap.bim._pik
        method_1349() {
            return var3;
        },

        // 783 obf: bootstrap.bim._btr
        method_1396(): number {
            return var4;
        },

        // 783 obf: bootstrap.bim._pil
        method_1343(arg0: number): void {
            var5 = arg0;
        },

        // 783 obf: bootstrap.bim._pim
        method_1398(arg0: boolean): void {
            var7 = arg0;
        },

        // 783 obf: bootstrap.bim._pio
        method_1399() {
            return var7;
        },

        // 783 obf: bootstrap.bim._piq
        method_1400(arg0: boolean, arg1: number): void {
            var8 = arg0;
            var9 = arg1;
        },

        // 783 obf: bootstrap.bim._pis
        method_1401(): boolean {
            return var8;
        },

        // 783 obf: bootstrap.bim._pit
        method_1356(arg0: unknown, arg1: unknown): void {
            var10 = arg0;
            var11 = arg1;
        },

        // 783 obf: bootstrap.bim._piu
        method_1402(arg0: unknown): void {
            var12 = arg0;
        },

        // 783 obf: bootstrap.bim._piw
        method_1403() {
            return var12;
        },

        // 783 obf: bootstrap.bim.setPosition
        setPosition(arg0: unknown): void {
            var13 = arg0;
        },

        // 783 obf: bootstrap.bim._bda
        method_745() {
            return var13;
        },

        // 783 obf: bootstrap.bim.setVelocity
        setVelocity(arg0: unknown): void {
            var14 = arg0;
        },

        // 783 obf: bootstrap.bim._pix
        method_1362(arg0: number, arg1: number): void {
            var15 = arg0;
            var16 = arg1;
        },

        // 783 obf: bootstrap.bim._piy
        method_1404(arg0: number): void {
            var20 = arg0;
        },

        // 783 obf: bootstrap.bim._piz
        method_1405(arg0: unknown): void {
            var21 = arg0;
        },

        // 783 obf: bootstrap.bim._pja
        method_1406() {
            return var21;
        },

        // 783 obf: bootstrap.bim._pjc
        method_1407(arg0: unknown): void {
            var22 = arg0;
        },

        // 783 obf: bootstrap.bim._pje
        method_1408() {
            return var22;
        },

        // 783 obf: bootstrap.bim._dow
        method_1353(): number {
            let var1 = -1;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                const var3 = var2[var2_2];
                const var4 = var3.method_1353();
                if (var4 > var1) {
                    var1 = var4;
                }
            }
            return var1;
        },

        // 783 obf: bootstrap.bim._pjf
        method_1348(arg0: BufferedSoundResource): void {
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
            var4 = SoundInstanceState.field_1447;
        },

        // 783 obf: bootstrap.bim.start
        start(): void {
            var6 = true;
            if (var4 >= SoundInstanceState.field_1447 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },
        method_1347: method_7562,

        // 783 obf: bootstrap.bim._pjh
        method_1409(arg0: number): void {
            var19 = arg0;
            if (arg0 > 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1345();
                }
            }
        },

        // 783 obf: bootstrap.bim._pjj
        method_1410(): void {
            if (var4 >= SoundInstanceState.field_1447 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },

        // 783 obf: bootstrap.bim._pjk
        method_1411(): void {
            if (var4 !== SoundInstanceState.STOPPED && var4 !== SoundInstanceState.field_1427) {
                method_7562();
            }
            method_7561();
            var4 = SoundInstanceState.field_1449;
        },

        // 783 obf: bootstrap.bim._bty
        method_740(): void {
            method_7563();
        },

        // 783 obf: bootstrap.bim._pjm
        method_1355(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var23 = arg0;
            var24 = arg1;
            var25 = arg2;
            var26 = arg3;
        },

        // 783 obf: bootstrap.bim._pjo
        method_1341(): boolean {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.method_1341()) {
                    return true;
                }
            }
            return false;
        },

        // 783 obf: bootstrap.bim._pjp
        method_1412(arg0: number, arg1: boolean): void {
            var18 = arg1;
            var17 = arg0;
        },

        // 783 obf: bootstrap.bim._pjr
        method_1413(): boolean {
            var18 = false;
            return var17 !== 0;
        },

        // 783 obf: bootstrap.bim._pjt
        method_1414(): void {
            if (var17 > -1 && !var18) {
                var17--;
            }
            if (var17 === 0) {
                this.start();
            }
        },

        // 783 obf: bootstrap.bim._pjv
        method_1415(): void {
            if (var19 > -1) {
                var19--;
            }
            if (var19 === 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1346();
                }
            }
        }
    };

    return var28;
};
