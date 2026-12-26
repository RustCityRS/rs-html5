import type { Packet } from '../../../bytepacking/Packet';
import type { SkyBoxType } from '../config/skyboxtype/SkyBoxType';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 855 obf: bootstrap.bpj
export interface MapEnvironmentSettings {
    // 855 obf: bootstrap.bpj._gal
    method_68: () => number;

    // 855 obf: bootstrap.bpj._gan
    method_2701: () => Float32Array;

    // 855 obf: bootstrap.bpj._gap
    method_2711: () => number;

    // 855 obf: bootstrap.bpj._gaq
    method_2699: () => number;

    // 855 obf: bootstrap.bpj._gas
    method_2700: () => number;

    // 855 obf: bootstrap.bpj._gat
    method_2712: () => number;

    // 855 obf: bootstrap.bpj._gav
    method_2703: () => number;

    // 855 obf: bootstrap.bpj._gax
    method_2713: () => number;

    // 855 obf: bootstrap.bpj._gaz
    method_2705: () => number;

    // 855 obf: bootstrap.bpj._gbb
    method_2706: () => number;

    // 855 obf: bootstrap.bpj._gbc
    method_2714: () => number;

    // 855 obf: bootstrap.bpj._gbd
    method_2248: (arg0: number) => void;

    // 855 obf: bootstrap.bpj._gbf
    method_2715: (arg0: { method_1317: (arg0: number, arg1: number) => unknown }, arg1?: unknown) => unknown;

    // 855 obf: bootstrap.bpj._gbh
    method_2716: () => boolean;

    // 855 obf: bootstrap.bpj._gbi
    method_2717: () => number;

    // 855 obf: bootstrap.bpj._gbj
    method_2718: () => number;

    // 855 obf: bootstrap.bpj._gbk
    method_2719: () => number;

    // 855 obf: bootstrap.bpj._gbm
    method_2720: () => number;

    // 855 obf: bootstrap.bpj._gbn
    method_2721: () => number;

    // 855 obf: bootstrap.bpj._gbp
    method_2722: () => number[];

    // 855 obf: bootstrap.bpj._gbr
    method_2723: () => number[];

    // 855 obf: bootstrap.bpj._dck
    method_146: () => number | undefined;

    // 855 obf: bootstrap.bpj._gbt
    method_2724: (arg0?: unknown, arg1?: number) => unknown;

    // 855 obf: bootstrap.bpj._gbv
    method_2725: (arg0: {
        // 855 obf: bootstrap._jvf
        method_2697: () => boolean;

        // 855 obf: bootstrap._dcz
        method_46: () => number;

        // 855 obf: bootstrap._jut
        method_2698: () => number;

        // 855 obf: bootstrap._gaq
        method_2699: () => number;

        // 855 obf: bootstrap._gas
        method_2700: () => number;

        // 855 obf: bootstrap._gan
        method_2701: () => unknown;

        // 855 obf: bootstrap._juv
        method_2702: () => number;

        // 855 obf: bootstrap._gav
        method_2703: () => number;

        // 855 obf: bootstrap._juw
        method_2704: () => number;

        // 855 obf: bootstrap._gaz
        method_2705: () => number;

        // 855 obf: bootstrap._gbb
        method_2706: () => number;

        // 855 obf: bootstrap._juy
        method_2707: () => number;

        // 855 obf: bootstrap._jva
        method_2708: () => number;

        // 855 obf: bootstrap._jvc
        method_2709: (arg0: number) => number;

        // 855 obf: bootstrap._jvd
        method_2710: (arg0: number) => number;
    }) => undefined;

    // 855 obf: bootstrap.bpj._beu
    method_1781: (arg0?: MapEnvironmentSettings) => boolean;

    // 855 obf: bootstrap.bpj._gbw
    method_1091: (arg0: MapEnvironmentSettings) => void;
}

