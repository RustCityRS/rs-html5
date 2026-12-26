import type { Packet } from '../../../bytepacking/Packet';
import type { SkyBoxType } from '../config/skyboxtype/SkyBoxType';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 822 obf: bootstrap.bic
export interface MapEnvironmentSettings {
    // 822 obf: bootstrap.bic._gbv
    method_108: () => number;

    // 822 obf: bootstrap.bic._gbx
    method_2221: () => Float32Array;

    // 822 obf: bootstrap.bic._gbz
    method_2231: () => number;

    // 822 obf: bootstrap.bic._gcb
    method_2219: () => number;

    // 822 obf: bootstrap.bic._gcd
    method_2220: () => number;

    // 822 obf: bootstrap.bic._gcf
    method_2232: () => number;

    // 822 obf: bootstrap.bic._gch
    method_2223: () => number;

    // 822 obf: bootstrap.bic._gci
    method_2233: () => unknown;

    // 822 obf: bootstrap.bic._gck
    method_2225: () => unknown;

    // 822 obf: bootstrap.bic._gcm
    method_2226: () => unknown;

    // 822 obf: bootstrap.bic._gco
    method_2234: () => number;

    // 822 obf: bootstrap.bic._gcp
    method_2235: (arg0: number) => void;

    // 822 obf: bootstrap.bic._gcq
    method_2236: (arg0: { method_1505: (arg0: number, arg1: number) => unknown }, arg1?: unknown) => unknown;

    // 822 obf: bootstrap.bic._gcr
    method_2237: () => boolean;

    // 822 obf: bootstrap.bic._gcs
    method_2238: () => number;

    // 822 obf: bootstrap.bic._gct
    method_2239: () => number;

    // 822 obf: bootstrap.bic._gcv
    method_2240: () => number;

    // 822 obf: bootstrap.bic._gcx
    method_2241: () => number;

    // 822 obf: bootstrap.bic._gcy
    method_2242: () => number;

    // 822 obf: bootstrap.bic._gcz
    method_2243: () => number[];

    // 822 obf: bootstrap.bic._gdb
    method_2244: () => number[];

    // 822 obf: bootstrap.bic._gdd
    method_2245: () => number | undefined;

    // 822 obf: bootstrap.bic._gde
    method_2246: (arg0?: unknown, arg1?: number) => unknown;

    // 822 obf: bootstrap.bic._gdf
    method_2247: (arg0: {
        // 822 obf: bootstrap._jro
        method_2217: () => boolean;

        // 822 obf: bootstrap._dfr
        method_85: () => number;

        // 822 obf: bootstrap._jrc
        method_2218: () => number;

        // 822 obf: bootstrap._gcb
        method_2219: () => number;

        // 822 obf: bootstrap._gcd
        method_2220: () => number;

        // 822 obf: bootstrap._gbx
        method_2221: () => unknown;

        // 822 obf: bootstrap._jre
        method_2222: () => number;

        // 822 obf: bootstrap._gch
        method_2223: () => number;

        // 822 obf: bootstrap._jrf
        method_2224: () => number;

        // 822 obf: bootstrap._gck
        method_2225: () => number;

        // 822 obf: bootstrap._gcm
        method_2226: () => number;

        // 822 obf: bootstrap._jrh
        method_2227: () => number;

        // 822 obf: bootstrap._jrj
        method_2228: () => number;

        // 822 obf: bootstrap._jrl
        method_2229: (arg0: number) => number;

        // 822 obf: bootstrap._jrm
        method_2230: (arg0: number) => number;
    }) => undefined;

    // 822 obf: bootstrap.bic._bfd
    method_1124: (arg0?: MapEnvironmentSettings) => boolean;

    // 822 obf: bootstrap.bic._gdh
    method_1263: (arg0: MapEnvironmentSettings) => void;
}

