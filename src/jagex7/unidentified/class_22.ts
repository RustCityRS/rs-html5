import type { Packet } from '../bytepacking/Packet';
import type { ConfigProvider } from '../client/config/ConfigProvider';
import type { SkyBoxType } from '../game/runetek5/config/skyboxtype/SkyBoxType';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';

// 780 obf: bootstrap.bfc
export interface class_22 {
    // 780 obf: bootstrap.bfc._fwo
    method_824: () => number;

    // 780 obf: bootstrap.bfc._fwq
    method_3654: () => Float32Array;

    // 780 obf: bootstrap.bfc._fwr
    method_3655: () => number;

    // 780 obf: bootstrap.bfc._fws
    method_3656: () => number;

    // 780 obf: bootstrap.bfc._fwt
    method_3657: () => number;

    // 780 obf: bootstrap.bfc._fwu
    method_3658: () => number;

    // 780 obf: bootstrap.bfc._fwv
    method_3659: () => number;

    // 780 obf: bootstrap.bfc._fwx
    method_3660: () => unknown;

    // 780 obf: bootstrap.bfc._fwz
    method_3661: () => unknown;

    // 780 obf: bootstrap.bfc._fxa
    method_3662: () => unknown;

    // 780 obf: bootstrap.bfc._fxc
    method_2548: (arg0: number) => void;

    // 780 obf: bootstrap.bfc._fxe
    method_3663: (arg0: typeof ConfigProvider, arg1?: unknown) => unknown;

    // 780 obf: bootstrap.bfc._fxf
    method_3664: () => boolean;

    // 780 obf: bootstrap.bfc._fxh
    method_3665: () => number;

    // 780 obf: bootstrap.bfc._fxj
    method_3666: () => number;

    // 780 obf: bootstrap.bfc._fxl
    method_3667: () => number;

    // 780 obf: bootstrap.bfc._fxm
    method_3668: () => number;

    // 780 obf: bootstrap.bfc._fxn
    method_3669: () => number;

    // 780 obf: bootstrap.bfc._fxp
    method_3670: () => number;

    // 780 obf: bootstrap.bfc._fxr
    method_3671: () => number;

    // 780 obf: bootstrap.bfc._fxt
    method_3672: () => number | undefined;

    // 780 obf: bootstrap.bfc._fxu
    method_3673: (arg0?: unknown, arg1?: number) => unknown;
}

