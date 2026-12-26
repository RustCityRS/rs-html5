import type { Packet } from '../../../bytepacking/Packet';
import type { SkyBoxType } from '../config/skyboxtype/SkyBoxType';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';

// 854 obf: bootstrap.bko
export interface MapEnvironmentSettings {
    // 854 obf: bootstrap.bko._gal
    method_418: () => number;

    // 854 obf: bootstrap.bko._gan
    method_1913: () => Float32Array;

    // 854 obf: bootstrap.bko._gao
    method_1923: () => number;

    // 854 obf: bootstrap.bko._gaq
    method_1911: () => number;

    // 854 obf: bootstrap.bko._gar
    method_1912: () => number;

    // 854 obf: bootstrap.bko._gas
    method_1924: () => number;

    // 854 obf: bootstrap.bko._gau
    method_1915: () => number;

    // 854 obf: bootstrap.bko._gaw
    method_1925: () => number;

    // 854 obf: bootstrap.bko._gay
    method_1917: () => number;

    // 854 obf: bootstrap.bko._gaz
    method_1918: () => number;

    // 854 obf: bootstrap.bko._gba
    method_1926: () => number;

    // 854 obf: bootstrap.bko._gbc
    method_1927: (arg0: number) => void;

    // 854 obf: bootstrap.bko._gbe
    method_1928: (arg0: { method_1522: (arg0: number, arg1: number) => unknown }, arg1?: unknown) => unknown;

    // 854 obf: bootstrap.bko._gbf
    method_1929: () => boolean;

    // 854 obf: bootstrap.bko._gbh
    method_1930: () => number;

    // 854 obf: bootstrap.bko._gbj
    method_1931: () => number;

    // 854 obf: bootstrap.bko._gbk
    method_1932: () => number;

    // 854 obf: bootstrap.bko._gbm
    method_1933: () => number;

    // 854 obf: bootstrap.bko._gbo
    method_1934: () => number;

    // 854 obf: bootstrap.bko._gbq
    method_1935: () => number[];

    // 854 obf: bootstrap.bko._gbs
    method_1936: () => number[];

    // 854 obf: bootstrap.bko._dcr
    method_362: () => number | undefined;

    // 854 obf: bootstrap.bko._gbt
    method_1937: (arg0?: unknown, arg1?: number) => unknown;

    // 854 obf: bootstrap.bko._gbu
    method_1938: (arg0: {
        // 854 obf: bootstrap._juy
        method_1909: () => boolean;

        // 854 obf: bootstrap._ddh
        method_373: () => number;

        // 854 obf: bootstrap._juk
        method_1910: () => number;

        // 854 obf: bootstrap._gaq
        method_1911: () => number;

        // 854 obf: bootstrap._gar
        method_1912: () => number;

        // 854 obf: bootstrap._gan
        method_1913: () => unknown;

        // 854 obf: bootstrap._jum
        method_1914: () => number;

        // 854 obf: bootstrap._gau
        method_1915: () => number;

        // 854 obf: bootstrap._juo
        method_1916: () => number;

        // 854 obf: bootstrap._gay
        method_1917: () => number;

        // 854 obf: bootstrap._gaz
        method_1918: () => number;

        // 854 obf: bootstrap._juq
        method_1919: () => number;

        // 854 obf: bootstrap._jus
        method_1920: () => number;

        // 854 obf: bootstrap._juu
        method_1921: (arg0: number) => number;

        // 854 obf: bootstrap._juw
        method_1922: (arg0: number) => number;
    }) => undefined;

    // 854 obf: bootstrap.bko._bew
    method_1494: (arg0?: MapEnvironmentSettings) => boolean;

    // 854 obf: bootstrap.bko._gbw
    method_1299: (arg0: MapEnvironmentSettings) => void;
}

