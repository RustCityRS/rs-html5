import type { SkyBoxType } from '../config/skyboxtype/SkyBoxType';
import type { Packet } from '../../../bytepacking/Packet';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 783 obf: bootstrap.boo
export interface MapEnvironmentSettings {
    // 783 obf: bootstrap.boo._fwd
    method_881: () => number;

    // 783 obf: bootstrap.boo._fwe
    method_3038: () => Float32Array;

    // 783 obf: bootstrap.boo._fwg
    method_3047: () => number;

    // 783 obf: bootstrap.boo._fwi
    method_3036: () => number;

    // 783 obf: bootstrap.boo._fwj
    method_3037: () => number;

    // 783 obf: bootstrap.boo._fwk
    method_3048: () => number;

    // 783 obf: bootstrap.boo._fwm
    method_3040: () => number;

    // 783 obf: bootstrap.boo._fwo
    method_3049: () => unknown;

    // 783 obf: bootstrap.boo._fwp
    method_3042: () => unknown;

    // 783 obf: bootstrap.boo._fwq
    method_3043: () => unknown;

    // 783 obf: bootstrap.boo._fws
    method_3050: () => number;

    // 783 obf: bootstrap.boo._fwu
    method_2997: (arg0: number) => void;

    // 783 obf: bootstrap.boo._fww
    method_3055: (arg0: { method_2019: (arg0: number, arg1: number) => unknown }, arg1?: unknown) => unknown;

    // 783 obf: bootstrap.boo._fwx
    method_3052: () => boolean;

    // 783 obf: bootstrap.boo._fwz
    method_3056: () => number;

    // 783 obf: bootstrap.boo._fxb
    method_3057: () => number;

    // 783 obf: bootstrap.boo._fxc
    method_3058: () => number;

    // 783 obf: bootstrap.boo._fxd
    method_3059: () => number;

    // 783 obf: bootstrap.boo._fxe
    method_3060: () => number;

    // 783 obf: bootstrap.boo._fxg
    method_3053: () => number[];

    // 783 obf: bootstrap.boo._fxi
    method_3054: () => number[];

    // 783 obf: bootstrap.boo._fxk
    method_3051: () => number | undefined;

    // 783 obf: bootstrap.boo._fxm
    method_3061: (arg0?: unknown, arg1?: number) => unknown;

    // 783 obf: bootstrap.boo._fxo
    method_3062: (arg0: {
        // 783 obf: bootstrap._jko
        method_3034: () => unknown;

        // 783 obf: bootstrap._ddf
        method_859: () => number;

        // 783 obf: bootstrap._jkb
        method_3035: () => number;

        // 783 obf: bootstrap._fwi
        method_3036: () => number;

        // 783 obf: bootstrap._fwj
        method_3037: () => number;

        // 783 obf: bootstrap._fwe
        method_3038: () => unknown;

        // 783 obf: bootstrap._jkc
        method_3039: () => number;

        // 783 obf: bootstrap._fwm
        method_3040: () => number;

        // 783 obf: bootstrap._jke
        method_3041: () => number;

        // 783 obf: bootstrap._fwp
        method_3042: () => unknown;

        // 783 obf: bootstrap._fwq
        method_3043: () => unknown;

        // 783 obf: bootstrap._jkg
        method_3044: () => unknown;

        // 783 obf: bootstrap._jki
        method_3045: () => number;

        // 783 obf: bootstrap._jkk
        method_3046: (arg0: number) => number;

        // 783 obf: bootstrap.getColourWeighting
        getColourWeighting: (arg0: number) => number;
    }) => undefined;

    // 783 obf: bootstrap.boo._bep
    method_1759: (arg0?: {
        // 783 obf: bootstrap._fwd
        method_881: () => number;

        // 783 obf: bootstrap._fwe
        method_3038: () => number[];

        // 783 obf: bootstrap._fwg
        method_3047: () => number;

        // 783 obf: bootstrap._fwi
        method_3036: () => number;

        // 783 obf: bootstrap._fwj
        method_3037: () => number;

        // 783 obf: bootstrap._fwk
        method_3048: () => number;

        // 783 obf: bootstrap._fwm
        method_3040: () => number;

        // 783 obf: bootstrap._fwo
        method_3049: () => unknown;

        // 783 obf: bootstrap._fwp
        method_3042: () => unknown;

        // 783 obf: bootstrap._fwq
        method_3043: () => unknown;

        // 783 obf: bootstrap._fws
        method_3050: () => number;

        // 783 obf: bootstrap._fxk
        method_3051: () => number | undefined;

        // 783 obf: bootstrap._fwx
        method_3052: () => boolean;

        // 783 obf: bootstrap._fxg
        method_3053: () => number[];

        // 783 obf: bootstrap._fxi
        method_3054: () => number[];
    }) => boolean;

    // 783 obf: bootstrap.boo._fxp
    method_1560: (arg0: {
        method_881: () => number;
        method_3038: unknown;
        method_3047: () => number;
        method_3036: () => number;
        method_3037: () => number;
        method_3048: () => number;
        method_3040: () => number;
        method_3049: () => unknown;
        method_3042: () => unknown;
        method_3043: () => unknown;
        method_3050: () => number;
        method_3051: () => number;
        method_3052: () => boolean;
        method_3053: () => { slice: (arg0: unknown) => unknown };
        method_3054: () => { slice: (arg0: unknown) => unknown };
    }) => void;
}

