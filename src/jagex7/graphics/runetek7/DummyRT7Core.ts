import type { class_131 } from '../../unidentified/class_131';
import { DummyGUIManager } from './gui/DummyGUIManager';
import { TextureManager } from './materials/textures/TextureManager';

// 789 obf: bootstrap.cah.f
const field_6737 = new Float32Array(4);
// 789 obf: bootstrap.cah.h
let field_6738: {
    // 789 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 789 obf: bootstrap.offsetHeight
    offsetHeight: number;
};
// 789 obf: bootstrap.cah.e
let field_6739:
    | {
          // 789 obf: bootstrap.width
          width: number;
          // 789 obf: bootstrap.height
          height: number;

          // 789 obf: bootstrap.getContext
          getContext: (arg0: string) => {
              save: () => void;
              scale: (arg0: number, arg1: number) => void;
              drawImage: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: number,
                  arg7: number,
                  arg8: number
              ) => void;
              restore: () => void;
              fillStyle: string;
              fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
          };
      }
    | HTMLElement
    | null;

// Candidate method: _bi = init
// Candidate method: _rm = mainLogic

// 789 obf: bootstrap.cah.c
// 789 obf: bootstrap.cah
export class DummyRT7Core {
    // 789 obf: bootstrap.cah.a
    static #field_6740: {
        // 789 obf: bootstrap.save
        save: () => void;

        // 789 obf: bootstrap.scale
        scale: (arg0: number, arg1: number) => void;

        // 789 obf: bootstrap.drawImage
        drawImage: (
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: number,
            arg7: number,
            arg8: number
        ) => void;

        // 789 obf: bootstrap.restore
        restore: () => void;
        // 789 obf: bootstrap.fillStyle
        fillStyle: string;