// 855 obf: bootstrap.bpj
export const MapEnvironmentSettings = (
    arg0:
        | {
              // 855 obf: bootstrap.data
              data: Packet;
              field_2971?: never;
          }
        | {
              data?: never;

              // 855 obf: bootstrap._mll
              field_2971: boolean;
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

    let var13 = false;

    const var14 = 1;

    const var15 = 0;
    const var16 = 1;
    const var17 = 0;
    const var18 = 1;

    let var19 = [-1, -1, -1];
    let var20 = [0, 0, 0];

    let var21: number | undefined = undefined;

    const var22: MapEnvironmentSettings = {
        // 855 obf: bootstrap.bpj._gal
        method_68(): number {
            return var1;
        },

        // 855 obf: bootstrap.bpj._gan
        method_2701() {
            return var2;
        },

        // 855 obf: bootstrap.bpj._gap
        method_2711(): number {
            return var3;
        },

        // 855 obf: bootstrap.bpj._gaq
        method_2699(): number {
            return var4;
        },

        // 855 obf: bootstrap.bpj._gas
        method_2700(): number {
            return var5;
        },

        // 855 obf: bootstrap.bpj._gat
        method_2712(): number {
            return var6;
        },

        // 855 obf: bootstrap.bpj._gav
        method_2703(): number {
            return var7;
        },

        // 855 obf: bootstrap.bpj._gax
        method_2713(): number {
            return var8;
        },

        // 855 obf: bootstrap.bpj._gaz
        method_2705(): number {
            return var9;
        },

        // 855 obf: bootstrap.bpj._gbb
        method_2706(): number {
            return var10;
        },

        // 855 obf: bootstrap.bpj._gbc
        method_2714(): number {
            return var11;
        },

        // 855 obf: bootstrap.bpj._gbd
        method_2248(arg0: number): void {
            var11 = arg0;
            var12 = null;
            (globalThis as typeof globalThis & { skyBoxTextures: WebGLTexture[] }).skyBoxTextures = new Array<WebGLTexture>(6);
        },

        // 855 obf: bootstrap.bpj._gbf
        method_2715(arg0, arg1?: unknown) {
            if (var11 === -1) {
                return undefined;
            }
            if (var12 === null) {
                var12 = arg0.method_1317(Js5ConfigGroup_.field_349.field_330, var11) as SkyBoxType | null;
            }
            if (var12 === null) {
                return null;
            }
            const var1 = var12.method_2726();
            if (var1 === undefined) {
                return undefined;
            }
            const var2 = TextureManager.method_779(var1);
            if (var2 !== null && var2 !== undefined) {
                var2.method_105();
            }
            return var2;
        },

        // 855 obf: bootstrap.bpj._gbh
        method_2716(): boolean {
            return var13;
        },

        // 855 obf: bootstrap.bpj._gbi
        method_2717(): number {
            return var14;
        },

        // 855 obf: bootstrap.bpj._gbj
        method_2718(): number {
            return var15;
        },

        // 855 obf: bootstrap.bpj._gbk
        method_2719(): number {
            return var16;
        },

        // 855 obf: bootstrap.bpj._gbm
        method_2720(): number {
            return var17;
        },

        // 855 obf: bootstrap.bpj._gbn
        method_2721(): number {
            return var18;
        },

        // 855 obf: bootstrap.bpj._gbp
        method_2722() {
            return var19;
        },

        // 855 obf: bootstrap.bpj._gbr
        method_2723() {
            return var20;
        },

        // 855 obf: bootstrap.bpj._dck
        method_146() {
            return var21;
        },

        // 855 obf: bootstrap.bpj._gbt
        method_2724(arg0?: unknown, arg1?: number) {
            if (var21 === undefined && arg1 === undefined) {
                return undefined;
            }
            let var1 = arg1;
            if (var21 !== undefined) {
                var1 = var21;
            }
            const var2 = (TextureManager as typeof TextureManager & { method_779: (arg0: number | undefined) => unknown }).method_779(var1);
            if (var2 !== null && var2 !== undefined) {
                (var2 as typeof var2 & { method_105: () => void }).method_105();
            }
            return var2;
        },

        // 855 obf: bootstrap.bpj._gbv
        method_2725(arg0) {
            if (!arg0.method_2697()) {
                return;
            }
            if (arg0.method_46() !== -1) {
                var1 = (arg0.method_46() << 8) | 255;
            }
            if (arg0.method_2698() !== -1) {
                var3 = arg0.method_2698();
            }
            if (arg0.method_2699() !== -1) {
                var4 = arg0.method_2699();
            }
            if (arg0.method_2700() !== -1) {
                var5 = arg0.method_2700();
            }
            if (arg0.method_2701() !== undefined) {
                var2 = vec3.create(arg0.method_2701() as number[] | undefined) as Float32Array<ArrayBuffer>;
            }
            if (arg0.method_2702() !== -1) {
                var6 = (arg0.method_2702() << 8) | 255;
            }
            if (arg0.method_2703() !== -1) {
                var7 = arg0.method_2703();
            }
            if (arg0.method_2704() !== -1) {
                var21 = arg0.method_2704();
            }
            if (arg0.method_2705() !== -1) {
                var9 = arg0.method_2705();
            }
            if (arg0.method_2706() !== -1) {
                var10 = arg0.method_2706();
            }
            if (arg0.method_2707() !== -1) {
                var8 = arg0.method_2707();
            }
            if (arg0.method_2708() !== -1) {
                var11 = arg0.method_2708();
            }
            for (let var1_2 = 0; var1_2 < var19.length; var1_2++) {
                if (arg0.method_2709(var1_2) !== -1) {
                    var19[var1_2] = arg0.method_2709(var1_2);
                    var20[var1_2] = arg0.method_2710(var1_2);
                }
            }
        },

        // 855 obf: bootstrap.bpj._beu
        method_1781(arg0?: MapEnvironmentSettings): boolean {
            if (arg0 === undefined || arg0 === null) {
                return false;
            }
            if (var1 !== arg0.method_68()) {
                return false;
            }
            const var1_2 = arg0.method_2701();
            if (var2[0] !== var1_2[0] || var2[1] !== var1_2[1] || var2[2] !== var1_2[2]) {
                return false;
            }
            if (var3 !== arg0.method_2711()) {
                return false;
            }
            if (var4 !== arg0.method_2699()) {
                return false;
            }
            if (var5 !== arg0.method_2700()) {
                return false;
            }
            if (var6 !== arg0.method_2712()) {
                return false;
            }
            if (var7 !== arg0.method_2703()) {
                return false;
            }
            if (var8 !== arg0.method_2713()) {
                return false;
            }
            if (var9 !== arg0.method_2705()) {
                return false;
            }
            if (var10 !== arg0.method_2706()) {
                return false;
            }
            if (var11 !== arg0.method_2714()) {
                return false;
            }
            if (var21 !== arg0.method_146()) {
                return false;
            }
            if (var13 !== arg0.method_2716()) {
                return false;
            }
            const var2_2 = arg0.method_2722();
            const var3_2 = arg0.method_2723();
            for (let var4_2 = 0; var4_2 < var19.length; var4_2++) {
                if (var19[var4_2] !== var2_2[var4_2] || var20[var4_2] !== var3_2[var4_2]) {
                    return false;
                }
            }
            return true;
        },

        // 855 obf: bootstrap.bpj._gbw
        method_1091(arg0: MapEnvironmentSettings): void {
            var1 = arg0.method_68();
            var2 = new Float32Array(arg0.method_2701());
            var3 = arg0.method_2711();
            var4 = arg0.method_2699();
            var5 = arg0.method_2700();
            var6 = arg0.method_2712();
            var7 = arg0.method_2703();
            var8 = arg0.method_2713();
            var9 = arg0.method_2705();
            var10 = arg0.method_2706();
            var11 = arg0.method_2714();
            var21 = arg0.method_146();
            var13 = arg0.method_2716();
            var19 = arg0.method_2722().slice(0);
            var20 = arg0.method_2723().slice(0);
        }
    };
    if (arg0.data !== undefined) {
        var1 = (arg0.data.g4() << 8) | 255;
        var2 = new Float32Array([arg0.data.method_647(), -arg0.data.method_647(), arg0.data.method_647()]);
        var3 = arg0.data.method_142() / 256;
        var4 = arg0.data.method_142() / 256;
        var5 = arg0.data.method_142() / 256;
        var6 = (arg0.data.g4() << 8) | 255;
        var7 = arg0.data.method_142() * 4;
        var8 = arg0.data.method_144();
        var9 = arg0.data.method_144();
        var10 = arg0.data.method_144();
        var11 = arg0.data.method_647();
        if (arg0.data.getPos() !== arg0.data.getSize()) {
            var21 = arg0.data.method_647();
            if (var21 === -1) {
                var21 = undefined;
            }
        }
        var13 = arg0.data.g1() === 1 ? true : false;
        var19[0] = arg0.data.method_647();
        var20[0] = arg0.data.method_144();
    } else if (arg0.field_2971 !== undefined) {
    } else {
        throw new Error('981 ');
    }

    return var22;
};
