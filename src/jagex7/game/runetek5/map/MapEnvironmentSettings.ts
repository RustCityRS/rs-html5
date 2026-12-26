import type { SkyBoxType } from '../config/skyboxtype/SkyBoxType';
import type { Packet } from '../../../bytepacking/Packet';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 789 obf: bootstrap.bgb
export interface MapEnvironmentSettings {
    // 789 obf: bootstrap.bgb._fzg
    method_122: () => number;

    // 789 obf: bootstrap.bgb._fzi
    method_3229: () => Float32Array;

    // 789 obf: bootstrap.bgb._fzk
    method_3238: () => number;

    // 789 obf: bootstrap.bgb._fzl
    method_3227: () => number;

    // 789 obf: bootstrap.bgb._fzn
    method_3228: () => number;

    // 789 obf: bootstrap.bgb._fzp
    method_3239: () => number;

    // 789 obf: bootstrap.bgb._fzq
    method_3231: () => number;

    // 789 obf: bootstrap.bgb._fzr
    method_3240: () => unknown;

    // 789 obf: bootstrap.bgb._fzt
    method_3233: () => unknown;

    // 789 obf: bootstrap.bgb._fzu
    method_3234: () => unknown;

    // 789 obf: bootstrap.bgb._fzw
    method_3241: () => number;

    // 789 obf: bootstrap.bgb._fzx
    method_3081: (arg0: number) => void;

    // 789 obf: bootstrap.bgb._fzz
    method_3246: (arg0: { method_1493: (arg0: number, arg1: number) => unknown }, arg1?: unknown) => unknown;

    // 789 obf: bootstrap.bgb._gab
    method_3243: () => boolean;

    // 789 obf: bootstrap.bgb._gad
    method_3247: () => number;

    // 789 obf: bootstrap.bgb._gaf
    method_3248: () => number;

    // 789 obf: bootstrap.bgb._gah
    method_3249: () => number;

    // 789 obf: bootstrap.bgb._gaj
    method_3250: () => number;

    // 789 obf: bootstrap.bgb._gak
    method_3251: () => number;

    // 789 obf: bootstrap.bgb._gam
    method_3244: () => number[];

    // 789 obf: bootstrap.bgb._gao
    method_3245: () => number[];

    // 789 obf: bootstrap.bgb._gap
    method_3242: () => number | undefined;

    // 789 obf: bootstrap.bgb._gar
    method_3252: (arg0?: unknown, arg1?: number) => unknown;

    // 789 obf: bootstrap.bgb._gas
    method_3253: (arg0: {
        // 789 obf: bootstrap._jmu
        method_3225: () => unknown;

        // 789 obf: bootstrap._deu
        method_86: () => number;

        // 789 obf: bootstrap._jmf
        method_3226: () => number;

        // 789 obf: bootstrap._fzl
        method_3227: () => number;

        // 789 obf: bootstrap._fzn
        method_3228: () => number;

        // 789 obf: bootstrap._fzi
        method_3229: () => unknown;

        // 789 obf: bootstrap._jmh
        method_3230: () => number;

        // 789 obf: bootstrap._fzq
        method_3231: () => number;

        // 789 obf: bootstrap._jmj
        method_3232: () => number;

        // 789 obf: bootstrap._fzt
        method_3233: () => unknown;

        // 789 obf: bootstrap._fzu
        method_3234: () => unknown;

        // 789 obf: bootstrap._jml
        method_3235: () => unknown;

        // 789 obf: bootstrap._jmn
        method_3236: () => number;

        // 789 obf: bootstrap._jmo
        method_3237: (arg0: number) => number;

        // 789 obf: bootstrap.getColourWeighting
        getColourWeighting: (arg0: number) => number;
    }) => undefined;

