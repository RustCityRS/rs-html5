import type { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import type { VoiceInstance } from '../hal/audio/VoiceInstance';
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

// 855 obf: bootstrap.kv
export interface SoundInstance {
    // 855 obf: bootstrap.kv._qhr
    method_1424: () => BufferedSoundResource | undefined;

    // 855 obf: bootstrap.kv._btu
    method_1471: () => number;

    // 855 obf: bootstrap.kv._qhs
    method_1418: (arg0: number) => void;

    // 855 obf: bootstrap.kv._qhu
    method_1473: (arg0: boolean) => void;

    // 855 obf: bootstrap.kv._qhv
    method_1474: () => boolean | undefined;

    // 855 obf: bootstrap.kv._qhx
    method_1475: (arg0: boolean, arg1: number) => void;

    // 855 obf: bootstrap.kv._qhz
    method_1476: () => boolean;

    // 855 obf: bootstrap.kv._qia
    method_1429: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap.kv._qic
    method_1477: (arg0: unknown) => void;

    // 855 obf: bootstrap.kv._qie
    method_1478: () => unknown;

    // 855 obf: bootstrap.kv.setPosition
    setPosition: (arg0: unknown) => void;

    // 855 obf: bootstrap.kv._bda
    method_229: () => unknown;

    // 855 obf: bootstrap.kv.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 855 obf: bootstrap.kv._qif
    method_1435: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.kv._qih
    method_1479: (arg0: number) => void;

    // 855 obf: bootstrap.kv._qii
    method_1480: (arg0: unknown) => void;

    // 855 obf: bootstrap.kv._qij
    method_1481: () => unknown;

    // 855 obf: bootstrap.kv._qil
    method_1482: (arg0: unknown) => void;

    // 855 obf: bootstrap.kv._qin
    method_1483: () => unknown;

    // 855 obf: bootstrap.kv._dos
    method_235: () => number;

    // 855 obf: bootstrap.kv._qip
    method_1423: (arg0: BufferedSoundResource) => void;

    // 855 obf: bootstrap.kv.start
    start: () => void;

    // 855 obf: bootstrap.kv._qir
    method_1422: (arg0?: number) => void;

    // 855 obf: bootstrap.kv._qis
    method_1484: (arg0: number) => void;

    // 855 obf: bootstrap.kv._qit
    method_1485: () => void;

    // 855 obf: bootstrap.kv._qiv
    method_1486: () => void;

    // 855 obf: bootstrap.kv._bub
    method_1407: () => void;

    // 855 obf: bootstrap.kv._qiw
    method_1428: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: bootstrap.kv._qix
    method_1416: () => boolean;

    // 855 obf: bootstrap.kv._qiz
    method_1487: (arg0: number, arg1: boolean) => void;

    // 855 obf: bootstrap.kv._qja
    method_1488: () => boolean;

    // 855 obf: bootstrap.kv._qjb
    method_1489: () => void;

    // 855 obf: bootstrap.kv._qjc
    method_1490: () => void;
}

// 855 obf: bootstrap.kv.a
// 855 obf: bootstrap.kv
export const SoundInstance = (arg0: {
    method_1462: (arg0: unknown, arg1: SoundInstance) => unknown;
    method_1461: () => { method_1410: (arg0: unknown) => unknown };
}) => {
    let method_7714: () => void;

    let var2: VoiceInstance[] = [];
    let var3: BufferedSoundResource | undefined;

    let var4: number = SoundInstanceState.field_1650;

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

    const method_7712 = (): void => {
        var2 = [];
        var3 = undefined;
        var4 = SoundInstanceState.field_1650;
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

    const method_7713 = (arg0?: number): void => {
        if (arg0 === undefined || arg0 <= 0) {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2: VoiceInstance = var2[var1];
                var2_2.method_1422();
            }
            var4 = SoundInstanceState.STOPPED;
            var6 = false;
        } else {
            var4 = SoundInstanceState.field_1674;
            for (let var3 = 0; var3 < var2.length; var3++) {
                const var4_2: VoiceInstance = var2[var3];
                var4_2.method_1418(0, arg0);
            }
        }
    };

    method_7714 = (): void => {
        let var1:
            | {
                  // 855 obf: bootstrap._uuo
                  method_1426: () => unknown;

                  // 855 obf: bootstrap._uue
                  method_1417: (
                      arg0: undefined,
                      arg1: undefined,
                      arg2: unknown,
                      arg3: number,
                      arg4: boolean | undefined,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean;

                  // 855 obf: bootstrap._qia
                  method_1429: (arg0: undefined, arg1: undefined) => void;

                  // 855 obf: bootstrap.setPosition
                  setPosition: (arg0: undefined) => void;

                  // 855 obf: bootstrap.setVelocity
                  setVelocity: (arg0: undefined) => void;

                  // 855 obf: bootstrap._qif
                  method_1435: (arg0: number, arg1: number) => void;

                  // 855 obf: bootstrap._qhs
                  method_1418: (arg0: number) => void;

                  // 855 obf: bootstrap.start
                  start: () => void;

                  // 855 obf: bootstrap._cwi
                  method_3: () => void;

                  // 855 obf: bootstrap._qiw
                  method_1428: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                  // 855 obf: bootstrap._ic
                  method_1053: () => unknown;

                  // 855 obf: bootstrap._uum
                  method_1425: () => unknown;
              }
            | VoiceInstance;

        for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
            var1 = var2[var2_2];
            if (var1.method_1426() !== var28) {
                var2.splice(var2_2, 1);
                --var2_2;
                if (var2.length <= 0) {
                    var4 = SoundInstanceState.field_1654;
                }
            }
        }
        if (var4 === SoundInstanceState.field_1674) {
            if (var28.method_1416() === false) {
                method_7713();
            }
        }
        if (var4 === SoundInstanceState.LOADING) {
            const var3_2 = var3!.method_1471();
            if (var3_2 === SoundResourceState.field_1672) {
                var4 = SoundInstanceState.field_1653;
            }
        }
        if (var4 === SoundInstanceState.field_1653 && var6) {
            var1 = arg0.method_1462(var3!.method_1145(), var28) as {
                // 855 obf: bootstrap._uuo
                method_1426: () => unknown;

                // 855 obf: bootstrap._uue
                method_1417: (
                    arg0: undefined,
                    arg1: undefined,
                    arg2: unknown,
                    arg3: number,
                    arg4: boolean | undefined,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean;

                // 855 obf: bootstrap._qia
                method_1429: (arg0: undefined, arg1: undefined) => void;

                // 855 obf: bootstrap.setPosition
                setPosition: (arg0: undefined) => void;

                // 855 obf: bootstrap.setVelocity
                setVelocity: (arg0: undefined) => void;

                // 855 obf: bootstrap._qif
                method_1435: (arg0: number, arg1: number) => void;

                // 855 obf: bootstrap._qhs
                method_1418: (arg0: number) => void;

                // 855 obf: bootstrap.start
                start: () => void;

                // 855 obf: bootstrap._cwi
                method_3: () => void;

                // 855 obf: bootstrap._qiw
                method_1428: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                // 855 obf: bootstrap._ic
                method_1053: () => unknown;

                // 855 obf: bootstrap._uum
                method_1425: () => unknown;
            };
            if (var1 !== undefined) {
                const var4_2 = arg0.method_1461().method_1410(var22);
                const var5_2 = var3!.method_1472();
                const var6_2 = (
                    var1.method_1417 as ((
                        arg0: unknown,
                        arg1: (() => unknown) | undefined,
                        arg2: typeof var4_2,
                        arg3: number,
                        arg4: typeof var7,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean) &
                        typeof var1.method_1417
                )(var5_2 ? undefined : var3!.getData(), var5_2 ? var3!.getData : undefined, var4_2, 1, var7, var8, var9, var20);
                if (var6_2 === true) {
                    var4 = SoundInstanceState.PLAYING;
                    (var1.method_1429 as ((arg0: typeof var10, arg1: typeof var11) => void) & typeof var1.method_1429)(var10, var11);
                    (var1.setPosition as ((arg0: typeof var13) => void) & typeof var1.setPosition)(var13);
                    (var1.setVelocity as ((arg0: typeof var14) => void) & typeof var1.setVelocity)(var14);
                    var1.method_1435(var15, var16);
                    var1.method_1418(var5);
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
            var1.method_1428(var23, var24, var25, var26);
            if (var1.method_1053() || var1.method_1425()) {
                var4 = SoundInstanceState.field_1654;
                var6 = false;
                var1.method_3();
                var2.splice(var7_2, 1);
                --var7_2;
            }
        }
    };

    const var28: SoundInstance = {
        // 855 obf: bootstrap.kv._qhr
        method_1424() {
            return var3;
        },

        // 855 obf: bootstrap.kv._btu
        method_1471(): number {
            return var4;
        },

        // 855 obf: bootstrap.kv._qhs
        method_1418(arg0: number): void {
            var5 = arg0;
        },

        // 855 obf: bootstrap.kv._qhu
        method_1473(arg0: boolean): void {
            var7 = arg0;
        },

        // 855 obf: bootstrap.kv._qhv
        method_1474() {
            return var7;
        },

        // 855 obf: bootstrap.kv._qhx
        method_1475(arg0: boolean, arg1: number): void {
            var8 = arg0;
            var9 = arg1;
        },

        // 855 obf: bootstrap.kv._qhz
        method_1476(): boolean {
            return var8;
        },

        // 855 obf: bootstrap.kv._qia
        method_1429(arg0: unknown, arg1: unknown): void {
            var10 = arg0;
            var11 = arg1;
        },

        // 855 obf: bootstrap.kv._qic
        method_1477(arg0: unknown): void {
            var12 = arg0;
        },

        // 855 obf: bootstrap.kv._qie
        method_1478() {
            return var12;
        },

        // 855 obf: bootstrap.kv.setPosition
        setPosition(arg0: unknown): void {
            var13 = arg0;
        },

        // 855 obf: bootstrap.kv._bda
        method_229() {
            return var13;
        },

        // 855 obf: bootstrap.kv.setVelocity
        setVelocity(arg0: unknown): void {
            var14 = arg0;
        },

        // 855 obf: bootstrap.kv._qif
        method_1435(arg0: number, arg1: number): void {
            var15 = arg0;
            var16 = arg1;
        },

        // 855 obf: bootstrap.kv._qih
        method_1479(arg0: number): void {
            var20 = arg0;
        },

        // 855 obf: bootstrap.kv._qii
        method_1480(arg0: unknown): void {
            var21 = arg0;
        },

        // 855 obf: bootstrap.kv._qij
        method_1481() {
            return var21;
        },

        // 855 obf: bootstrap.kv._qil
        method_1482(arg0: unknown): void {
            var22 = arg0;
        },

        // 855 obf: bootstrap.kv._qin
        method_1483() {
            return var22;
        },

        // 855 obf: bootstrap.kv._dos
        method_235(): number {
            let var1 = -1;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                const var3 = var2[var2_2];
                const var4 = var3.method_235();
                if (var4 > var1) {
                    var1 = var4;
                }
            }
            return var1;
        },

        // 855 obf: bootstrap.kv._qip
        method_1423(arg0: BufferedSoundResource): void {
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
            var4 = SoundInstanceState.field_1673;
        },

        // 855 obf: bootstrap.kv.start
        start(): void {
            var6 = true;
            if (var4 >= SoundInstanceState.field_1673 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },
        method_1422: method_7713,

        // 855 obf: bootstrap.kv._qis
        method_1484(arg0: number): void {
            var19 = arg0;
            if (arg0 > 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1420();
                }
            }
        },

        // 855 obf: bootstrap.kv._qit
        method_1485(): void {
            if (var4 >= SoundInstanceState.field_1673 && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },

        // 855 obf: bootstrap.kv._qiv
        method_1486(): void {
            if (var4 !== SoundInstanceState.STOPPED && var4 !== SoundInstanceState.field_1654) {
                method_7713();
            }
            method_7712();
            var4 = SoundInstanceState.field_1675;
        },

        // 855 obf: bootstrap.kv._bub
        method_1407(): void {
            method_7714();
        },

        // 855 obf: bootstrap.kv._qiw
        method_1428(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var23 = arg0;
            var24 = arg1;
            var25 = arg2;
            var26 = arg3;
        },

        // 855 obf: bootstrap.kv._qix
        method_1416(): boolean {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.method_1416()) {
                    return true;
                }
            }
            return false;
        },

        // 855 obf: bootstrap.kv._qiz
        method_1487(arg0: number, arg1: boolean): void {
            var18 = arg1;
            var17 = arg0;
        },

        // 855 obf: bootstrap.kv._qja
        method_1488(): boolean {
            var18 = false;
            return var17 !== 0;
        },

        // 855 obf: bootstrap.kv._qjb
        method_1489(): void {
            if (var17 > -1 && !var18) {
                var17--;
            }
            if (var17 === 0) {
                this.start();
            }
        },

        // 855 obf: bootstrap.kv._qjc
        method_1490(): void {
            if (var19 > -1) {
                var19--;
            }
            if (var19 === 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_1421();
                }
            }
        }
    };

    return var28;
};