// 780 obf: bootstrap.bfc
export const class_22 = (
    arg0:
        | {
              // 780 obf: bootstrap.data
              data: Packet;
              field_3907?: never;
          }
        | {
              data?: never;

              // 780 obf: bootstrap._lwj
              field_3907: boolean;
          }
) => {
    let var1 = 0xffffffff;

    let var2 = new Float32Array([-50, 60, -60]);

    let var3 = 1.1523438;

    let var4 = 0.69921875;

    let var5 = 1.2;

    let var6 = 0xc8c0a8ff;

    let var7 = 0;

    let var8: number;

    let var9: number;

    let var10: number;

    let var11 = -1;

    let var12: SkyBoxType | null = null;
    let var13 = new Array<unknown>(6);

    let var14 = false;

    const var15 = 1;

    const var16 = 0;
    const var17 = 1;
    const var18 = 0;
    const var19 = 1;

    let var20 = -1;
    let var21 = 0;

    let var22: number | undefined = undefined;

    const var23 = new Array<unknown>(6);
    const var24: class_22 = {
        // 780 obf: bootstrap.bfc._fwo
        method_824(): number {
            return var1;
        },

        // 780 obf: bootstrap.bfc._fwq
        method_3654() {
            return var2;
        },

        // 780 obf: bootstrap.bfc._fwr
        method_3655(): number {
            return var3;
        },

        // 780 obf: bootstrap.bfc._fws
        method_3656(): number {
            return var4;
        },

        // 780 obf: bootstrap.bfc._fwt
        method_3657(): number {
            return var5;
        },

        // 780 obf: bootstrap.bfc._fwu
        method_3658(): number {
            return var6;
        },

        // 780 obf: bootstrap.bfc._fwv
        method_3659(): number {
            return var7;
        },

        // 780 obf: bootstrap.bfc._fwx
        method_3660() {
            return var8;
        },

        // 780 obf: bootstrap.bfc._fwz
        method_3661() {
            return var9;
        },

        // 780 obf: bootstrap.bfc._fxa
        method_3662() {
            return var10;
        },

        // 780 obf: bootstrap.bfc._fxc
        method_2548(arg0: number): void {
            var11 = arg0;
            var12 = null;
            var13 = new Array<unknown>(6);
        },

        // 780 obf: bootstrap.bfc._fxe
        method_3663(arg0: typeof ConfigProvider, arg1?: unknown) {
            if (var11 === -1) {
                return undefined;
            }
            if (var12 === null) {
                var12 = arg0.method_1446(Js5ConfigGroup_.field_346.field_327, var11) as SkyBoxType | null;
            }
            if (var12 === null) {
                return null;
            }
            const var1 = var12.method_2134();
            if (var1 === undefined) {
                return undefined;
            }
            const var2 = TextureManager.method_979(var1, var13 as ({ field_1076: ArrayBuffer } | null | undefined)[]);
            if (var2 !== null) {
                var2.method_617();
            }
            return var2;
        },

        // 780 obf: bootstrap.bfc._fxf
        method_3664(): boolean {
            return var14;
        },

        // 780 obf: bootstrap.bfc._fxh
        method_3665(): number {
            return var15;
        },

        // 780 obf: bootstrap.bfc._fxj
        method_3666(): number {
            return var16;
        },

        // 780 obf: bootstrap.bfc._fxl
        method_3667(): number {
            return var17;
        },

        // 780 obf: bootstrap.bfc._fxm
        method_3668(): number {
            return var18;
        },

        // 780 obf: bootstrap.bfc._fxn
        method_3669(): number {
            return var19;
        },

        // 780 obf: bootstrap.bfc._fxp
        method_3670(): number {
            return var20;
        },

        // 780 obf: bootstrap.bfc._fxr
        method_3671(): number {
            return var21;
        },

        // 780 obf: bootstrap.bfc._fxt
        method_3672() {
            return var22;
        },

        // 780 obf: bootstrap.bfc._fxu
        method_3673(arg0?: unknown, arg1?: number) {
            if (var22 === undefined && arg1 === undefined) {
                return undefined;
            }
            let var1 = arg1;
            if (var22 !== undefined) {
                var1 = var22;
            }
            const var2 = (
                TextureManager.method_979 as ((arg0: number, arg1: typeof var23) => ReturnType<typeof TextureManager.method_979>) &
                    typeof TextureManager.method_979
            )(var1!, var23);
            if (var2 !== null) {
                var2.method_617();
            }
            return var2;
        }
    };
    if (arg0.data !== undefined) {
        var1 = (arg0.data.g4() << 8) | 255;
        var2 = new Float32Array([arg0.data.method_302(), -arg0.data.method_302(), arg0.data.method_302()]);
        var3 = arg0.data.method_69() / 256;
        var4 = arg0.data.method_69() / 256;
        var5 = arg0.data.method_69() / 256;
        var6 = (arg0.data.g4() << 8) | 255;
        var7 = arg0.data.method_69() * 4;
        var8 = arg0.data.method_20();
        var9 = arg0.data.method_20();
        var10 = arg0.data.method_20();
        var11 = arg0.data.method_302();
        if (arg0.data.getPos() !== arg0.data.getSize()) {
            var22 = arg0.data.method_302();
            if (var22 === -1) {
                var22 = undefined;
            }
        }
        var14 = arg0.data.g1() === 1 ? true : false;
        var20 = arg0.data.method_302();
        var21 = arg0.data.method_20();
    } else if (arg0.field_3907 !== undefined) {
    } else {
        throw new Error('808 ');
    }

    return var24;
};
