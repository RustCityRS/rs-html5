import type { Packet } from '../../../bytepacking/Packet';
import type { SkyBoxType } from '../config/skyboxtype/SkyBoxType';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 831 obf: bootstrap.bwq
export interface MapEnvironmentSettings {
    // 831 obf: bootstrap.bwq._gcu
    method_746: () => number;

    // 831 obf: bootstrap.bwq._gcv
    method_2112: () => Float32Array;

    // 831 obf: bootstrap.bwq._gcw
    method_3397: () => number;

    // 831 obf: bootstrap.bwq._gcy
    method_2110: () => number;

    // 831 obf: bootstrap.bwq._gcz
    method_2111: () => number;

    // 831 obf: bootstrap.bwq._gdb
    method_3398: () => number;

    // 831 obf: bootstrap.bwq._gdc
    method_2114: () => number;

    // 831 obf: bootstrap.bwq._gde
    method_3399: () => number;

    // 831 obf: bootstrap.bwq._gdg
    method_2116: () => number;

    // 831 obf: bootstrap.bwq._gdi
    method_2117: () => number;

    // 831 obf: bootstrap.bwq._gdj
    method_3400: () => number;

    // 831 obf: bootstrap.bwq._gdl
    method_2530: (arg0: number) => void;

    // 831 obf: bootstrap.bwq._gdm
    method_3401: (arg0: { method_1483: (arg0: number, arg1: number) => unknown }, arg1?: unknown) => unknown;

    // 831 obf: bootstrap.bwq._gdn
    method_3402: () => boolean;

    // 831 obf: bootstrap.bwq._gdo
    method_3403: () => number;

    // 831 obf: bootstrap.bwq._gdp
    method_3404: () => number;

    // 831 obf: bootstrap.bwq._gdr
    method_3405: () => number;

    // 831 obf: bootstrap.bwq._gds
    method_3406: () => number;

    // 831 obf: bootstrap.bwq._gdu
    method_3407: () => number;

    // 831 obf: bootstrap.bwq._gdw
    method_3408: () => number[];

    // 831 obf: bootstrap.bwq._gdy
    method_3409: () => number[];

    // 831 obf: bootstrap.bwq._gdz
    method_3410: () => number | undefined;

    // 831 obf: bootstrap.bwq._geb
    method_3411: (arg0?: unknown, arg1?: number) => unknown;

    // 831 obf: bootstrap.bwq._gec
    method_3412: (arg0: {
        // 831 obf: bootstrap._jxi
        method_2123: () => boolean;

        // 831 obf: bootstrap._dfq
        method_591: () => number;

        // 831 obf: bootstrap._jwx
        method_2109: () => number;

        // 831 obf: bootstrap._gcy
        method_2110: () => number;

        // 831 obf: bootstrap._gcz
        method_2111: () => number;

        // 831 obf: bootstrap._gcv
        method_2112: () => unknown;

        // 831 obf: bootstrap._jwy
        method_2113: () => number;

        // 831 obf: bootstrap._gdc
        method_2114: () => number;

        // 831 obf: bootstrap._jwz
        method_2115: () => number;

        // 831 obf: bootstrap._gdg
        method_2116: () => number;

        // 831 obf: bootstrap._gdi
        method_2117: () => number;

        // 831 obf: bootstrap._jxa
        method_2118: () => number;

        // 831 obf: bootstrap._jxb
        method_2119: () => number;

        // 831 obf: bootstrap._jxd
        method_2120: (arg0: number) => number;

        // 831 obf: bootstrap._jxf
        method_2121: (arg0: number) => number;
    }) => undefined;

    // 831 obf: bootstrap.bwq._bfu
    method_336: (arg0?: MapEnvironmentSettings) => boolean;

    // 831 obf: bootstrap.bwq._gee
    method_1120: (arg0: MapEnvironmentSettings) => void;
}