// 783 obf: bootstrap.boo
export const MapEnvironmentSettings = (
    arg0:
        | {
              // 783 obf: bootstrap.data
              data: Packet;
              field_3316?: never;
          }
        | {
              data?: never;

              // 783 obf: bootstrap._lvq
              field_3316: boolean;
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
        // 783 obf: bootstrap.boo._fwd
        method_881(): number {
            return var1;
        },

        // 783 obf: bootstrap.boo._fwe
        method_3038() {
            return var2;
        },

        // 783 obf: bootstrap.boo._fwg
        method_3047(): number {
            return var3;
        },

        // 783 obf: bootstrap.boo._fwi
        method_3036(): number {
            return var4;
        },

        // 783 obf: bootstrap.boo._fwj
        method_3037(): number {
            return var5;
        },

        // 783 obf: bootstrap.boo._fwk
        method_3048(): number {
            return var6;
        },

        // 783 obf: bootstrap.boo._fwm
        method_3040(): number {
            return var7;
        },

        // 783 obf: bootstrap.boo._fwo
        method_3049() {
            return var8;
        },

        // 783 obf: bootstrap.boo._fwp
        method_3042() {
            return var9;
        },

        // 783 obf: bootstrap.boo._fwq
        method_3043() {
            return var10;
        },

        // 783 obf: bootstrap.boo._fws
        method_3050(): number {
            return var11;
        },

        // 783 obf: bootstrap.boo._fwu
        method_2997(arg0: number): void {
            var11 = arg0;
            var12 = null;
            var13 = new Array<unknown>(6);
        },

        // 783 obf: bootstrap.boo._fww
        method_3055(arg0, arg1?: unknown) {
            if (var11 === -1) {
                return undefined;
            }
            if (var12 === null) {
                var12 = arg0.method_2019(Js5ConfigGroup_.field_1135.field_634, var11) as SkyBoxType | null;
            }
            if (var12 === null) {
                return null;
            }
            const var1 = var12.method_3063();
            if (var1 === undefined) {
                return undefined;
            }
            const var2 = TextureManager.method_1073(var1, var13 as ({ field_1213: ArrayBuffer } | null | undefined)[]);
            if (var2 !== null) {
                var2.method_184();
            }
            return var2;
        },

        // 783 obf: bootstrap.boo._fwx
        method_3052(): boolean {
            return var14;
        },

        // 783 obf: bootstrap.boo._fwz
        method_3056(): number {
            return var15;
        },

        // 783 obf: bootstrap.boo._fxb
        method_3057(): number {
            return var16;
        },

        // 783 obf: bootstrap.boo._fxc
        method_3058(): number {
            return var17;
        },

        // 783 obf: bootstrap.boo._fxd
        method_3059(): number {
            return var18;
        },

        // 783 obf: bootstrap.boo._fxe
        method_3060(): number {
            return var19;
        },

        // 783 obf: bootstrap.boo._fxg
        method_3053() {
            return var20;
        },

        // 783 obf: bootstrap.boo._fxi
        method_3054() {
            return var21;
        },

        // 783 obf: bootstrap.boo._fxk
        method_3051() {
            return var22;
        },

        // 783 obf: bootstrap.boo._fxm
        method_3061(arg0?: unknown, arg1?: number) {
            if (var22 === undefined && arg1 === undefined) {
                return undefined;
            }
            let var1 = arg1;
            if (var22 !== undefined) {
                var1 = var22;
            }
            const var2 = (
                TextureManager.method_1073 as ((arg0: number, arg1: typeof var23) => ReturnType<typeof TextureManager.method_1073>) &
                    typeof TextureManager.method_1073
            )(var1!, var23);
            if (var2 !== null) {
                var2.method_184();
            }
            return var2;
        },

        // 783 obf: bootstrap.boo._fxo
        method_3062(arg0) {
            if (!arg0.method_3034()) {
                return;
            }
            if (arg0.method_859() !== -1) {
                var1 = (arg0.method_859() << 8) | 255;
            }
            if (arg0.method_3035() !== -1) {
                var3 = arg0.method_3035();
            }
            if (arg0.method_3036() !== -1) {
                var4 = arg0.method_3036();
            }
            if (arg0.method_3037() !== -1) {
                var5 = arg0.method_3037();
            }
            if (arg0.method_3038() !== undefined) {
                var2 = vec3.create(arg0.method_3038() as number[] | undefined) as Float32Array<ArrayBuffer>;
            }
            if (arg0.method_3039() !== -1) {
                var6 = (arg0.method_3039() << 8) | 255;
            }
            if (arg0.method_3040() !== -1) {
                var7 = arg0.method_3040();
            }
            if (arg0.method_3041() !== -1) {
                var22 = arg0.method_3041();
            }
            if (arg0.method_3042() !== -1) {
                var9 = arg0.method_3042();
            }
            if (arg0.method_3043() !== -1) {
                var10 = arg0.method_3043();
            }
            if (arg0.method_3044() !== -1) {
                var8 = arg0.method_3044();
            }
            if (arg0.method_3045() !== -1) {
                var11 = arg0.method_3045();
            }
            for (let var1_2 = 0; var1_2 < var20.length; var1_2++) {
                if (arg0.method_3046(var1_2) !== -1) {
                    var20[var1_2] = arg0.method_3046(var1_2);
                    var21[var1_2] = arg0.getColourWeighting(var1_2);
                }
            }
        },

        // 783 obf: bootstrap.boo._bep
        method_1759(arg0?): boolean {
            if (arg0 === undefined || arg0 === null) {
                return false;
            }
            if (var1 !== arg0.method_881()) {
                return false;
            }
            const var1_2 = arg0.method_3038();
            if (var2[0] !== var1_2[0] || var2[1] !== var1_2[1] || var2[2] !== var1_2[2]) {
                return false;
            }
            if (var3 !== arg0.method_3047()) {
                return false;
            }
            if (var4 !== arg0.method_3036()) {
                return false;
            }
            if (var5 !== arg0.method_3037()) {
                return false;
            }
            if (var6 !== arg0.method_3048()) {
                return false;
            }
            if (var7 !== arg0.method_3040()) {
                return false;
            }
            if (var8 !== arg0.method_3049()) {
                return false;
            }
            if (var9 !== arg0.method_3042()) {
                return false;
            }
            if (var10 !== arg0.method_3043()) {
                return false;
            }
            if (var11 !== arg0.method_3050()) {
                return false;
            }
            if (var22 !== arg0.method_3051()) {
                return false;
            }
            if (var14 !== arg0.method_3052()) {
                return false;
            }
            const var2_2 = arg0.method_3053();
            const var3_2 = arg0.method_3054();
            for (let var4_2 = 0; var4_2 < var20.length; var4_2++) {
                if (var20[var4_2] !== var2_2[var4_2] || var21[var4_2] !== var3_2[var4_2]) {
                    return false;
                }
            }
            return true;
        },

        // 783 obf: bootstrap.boo._fxp
        method_1560(arg0: {
            // 783 obf: bootstrap._fwd
            method_881: () => number;
            // 783 obf: bootstrap._fwe
            method_3038: unknown;

            // 783 obf: bootstrap._fwg
            method_3047: () => number;

            // 783 obf: bootstrap._fwi
            method_3036: () => number;

            // 783 obf: bootstrap._fwj
            method_3037: () => number;

            // 783 obf: bootstrap._fwk
            method_3048: () => number;

            // 783 obf: bootstrap._fwm
            method_3040: () => number;

            // 783 obf: bootstrap._fwo
            method_3049: () => unknown;

            // 783 obf: bootstrap._fwp
            method_3042: () => unknown;

            // 783 obf: bootstrap._fwq
            method_3043: () => unknown;

            // 783 obf: bootstrap._fws
            method_3050: () => number;

            // 783 obf: bootstrap._fxk
            method_3051: () => number;

            // 783 obf: bootstrap._fwx
            method_3052: () => boolean;

            // 783 obf: bootstrap._fxg
            method_3053: () => { slice: (arg0: number) => unknown };

            // 783 obf: bootstrap._fxi
            method_3054: () => { slice: (arg0: number) => unknown };
        }): void {
            var1 = arg0.method_881();
            var2 = new Float32Array(arg0.method_3038 as Iterable<number>);
            var3 = arg0.method_3047();
            var4 = arg0.method_3036();
            var5 = arg0.method_3037();
            var6 = arg0.method_3048();
            var7 = arg0.method_3040();
            var8 = arg0.method_3049();
            var9 = arg0.method_3042();
            var10 = arg0.method_3043();
            var11 = arg0.method_3050();
            var22 = arg0.method_3051();
            var14 = arg0.method_3052();
            var20 = arg0.method_3053().slice(0) as number[];
            var21 = arg0.method_3054().slice(0) as number[];
        }
    };
    if (arg0.data !== undefined) {
        var1 = (arg0.data.g4() << 8) | 255;
        var2 = new Float32Array([arg0.data.method_188(), -arg0.data.method_188(), arg0.data.method_188()]);
        var3 = arg0.data.method_171() / 256;
        var4 = arg0.data.method_171() / 256;
        var5 = arg0.data.method_171() / 256;
        var6 = (arg0.data.g4() << 8) | 255;
        var7 = arg0.data.method_171() * 4;
        var8 = arg0.data.method_481();
        var9 = arg0.data.method_481();
        var10 = arg0.data.method_481();
        var11 = arg0.data.method_188();
        if (arg0.data.getPos() !== arg0.data.getSize()) {
            var22 = arg0.data.method_188();
            if (var22 === -1) {
                var22 = undefined;
            }
        }
        var14 = arg0.data.g1() === 1 ? true : false;
        var20[0] = arg0.data.method_188();
        var21[0] = arg0.data.method_481();
    } else if (arg0.field_3316 !== undefined) {
    } else {
        throw new Error('1084 ');
    }

    return var24;
};