// 854 obf: bootstrap.bko
export const MapEnvironmentSettings = (
    arg0:
        | {
              // 854 obf: bootstrap.data
              data: Packet;
              field_1868?: never;
          }
        | {
              data?: never;

              // 854 obf: bootstrap._mla
              field_1868: boolean;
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
        // 854 obf: bootstrap.bko._gal
        method_418(): number {
            return var1;
        },

        // 854 obf: bootstrap.bko._gan
        method_1913() {
            return var2;
        },

        // 854 obf: bootstrap.bko._gao
        method_1923(): number {
            return var3;
        },

        // 854 obf: bootstrap.bko._gaq
        method_1911(): number {
            return var4;
        },

        // 854 obf: bootstrap.bko._gar
        method_1912(): number {
            return var5;
        },

        // 854 obf: bootstrap.bko._gas
        method_1924(): number {
            return var6;
        },

        // 854 obf: bootstrap.bko._gau
        method_1915(): number {
            return var7;
        },

        // 854 obf: bootstrap.bko._gaw
        method_1925(): number {
            return var8;
        },

        // 854 obf: bootstrap.bko._gay
        method_1917(): number {
            return var9;
        },

        // 854 obf: bootstrap.bko._gaz
        method_1918(): number {
            return var10;
        },

        // 854 obf: bootstrap.bko._gba
        method_1926(): number {
            return var11;
        },

        // 854 obf: bootstrap.bko._gbc
        method_1927(arg0: number): void {
            var11 = arg0;
            var12 = null;
            (globalThis as typeof globalThis & { skyBoxTextures: WebGLTexture[] }).skyBoxTextures = new Array<WebGLTexture>(6);
        },

        // 854 obf: bootstrap.bko._gbe
        method_1928(arg0, arg1?: unknown) {
            if (var11 === -1) {
                return undefined;
            }
            if (var12 === null) {
                var12 = arg0.method_1522(Js5ConfigGroup_.field_606.field_587, var11) as SkyBoxType | null;
            }
            if (var12 === null) {
                return null;
            }
            const var1 = var12.method_1939();
            if (var1 === undefined) {
                return undefined;
            }
            const var2 = TextureManager.method_590(var1);
            if (var2 !== null && var2 !== undefined) {
                var2.method_315();
            }
            return var2;
        },

        // 854 obf: bootstrap.bko._gbf
        method_1929(): boolean {
            return var13;
        },

        // 854 obf: bootstrap.bko._gbh
        method_1930(): number {
            return var14;
        },

        // 854 obf: bootstrap.bko._gbj
        method_1931(): number {
            return var15;
        },

        // 854 obf: bootstrap.bko._gbk
        method_1932(): number {
            return var16;
        },

        // 854 obf: bootstrap.bko._gbm
        method_1933(): number {
            return var17;
        },

        // 854 obf: bootstrap.bko._gbo
        method_1934(): number {
            return var18;
        },

        // 854 obf: bootstrap.bko._gbq
        method_1935() {
            return var19;
        },

        // 854 obf: bootstrap.bko._gbs
        method_1936() {
            return var20;
        },

        // 854 obf: bootstrap.bko._dcr
        method_362() {
            return var21;
        },

        // 854 obf: bootstrap.bko._gbt
        method_1937(arg0?: unknown, arg1?: number) {
            if (var21 === undefined && arg1 === undefined) {
                return undefined;
            }
            let var1 = arg1;
            if (var21 !== undefined) {
                var1 = var21;
            }
            const var2 = (TextureManager as typeof TextureManager & { method_590: (arg0: number | undefined) => unknown }).method_590(var1);
            if (var2 !== null && var2 !== undefined) {
                (var2 as typeof var2 & { method_315: () => void }).method_315();
            }
            return var2;
        },

        // 854 obf: bootstrap.bko._gbu
        method_1938(arg0) {
            if (!arg0.method_1909()) {
                return;
            }
            if (arg0.method_373() !== -1) {
                var1 = (arg0.method_373() << 8) | 255;
            }
            if (arg0.method_1910() !== -1) {
                var3 = arg0.method_1910();
            }
            if (arg0.method_1911() !== -1) {
                var4 = arg0.method_1911();
            }
            if (arg0.method_1912() !== -1) {
                var5 = arg0.method_1912();
            }
            if (arg0.method_1913() !== undefined) {
                var2 = vec3.create(arg0.method_1913() as number[] | undefined) as Float32Array<ArrayBuffer>;
            }
            if (arg0.method_1914() !== -1) {
                var6 = (arg0.method_1914() << 8) | 255;
            }
            if (arg0.method_1915() !== -1) {
                var7 = arg0.method_1915();
            }
            if (arg0.method_1916() !== -1) {
                var21 = arg0.method_1916();
            }
            if (arg0.method_1917() !== -1) {
                var9 = arg0.method_1917();
            }
            if (arg0.method_1918() !== -1) {
                var10 = arg0.method_1918();
            }
            if (arg0.method_1919() !== -1) {
                var8 = arg0.method_1919();
            }
            if (arg0.method_1920() !== -1) {
                var11 = arg0.method_1920();
            }
            for (let var1_2 = 0; var1_2 < var19.length; var1_2++) {
                if (arg0.method_1921(var1_2) !== -1) {
                    var19[var1_2] = arg0.method_1921(var1_2);
                    var20[var1_2] = arg0.method_1922(var1_2);
                }
            }
        },

        // 854 obf: bootstrap.bko._bew
        method_1494(arg0?: MapEnvironmentSettings): boolean {
            if (arg0 === undefined || arg0 === null) {
                return false;
            }
            if (var1 !== arg0.method_418()) {
                return false;
            }
            const var1_2 = arg0.method_1913();
            if (var2[0] !== var1_2[0] || var2[1] !== var1_2[1] || var2[2] !== var1_2[2]) {
                return false;
            }
            if (var3 !== arg0.method_1923()) {
                return false;
            }
            if (var4 !== arg0.method_1911()) {
                return false;
            }
            if (var5 !== arg0.method_1912()) {
                return false;
            }
            if (var6 !== arg0.method_1924()) {
                return false;
            }
            if (var7 !== arg0.method_1915()) {
                return false;
            }
            if (var8 !== arg0.method_1925()) {
                return false;
            }
            if (var9 !== arg0.method_1917()) {
                return false;
            }
            if (var10 !== arg0.method_1918()) {
                return false;
            }
            if (var11 !== arg0.method_1926()) {
                return false;
            }
            if (var21 !== arg0.method_362()) {
                return false;
            }
            if (var13 !== arg0.method_1929()) {
                return false;
            }
            const var2_2 = arg0.method_1935();
            const var3_2 = arg0.method_1936();
            for (let var4_2 = 0; var4_2 < var19.length; var4_2++) {
                if (var19[var4_2] !== var2_2[var4_2] || var20[var4_2] !== var3_2[var4_2]) {
                    return false;
                }
            }
            return true;
        },

        // 854 obf: bootstrap.bko._gbw
        method_1299(arg0: MapEnvironmentSettings): void {
            var1 = arg0.method_418();
            var2 = new Float32Array(arg0.method_1913());
            var3 = arg0.method_1923();
            var4 = arg0.method_1911();
            var5 = arg0.method_1912();
            var6 = arg0.method_1924();
            var7 = arg0.method_1915();
            var8 = arg0.method_1925();
            var9 = arg0.method_1917();
            var10 = arg0.method_1918();
            var11 = arg0.method_1926();
            var21 = arg0.method_362();
            var13 = arg0.method_1929();
            var19 = arg0.method_1935().slice(0);
            var20 = arg0.method_1936().slice(0);
        }
    };
    if (arg0.data !== undefined) {
        var1 = (arg0.data.g4() << 8) | 255;
        var2 = new Float32Array([arg0.data.method_163(), -arg0.data.method_163(), arg0.data.method_163()]);
        var3 = arg0.data.method_112() / 256;
        var4 = arg0.data.method_112() / 256;
        var5 = arg0.data.method_112() / 256;
        var6 = (arg0.data.g4() << 8) | 255;
        var7 = arg0.data.method_112() * 4;
        var8 = arg0.data.method_20();
        var9 = arg0.data.method_20();
        var10 = arg0.data.method_20();
        var11 = arg0.data.method_163();
        if (arg0.data.getPos() !== arg0.data.getSize()) {
            var21 = arg0.data.method_163();
            if (var21 === -1) {
                var21 = undefined;
            }
        }
        var13 = arg0.data.g1() === 1 ? true : false;
        var19[0] = arg0.data.method_163();
        var20[0] = arg0.data.method_20();
    } else if (arg0.field_1868 !== undefined) {
    } else {
        throw new Error('1190 ');
    }

    return var22;
};