    // 789 obf: bootstrap.bgb._bek
    method_41: (arg0?: {
        // 789 obf: bootstrap._fzg
        method_122: () => number;

        // 789 obf: bootstrap._fzi
        method_3229: () => number[];

        // 789 obf: bootstrap._fzk
        method_3238: () => number;

        // 789 obf: bootstrap._fzl
        method_3227: () => number;

        // 789 obf: bootstrap._fzn
        method_3228: () => number;

        // 789 obf: bootstrap._fzp
        method_3239: () => number;

        // 789 obf: bootstrap._fzq
        method_3231: () => number;

        // 789 obf: bootstrap._fzr
        method_3240: () => unknown;

        // 789 obf: bootstrap._fzt
        method_3233: () => unknown;

        // 789 obf: bootstrap._fzu
        method_3234: () => unknown;

        // 789 obf: bootstrap._fzw
        method_3241: () => number;

        // 789 obf: bootstrap._gap
        method_3242: () => number | undefined;

        // 789 obf: bootstrap._gab
        method_3243: () => boolean;

        // 789 obf: bootstrap._gam
        method_3244: () => number[];

        // 789 obf: bootstrap._gao
        method_3245: () => number[];
    }) => boolean;

    // 789 obf: bootstrap.bgb._gau
    method_1336: (arg0: {
        method_122: () => number;
        method_3229: unknown;
        method_3238: () => number;
        method_3227: () => number;
        method_3228: () => number;
        method_3239: () => number;
        method_3231: () => number;
        method_3240: () => unknown;
        method_3233: () => unknown;
        method_3234: () => unknown;
        method_3241: () => number;
        method_3242: () => number;
        method_3243: () => boolean;
        method_3244: () => { slice: (arg0: unknown) => unknown };
        method_3245: () => { slice: (arg0: unknown) => unknown };
    }) => void;
}

