import type { class_105 } from '../../unidentified/class_105';
import { DummyGUIManager } from './gui/DummyGUIManager';
import { TextureManager } from './materials/textures/TextureManager';

// 822 obf: bootstrap.bxw.g
const field_5824 = new Float32Array(4);
// 822 obf: bootstrap.bxw.i
let field_5825: {
    // 822 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 822 obf: bootstrap.offsetHeight
    offsetHeight: number;
};
// 822 obf: bootstrap.bxw.c
let field_5826:
    | {
          // 822 obf: bootstrap.width
          width: number;
          // 822 obf: bootstrap.height
          height: number;

          // 822 obf: bootstrap.getContext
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
// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.bxw.d
// 822 obf: bootstrap.bxw
export class DummyRT7Core {
    // 822 obf: bootstrap.bxw.a
    static #field_5827: {
        // 822 obf: bootstrap.save
        save: () => void;

        // 822 obf: bootstrap.scale
        scale: (arg0: number, arg1: number) => void;

        // 822 obf: bootstrap.drawImage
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

        // 822 obf: bootstrap.restore
        restore: () => void;
        // 822 obf: bootstrap.fillStyle
        fillStyle: string;

        // 822 obf: bootstrap.fillRect
        fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };

    // 822 obf: bootstrap.bxw.j
    static readonly #field_5828 = false;

    // 822 obf: bootstrap.bxw.e
    static readonly #field_5829 = new Array<number[]>();

    // 822 obf: bootstrap.bxw.b
    static #method_4744(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        if (arg4 || arg0 !== DummyRT7Core.field_1278 || arg1 !== DummyRT7Core.field_1279 || arg2 !== DummyRT7Core.field_1282 || arg3 !== DummyRT7Core.field_1283) {
            if (arg4 || DummyRT7Core.field_1278 === -1) {
                DummyRT7Core.field_1278 = arg0;
                DummyRT7Core.field_1279 = arg1;
                DummyRT7Core.field_1280 = arg0 + arg2;
                DummyRT7Core.field_1281 = arg1 + arg3;
            } else {
                DummyRT7Core.field_1278 = Math.max(DummyRT7Core.field_1278, arg0);
                DummyRT7Core.field_1279 = Math.max(DummyRT7Core.field_1279, arg1);
                DummyRT7Core.field_1280 = Math.min(DummyRT7Core.field_1280, arg0 + arg2);
                DummyRT7Core.field_1281 = Math.min(DummyRT7Core.field_1281, arg1 + arg3);
            }
            DummyRT7Core.field_1282 = DummyRT7Core.field_1280 - DummyRT7Core.field_1278;
            DummyRT7Core.field_1283 = DummyRT7Core.field_1281 - DummyRT7Core.field_1279;
        }
    }

    // 822 obf: bootstrap.bxw.h
    static readonly #field_5830 = new Array<unknown>(0);

    private constructor() {}

    // 822 obf: bootstrap.bxw._mbt
    static field_1278: number = -1;

    // 822 obf: bootstrap.bxw._mbu
    static field_1279: number = -1;

    // 822 obf: bootstrap.bxw._mbw
    static field_1280: number = -1;

    // 822 obf: bootstrap.bxw._mby
    static field_1281: number = -1;

    // 822 obf: bootstrap.bxw._mca
    static field_1282: number = -1;

    // 822 obf: bootstrap.bxw._mcb
    static field_1283: number = -1;

    // 822 obf: bootstrap.bxw._bg
    static method_1(arg0: {
        // 822 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 822 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }): void {
        field_5825 = document.getElementById(arg0.canvasContainerElementID as string)!;
        field_5826 = document.getElementById(arg0.canvasElementID as string);
        (field_5826 as typeof field_5826 & { width: number }).width = field_5825.offsetWidth;
        (field_5826 as typeof field_5826 & { height: number }).height = field_5825.offsetHeight;
        DummyRT7Core.#field_5827 = (
            field_5826 as typeof field_5826 & {
                getContext: (arg0: string) => {
                    // 822 obf: bootstrap.save
                    save: () => void;

                    // 822 obf: bootstrap.scale
                    scale: (arg0: number, arg1: number) => void;

                    // 822 obf: bootstrap.drawImage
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

                    // 822 obf: bootstrap.restore
                    restore: () => void;
                    // 822 obf: bootstrap.fillStyle
                    fillStyle: string;

                    // 822 obf: bootstrap.fillRect
                    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                };
            }
        ).getContext('2d');
        (
            TextureManager.method_1 as ((arg0: { field_236: typeof DummyRT7Core; js5ResourceProvider: unknown }) => void) &
                typeof TextureManager.method_1
        )({
            field_236: DummyRT7Core,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        (DummyGUIManager.method_1 as ((arg0: unknown) => void) & typeof DummyGUIManager.method_1)({
            field_236: DummyRT7Core,
            field_241: TextureManager
        });
        DummyRT7Core.field_844 = DummyGUIManager;
    }

    // 822 obf: bootstrap.bxw._jrx
    static resetPool(): void {}

    // 822 obf: bootstrap.bxw._rt
    static method_196(): void {
        if ((field_5826 as typeof field_5826 & { width: number }).width !== field_5825.offsetWidth) {
            (field_5826 as typeof field_5826 & { width: number }).width = field_5825.offsetWidth;
        }
        if ((field_5826 as typeof field_5826 & { height: number }).height !== field_5825.offsetHeight) {
            (field_5826 as typeof field_5826 & { height: number }).height = field_5825.offsetHeight;
        }
    }

    // 822 obf: bootstrap.bxw._jf
    static mainDraw(): void {
        TextureManager.mainDraw();
    }

    // 822 obf: bootstrap.bxw._mcq
    static method_1255(): void {}

    // 822 obf: bootstrap.bxw._mcu
    static getCanvasWidth(): number {
        return (field_5826 as typeof field_5826 & { width: number }).width;
    }

    // 822 obf: bootstrap.bxw._mcv
    static getCanvasHeight(): number {
        return (field_5826 as typeof field_5826 & { height: number }).height;
    }

    // 822 obf: bootstrap.bxw._npk
    static method_2342(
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
        DummyRT7Core.method_1219(field_5824);
        if (field_5824[0] !== -1) {
            const var1 = arg5 - arg3;
            const var2 = arg6 - arg4;
            const var3 = arg9 - arg7;
            const var4 = arg10 - arg8;
            if (arg3 < field_5824[0]) {
                arg7 += ((field_5824[0] - arg3) / var1) * var3;
                arg3 = field_5824[0];
            }
            if (arg4 < field_5824[1]) {
                arg10 -= ((field_5824[1] - arg4) / var2) * var4;
                arg4 = field_5824[1];
            }
            if (arg5 > field_5824[2]) {
                arg9 -= ((arg5 - field_5824[2]) / var1) * var3;
                arg5 = field_5824[2];
            }
            if (arg6 > field_5824[3]) {
                arg8 += ((arg6 - field_5824[3]) / var2) * var4;
                arg6 = field_5824[3];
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
        DummyRT7Core.#field_5827.save();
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
        DummyRT7Core.#field_5827.scale(var13, var15);
        DummyRT7Core.#field_5827.drawImage(arg0, var5, var6, var9, var10, var14, var16, var9 * var11, var10 * var12);
        DummyRT7Core.#field_5827.restore();
    }

    // 822 obf: bootstrap.bxw.fillRect
    static fillRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): undefined {
        DummyRT7Core.method_1219(field_5824);
        if (field_5824[0] !== -1) {
            if (arg0 < field_5824[0]) {
                arg2 -= field_5824[0] - arg0;
                arg0 = field_5824[0];
            }
            if (arg1 < field_5824[1]) {
                arg3 -= field_5824[1] - arg1;
                arg1 = field_5824[1];
            }
            if (arg0 + arg2 > field_5824[2]) {
                arg2 = field_5824[2] - arg0;
            }
            if (arg1 + arg3 > field_5824[3]) {
                arg3 = field_5824[3] - arg1;
            }
        }
        if (arg2 <= 0 || arg3 <= 0) {
            return;
        }
        DummyRT7Core.#field_5827.save();
        DummyRT7Core.#field_5827.fillStyle =
            'rgba( ' + ((arg4 >> 24) & 255) + ', ' + ((arg4 >> 16) & 255) + ', ' + ((arg4 >> 8) & 255) + ', ' + (arg4 & 255) / 255 + ' )';
        DummyRT7Core.#field_5827.fillRect(arg0, arg1, arg2, arg3);
        DummyRT7Core.#field_5827.restore();
    }

    // 822 obf: bootstrap.bxw._npo
    static method_159(arg0: number, arg1: number, arg2: ArrayBuffer | ArrayLike<number> | number): HTMLCanvasElement {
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

    // 822 obf: bootstrap.bxw._mdk
    static method_178(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_4744(arg0, arg1, arg2, arg3, true);
    }

    // 822 obf: bootstrap.bxw._mdm
    static method_1260(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_4744(arg0, arg1, arg2, arg3, false);
    }

    // 822 obf: bootstrap.bxw._mdo
    static method_1219(arg0: Float32Array): void {
        arg0[0] = DummyRT7Core.field_1278;
        arg0[1] = DummyRT7Core.field_1279;
        arg0[2] = DummyRT7Core.field_1280;
        arg0[3] = DummyRT7Core.field_1281;
    }

    // 822 obf: bootstrap.bxw.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return DummyRT7Core.field_1282 / DummyRT7Core.field_1283;
    }

    // 822 obf: bootstrap.bxw._mdp
    static method_176(): void {
        DummyRT7Core.#field_5829.push([DummyRT7Core.field_1278, DummyRT7Core.field_1279, DummyRT7Core.field_1282, DummyRT7Core.field_1283]);
    }

    // 822 obf: bootstrap.bxw._mdr
    static method_177(): void {
        const var1 = DummyRT7Core.#field_5829.pop();
        DummyRT7Core.#method_4744(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 822 obf: bootstrap.bxw._mcx
    static method_786(): void {
        DummyRT7Core.method_176();
    }

    // 822 obf: bootstrap.bxw._mcz
    static method_787(): void {
        DummyRT7Core.method_177();
    }

    // 822 obf: bootstrap.bxw._hon
    static method_1218(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (DummyRT7Core.field_1278 === -1) {
            return true;
        }
        if (arg0 > DummyRT7Core.field_1280 || arg2 < DummyRT7Core.field_1278 || arg1 > DummyRT7Core.field_1281 || arg3 < DummyRT7Core.field_1279) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.bxw._mgd
    static method_1276(arg0: unknown): void {
        DummyRT7Core.#field_5830.push(arg0);
    }

    // 822 obf: bootstrap.bxw._mge
    static method_1277(): void {
        DummyRT7Core.#field_5830.length = 0;
    }

    // 822 obf: bootstrap.bxw._mgg
    static method_1278(): unknown[] {
        return DummyRT7Core.#field_5830;
    }

    // 822 obf: bootstrap.bxw._maj
    static method_1245(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._mak
    static method_595(): undefined {
        return undefined;
    }

    // 822 obf: bootstrap.bxw._mam
    static method_1246(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._mao
    static method_158(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._mar
    static method_1016(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._mav
    static method_414(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._maw
    static method_161(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._maz
    static method_163(): void {
        throw new Error('1310 ');
    }

    // 822 obf: bootstrap.bxw._mba
    static method_1247(): void {
        throw new Error('1311 ');
    }

    // 822 obf: bootstrap.bxw._mbc
    static method_164(): void {
        throw new Error('1312 ');
    }

    // 822 obf: bootstrap.bxw._mbe
    static method_1248(): void {
        throw new Error('1313 ');
    }

    // 822 obf: bootstrap.bxw._mbf
    static method_160(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._mbg
    static method_1249(): void {}

    // 822 obf: bootstrap.bxw._mbi
    static method_162(): undefined {
        return undefined;
    }

    // 822 obf: bootstrap.bxw._mbj
    static method_1250(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._mbk
    static method_1251(): void {
        throw new Error('1314 ');
    }

    // 822 obf: bootstrap.bxw._mbm
    static method_1252(): void {
        throw new Error('1315 ');
    }

    // 822 obf: bootstrap.bxw._mcs
    static method_1256(): void {}

    // 822 obf: bootstrap.bxw._mbo
    static method_1015(): number {
        return 0;
    }

    // 822 obf: bootstrap.bxw._mcf
    static method_1253(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw.setWireframe
    static setWireframe(): void {
        throw new Error('1316 ');
    }

    // 822 obf: bootstrap.bxw._mda
    static method_602(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._mdb
    static setBlendState(): void {
        throw new Error('1317 ');
    }

    // 822 obf: bootstrap.bxw._mdt
    static method_382(): void {}

    // 822 obf: bootstrap.bxw._mdv
    static method_381(): void {}

    // 822 obf: bootstrap.bxw._mdw
    static method_1261(): void {
        throw new Error('1318 ');
    }

    // 822 obf: bootstrap.bxw._mdy
    static method_328(): void {
        throw new Error('1319 ');
    }

    // 822 obf: bootstrap.bxw._mdx
    static method_1262(): void {
        throw new Error('1320 ');
    }

    // 822 obf: bootstrap.bxw._mdz
    static method_327(): void {
        throw new Error('1321 ');
    }

    // 822 obf: bootstrap.bxw._meb
    static method_603(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxw._mec
    static method_604(): void {
        throw new Error('1322 ');
    }

    // 822 obf: bootstrap.bxw.enableScissorTest
    static enableScissorTest(): void {}

    // 822 obf: bootstrap.bxw._mds
    static method_179(): void {}

    // 822 obf: bootstrap.bxw._mdc
    static method_380(): void {}

    // 822 obf: bootstrap.bxw._mde
    static method_1257(): void {
        throw new Error('1323 ');
    }

    // 822 obf: bootstrap.bxw._mdf
    static method_1258(): void {
        throw new Error('1324 ');
    }

    // 822 obf: bootstrap.bxw._mdh
    static method_1259(): void {
        throw new Error('1325 ');
    }

    // 822 obf: bootstrap.bxw._mdj
    static method_740(): void {
        throw new Error('1326 ');
    }

    // 822 obf: bootstrap.bxw._mei
    static method_173(): void {
        throw new Error('1327 ');
    }

    // 822 obf: bootstrap.bxw._gdh
    static method_1263(): void {
        throw new Error('1328 ');
    }

    // 822 obf: bootstrap.bxw._mek
    static method_175(): void {
        throw new Error('1329 ');
    }

    // 822 obf: bootstrap.bxw._meo
    static bindOnscreenFramebuffer(): void {
        throw new Error('1330 ');
    }

    // 822 obf: bootstrap.bxw.bindTexture
    static bindTexture(): void {
        throw new Error('1331 ');
    }

    // 822 obf: bootstrap.bxw._mep
    static method_329(): void {
        throw new Error('1332 ');
    }

    // 822 obf: bootstrap.bxw._meq
    static method_947(): void {
        throw new Error('1333 ');
    }

    // 822 obf: bootstrap.bxw._met
    static method_1265(): void {
        throw new Error('1334 ');
    }

    // 822 obf: bootstrap.bxw._meu
    static method_298(): void {
        throw new Error('1335 ');
    }

    // 822 obf: bootstrap.bxw._mew
    static method_1266(): void {
        throw new Error('1336 ');
    }

    // 822 obf: bootstrap.bxw._mex
    static method_1264(): void {
        throw new Error('1337 ');
    }

    // 822 obf: bootstrap.bxw._mey
    static method_1267(): void {
        throw new Error('1338 ');
    }

    // 822 obf: bootstrap.bxw._mfa
    static method_596(): void {
        throw new Error('1339 ');
    }

    // 822 obf: bootstrap.bxw._mfc
    static method_1268(): void {
        throw new Error('1340 ');
    }

    // 822 obf: bootstrap.bxw._mfe
    static method_1220(): void {
        throw new Error('1341 ');
    }

    // 822 obf: bootstrap.bxw._mff
    static method_1269(): void {
        throw new Error('1342 ');
    }

    // 822 obf: bootstrap.bxw._mfg
    static method_597(): void {
        throw new Error('1343 ');
    }

    // 822 obf: bootstrap.bxw._mfh
    static method_1270(): void {
        throw new Error('1344 ');
    }

    // 822 obf: bootstrap.bxw._mfj
    static method_1193(): void {
        throw new Error('1345 ');
    }

    // 822 obf: bootstrap.bxw._mfk
    static method_925(): void {
        throw new Error('1346 ');
    }

    // 822 obf: bootstrap.bxw._mfm
    static method_1194(): void {
        throw new Error('1347 ');
    }

    // 822 obf: bootstrap.bxw._mfn
    static method_1271(): void {
        throw new Error('1348 ');
    }

    // 822 obf: bootstrap.bxw._mfp
    static method_1191(): void {
        throw new Error('1349 ');
    }

    // 822 obf: bootstrap.bxw._mfq
    static method_1272(): void {
        throw new Error('1350 ');
    }

    // 822 obf: bootstrap.bxw._mfs
    static method_1190(): void {
        throw new Error('1351 ');
    }

    // 822 obf: bootstrap.bxw._mft
    static method_1273(): void {
        throw new Error('1352 ');
    }

    // 822 obf: bootstrap.bxw._mfv
    static method_1192(): void {
        throw new Error('1353 ');
    }

    // 822 obf: bootstrap.bxw._jnh
    static method_913(): void {
        throw new Error('1354 ');
    }

    // 822 obf: bootstrap.bxw._lvm
    static method_917(): void {
        throw new Error('1355 ');
    }

    // 822 obf: bootstrap.bxw._mfx
    static method_318(): void {
        throw new Error('1356 ');
    }

    // 822 obf: bootstrap.bxw._mfz
    static method_317(): void {
        throw new Error('1357 ');
    }

    // 822 obf: bootstrap.bxw._mga
    static method_1274(): void {
        throw new Error('1358 ');
    }

    // 822 obf: bootstrap.bxw._mgc
    static method_1275(): void {
        throw new Error('1359 ');
    }

    // 822 obf: bootstrap.bxw._mcp
    static field_844: class_105;
}
