import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

// 858 obf: bootstrap.bte
export interface SoundInstance {
    // 858 obf: bootstrap.bte._qgm
    method_743: () => { method_921: () => number; method_33: () => unknown; method_922: () => unknown; getData: () => unknown } | undefined;

    // 858 obf: bootstrap.bte._bux
    method_921: () => number;

    // 858 obf: bootstrap.bte._qgn
    method_737: (arg0: number) => void;

    // 858 obf: bootstrap.bte._qgp
    method_923: (arg0: boolean) => void;

    // 858 obf: bootstrap.bte._qgq
    method_924: () => boolean | undefined;

    // 858 obf: bootstrap.bte._qgs
    method_925: (arg0: boolean, arg1: number) => void;

    // 858 obf: bootstrap.bte._qgu
    method_926: () => boolean;

    // 858 obf: bootstrap.bte._qgv
    method_748: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap.bte._qgw
    method_927: (arg0: unknown) => void;

    // 858 obf: bootstrap.bte._qgy
    method_928: () => unknown;

    // 858 obf: bootstrap.bte.setPosition
    setPosition: (arg0: unknown) => void;

    // 858 obf: bootstrap.bte._bdo
    getPosition: () => unknown;

    // 858 obf: bootstrap.bte.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 858 obf: bootstrap.bte._qha
    method_754: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.bte._qhb
    method_929: (arg0: number) => void;

    // 858 obf: bootstrap.bte._qhd
    method_930: (arg0: unknown) => void;

    // 858 obf: bootstrap.bte._qhe
    method_931: () => unknown;

    // 858 obf: bootstrap.bte._qhg
    method_932: (arg0: unknown) => void;

    // 858 obf: bootstrap.bte._qhi
    method_933: () => unknown;

    // 858 obf: bootstrap.bte._dpn
    getPriority: () => number;

    // 858 obf: bootstrap.bte._qhk
    method_742: (arg0: {
        // 858 obf: bootstrap._bux
        method_921: () => number;

        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._bvb
        method_922: () => boolean;

        // 858 obf: bootstrap.getData
        getData: () => ArrayBuffer | undefined;
    }) => void;

    // 858 obf: bootstrap.bte.start
    start: () => void;

    // 858 obf: bootstrap.bte._qhm
    method_741: (arg0?: number) => void;

    // 858 obf: bootstrap.bte._qhn
    method_934: (arg0: number) => void;

    // 858 obf: bootstrap.bte._qhp
    method_935: () => void;

    // 858 obf: bootstrap.bte._qhq
    method_936: () => void;

    // 858 obf: bootstrap.bte._bvf
    updateData: () => void;

    // 858 obf: bootstrap.bte._qhr
    method_747: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: bootstrap.bte._qhs
    method_735: () => boolean;

    // 858 obf: bootstrap.bte._qhu
    method_937: (arg0: number, arg1: boolean) => void;

    // 858 obf: bootstrap.bte._qhw
    method_938: () => boolean;

    // 858 obf: bootstrap.bte._qhx
    method_939: () => void;

    // 858 obf: bootstrap.bte._qhz
    method_940: () => void;
}