// 789 obf: bootstrap.bgb
export const MapEnvironmentSettings = (
    arg0:
        | {
              // 789 obf: bootstrap.data
              data: Packet;
              field_3570?: never;
          }
        | {
              data?: never;

              // 789 obf: bootstrap._man
              field_3570: boolean;
          }
) => {
    let var1 = 0xffffffff;

    let var2 = new Float32Array([-50, 60, -60]);

    let var3 = 1.1523438;

    let var4 = 0.69921875;

    let var5 = 1.2;

    let var6 = 0xc8c0a8ff;

    let var7 = 0;

    let var8: unknown;

    let var9: unknown;

    let var10: unknown;

    let var11 = -1;

    let var12: SkyBoxType | null = null;
    let var13 = new Array<unknown>(6);

    let var14 = false;

    const var15 = 1;

    const var16 = 0;
    const var17 = 1;
    const var18 = 0;
    const var19 = 1;

    let var20 = [-1, -1, -1];
    let var21 = [0, 0, 0];

    let var22: number | undefined = undefined;

    const var23 = new Array<unknown>(6);

    const var24: MapEnvironmentSettings = {
        // 789 obf: bootstrap.bgb._fzg
        method_122(): number {
            return var1;
        },

        // 789 obf: bootstrap.bgb._fzi
        method_3229() {
            return var2;
        },

        // 789 obf: bootstrap.bgb._fzk
        method_3238(): number {
            return var3;
        },

        // 789 obf: bootstrap.bgb._fzl
        method_3227(): number {
            return var4;
        },

        // 789 obf: bootstrap.bgb._fzn
        method_3228(): number {
            return var5;
        },

        // 789 obf: bootstrap.bgb._fzp
        method_3239(): number {
            return var6;
        },

        // 789 obf: bootstrap.bgb._fzq
        method_3231(): number {
            return var7;
        },

        // 789 obf: bootstrap.bgb._fzr
        method_3240() {
            return var8;
        },

        // 789 obf: bootstrap.bgb._fzt
        method_3233() {
            return var9;
        },

        // 789 obf: bootstrap.bgb._fzu
        method_3234() {
            return var10;
        },

        // 789 obf: bootstrap.bgb._fzw
        method_3241(): number {
            return var11;
        },

        // 789 obf: bootstrap.bgb._fzx
        method_3081(arg0: number): void {
            var11 = arg0;
            var12 = null;
            var13 = new Array<unknown>(6);
        },

        // 789 obf: bootstrap.bgb._fzz
        method_3246(arg0, arg1?: unknown) {
            if (var11 === -1) {
                return undefined;
            }
            if (var12 === null) {
                var12 = arg0.method_1493(Js5ConfigGroup_.field_499.field_480, var11) as SkyBoxType | null;
            }
            if (var12 === null) {
                return null;
            }
            const var1 = var12.method_3196();
            if (var1 === undefined) {
                return undefined;
            }
            const var2 = TextureManager.method_859(var1, var13 as ({ field_872: ArrayBuffer } | null | undefined)[]);
            if (var2 !== null) {
                var2.method_182();
            }
            return var2;
        },

        // 789 obf: bootstrap.bgb._gab
        method_3243(): boolean {
            return var14;
        },

        // 789 obf: bootstrap.bgb._gad
        method_3247(): number {
            return var15;
        },

        // 789 obf: bootstrap.bgb._gaf
        method_3248(): number {
            return var16;
        },

        // 789 obf: bootstrap.bgb._gah
        method_3249(): number {
            return var17;
        },

        // 789 obf: bootstrap.bgb._gaj
        method_3250(): number {
            return var18;
        },

        // 789 obf: bootstrap.bgb._gak
        method_3251(): number {
            return var19;
        },

        // 789 obf: bootstrap.bgb._gam
        method_3244() {
            return var20;
        },

        // 789 obf: bootstrap.bgb._gao
        method_3245() {
            return var21;
        },

        // 789 obf: bootstrap.bgb._gap
        method_3242() {
            return var22;
        },

        // 789 obf: bootstrap.bgb._gar
        method_3252(arg0?: unknown, arg1?: number) {
            if (var22 === undefined && arg1 === undefined) {
                return undefined;
            }
            let var1 = arg1;
            if (var22 !== undefined) {
                var1 = var22;
            }
            const var2 = (
                TextureManager.method_859 as ((arg0: number, arg1: typeof var23) => ReturnType<typeof TextureManager.method_859>) &
                    typeof TextureManager.method_859
            )(var1!, var23);
            if (var2 !== null) {
                var2.method_182();
            }
            return var2;
        },

        // 789 obf: bootstrap.bgb._gas
        method_3253(arg0) {
            if (!arg0.method_3225()) {
                return;
            }
            if (arg0.method_86() !== -1) {
                var1 = (arg0.method_86() << 8) | 255;
            }
            if (arg0.method_3226() !== -1) {
                var3 = arg0.method_3226();
            }
            if (arg0.method_3227() !== -1) {
                var4 = arg0.method_3227();
            }
            if (arg0.method_3228() !== -1) {
                var5 = arg0.method_3228();
            }
            if (arg0.method_3229() !== undefined) {
                var2 = vec3.create(arg0.method_3229() as number[] | undefined) as Float32Array<ArrayBuffer>;
            }
            if (arg0.method_3230() !== -1) {
                var6 = (arg0.method_3230() << 8) | 255;
            }
            if (arg0.method_3231() !== -1) {
                var7 = arg0.method_3231();
            }
            if (arg0.method_3232() !== -1) {
                var22 = arg0.method_3232();
            }
            if (arg0.method_3233() !== -1) {
                var9 = arg0.method_3233();
            }
            if (arg0.method_3234() !== -1) {
                var10 = arg0.method_3234();
            }
            if (arg0.method_3235() !== -1) {
                var8 = arg0.method_3235();
            }
            if (arg0.method_3236() !== -1) {
                var11 = arg0.method_3236();
            }
            for (let var1_2 = 0; var1_2 < var20.length; var1_2++) {
                if (arg0.method_3237(var1_2) !== -1) {
                    var20[var1_2] = arg0.method_3237(var1_2);
                    var21[var1_2] = arg0.getColourWeighting(var1_2);
                }
            }
        },

        // 789 obf: bootstrap.bgb._bek
        method_41(arg0?): boolean {
            if (arg0 === undefined || arg0 === null) {
                return false;
            }
            if (var1 !== arg0.method_122()) {
                return false;
            }
            const var1_2 = arg0.method_3229();
            if (var2[0] !== var1_2[0] || var2[1] !== var1_2[1] || var2[2] !== var1_2[2]) {
                return false;
            }
            if (var3 !== arg0.method_3238()) {
                return false;
            }
            if (var4 !== arg0.method_3227()) {
                return false;
            }
            if (var5 !== arg0.method_3228()) {
                return false;
            }
            if (var6 !== arg0.method_3239()) {
                return false;
            }
            if (var7 !== arg0.method_3231()) {
                return false;
            }
            if (var8 !== arg0.method_3240()) {
                return false;
            }
            if (var9 !== arg0.method_3233()) {
                return false;
            }
            if (var10 !== arg0.method_3234()) {
                return false;
            }
            if (var11 !== arg0.method_3241()) {
                return false;
            }
            if (var22 !== arg0.method_3242()) {
                return false;
            }
            if (var14 !== arg0.method_3243()) {
                return false;
            }
            const var2_2 = arg0.method_3244();
            const var3_2 = arg0.method_3245();
            for (let var4_2 = 0; var4_2 < var20.length; var4_2++) {
                if (var20[var4_2] !== var2_2[var4_2] || var21[var4_2] !== var3_2[var4_2]) {
                    return false;
                }
            }
            return true;
        },

        // 789 obf: bootstrap.bgb._gau
        method_1336(arg0: {
            // 789 obf: bootstrap._fzg
            method_122: () => number;
            // 789 obf: bootstrap._fzi
            method_3229: unknown;

            // 789 obf: bootstrap._fzk
            method_3238: () => number;

            // 789 obf: bootstrap._fzl
            method_3227: () => number;

            // 789 obf: bootstrap._fzn
            method_3228: () => number;

            // 789 obf: bootstrap._fzp
            method_3239: () => number;

            // 789 obf: bootstrap._fzq
            method_3231: () => number;

            // 789 obf: bootstrap._fzr
            method_3240: () => unknown;

            // 789 obf: bootstrap._fzt
            method_3233: () => unknown;

            // 789 obf: bootstrap._fzu
            method_3234: () => unknown;

            // 789 obf: bootstrap._fzw
            method_3241: () => number;

            // 789 obf: bootstrap._gap
            method_3242: () => number;

            // 789 obf: bootstrap._gab
            method_3243: () => boolean;

            // 789 obf: bootstrap._gam
            method_3244: () => { slice: (arg0: number) => unknown };

            // 789 obf: bootstrap._gao
            method_3245: () => { slice: (arg0: number) => unknown };
        }): void {
            var1 = arg0.method_122();
            var2 = new Float32Array(arg0.method_3229 as Iterable<number>);
            var3 = arg0.method_3238();
            var4 = arg0.method_3227();
            var5 = arg0.method_3228();
            var6 = arg0.method_3239();
            var7 = arg0.method_3231();
            var8 = arg0.method_3240();
            var9 = arg0.method_3233();
            var10 = arg0.method_3234();
            var11 = arg0.method_3241();
            var22 = arg0.method_3242();
            var14 = arg0.method_3243();
            var20 = arg0.method_3244().slice(0) as number[];
            var21 = arg0.method_3245().slice(0) as number[];
        }
    };
    if (arg0.data !== undefined) {
        var1 = (arg0.data.g4() << 8) | 255;
        var2 = new Float32Array([arg0.data.method_292(), -arg0.data.method_292(), arg0.data.method_292()]);
        var3 = arg0.data.method_46() / 256;
        var4 = arg0.data.method_46() / 256;
        var5 = arg0.data.method_46() / 256;
        var6 = (arg0.data.g4() << 8) | 255;
        var7 = arg0.data.method_46() * 4;
        var8 = arg0.data.method_47();
        var9 = arg0.data.method_47();
        var10 = arg0.data.method_47();
        var11 = arg0.data.method_292();
        if (arg0.data.getPos() !== arg0.data.getSize()) {
            var22 = arg0.data.method_292();
            if (var22 === -1) {
                var22 = undefined;
            }
        }
        var14 = arg0.data.g1() === 1 ? true : false;
        var20[0] = arg0.data.method_292();
        var21[0] = arg0.data.method_47();
    } else if (arg0.field_3570 !== undefined) {
    } else {
        throw new Error('622 ');
    }

    return var24;
};
