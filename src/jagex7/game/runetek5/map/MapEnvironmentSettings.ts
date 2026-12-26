import type { SkyBoxType } from '../config/skyboxtype/SkyBoxType';
import type { EnvironmentOverride } from '../scene/EnvironmentOverride';
import type { Packet } from '../../../bytepacking/Packet';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 858 obf: bootstrap.xu
export interface MapEnvironmentSettings {
    // 858 obf: bootstrap.xu._fzs
    method_251: () => number;

    // 858 obf: bootstrap.xu._fzu
    getSunDir: () => Float32Array;

    // 858 obf: bootstrap.xu._fzv
    method_680: () => number;

    // 858 obf: bootstrap.xu._fzx
    method_669: () => number;

    // 858 obf: bootstrap.xu._fzy
    method_670: () => number;

    // 858 obf: bootstrap.xu._fzz
    method_681: () => number;

    // 858 obf: bootstrap.xu._gab
    method_672: () => number;

    // 858 obf: bootstrap.xu._gac
    method_682: () => number;

    // 858 obf: bootstrap.xu._gae
    method_674: () => number;

    // 858 obf: bootstrap.xu._gaf
    method_675: () => number;

    // 858 obf: bootstrap.xu._gah
    method_683: () => number;

    // 858 obf: bootstrap.xu._gaj
    method_687: (arg0: number) => void;

    // 858 obf: bootstrap.xu._gak
    method_688: (arg0: { getConfigType: (arg0: number, arg1: number) => unknown }, arg1?: unknown) => unknown;

    // 858 obf: bootstrap.xu._gam
    method_684: () => boolean;

    // 858 obf: bootstrap.xu._gao
    method_689: () => number;

    // 858 obf: bootstrap.xu._gaq
    method_690: () => number;

    // 858 obf: bootstrap.xu._gas
    method_691: () => number;

    // 858 obf: bootstrap.xu._gat
    method_692: () => number;

    // 858 obf: bootstrap.xu._gav
    method_693: () => number;

    // 858 obf: bootstrap.xu._gaw
    method_685: () => number[];

    // 858 obf: bootstrap.xu._gay
    method_686: () => number[];

    // 858 obf: bootstrap.xu._dcy
    method_104: () => number | undefined;

    // 858 obf: bootstrap.xu._gaz
    method_694: (arg0?: unknown, arg1?: number) => unknown;

    // 858 obf: bootstrap.xu._gbb
    method_695: (arg0: EnvironmentOverride) => undefined;

    // 858 obf: bootstrap.xu._bfn
    equals: (arg0?: {
        // 858 obf: bootstrap._fzs
        method_251: () => number;

        // 858 obf: bootstrap._fzu
        getSunDir: () => number[];

        // 858 obf: bootstrap._fzv
        method_680: () => number;

        // 858 obf: bootstrap._fzx
        method_669: () => number;

        // 858 obf: bootstrap._fzy
        method_670: () => number;

        // 858 obf: bootstrap._fzz
        method_681: () => number;

        // 858 obf: bootstrap._gab
        method_672: () => number;

        // 858 obf: bootstrap._gac
        method_682: () => number;

        // 858 obf: bootstrap._gae
        method_674: () => number;

        // 858 obf: bootstrap._gaf
        method_675: () => number;

        // 858 obf: bootstrap._gah
        method_683: () => number;

        // 858 obf: bootstrap._dcy
        method_104: () => number | undefined;

        // 858 obf: bootstrap._gam
        method_684: () => boolean;

        // 858 obf: bootstrap._gaw
        method_685: () => number[];

        // 858 obf: bootstrap._gay
        method_686: () => number[];
    }) => boolean;

    // 858 obf: bootstrap.xu._gbc
    method_696: (arg0: {
        method_251: () => number;
        getSunDir: () => Float32Array<ArrayBufferLike>;
        method_680: () => number;
        method_669: () => number;
        method_670: () => number;
        method_681: () => number;
        method_672: () => number;
        method_682: () => number;
        method_674: () => number;
        method_675: () => number;
        method_683: () => number;
        method_104: () => number | undefined;
        method_684: () => boolean;
        method_685: () => { slice: (arg0: unknown) => unknown };
        method_686: () => { slice: (arg0: unknown) => unknown };
    }) => void;
}