        // 789 obf: bootstrap.fillRect
        fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };

    // 789 obf: bootstrap.cah.i
    static readonly #field_6741 = false;

    // 789 obf: bootstrap.cah.d
    static readonly #field_6742 = new Array<number[]>();

    // 789 obf: bootstrap.cah.b
    static #method_5224(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        if (arg4 || arg0 !== DummyRT7Core.field_1356 || arg1 !== DummyRT7Core.field_1357 || arg2 !== DummyRT7Core.field_1360 || arg3 !== DummyRT7Core.field_1361) {
            if (arg4 || DummyRT7Core.field_1356 === -1) {
                DummyRT7Core.field_1356 = arg0;
                DummyRT7Core.field_1357 = arg1;
                DummyRT7Core.field_1358 = arg0 + arg2;
                DummyRT7Core.field_1359 = arg1 + arg3;
            } else {
                DummyRT7Core.field_1356 = Math.max(DummyRT7Core.field_1356, arg0);
                DummyRT7Core.field_1357 = Math.max(DummyRT7Core.field_1357, arg1);
                DummyRT7Core.field_1358 = Math.min(DummyRT7Core.field_1358, arg0 + arg2);
                DummyRT7Core.field_1359 = Math.min(DummyRT7Core.field_1359, arg1 + arg3);
            }
            DummyRT7Core.field_1360 = DummyRT7Core.field_1358 - DummyRT7Core.field_1356;
            DummyRT7Core.field_1361 = DummyRT7Core.field_1359 - DummyRT7Core.field_1357;
        }
    }

    // 789 obf: bootstrap.cah.g
    static readonly #field_6743 = new Array<unknown>(0);

    private constructor() {}

    // 789 obf: bootstrap.cah._lwh
    static field_1356: number = -1;

    // 789 obf: bootstrap.cah._lwi
    static field_1357: number = -1;

    // 789 obf: bootstrap.cah._lwj
    static field_1358: number = -1;

    // 789 obf: bootstrap.cah._lwl
    static field_1359: number = -1;

    // 789 obf: bootstrap.cah._lwm
    static field_1360: number = -1;

    // 789 obf: bootstrap.cah._lwo
    static field_1361: number = -1;

    // 789 obf: bootstrap.cah._bi
    static method_27(arg0: {
        // 789 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 789 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
    }): void {
        field_6738 = document.getElementById(arg0.canvasContainerElementID as string)!;
        field_6739 = document.getElementById(arg0.canvasElementID as string);
        (field_6739 as typeof field_6739 & { width: number }).width = field_6738.offsetWidth;
        (field_6739 as typeof field_6739 & { height: number }).height = field_6738.offsetHeight;
        DummyRT7Core.#field_6740 = (
            field_6739 as typeof field_6739 & {
                getContext: (arg0: string) => {
                    // 789 obf: bootstrap.save
                    save: () => void;

                    // 789 obf: bootstrap.scale
                    scale: (arg0: number, arg1: number) => void;

                    // 789 obf: bootstrap.drawImage
                    drawImage: (
                        arg0: unknown,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: number
                    ) => void;

                    // 789 obf: bootstrap.restore
                    restore: () => void;
                    // 789 obf: bootstrap.fillStyle
                    fillStyle: string;

                    // 789 obf: bootstrap.fillRect
                    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                };
            }
        ).getContext('2d');
        (
            TextureManager.method_27 as ((arg0: { field_259: typeof DummyRT7Core; js5ResourceProvider: unknown }) => void) &
                typeof TextureManager.method_27
        )({
            field_259: DummyRT7Core,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        (DummyGUIManager.method_27 as ((arg0: unknown) => void) & typeof DummyGUIManager.method_27)({
            field_259: DummyRT7Core,
            field_264: TextureManager
        });
        DummyRT7Core.field_928 = DummyGUIManager;
    }

    // 789 obf: bootstrap.cah._jnd
    static resetPool(): void {}

    // 789 obf: bootstrap.cah._rm
    static method_142(): void {
        if ((field_6739 as typeof field_6739 & { width: number }).width !== field_6738.offsetWidth) {
            (field_6739 as typeof field_6739 & { width: number }).width = field_6738.offsetWidth;
        }
        if ((field_6739 as typeof field_6739 & { height: number }).height !== field_6738.offsetHeight) {
            (field_6739 as typeof field_6739 & { height: number }).height = field_6738.offsetHeight;
        }
    }

    // 789 obf: bootstrap.cah._it
    static mainDraw(): void {
        TextureManager.mainDraw();
    }

    // 789 obf: bootstrap.cah._lxb
    static method_1328(): void {}

    // 789 obf: bootstrap.cah._lxd
    static getCanvasWidth(): number {
        return (field_6739 as typeof field_6739 & { width: number }).width;
    }

    // 789 obf: bootstrap.cah._lxf
    static getCanvasHeight(): number {
        return (field_6739 as typeof field_6739 & { height: number }).height;
    }

    // 789 obf: bootstrap.cah._nhr
    static method_2848(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number
    ): undefined {
        arg8 = 1 - arg8;
        arg10 = 1 - arg10;
        DummyRT7Core.method_1204(field_6737);
        if (field_6737[0] !== -1) {
            const var1 = arg5 - arg3;
            const var2 = arg6 - arg4;
            const var3 = arg9 - arg7;
            const var4 = arg10 - arg8;
            if (arg3 < field_6737[0]) {
                arg7 += ((field_6737[0] - arg3) / var1) * var3;
                arg3 = field_6737[0];
            }
            if (arg4 < field_6737[1]) {
                arg10 -= ((field_6737[1] - arg4) / var2) * var4;
                arg4 = field_6737[1];
            }
            if (arg5 > field_6737[2]) {
                arg9 -= ((arg5 - field_6737[2]) / var1) * var3;
                arg5 = field_6737[2];
            }
            if (arg6 > field_6737[3]) {
                arg8 += ((arg6 - field_6737[3]) / var2) * var4;
                arg6 = field_6737[3];
            }
        }
        const var5 = Math.floor(arg1 * arg7);
        const var6 = Math.floor(arg2 * arg8);
        const var7 = Math.floor(arg1 * arg9);
        const var8 = Math.floor(arg2 * arg10);
        const var9 = var7 - var5;
        const var10 = var8 - var6;
        if (var9 === 0 || var10 === 0) {
            return;
        }
        const var11 = (arg5 - arg3) / var9;
        const var12 = (arg6 - arg4) / var10;
        DummyRT7Core.#field_6740.save();
        let var13 = 1;
        let var14 = arg3;
        if (var11 < 0) {
            var13 = -1;
            var14 = -arg5;
        }
        let var15 = -1;
        let var16 = -arg6;
        if (var12 < 0) {
            var15 = 1;
            var16 = arg4;
        }
        DummyRT7Core.#field_6740.scale(var13, var15);
        DummyRT7Core.#field_6740.drawImage(arg0, var5, var6, var9, var10, var14, var16, var9 * var11, var10 * var12);
        DummyRT7Core.#field_6740.restore();
    }

    // 789 obf: bootstrap.cah.fillRect
    static fillRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): undefined {
        DummyRT7Core.method_1204(field_6737);
        if (field_6737[0] !== -1) {
            if (arg0 < field_6737[0]) {
                arg2 -= field_6737[0] - arg0;
                arg0 = field_6737[0];
            }
            if (arg1 < field_6737[1]) {
                arg3 -= field_6737[1] - arg1;
                arg1 = field_6737[1];
            }
            if (arg0 + arg2 > field_6737[2]) {
                arg2 = field_6737[2] - arg0;
            }
            if (arg1 + arg3 > field_6737[3]) {
                arg3 = field_6737[3] - arg1;
            }
        }
        if (arg2 <= 0 || arg3 <= 0) {
            return;
        }
        DummyRT7Core.#field_6740.save();
        DummyRT7Core.#field_6740.fillStyle =
            'rgba( ' + ((arg4 >> 24) & 255) + ', ' + ((arg4 >> 16) & 255) + ', ' + ((arg4 >> 8) & 255) + ', ' + (arg4 & 255) / 255 + ' )';
        DummyRT7Core.#field_6740.fillRect(arg0, arg1, arg2, arg3);
        DummyRT7Core.#field_6740.restore();
    }

    // 789 obf: bootstrap.cah._nhu
    static method_172(arg0: number, arg1: number, arg2: ArrayBuffer | ArrayLike<number> | number): HTMLCanvasElement {
        const var1 = document.createElement('canvas');
        var1.width = arg0;
        var1.height = arg1;
        const var2 = var1.getContext('2d');
        const var3 = var2!.createImageData(arg0, arg1);
        const var4 = new (Uint32Array as (new (arg0: typeof arg2) => Uint32Array<ArrayBuffer>) & typeof Uint32Array)(arg2);
        const var5 = new Uint32Array(var3.data.buffer);
        for (let var6 = 0; var6 < arg1; var6++) {
            for (let var7 = 0; var7 < arg0; var7++) {
                var5[(arg1 - var6 - 1) * arg0 + var7] = var4[var6 * arg0 + var7];
            }
        }
        var2!.putImageData(var3, 0, 0);
        return var1;
    }

    // 789 obf: bootstrap.cah._lxt
    static method_193(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5224(arg0, arg1, arg2, arg3, true);
    }

    // 789 obf: bootstrap.cah._lxv
    static method_1333(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5224(arg0, arg1, arg2, arg3, false);
    }

    // 789 obf: bootstrap.cah._lxw
    static method_1204(arg0: Float32Array): void {
        arg0[0] = DummyRT7Core.field_1356;
        arg0[1] = DummyRT7Core.field_1357;
        arg0[2] = DummyRT7Core.field_1358;
        arg0[3] = DummyRT7Core.field_1359;
    }

    // 789 obf: bootstrap.cah.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return DummyRT7Core.field_1360 / DummyRT7Core.field_1361;
    }

    // 789 obf: bootstrap.cah._lxy
    static method_191(): void {
        DummyRT7Core.#field_6742.push([DummyRT7Core.field_1356, DummyRT7Core.field_1357, DummyRT7Core.field_1360, DummyRT7Core.field_1361]);
    }

    // 789 obf: bootstrap.cah._lya
    static method_192(): void {
        const var1 = DummyRT7Core.#field_6742.pop();
        DummyRT7Core.#method_5224(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 789 obf: bootstrap.cah._lxg
    static method_927(): void {
        DummyRT7Core.method_191();
    }

    // 789 obf: bootstrap.cah._lxi
    static method_928(): void {
        DummyRT7Core.method_192();
    }

    // 789 obf: bootstrap.cah._hkv
    static method_1203(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (DummyRT7Core.field_1356 === -1) {
            return true;
        }
        if (arg0 > DummyRT7Core.field_1358 || arg2 < DummyRT7Core.field_1356 || arg1 > DummyRT7Core.field_1359 || arg3 < DummyRT7Core.field_1357) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.cah._maj
    static method_1354(arg0: unknown): void {
        DummyRT7Core.#field_6743.push(arg0);
    }

    // 789 obf: bootstrap.cah._mak
    static method_1355(): void {
        DummyRT7Core.#field_6743.length = 0;
    }

    // 789 obf: bootstrap.cah._mam
    static method_1356(): unknown[] {
        return DummyRT7Core.#field_6743;
    }

    // 789 obf: bootstrap.cah._luz
    static method_1318(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lva
    static method_787(): undefined {
        return undefined;
    }

    // 789 obf: bootstrap.cah._lvb
    static method_1319(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lvd
    static method_171(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lvf
    static method_1036(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lvh
    static method_592(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lvj
    static method_174(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lvl
    static method_176(): void {
        throw new Error('1001 ');
    }

    // 789 obf: bootstrap.cah._lvn
    static method_1320(): void {
        throw new Error('1002 ');
    }

    // 789 obf: bootstrap.cah._lvp
    static method_177(): void {
        throw new Error('1003 ');
    }

    // 789 obf: bootstrap.cah._lvq
    static method_1321(): void {
        throw new Error('1004 ');
    }

    // 789 obf: bootstrap.cah._lvs
    static method_173(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lvu
    static method_1322(): void {}

    // 789 obf: bootstrap.cah._lvv
    static method_175(): undefined {
        return undefined;
    }

    // 789 obf: bootstrap.cah._lvx
    static method_1323(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lvz
    static method_1324(): void {
        throw new Error('1005 ');
    }

    // 789 obf: bootstrap.cah._lwb
    static method_1325(): void {
        throw new Error('1006 ');
    }

    // 789 obf: bootstrap.cah._lxc
    static method_1329(): void {}

    // 789 obf: bootstrap.cah._lwc
    static method_1035(): number {
        return 0;
    }

    // 789 obf: bootstrap.cah._lws
    static method_1326(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah.setWireframe
    static setWireframe(): void {
        throw new Error('1007 ');
    }

    // 789 obf: bootstrap.cah._lxk
    static method_871(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lxl
    static setBlendState(): void {
        throw new Error('1008 ');
    }

    // 789 obf: bootstrap.cah._lyc
    static method_512(): void {}

    // 789 obf: bootstrap.cah._lyd
    static method_510(): void {}

    // 789 obf: bootstrap.cah._lye
    static method_1334(): void {
        throw new Error('1009 ');
    }

    // 789 obf: bootstrap.cah._lyg
    static method_642(): void {
        throw new Error('1010 ');
    }

    // 789 obf: bootstrap.cah._lyf
    static method_1335(): void {
        throw new Error('1011 ');
    }

    // 789 obf: bootstrap.cah._lyh
    static method_641(): void {
        throw new Error('1012 ');
    }

    // 789 obf: bootstrap.cah._lyj
    static method_872(): boolean {
        return false;
    }

    // 789 obf: bootstrap.cah._lyl
    static method_873(): void {
        throw new Error('1013 ');
    }

    // 789 obf: bootstrap.cah.enableScissorTest
    static enableScissorTest(): void {}

    // 789 obf: bootstrap.cah._lyb
    static method_194(): void {}

    // 789 obf: bootstrap.cah._lxm
    static method_248(): void {}

    // 789 obf: bootstrap.cah._lxo
    static method_1330(): void {
        throw new Error('1014 ');
    }

    // 789 obf: bootstrap.cah._lxq
    static method_1331(): void {
        throw new Error('1015 ');
    }

    // 789 obf: bootstrap.cah._lxr
    static method_1332(): void {
        throw new Error('1016 ');
    }

    // 789 obf: bootstrap.cah._lxs
    static method_978(): void {
        throw new Error('1017 ');
    }

    // 789 obf: bootstrap.cah._lyp
    static method_188(): void {
        throw new Error('1018 ');
    }

    // 789 obf: bootstrap.cah._gau
    static method_1336(): void {
        throw new Error('1019 ');
    }

    // 789 obf: bootstrap.cah._lyr
    static method_190(): void {
        throw new Error('1020 ');
    }

    // 789 obf: bootstrap.cah._lyt
    static bindOnscreenFramebuffer(): void {
        throw new Error('1021 ');
    }

    // 789 obf: bootstrap.cah.bindTexture
    static bindTexture(): void {
        throw new Error('1022 ');
    }

    // 789 obf: bootstrap.cah._lyv
    static method_511(): void {
        throw new Error('1023 ');
    }

    // 789 obf: bootstrap.cah._lyx
    static method_1013(): void {
        throw new Error('1024 ');
    }

    // 789 obf: bootstrap.cah._lyy
    static method_1338(): void {
        throw new Error('1025 ');
    }

    // 789 obf: bootstrap.cah._lyz
    static method_475(): void {
        throw new Error('1026 ');
    }

    // 789 obf: bootstrap.cah._lza
    static method_1339(): void {
        throw new Error('1027 ');
    }

    // 789 obf: bootstrap.cah._lzb
    static method_1337(): void {
        throw new Error('1028 ');
    }

    // 789 obf: bootstrap.cah._lzc
    static method_1340(): void {
        throw new Error('1029 ');
    }

    // 789 obf: bootstrap.cah._lze
    static method_865(): void {
        throw new Error('1030 ');
    }

    // 789 obf: bootstrap.cah._lzg
    static method_1341(): void {
        throw new Error('1031 ');
    }

    // 789 obf: bootstrap.cah._lzh
    static method_1205(): void {
        throw new Error('1032 ');
    }

    // 789 obf: bootstrap.cah._lzj
    static method_1342(): void {
        throw new Error('1033 ');
    }

    // 789 obf: bootstrap.cah._lzk
    static method_866(): void {
        throw new Error('1034 ');
    }

    // 789 obf: bootstrap.cah._lzm
    static method_1343(): void {
        throw new Error('1035 ');
    }

    // 789 obf: bootstrap.cah._lzo
    static method_1344(): void {
        throw new Error('1036 ');
    }

    // 789 obf: bootstrap.cah._lzp
    static method_972(): void {
        throw new Error('1037 ');
    }

    // 789 obf: bootstrap.cah._lzr
    static method_1345(): void {
        throw new Error('1038 ');
    }

    // 789 obf: bootstrap.cah._lzs
    static method_1346(): void {
        throw new Error('1039 ');
    }

    // 789 obf: bootstrap.cah._lzt
    static method_1347(): void {
        throw new Error('1040 ');
    }

    // 789 obf: bootstrap.cah._lzu
    static method_1348(): void {
        throw new Error('1041 ');
    }

    // 789 obf: bootstrap.cah._lzw
    static method_1349(): void {
        throw new Error('1042 ');
    }

    // 789 obf: bootstrap.cah._lzy
    static method_1350(): void {
        throw new Error('1043 ');
    }

    // 789 obf: bootstrap.cah._maa
    static method_1351(): void {
        throw new Error('1044 ');
    }

    // 789 obf: bootstrap.cah._jih
    static method_410(): void {
        throw new Error('1045 ');
    }

    // 789 obf: bootstrap.cah._lqh
    static method_964(): void {
        throw new Error('1046 ');
    }

    // 789 obf: bootstrap.cah._mab
    static method_501(): void {
        throw new Error('1047 ');
    }

    // 789 obf: bootstrap.cah._mac
    static method_500(): void {
        throw new Error('1048 ');
    }

    // 789 obf: bootstrap.cah._mae
    static method_1352(): void {
        throw new Error('1049 ');
    }

    // 789 obf: bootstrap.cah._mah
    static method_1353(): void {
        throw new Error('1050 ');
    }

    // 789 obf: bootstrap.cah._lxa
    static field_928: class_131;
}