// 858 obf: bootstrap.bte.a
// 858 obf: bootstrap.bte
export const SoundInstance = (arg0: {
    method_781: (
        arg0: unknown,
        arg1: {
            method_743: () => { method_921: unknown; method_33: unknown; method_922: unknown; getData: unknown } | undefined;
            method_921: () => number;
            method_737: (arg0: number) => void;
            method_923: (arg0: unknown) => void;
            method_924: () => boolean | undefined;
            method_925: (arg0: boolean, arg1: number) => void;
            method_926: () => boolean;
            method_748: (arg0: unknown, arg1: unknown) => void;
            method_927: (arg0: unknown) => void;
            method_928: () => undefined;
            setPosition: (arg0: unknown) => void;
            getPosition: () => undefined;
            setVelocity: (arg0: unknown) => void;
            method_754: (arg0: number, arg1: number) => void;
            method_929: (arg0: number) => void;
            method_930: (arg0: unknown) => void;
            method_931: () => undefined;
            method_932: (arg0: unknown) => void;
            method_933: () => unknown;
            getPriority: () => number;
            method_742: (arg0: {
                method_921: () => unknown;
                method_33: () => unknown;
                method_922: () => unknown;
                getData: () => unknown;
            }) => void;
            start: () => void;
            method_741: (arg0?: number) => void;
            method_934: (arg0: number) => void;
            method_935: () => void;
            method_936: () => void;
            updateData: () => void;
            method_747: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
            method_735: () => boolean;
            method_937: (arg0: number, arg1: boolean) => void;
            method_938: () => boolean;
            method_939: () => void;
            method_940: () => void;
        }
    ) => unknown;
    method_780: () => { method_729: (arg0: unknown) => unknown };
}) => {
    let method_6453: () => void;

    let var2: {
        getPriority: () => number;
        method_741: () => void;
        method_737: (arg0: number, arg1: number) => void;
        method_739: () => void;
        method_735: () => unknown;
        method_740: () => void;
    }[] = [];
    let var3:
        | {
              // 858 obf: bootstrap._bux
              method_921: () => number;

              // 858 obf: bootstrap._xu
              method_33: () => unknown;

              // 858 obf: bootstrap._bvb
              method_922: () => unknown;

              // 858 obf: bootstrap.getData
              getData: () => unknown;
          }
        | undefined;

    let var4: number = SoundInstanceState.field_802;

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

    const method_6451 = (): void => {
        var2 = [];
        var3 = undefined;
        var4 = SoundInstanceState.field_802;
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

    const method_6452 = (arg0?: number): void => {
        if (arg0 === undefined || arg0 <= 0) {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2: {
                    // 858 obf: bootstrap._qhm
                    method_741: () => void;

                    // 858 obf: bootstrap._qgn
                    method_737: (arg0: number, arg1: number) => void;
                } = var2[var1];
                var2_2.method_741();
            }
            var4 = SoundInstanceState.STOPPED;
            var6 = false;
        } else {
            var4 = SoundInstanceState.FADING_OUT;
            for (let var3 = 0; var3 < var2.length; var3++) {
                const var4_2: {
                    // 858 obf: bootstrap._qhm
                    method_741: () => void;

                    // 858 obf: bootstrap._qgn
                    method_737: (arg0: number, arg1: number) => void;
                } = var2[var3];
                var4_2.method_737(0, arg0);
            }
        }
    };

    method_6453 = (): void => {
        let var1:
            | {
                  // 858 obf: bootstrap._usy
                  method_745: () => unknown;

                  // 858 obf: bootstrap._usn
                  method_736: (
                      arg0: undefined,
                      arg1: undefined,
                      arg2: unknown,
                      arg3: number,
                      arg4: boolean | undefined,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean;

                  // 858 obf: bootstrap._qgv
                  method_748: (arg0: undefined, arg1: undefined) => void;

                  // 858 obf: bootstrap.setPosition
                  setPosition: (arg0: undefined) => void;

                  // 858 obf: bootstrap.setVelocity
                  setVelocity: (arg0: undefined) => void;

                  // 858 obf: bootstrap._qha
                  method_754: (arg0: number, arg1: number) => void;

                  // 858 obf: bootstrap._qgn
                  method_737: (arg0: number) => void;

                  // 858 obf: bootstrap.start
                  start: () => void;

                  // 858 obf: bootstrap._cxc
                  destruct: () => void;

                  // 858 obf: bootstrap._qhr
                  method_747: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                  // 858 obf: bootstrap._hu
                  method_587: () => unknown;

                  // 858 obf: bootstrap._usx
                  method_744: () => unknown;
              }
            | {
                  getPriority: () => number;
                  method_741: () => void;
                  method_737: (arg0: number, arg1: number) => void;
                  method_739: () => void;
                  method_735: () => unknown;
                  method_740: () => void;
              };

        for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
            var1 = var2[var2_2];
            if ((var1 as typeof var1 & { method_745: () => unknown }).method_745() !== var28) {
                var2.splice(var2_2, 1);
                --var2_2;
                if (var2.length <= 0) {
                    var4 = SoundInstanceState.field_803;
                }
            }
        }
        if (var4 === SoundInstanceState.FADING_OUT) {
            if (var28.method_735() === false) {
                method_6452();
            }
        }
        if (var4 === SoundInstanceState.LOADING) {
            const var3_2 = var3!.method_921();
            if (var3_2 === SoundResourceState.field_937) {
                var4 = SoundInstanceState.READY;
            }
        }
        if (var4 === SoundInstanceState.READY && var6) {
            var1 = (
                arg0.method_781 as ((arg0_2: unknown, arg1: typeof var28) => ReturnType<typeof arg0.method_781>) & typeof arg0.method_781
            )(var3!.method_33(), var28) as {
                // 858 obf: bootstrap._usy
                method_745: () => unknown;

                // 858 obf: bootstrap._usn
                method_736: (
                    arg0: undefined,
                    arg1: undefined,
                    arg2: unknown,
                    arg3: number,
                    arg4: boolean | undefined,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean;

                // 858 obf: bootstrap._qgv
                method_748: (arg0: undefined, arg1: undefined) => void;

                // 858 obf: bootstrap.setPosition
                setPosition: (arg0: undefined) => void;

                // 858 obf: bootstrap.setVelocity
                setVelocity: (arg0: undefined) => void;

                // 858 obf: bootstrap._qha
                method_754: (arg0: number, arg1: number) => void;

                // 858 obf: bootstrap._qgn
                method_737: (arg0: number) => void;

                // 858 obf: bootstrap.start
                start: () => void;

                // 858 obf: bootstrap._cxc
                destruct: () => void;

                // 858 obf: bootstrap._qhr
                method_747: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

                // 858 obf: bootstrap._hu
                method_587: () => unknown;

                // 858 obf: bootstrap._usx
                method_744: () => unknown;
            };
            if (var1 !== undefined) {
                const var4_2 = arg0.method_780().method_729(var22);
                const var5_2 = var3!.method_922();
                const var6_2 = (
                    var1.method_736 as ((
                        arg0: unknown,
                        arg1: (() => unknown) | undefined,
                        arg2: typeof var4_2,
                        arg3: number,
                        arg4: typeof var7,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean) &
                        typeof var1.method_736
                )(var5_2 ? undefined : var3!.getData(), var5_2 ? var3!.getData : undefined, var4_2, 1, var7, var8, var9, var20);
                if (var6_2 === true) {
                    var4 = SoundInstanceState.PLAYING;
                    (var1.method_748 as ((arg0: typeof var10, arg1: typeof var11) => void) & typeof var1.method_748)(var10, var11);
                    (var1.setPosition as ((arg0: typeof var13) => void) & typeof var1.setPosition)(var13);
                    (var1.setVelocity as ((arg0: typeof var14) => void) & typeof var1.setVelocity)(var14);
                    var1.method_754(var15, var16);
                    var1.method_737(var5);
                    var1.start();
                    (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                    var6 = false;
                } else {
                    var1.destruct();
                }
            }
        }
        for (let var7_2 = 0; var7_2 < var2.length; var7_2++) {
            var1 = var2[var7_2];
            (var1 as typeof var1 & { method_747: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void }).method_747(
                var23,
                var24,
                var25,
                var26
            );
            if ((var1 as typeof var1 & { method_587: () => unknown }).method_587() || (var1 as typeof var1 & { method_744: () => unknown }).method_744()) {
                var4 = SoundInstanceState.field_803;
                var6 = false;
                (var1 as typeof var1 & { destruct: () => void }).destruct();
                var2.splice(var7_2, 1);
                --var7_2;
            }
        }
    };

    const var28: SoundInstance = {
        // 858 obf: bootstrap.bte._qgm
        method_743() {
            return var3;
        },

        // 858 obf: bootstrap.bte._bux
        method_921(): number {
            return var4;
        },

        // 858 obf: bootstrap.bte._qgn
        method_737(arg0: number): void {
            var5 = arg0;
        },

        // 858 obf: bootstrap.bte._qgp
        method_923(arg0: boolean): void {
            var7 = arg0;
        },

        // 858 obf: bootstrap.bte._qgq
        method_924() {
            return var7;
        },

        // 858 obf: bootstrap.bte._qgs
        method_925(arg0: boolean, arg1: number): void {
            var8 = arg0;
            var9 = arg1;
        },

        // 858 obf: bootstrap.bte._qgu
        method_926(): boolean {
            return var8;
        },

        // 858 obf: bootstrap.bte._qgv
        method_748(arg0: unknown, arg1: unknown): void {
            var10 = arg0;
            var11 = arg1;
        },

        // 858 obf: bootstrap.bte._qgw
        method_927(arg0: unknown): void {
            var12 = arg0;
        },

        // 858 obf: bootstrap.bte._qgy
        method_928() {
            return var12;
        },

        // 858 obf: bootstrap.bte.setPosition
        setPosition(arg0: unknown): void {
            var13 = arg0;
        },

        // 858 obf: bootstrap.bte._bdo
        getPosition() {
            return var13;
        },

        // 858 obf: bootstrap.bte.setVelocity
        setVelocity(arg0: unknown): void {
            var14 = arg0;
        },

        // 858 obf: bootstrap.bte._qha
        method_754(arg0: number, arg1: number): void {
            var15 = arg0;
            var16 = arg1;
        },

        // 858 obf: bootstrap.bte._qhb
        method_929(arg0: number): void {
            var20 = arg0;
        },

        // 858 obf: bootstrap.bte._qhd
        method_930(arg0: unknown): void {
            var21 = arg0;
        },

        // 858 obf: bootstrap.bte._qhe
        method_931() {
            return var21;
        },

        // 858 obf: bootstrap.bte._qhg
        method_932(arg0: unknown): void {
            var22 = arg0;
        },

        // 858 obf: bootstrap.bte._qhi
        method_933() {
            return var22;
        },

        // 858 obf: bootstrap.bte._dpn
        getPriority(): number {
            let var1 = -1;
            for (let var2_2 = 0; var2_2 < var2.length; var2_2++) {
                const var3 = var2[var2_2];
                const var4 = var3.getPriority();
                if (var4 > var1) {
                    var1 = var4;
                }
            }
            return var1;
        },

        // 858 obf: bootstrap.bte._qhk
        method_742(arg0): void {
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
            var4 = SoundInstanceState.INITIALIZED;
        },

        // 858 obf: bootstrap.bte.start
        start(): void {
            var6 = true;
            if (var4 >= SoundInstanceState.INITIALIZED && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },
        method_741: method_6452,

        // 858 obf: bootstrap.bte._qhn
        method_934(arg0: number): void {
            var19 = arg0;
            if (arg0 > 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_739();
                }
            }
        },

        // 858 obf: bootstrap.bte._qhp
        method_935(): void {
            if (var4 >= SoundInstanceState.INITIALIZED && var4 < SoundInstanceState.LOADING) {
                var4 = SoundInstanceState.LOADING;
            }
        },

        // 858 obf: bootstrap.bte._qhq
        method_936(): void {
            if (var4 !== SoundInstanceState.STOPPED && var4 !== SoundInstanceState.field_803) {
                method_6452();
            }
            method_6451();
            var4 = SoundInstanceState.RELEASED;
        },

        // 858 obf: bootstrap.bte._bvf
        updateData(): void {
            method_6453();
        },

        // 858 obf: bootstrap.bte._qhr
        method_747(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var23 = arg0;
            var24 = arg1;
            var25 = arg2;
            var26 = arg3;
        },

        // 858 obf: bootstrap.bte._qhs
        method_735(): boolean {
            for (let var1 = 0; var1 < var2.length; var1++) {
                const var2_2 = var2[var1];
                if (var2_2.method_735()) {
                    return true;
                }
            }
            return false;
        },

        // 858 obf: bootstrap.bte._qhu
        method_937(arg0: number, arg1: boolean): void {
            var18 = arg1;
            var17 = arg0;
        },

        // 858 obf: bootstrap.bte._qhw
        method_938(): boolean {
            var18 = false;
            return var17 !== 0;
        },

        // 858 obf: bootstrap.bte._qhx
        method_939(): void {
            if (var17 > -1 && !var18) {
                var17--;
            }
            if (var17 === 0) {
                this.start();
            }
        },

        // 858 obf: bootstrap.bte._qhz
        method_940(): void {
            if (var19 > -1) {
                var19--;
            }
            if (var19 === 0) {
                for (let var1 = 0; var1 < var2.length; var1++) {
                    const var2_2 = var2[var1];
                    var2_2.method_740();
                }
            }
        }
    };

    return var28;
};