// 822 obf: bootstrap.bic
export const MapEnvironmentSettings = (
    arg0:
        | {
              // 822 obf: bootstrap.data
              data: Packet;
              field_2683?: never;
          }
        | {
              data?: never;

              // 822 obf: bootstrap._mgi
              field_2683: boolean;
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
        // 822 obf: bootstrap.bic._gbv
        method_108(): number {
            return var1;
        },

        // 822 obf: bootstrap.bic._gbx
        method_2221() {
            return var2;
        },

        // 822 obf: bootstrap.bic._gbz
        method_2231(): number {
            return var3;
        },

        // 822 obf: bootstrap.bic._gcb
        method_2219(): number {
            return var4;
        },

        // 822 obf: bootstrap.bic._gcd
        method_2220(): number {
            return var5;
        },

        // 822 obf: bootstrap.bic._gcf
        method_2232(): number {
            return var6;
        },

        // 822 obf: bootstrap.bic._gch
        method_2223(): number {
            return var7;
        },

        // 822 obf: bootstrap.bic._gci
        method_2233() {
            return var8;
        },

        // 822 obf: bootstrap.bic._gck
        method_2225() {
            return var9;
        },

        // 822 obf: bootstrap.bic._gcm
        method_2226() {
            return var10;
        },

        // 822 obf: bootstrap.bic._gco
        method_2234(): number {
            return var11;
        },

        // 822 obf: bootstrap.bic._gcp
        method_2235(arg0: number): void {
            var11 = arg0;
            var12 = null;
            var13 = new Array<unknown>(6);
        },

        // 822 obf: bootstrap.bic._gcq
        method_2236(arg0, arg1?: unknown) {
            if (var11 === -1) {
                return undefined;
            }
            if (var12 === null) {
                var12 = arg0.method_1505(Js5ConfigGroup_.field_633.field_614, var11) as SkyBoxType | null;
            }
            if (var12 === null) {
                return null;
            }
            const var1 = var12.method_2248();
            if (var1 === undefined) {
                return undefined;
            }
            const var2 = TextureManager.method_582(var1, var13 as ({ field_683: ArrayBuffer } | null | undefined)[]);
            if (var2 !== null) {
                var2.method_169();
            }
            return var2;
        },

        // 822 obf: bootstrap.bic._gcr
        method_2237(): boolean {
            return var14;
        },

        // 822 obf: bootstrap.bic._gcs
        method_2238(): number {
            return var15;
        },

        // 822 obf: bootstrap.bic._gct
        method_2239(): number {
            return var16;
        },

        // 822 obf: bootstrap.bic._gcv
        method_2240(): number {
            return var17;
        },

        // 822 obf: bootstrap.bic._gcx
        method_2241(): number {
            return var18;
        },

        // 822 obf: bootstrap.bic._gcy
        method_2242(): number {
            return var19;
        },

        // 822 obf: bootstrap.bic._gcz
        method_2243() {
            return var20;
        },

        // 822 obf: bootstrap.bic._gdb
        method_2244() {
            return var21;
        },

        // 822 obf: bootstrap.bic._gdd
        method_2245() {
            return var22;
        },

        // 822 obf: bootstrap.bic._gde
        method_2246(arg0?: unknown, arg1?: number) {
            if (var22 === undefined && arg1 === undefined) {
                return undefined;
            }
            let var1 = arg1;
            if (var22 !== undefined) {
                var1 = var22;
            }
            const var2 = (
                TextureManager.method_582 as ((arg0: number, arg1: typeof var23) => ReturnType<typeof TextureManager.method_582>) &
                    typeof TextureManager.method_582
            )(var1!, var23);
            if (var2 !== null) {
                var2.method_169();
            }
            return var2;
        },

        // 822 obf: bootstrap.bic._gdf
        method_2247(arg0) {
            if (!arg0.method_2217()) {
                return;
            }
            if (arg0.method_85() !== -1) {
                var1 = (arg0.method_85() << 8) | 255;
            }
            if (arg0.method_2218() !== -1) {
                var3 = arg0.method_2218();
            }
            if (arg0.method_2219() !== -1) {
                var4 = arg0.method_2219();
            }
            if (arg0.method_2220() !== -1) {
                var5 = arg0.method_2220();
            }
            if (arg0.method_2221() !== undefined) {
                var2 = vec3.create(arg0.method_2221() as number[] | undefined) as Float32Array<ArrayBuffer>;
            }
            if (arg0.method_2222() !== -1) {
                var6 = (arg0.method_2222() << 8) | 255;
            }
            if (arg0.method_2223() !== -1) {
                var7 = arg0.method_2223();
            }
            if (arg0.method_2224() !== -1) {
                var22 = arg0.method_2224();
            }
            if (arg0.method_2225() !== -1) {
                var9 = arg0.method_2225();
            }
            if (arg0.method_2226() !== -1) {
                var10 = arg0.method_2226();
            }
            if (arg0.method_2227() !== -1) {
                var8 = arg0.method_2227();
            }
            if (arg0.method_2228() !== -1) {
                var11 = arg0.method_2228();
            }
            for (let var1_2 = 0; var1_2 < var20.length; var1_2++) {
                if (arg0.method_2229(var1_2) !== -1) {
                    var20[var1_2] = arg0.method_2229(var1_2);
                    var21[var1_2] = arg0.method_2230(var1_2);
                }
            }
        },

        // 822 obf: bootstrap.bic._bfd
        method_1124(arg0?: MapEnvironmentSettings): boolean {
            if (arg0 === undefined || arg0 === null) {
                return false;
            }
            if (var1 !== arg0.method_108()) {
                return false;
            }
            const var1_2 = arg0.method_2221();
            if (var2[0] !== var1_2[0] || var2[1] !== var1_2[1] || var2[2] !== var1_2[2]) {
                return false;
            }
            if (var3 !== arg0.method_2231()) {
                return false;
            }
            if (var4 !== arg0.method_2219()) {
                return false;
            }
            if (var5 !== arg0.method_2220()) {
                return false;
            }
            if (var6 !== arg0.method_2232()) {
                return false;
            }
            if (var7 !== arg0.method_2223()) {
                return false;
            }
            if (var8 !== arg0.method_2233()) {
                return false;
            }
            if (var9 !== arg0.method_2225()) {
                return false;
            }
            if (var10 !== arg0.method_2226()) {
                return false;
            }
            if (var11 !== arg0.method_2234()) {
                return false;
            }
            if (var22 !== arg0.method_2245()) {
                return false;
            }
            if (var14 !== arg0.method_2237()) {
                return false;
            }
            const var2_2 = arg0.method_2243();
            const var3_2 = arg0.method_2244();
            for (let var4_2 = 0; var4_2 < var20.length; var4_2++) {
                if (var20[var4_2] !== var2_2[var4_2] || var21[var4_2] !== var3_2[var4_2]) {
                    return false;
                }
            }
            return true;
        },

        // 822 obf: bootstrap.bic._gdh
        method_1263(arg0: MapEnvironmentSettings): void {
            var1 = arg0.method_108();
            var2 = new Float32Array(arg0.method_2221());
            var3 = arg0.method_2231();
            var4 = arg0.method_2219();
            var5 = arg0.method_2220();
            var6 = arg0.method_2232();
            var7 = arg0.method_2223();
            var8 = arg0.method_2233();
            var9 = arg0.method_2225();
            var10 = arg0.method_2226();
            var11 = arg0.method_2234();
            var22 = arg0.method_2245();
            var14 = arg0.method_2237();
            var20 = arg0.method_2243().slice(0);
            var21 = arg0.method_2244().slice(0);
        }
    };
    if (arg0.data !== undefined) {
        var1 = (arg0.data.g4() << 8) | 255;
        var2 = new Float32Array([arg0.data.method_572(), -arg0.data.method_572(), arg0.data.method_572()]);
        var3 = arg0.data.method_116() / 256;
        var4 = arg0.data.method_116() / 256;
        var5 = arg0.data.method_116() / 256;
        var6 = (arg0.data.g4() << 8) | 255;
        var7 = arg0.data.method_116() * 4;
        var8 = arg0.data.method_130();
        var9 = arg0.data.method_130();
        var10 = arg0.data.method_130();
        var11 = arg0.data.method_572();
        if (arg0.data.getPos() !== arg0.data.getSize()) {
            var22 = arg0.data.method_572();
            if (var22 === -1) {
                var22 = undefined;
            }
        }
        var14 = arg0.data.g1() === 1 ? true : false;
        var20[0] = arg0.data.method_572();
        var21[0] = arg0.data.method_130();
    } else if (arg0.field_2683 !== undefined) {
    } else {
        throw new Error('927 ');
    }

    return var24;
};