// 831 obf: bootstrap.bwq
export const MapEnvironmentSettings = (
    arg0:
        | {
              // 831 obf: bootstrap.data
              data: Packet;
              field_3801?: never;
          }
        | {
              data?: never;

              // 831 obf: bootstrap._mmi
              field_3801: boolean;
          }
) => {
    let var1 = 0xffffffff;

    let var2 = new Float32Array([-50, 60, -60]);

    let var3 = 1.1523438;

    let var4 = 0.69921875;

    let var5 = 1.2;

    let var6 = 0xc8c0a8ff;

    let var7 = 0;

    let var8 = 0;

    let var9 = 0;

    let var10 = 0;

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
        // 831 obf: bootstrap.bwq._gcu
        method_746(): number {
            return var1;
        },

        // 831 obf: bootstrap.bwq._gcv
        method_2112() {
            return var2;
        },

        // 831 obf: bootstrap.bwq._gcw
        method_3397(): number {
            return var3;
        },

        // 831 obf: bootstrap.bwq._gcy
        method_2110(): number {
            return var4;
        },

        // 831 obf: bootstrap.bwq._gcz
        method_2111(): number {
            return var5;
        },

        // 831 obf: bootstrap.bwq._gdb
        method_3398(): number {
            return var6;
        },

        // 831 obf: bootstrap.bwq._gdc
        method_2114(): number {
            return var7;
        },

        // 831 obf: bootstrap.bwq._gde
        method_3399(): number {
            return var8;
        },

        // 831 obf: bootstrap.bwq._gdg
        method_2116(): number {
            return var9;
        },

        // 831 obf: bootstrap.bwq._gdi
        method_2117(): number {
            return var10;
        },

        // 831 obf: bootstrap.bwq._gdj
        method_3400(): number {
            return var11;
        },

        // 831 obf: bootstrap.bwq._gdl
        method_2530(arg0: number): void {
            var11 = arg0;
            var12 = null;
            var13 = new Array<unknown>(6);
        },

        // 831 obf: bootstrap.bwq._gdm
        method_3401(arg0, arg1?: unknown) {
            if (var11 === -1) {
                return undefined;
            }
            if (var12 === null) {
                var12 = arg0.method_1483(Js5ConfigGroup_.field_1286.field_1267, var11) as SkyBoxType | null;
            }
            if (var12 === null) {
                return null;
            }
            const var1 = var12.method_3413();
            if (var1 === undefined) {
                return undefined;
            }
            const var2 = TextureManager.method_835(var1, var13 as ({ field_1336: ArrayBuffer } | null | undefined)[]);
            if (var2 !== null) {
                var2.method_446();
            }
            return var2;
        },

        // 831 obf: bootstrap.bwq._gdn
        method_3402(): boolean {
            return var14;
        },

        // 831 obf: bootstrap.bwq._gdo
        method_3403(): number {
            return var15;
        },

        // 831 obf: bootstrap.bwq._gdp
        method_3404(): number {
            return var16;
        },

        // 831 obf: bootstrap.bwq._gdr
        method_3405(): number {
            return var17;
        },

        // 831 obf: bootstrap.bwq._gds
        method_3406(): number {
            return var18;
        },

        // 831 obf: bootstrap.bwq._gdu
        method_3407(): number {
            return var19;
        },

        // 831 obf: bootstrap.bwq._gdw
        method_3408() {
            return var20;
        },

        // 831 obf: bootstrap.bwq._gdy
        method_3409() {
            return var21;
        },

        // 831 obf: bootstrap.bwq._gdz
        method_3410() {
            return var22;
        },

        // 831 obf: bootstrap.bwq._geb
        method_3411(arg0?: unknown, arg1?: number) {
            if (var22 === undefined && arg1 === undefined) {
                return undefined;
            }
            let var1 = arg1;
            if (var22 !== undefined) {
                var1 = var22;
            }
            const var2 = (
                TextureManager.method_835 as ((arg0: number, arg1: typeof var23) => ReturnType<typeof TextureManager.method_835>) &
                    typeof TextureManager.method_835
            )(var1!, var23);
            if (var2 !== null) {
                var2.method_446();
            }
            return var2;
        },

        // 831 obf: bootstrap.bwq._gec
        method_3412(arg0) {
            if (!arg0.method_2123()) {
                return;
            }
            if (arg0.method_591() !== -1) {
                var1 = (arg0.method_591() << 8) | 255;
            }
            if (arg0.method_2109() !== -1) {
                var3 = arg0.method_2109();
            }
            if (arg0.method_2110() !== -1) {
                var4 = arg0.method_2110();
            }
            if (arg0.method_2111() !== -1) {
                var5 = arg0.method_2111();
            }
            if (arg0.method_2112() !== undefined) {
                var2 = vec3.create(arg0.method_2112() as number[] | undefined) as Float32Array<ArrayBuffer>;
            }
            if (arg0.method_2113() !== -1) {
                var6 = (arg0.method_2113() << 8) | 255;
            }
            if (arg0.method_2114() !== -1) {
                var7 = arg0.method_2114();
            }
            if (arg0.method_2115() !== -1) {
                var22 = arg0.method_2115();
            }
            if (arg0.method_2116() !== -1) {
                var9 = arg0.method_2116();
            }
            if (arg0.method_2117() !== -1) {
                var10 = arg0.method_2117();
            }
            if (arg0.method_2118() !== -1) {
                var8 = arg0.method_2118();
            }
            if (arg0.method_2119() !== -1) {
                var11 = arg0.method_2119();
            }
            for (let var1_2 = 0; var1_2 < var20.length; var1_2++) {
                if (arg0.method_2120(var1_2) !== -1) {
                    var20[var1_2] = arg0.method_2120(var1_2);
                    var21[var1_2] = arg0.method_2121(var1_2);
                }
            }
        },

        // 831 obf: bootstrap.bwq._bfu
        method_336(arg0?: MapEnvironmentSettings): boolean {
            if (arg0 === undefined || arg0 === null) {
                return false;
            }
            if (var1 !== arg0.method_746()) {
                return false;
            }
            const var1_2 = arg0.method_2112();
            if (var2[0] !== var1_2[0] || var2[1] !== var1_2[1] || var2[2] !== var1_2[2]) {
                return false;
            }
            if (var3 !== arg0.method_3397()) {
                return false;
            }
            if (var4 !== arg0.method_2110()) {
                return false;
            }
            if (var5 !== arg0.method_2111()) {
                return false;
            }
            if (var6 !== arg0.method_3398()) {
                return false;
            }
            if (var7 !== arg0.method_2114()) {
                return false;
            }
            if (var8 !== arg0.method_3399()) {
                return false;
            }
            if (var9 !== arg0.method_2116()) {
                return false;
            }
            if (var10 !== arg0.method_2117()) {
                return false;
            }
            if (var11 !== arg0.method_3400()) {
                return false;
            }
            if (var22 !== arg0.method_3410()) {
                return false;
            }
            if (var14 !== arg0.method_3402()) {
                return false;
            }
            const var2_2 = arg0.method_3408();
            const var3_2 = arg0.method_3409();
            for (let var4_2 = 0; var4_2 < var20.length; var4_2++) {
                if (var20[var4_2] !== var2_2[var4_2] || var21[var4_2] !== var3_2[var4_2]) {
                    return false;
                }
            }
            return true;
        },

        // 831 obf: bootstrap.bwq._gee
        method_1120(arg0: MapEnvironmentSettings): void {
            var1 = arg0.method_746();
            var2 = new Float32Array(arg0.method_2112());
            var3 = arg0.method_3397();
            var4 = arg0.method_2110();
            var5 = arg0.method_2111();
            var6 = arg0.method_3398();
            var7 = arg0.method_2114();
            var8 = arg0.method_3399();
            var9 = arg0.method_2116();
            var10 = arg0.method_2117();
            var11 = arg0.method_3400();
            var22 = arg0.method_3410();
            var14 = arg0.method_3402();
            var20 = arg0.method_3408().slice(0);
            var21 = arg0.method_3409().slice(0);
        }
    };
    if (arg0.data !== undefined) {
        var1 = (arg0.data.g4() << 8) | 255;
        var2 = new Float32Array([arg0.data.method_227(), -arg0.data.method_227(), arg0.data.method_227()]);
        var3 = arg0.data.method_226() / 256;
        var4 = arg0.data.method_226() / 256;
        var5 = arg0.data.method_226() / 256;
        var6 = (arg0.data.g4() << 8) | 255;
        var7 = arg0.data.method_226() * 4;
        var8 = arg0.data.method_182();
        var9 = arg0.data.method_182();
        var10 = arg0.data.method_182();
        var11 = arg0.data.method_227();
        if (arg0.data.getPos() !== arg0.data.getSize()) {
            var22 = arg0.data.method_227();
            if (var22 === -1) {
                var22 = undefined;
            }
        }
        var14 = arg0.data.g1() === 1 ? true : false;
        var20[0] = arg0.data.method_227();
        var21[0] = arg0.data.method_182();
    } else if (arg0.field_3801 !== undefined) {
    } else {
        throw new Error('190 ');
    }

    return var24;
};
