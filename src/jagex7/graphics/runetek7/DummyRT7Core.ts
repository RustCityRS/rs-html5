import type { class_84 } from '../../unidentified/class_84';
import { DummyGUIManager } from './gui/DummyGUIManager';
import { TextureManager } from './materials/textures/TextureManager';

// 855 obf: bootstrap.bkc.e
const field_6943 = new Float32Array(4);
// 855 obf: bootstrap.bkc.h
let field_6944: {
    // 855 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 855 obf: bootstrap.offsetHeight
    offsetHeight: number;
};
// 855 obf: bootstrap.bkc.j
let field_6945:
    | {
          // 855 obf: bootstrap.width
          width: number;
          // 855 obf: bootstrap.height
          height: number;

          // 855 obf: bootstrap.getContext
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

// Candidate method: _bg = init
// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.bkc.c
// 855 obf: bootstrap.bkc
export class DummyRT7Core {
    // 855 obf: bootstrap.bkc.a
    static #field_6946: {
        // 855 obf: bootstrap.save
        save: () => void;

        // 855 obf: bootstrap.scale
        scale: (arg0: number, arg1: number) => void;

        // 855 obf: bootstrap.drawImage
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

        // 855 obf: bootstrap.restore
        restore: () => void;
        // 855 obf: bootstrap.fillStyle
        fillStyle: string;

        // 855 obf: bootstrap.fillRect
        fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };

    // 855 obf: bootstrap.bkc.i
    static readonly #field_6947 = false;

    // 855 obf: bootstrap.bkc.d
    static readonly #field_6948 = new Array<number[]>();

    // 855 obf: bootstrap.bkc.b
    static #method_5376(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        if (arg4 || arg0 !== DummyRT7Core.field_1100 || arg1 !== DummyRT7Core.field_1101 || arg2 !== DummyRT7Core.field_1104 || arg3 !== DummyRT7Core.field_1105) {
            if (arg4 || DummyRT7Core.field_1100 === -1) {
                DummyRT7Core.field_1100 = arg0;
                DummyRT7Core.field_1101 = arg1;
                DummyRT7Core.field_1102 = arg0 + arg2;
                DummyRT7Core.field_1103 = arg1 + arg3;
            } else {
                DummyRT7Core.field_1100 = Math.max(DummyRT7Core.field_1100, arg0);
                DummyRT7Core.field_1101 = Math.max(DummyRT7Core.field_1101, arg1);
                DummyRT7Core.field_1102 = Math.min(DummyRT7Core.field_1102, arg0 + arg2);
                DummyRT7Core.field_1103 = Math.min(DummyRT7Core.field_1103, arg1 + arg3);
            }
            DummyRT7Core.field_1104 = DummyRT7Core.field_1102 - DummyRT7Core.field_1100;
            DummyRT7Core.field_1105 = DummyRT7Core.field_1103 - DummyRT7Core.field_1101;
        }
    }

    // 855 obf: bootstrap.bkc.g
    static readonly #field_6949 = new Array<unknown>(0);

    private constructor() {}

    // 855 obf: bootstrap.bkc._mgw
    static field_1100: number = -1;

    // 855 obf: bootstrap.bkc._mgy
    static field_1101: number = -1;

    // 855 obf: bootstrap.bkc._mgz
    static field_1102: number = -1;

    // 855 obf: bootstrap.bkc._mhb
    static field_1103: number = -1;

    // 855 obf: bootstrap.bkc._mhc
    static field_1104: number = -1;

    // 855 obf: bootstrap.bkc._mhe
    static field_1105: number = -1;

    // 855 obf: bootstrap.bkc._bg
    static method_1(arg0: {
        // 855 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 855 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }): void {
        field_6944 = document.getElementById(arg0.canvasContainerElementID as string)!;
        field_6945 = document.getElementById(arg0.canvasElementID as string);
        (field_6945 as typeof field_6945 & { width: number }).width = field_6944.offsetWidth;
        (field_6945 as typeof field_6945 & { height: number }).height = field_6944.offsetHeight;
        DummyRT7Core.#field_6946 = (
            field_6945 as typeof field_6945 & {
                getContext: (arg0: string) => {
                    // 855 obf: bootstrap.save
                    save: () => void;

                    // 855 obf: bootstrap.scale
                    scale: (arg0: number, arg1: number) => void;

                    // 855 obf: bootstrap.drawImage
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

                    // 855 obf: bootstrap.restore
                    restore: () => void;
                    // 855 obf: bootstrap.fillStyle
                    fillStyle: string;

                    // 855 obf: bootstrap.fillRect
                    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                };
            }
        ).getContext('2d');
        (
            TextureManager as typeof TextureManager & {
                method_1: (arg0: { field_129: typeof DummyRT7Core; js5ResourceProvider: unknown }) => void;
            }
        ).method_1({
            field_129: DummyRT7Core,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        (DummyGUIManager.method_1 as ((arg0: { field_129: typeof DummyRT7Core; field_135: {} }) => void) & typeof DummyGUIManager.method_1)(
            {
                field_129: DummyRT7Core,
                field_135: TextureManager
            }
        );
        DummyRT7Core.field_1107 = DummyGUIManager;
    }

    // 855 obf: bootstrap.bkc._jvq
    static resetPool(): void {}

    // 855 obf: bootstrap.bkc._rw
    static method_124(): void {
        if ((field_6945 as typeof field_6945 & { width: number }).width !== field_6944.offsetWidth) {
            (field_6945 as typeof field_6945 & { width: number }).width = field_6944.offsetWidth;
        }
        if ((field_6945 as typeof field_6945 & { height: number }).height !== field_6944.offsetHeight) {
            (field_6945 as typeof field_6945 & { height: number }).height = field_6944.offsetHeight;
        }
    }

    // 855 obf: bootstrap.bkc._iu
    static mainDraw(): void {
        TextureManager.mainDraw();
    }

    // 855 obf: bootstrap.bkc._mhr
    static method_1081(): void {}

    // 855 obf: bootstrap.bkc._mhv
    static getCanvasWidth(): number {
        return (field_6945 as typeof field_6945 & { width: number }).width;
    }

    // 855 obf: bootstrap.bkc._mhw
    static getCanvasHeight(): number {
        return (field_6945 as typeof field_6945 & { height: number }).height;
    }

    // 855 obf: bootstrap.bkc._nug
    static method_3960(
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
        DummyRT7Core.method_488(field_6943);
        if (field_6943[0] !== -1) {
            const var1 = arg5 - arg3;
            const var2 = arg6 - arg4;
            const var3 = arg9 - arg7;
            const var4 = arg10 - arg8;
            if (arg3 < field_6943[0]) {
                arg7 += ((field_6943[0] - arg3) / var1) * var3;
                arg3 = field_6943[0];
            }
            if (arg4 < field_6943[1]) {
                arg10 -= ((field_6943[1] - arg4) / var2) * var4;
                arg4 = field_6943[1];
            }
            if (arg5 > field_6943[2]) {
                arg9 -= ((arg5 - field_6943[2]) / var1) * var3;
                arg5 = field_6943[2];
            }
            if (arg6 > field_6943[3]) {
                arg8 += ((arg6 - field_6943[3]) / var2) * var4;
                arg6 = field_6943[3];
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
        DummyRT7Core.#field_6946.save();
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
        DummyRT7Core.#field_6946.scale(var13, var15);
        DummyRT7Core.#field_6946.drawImage(arg0, var5, var6, var9, var10, var14, var16, var9 * var11, var10 * var12);
        DummyRT7Core.#field_6946.restore();
    }

    // 855 obf: bootstrap.bkc.fillRect
    static fillRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): undefined {
        DummyRT7Core.method_488(field_6943);
        if (field_6943[0] !== -1) {
            if (arg0 < field_6943[0]) {
                arg2 -= field_6943[0] - arg0;
                arg0 = field_6943[0];
            }
            if (arg1 < field_6943[1]) {
                arg3 -= field_6943[1] - arg1;
                arg1 = field_6943[1];
            }
            if (arg0 + arg2 > field_6943[2]) {
                arg2 = field_6943[2] - arg0;
            }
            if (arg1 + arg3 > field_6943[3]) {
                arg3 = field_6943[3] - arg1;
            }
        }
        if (arg2 <= 0 || arg3 <= 0) {
            return;
        }
        DummyRT7Core.#field_6946.save();
        DummyRT7Core.#field_6946.fillStyle =
            'rgba( ' + ((arg4 >> 24) & 255) + ', ' + ((arg4 >> 16) & 255) + ', ' + ((arg4 >> 8) & 255) + ', ' + (arg4 & 255) / 255 + ' )';
        DummyRT7Core.#field_6946.fillRect(arg0, arg1, arg2, arg3);
        DummyRT7Core.#field_6946.restore();
    }

    // 855 obf: bootstrap.bkc._nuk
    static method_95(arg0: number, arg1: number, arg2: ArrayBuffer | ArrayLike<number> | number): HTMLCanvasElement {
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

    // 855 obf: bootstrap.bkc._mil
    static method_185(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5376(arg0, arg1, arg2, arg3, true);
    }

    // 855 obf: bootstrap.bkc._mio
    static method_1088(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5376(arg0, arg1, arg2, arg3, false);
    }

    // 855 obf: bootstrap.bkc._miq
    static method_488(arg0: Float32Array): void {
        arg0[0] = DummyRT7Core.field_1100;
        arg0[1] = DummyRT7Core.field_1101;
        arg0[2] = DummyRT7Core.field_1102;
        arg0[3] = DummyRT7Core.field_1103;
    }

    // 855 obf: bootstrap.bkc.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return DummyRT7Core.field_1104 / DummyRT7Core.field_1105;
    }

    // 855 obf: bootstrap.bkc._mir
    static method_183(): void {
        DummyRT7Core.#field_6948.push([DummyRT7Core.field_1100, DummyRT7Core.field_1101, DummyRT7Core.field_1104, DummyRT7Core.field_1105]);
    }

    // 855 obf: bootstrap.bkc._mit
    static method_184(): void {
        const var1 = DummyRT7Core.#field_6948.pop();
        DummyRT7Core.#method_5376(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 855 obf: bootstrap.bkc._mhy
    static method_1083(): void {
        DummyRT7Core.method_183();
    }

    // 855 obf: bootstrap.bkc._mhz
    static method_1085(): void {
        DummyRT7Core.method_184();
    }

    // 855 obf: bootstrap.bkc._hpf
    static method_487(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (DummyRT7Core.field_1100 === -1) {
            return true;
        }
        if (arg0 > DummyRT7Core.field_1102 || arg2 < DummyRT7Core.field_1100 || arg1 > DummyRT7Core.field_1103 || arg3 < DummyRT7Core.field_1101) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.bkc._mlh
    static method_1109(arg0: unknown): void {
        DummyRT7Core.#field_6949.push(arg0);
    }

    // 855 obf: bootstrap.bkc._mli
    static method_1110(): void {
        DummyRT7Core.#field_6949.length = 0;
    }

    // 855 obf: bootstrap.bkc._mlk
    static method_1111(): unknown[] {
        return DummyRT7Core.#field_6949;
    }

    // 855 obf: bootstrap.bkc._mfs
    static method_1069(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mfu
    static method_788(): undefined {
        return undefined;
    }

    // 855 obf: bootstrap.bkc._mfw
    static method_1070(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mfy
    static method_94(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mga
    static method_1071(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mgb
    static method_513(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mgd
    static method_97(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mgf
    static method_99(): void {
        throw new Error('1369 ');
    }

    // 855 obf: bootstrap.bkc._mgh
    static method_1072(): void {
        throw new Error('1370 ');
    }

    // 855 obf: bootstrap.bkc._mgi
    static method_100(): void {
        throw new Error('1371 ');
    }

    // 855 obf: bootstrap.bkc._mgj
    static method_1073(): void {
        throw new Error('1372 ');
    }

    // 855 obf: bootstrap.bkc._mgl
    static method_96(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mgm
    static method_1074(): void {}

    // 855 obf: bootstrap.bkc._mgn
    static method_98(): undefined {
        return undefined;
    }

    // 855 obf: bootstrap.bkc._mgo
    static method_1075(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mgp
    static method_1076(): void {
        throw new Error('1373 ');
    }

    // 855 obf: bootstrap.bkc._mgr
    static method_1077(): void {
        throw new Error('1374 ');
    }

    // 855 obf: bootstrap.bkc._mht
    static method_1082(): void {}

    // 855 obf: bootstrap.bkc._mgt
    static method_1078(): number {
        return 0;
    }

    // 855 obf: bootstrap.bkc._mhg
    static method_1079(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc.setWireframe
    static setWireframe(): void {
        throw new Error('1375 ');
    }

    // 855 obf: bootstrap.bkc._mib
    static method_794(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mid
    static setBlendState(): void {
        throw new Error('1376 ');
    }

    // 855 obf: bootstrap.bkc._miv
    static method_430(): void {}

    // 855 obf: bootstrap.bkc._mix
    static method_429(): void {}

    // 855 obf: bootstrap.bkc._miy
    static method_1089(): void {
        throw new Error('1377 ');
    }

    // 855 obf: bootstrap.bkc._mjb
    static method_556(): void {
        throw new Error('1378 ');
    }

    // 855 obf: bootstrap.bkc._mja
    static method_1090(): void {
        throw new Error('1379 ');
    }

    // 855 obf: bootstrap.bkc._mjd
    static method_555(): void {
        throw new Error('1380 ');
    }

    // 855 obf: bootstrap.bkc._mje
    static method_795(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bkc._mjg
    static method_796(): void {
        throw new Error('1381 ');
    }

    // 855 obf: bootstrap.bkc.enableScissorTest
    static enableScissorTest(): void {}

    // 855 obf: bootstrap.bkc._miu
    static method_186(): void {}

    // 855 obf: bootstrap.bkc._mie
    static method_203(): void {}

    // 855 obf: bootstrap.bkc._mig
    static method_1084(): void {
        throw new Error('1382 ');
    }

    // 855 obf: bootstrap.bkc._mih
    static method_1086(): void {
        throw new Error('1383 ');
    }

    // 855 obf: bootstrap.bkc._mii
    static method_1087(): void {
        throw new Error('1384 ');
    }

    // 855 obf: bootstrap.bkc._mij
    static method_949(): void {
        throw new Error('1385 ');
    }

    // 855 obf: bootstrap.bkc._mjo
    static method_180(): void {
        throw new Error('1386 ');
    }

    // 855 obf: bootstrap.bkc._gbw
    static method_1091(): void {
        throw new Error('1387 ');
    }

    // 855 obf: bootstrap.bkc._mjq
    static method_182(): void {
        throw new Error('1388 ');
    }

    // 855 obf: bootstrap.bkc._mjs
    static bindOnscreenFramebuffer(): void {
        throw new Error('1389 ');
    }

    // 855 obf: bootstrap.bkc.bindTexture
    static bindTexture(): void {
        throw new Error('1390 ');
    }

    // 855 obf: bootstrap.bkc._mju
    static method_431(): void {
        throw new Error('1391 ');
    }

    // 855 obf: bootstrap.bkc._mjv
    static method_984(): void {
        throw new Error('1392 ');
    }

    // 855 obf: bootstrap.bkc._mjw
    static method_1093(): void {
        throw new Error('1393 ');
    }

    // 855 obf: bootstrap.bkc._mjx
    static method_394(): void {
        throw new Error('1394 ');
    }

    // 855 obf: bootstrap.bkc._mjz
    static method_1094(): void {
        throw new Error('1395 ');
    }

    // 855 obf: bootstrap.bkc._mka
    static method_1092(): void {
        throw new Error('1396 ');
    }

    // 855 obf: bootstrap.bkc._mkc
    static method_1095(): void {
        throw new Error('1397 ');
    }

    // 855 obf: bootstrap.bkc._mkd
    static method_789(): void {
        throw new Error('1398 ');
    }

    // 855 obf: bootstrap.bkc._mke
    static method_1096(): void {
        throw new Error('1399 ');
    }

    // 855 obf: bootstrap.bkc._mkf
    static method_489(): void {
        throw new Error('1400 ');
    }

    // 855 obf: bootstrap.bkc._mkh
    static method_1097(): void {
        throw new Error('1401 ');
    }

    // 855 obf: bootstrap.bkc._mkj
    static method_790(): void {
        throw new Error('1402 ');
    }

    // 855 obf: bootstrap.bkc._mkl
    static method_1098(): void {
        throw new Error('1403 ');
    }

    // 855 obf: bootstrap.bkc._mkn
    static method_1099(): void {
        throw new Error('1404 ');
    }

    // 855 obf: bootstrap.bkc._mkp
    static method_895(): void {
        throw new Error('1405 ');
    }

    // 855 obf: bootstrap.bkc._mkr
    static method_1100(): void {
        throw new Error('1406 ');
    }

    // 855 obf: bootstrap.bkc._mks
    static method_1101(): void {
        throw new Error('1407 ');
    }

    // 855 obf: bootstrap.bkc._mku
    static method_1102(): void {
        throw new Error('1408 ');
    }

    // 855 obf: bootstrap.bkc._mkv
    static method_1103(): void {
        throw new Error('1409 ');
    }

    // 855 obf: bootstrap.bkc._mkx
    static method_1104(): void {
        throw new Error('1410 ');
    }

    // 855 obf: bootstrap.bkc._mky
    static method_1105(): void {
        throw new Error('1411 ');
    }

    // 855 obf: bootstrap.bkc._mla
    static method_1106(): void {
        throw new Error('1412 ');
    }

    // 855 obf: bootstrap.bkc._jqs
    static method_750(): void {
        throw new Error('1413 ');
    }

    // 855 obf: bootstrap.bkc._mao
    static method_887(): void {
        throw new Error('1414 ');
    }

    // 855 obf: bootstrap.bkc._mlb
    static method_419(): void {
        throw new Error('1415 ');
    }

    // 855 obf: bootstrap.bkc._mld
    static method_418(): void {
        throw new Error('1416 ');
    }

    // 855 obf: bootstrap.bkc._mle
    static method_1107(): void {
        throw new Error('1417 ');
    }

    // 855 obf: bootstrap.bkc._mlf
    static method_1108(): void {
        throw new Error('1418 ');
    }

    // 855 obf: bootstrap.bkc._mhp
    static field_1107: class_84;
}