// 858 obf: bootstrap.xu
export const MapEnvironmentSettings = (
    arg0:
        | {
              // 858 obf: bootstrap.data
              data: Packet;
              field_792?: never;
          }
        | {
              data?: never;

              // 858 obf: bootstrap._mlb
              field_792: boolean;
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
        // 858 obf: bootstrap.xu._fzs
        method_251(): number {
            return var1;
        },

        // 858 obf: bootstrap.xu._fzu
        getSunDir() {
            return var2;
        },

        // 858 obf: bootstrap.xu._fzv
        method_680(): number {
            return var3;
        },

        // 858 obf: bootstrap.xu._fzx
        method_669(): number {
            return var4;
        },

        // 858 obf: bootstrap.xu._fzy
        method_670(): number {
            return var5;
        },

        // 858 obf: bootstrap.xu._fzz
        method_681(): number {
            return var6;
        },

        // 858 obf: bootstrap.xu._gab
        method_672(): number {
            return var7;
        },

        // 858 obf: bootstrap.xu._gac
        method_682(): number {
            return var8;
        },

        // 858 obf: bootstrap.xu._gae
        method_674(): number {
            return var9;
        },

        // 858 obf: bootstrap.xu._gaf
        method_675(): number {
            return var10;
        },

        // 858 obf: bootstrap.xu._gah
        method_683(): number {
            return var11;
        },

        // 858 obf: bootstrap.xu._gaj
        method_687(arg0: number): void {
            var11 = arg0;
            var12 = null;
            (globalThis as typeof globalThis & { skyBoxTextures: WebGLTexture[] }).skyBoxTextures = new Array<WebGLTexture>(6);
        },

        // 858 obf: bootstrap.xu._gak
        method_688(arg0, arg1?: unknown) {
            if (var11 === -1) {
                return undefined;
            }
            if (var12 === null) {
                var12 = arg0.getConfigType(Js5ConfigGroup_.SKYBOXTYPE.groupId, var11) as SkyBoxType | null;
            }
            if (var12 === null) {
                return null;
            }
            const var1 = var12.method_697();
            if (var1 === undefined) {
                return undefined;
            }
            const var2 = TextureManager.getCubemapTexture(var1);
            if (var2 !== null && var2 !== undefined) {
                var2.uploadState();
            }
            return var2;
        },

        // 858 obf: bootstrap.xu._gam
        method_684(): boolean {
            return var13;
        },

        // 858 obf: bootstrap.xu._gao
        method_689(): number {
            return var14;
        },

        // 858 obf: bootstrap.xu._gaq
        method_690(): number {
            return var15;
        },

        // 858 obf: bootstrap.xu._gas
        method_691(): number {
            return var16;
        },

        // 858 obf: bootstrap.xu._gat
        method_692(): number {
            return var17;
        },

        // 858 obf: bootstrap.xu._gav
        method_693(): number {
            return var18;
        },

        // 858 obf: bootstrap.xu._gaw
        method_685() {
            return var19;
        },

        // 858 obf: bootstrap.xu._gay
        method_686() {
            return var20;
        },

        // 858 obf: bootstrap.xu._dcy
        method_104() {
            return var21;
        },

        // 858 obf: bootstrap.xu._gaz
        method_694(arg0?: unknown, arg1?: number) {
            if (var21 === undefined && arg1 === undefined) {
                return undefined;
            }
            let var1 = arg1;
            if (var21 !== undefined) {
                var1 = var21;
            }
            const var2 = (
                TextureManager as typeof TextureManager & { getCubemapTexture: (arg0: number | undefined) => unknown }
            ).getCubemapTexture(var1);
            if (var2 !== null && var2 !== undefined) {
                (var2 as typeof var2 & { uploadState: () => void }).uploadState();
            }
            return var2;
        },

        // 858 obf: bootstrap.xu._gbb
        method_695(arg0: EnvironmentOverride) {
            if (!arg0.method_667()) {
                return;
            }
            if (arg0.method_114() !== -1) {
                var1 = (arg0.method_114() << 8) | 255;
            }
            if (arg0.method_668() !== -1) {
                var3 = arg0.method_668();
            }
            if (arg0.method_669() !== -1) {
                var4 = arg0.method_669();
            }
            if (arg0.method_670() !== -1) {
                var5 = arg0.method_670();
            }
            if (arg0.getSunDir() !== undefined) {
                var2 = vec3.create(arg0.getSunDir());
            }
            if (arg0.method_671() !== -1) {
                var6 = (arg0.method_671() << 8) | 255;
            }
            if (arg0.method_672() !== -1) {
                var7 = arg0.method_672();
            }
            if (arg0.method_673() !== -1) {
                var21 = arg0.method_673();
            }
            if (arg0.method_674() !== -1) {
                var9 = arg0.method_674();
            }
            if (arg0.method_675() !== -1) {
                var10 = arg0.method_675();
            }
            if (arg0.method_676() !== -1) {
                var8 = arg0.method_676();
            }
            if (arg0.method_677() !== -1) {
                var11 = arg0.method_677();
            }
            for (let var1_2 = 0; var1_2 < var19.length; var1_2++) {
                if (arg0.method_678(var1_2) !== -1) {
                    var19[var1_2] = arg0.method_678(var1_2);
                    var20[var1_2] = arg0.method_679(var1_2);
                }
            }
        },

        // 858 obf: bootstrap.xu._bfn
        equals(arg0?): boolean {
            if (arg0 === undefined || arg0 === null) {
                return false;
            }
            if (var1 !== arg0.method_251()) {
                return false;
            }
            const var1_2 = arg0.getSunDir();
            if (var2[0] !== var1_2[0] || var2[1] !== var1_2[1] || var2[2] !== var1_2[2]) {
                return false;
            }
            if (var3 !== arg0.method_680()) {
                return false;
            }
            if (var4 !== arg0.method_669()) {
                return false;
            }
            if (var5 !== arg0.method_670()) {
                return false;
            }
            if (var6 !== arg0.method_681()) {
                return false;
            }
            if (var7 !== arg0.method_672()) {
                return false;
            }
            if (var8 !== arg0.method_682()) {
                return false;
            }
            if (var9 !== arg0.method_674()) {
                return false;
            }
            if (var10 !== arg0.method_675()) {
                return false;
            }
            if (var11 !== arg0.method_683()) {
                return false;
            }
            if (var21 !== arg0.method_104()) {
                return false;
            }
            if (var13 !== arg0.method_684()) {
                return false;
            }
            const var2_2 = arg0.method_685();
            const var3_2 = arg0.method_686();
            for (let var4_2 = 0; var4_2 < var19.length; var4_2++) {
                if (var19[var4_2] !== var2_2[var4_2] || var20[var4_2] !== var3_2[var4_2]) {
                    return false;
                }
            }
            return true;
        },

        // 858 obf: bootstrap.xu._gbc
        method_696(arg0: {
            method_251: () => number;
            getSunDir: () => Float32Array<ArrayBufferLike>;
            method_680: () => number;
            method_669: () => number;
            method_670: () => number;
            method_681: () => number;
            method_672: () => number;
            method_682: () => number;
            method_674: () => number;
            method_675: () => number;
            method_683: () => number;
            method_104: () => number | undefined;
            method_684: () => boolean;
            method_685: () => { slice: (arg0: number) => unknown };
            method_686: () => { slice: (arg0: number) => unknown };
        }): void {
            var1 = arg0.method_251();
            var2 = new Float32Array(arg0.getSunDir());
            var3 = arg0.method_680();
            var4 = arg0.method_669();
            var5 = arg0.method_670();
            var6 = arg0.method_681();
            var7 = arg0.method_672();
            var8 = arg0.method_682();
            var9 = arg0.method_674();
            var10 = arg0.method_675();
            var11 = arg0.method_683();
            var21 = arg0.method_104();
            var13 = arg0.method_684();
            var19 = arg0.method_685().slice(0) as number[];
            var20 = arg0.method_686().slice(0) as number[];
        }
    };
    if (arg0.data !== undefined) {
        var1 = (arg0.data.g4() << 8) | 255;
        var2 = new Float32Array([arg0.data.g2s(), -arg0.data.g2s(), arg0.data.g2s()]);
        var3 = arg0.data.g2() / 256;
        var4 = arg0.data.g2() / 256;
        var5 = arg0.data.g2() / 256;
        var6 = (arg0.data.g4() << 8) | 255;
        var7 = arg0.data.g2() * 4;
        var8 = arg0.data.gFloat();
        var9 = arg0.data.gFloat();
        var10 = arg0.data.gFloat();
        var11 = arg0.data.g2s();
        if (arg0.data.getPos() !== arg0.data.getSize()) {
            var21 = arg0.data.g2s();
            if (var21 === -1) {
                var21 = undefined;
            }
        }
        var13 = arg0.data.g1() === 1 ? true : false;
        var19[0] = arg0.data.g2s();
        var20[0] = arg0.data.gFloat();
    } else if (arg0.field_792 !== undefined) {
    } else {
        throw new Error('1054 ');
    }

    return var22;
};
