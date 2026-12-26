import type { GUIBase } from './gui/GUIBase';
import { DummyGUIManager } from './gui/DummyGUIManager';
import { TextureManager } from './materials/textures/TextureManager';

// 858 obf: bootstrap.bnc.e
const field_4854 = new Float32Array(4);
// 858 obf: bootstrap.bnc.h
let field_4855: {
    // 858 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 858 obf: bootstrap.offsetHeight
    offsetHeight: number;
};
// 858 obf: bootstrap.bnc.i
let field_4856:
    | {
          // 858 obf: bootstrap.width
          width: number;
          // 858 obf: bootstrap.height
          height: number;

          // 858 obf: bootstrap.getContext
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

// Candidate method: _bf = init

// 858 obf: bootstrap.bnc.c
// 858 obf: bootstrap.bnc
export class DummyRT7Core {
    // 858 obf: bootstrap.bnc.a
    static #field_4857: {
        // 858 obf: bootstrap.save
        save: () => void;

        // 858 obf: bootstrap.scale
        scale: (arg0: number, arg1: number) => void;

        // 858 obf: bootstrap.drawImage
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

        // 858 obf: bootstrap.restore
        restore: () => void;
        // 858 obf: bootstrap.fillStyle
        fillStyle: string;

        // 858 obf: bootstrap.fillRect
        fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };

    // 858 obf: bootstrap.bnc.j
    static readonly #field_4858 = false;

    // 858 obf: bootstrap.bnc.d
    static readonly #field_4859 = new Array<number[]>();

    // 858 obf: bootstrap.bnc.b
    static #method_4046(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        if (arg4 || arg0 !== DummyRT7Core.cliprectLeft || arg1 !== DummyRT7Core.clipRectTop || arg2 !== DummyRT7Core.clipRectWidth || arg3 !== DummyRT7Core.clipRectHeight) {
            if (arg4 || DummyRT7Core.cliprectLeft === -1) {
                DummyRT7Core.cliprectLeft = arg0;
                DummyRT7Core.clipRectTop = arg1;
                DummyRT7Core.clipRectRight = arg0 + arg2;
                DummyRT7Core.clipRectBottom = arg1 + arg3;
            } else {
                DummyRT7Core.cliprectLeft = Math.max(DummyRT7Core.cliprectLeft, arg0);
                DummyRT7Core.clipRectTop = Math.max(DummyRT7Core.clipRectTop, arg1);
                DummyRT7Core.clipRectRight = Math.min(DummyRT7Core.clipRectRight, arg0 + arg2);
                DummyRT7Core.clipRectBottom = Math.min(DummyRT7Core.clipRectBottom, arg1 + arg3);
            }
            DummyRT7Core.clipRectWidth = DummyRT7Core.clipRectRight - DummyRT7Core.cliprectLeft;
            DummyRT7Core.clipRectHeight = DummyRT7Core.clipRectBottom - DummyRT7Core.clipRectTop;
        }
    }

    // 858 obf: bootstrap.bnc.g
    static readonly #field_4860 = new Array<unknown>(0);

    private constructor() {}

    // 858 obf: bootstrap.bnc._mgl
    static cliprectLeft: number = -1;

    // 858 obf: bootstrap.bnc._mgm
    static clipRectTop: number = -1;

    // 858 obf: bootstrap.bnc._mgn
    static clipRectRight: number = -1;

    // 858 obf: bootstrap.bnc._mgp
    static clipRectBottom: number = -1;

    // 858 obf: bootstrap.bnc._mgr
    static clipRectWidth: number = -1;

    // 858 obf: bootstrap.bnc._mgs
    static clipRectHeight: number = -1;

    // 858 obf: bootstrap.bnc._bf
    static method_7(arg0: {
        // 858 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 858 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: unknown;
    }): void {
        field_4855 = document.getElementById(arg0.canvasContainerElementID as string)!;
        field_4856 = document.getElementById(arg0.canvasElementID as string);
        (field_4856 as typeof field_4856 & { width: number }).width = field_4855.offsetWidth;
        (field_4856 as typeof field_4856 & { height: number }).height = field_4855.offsetHeight;
        DummyRT7Core.#field_4857 = (
            field_4856 as typeof field_4856 & {
                getContext: (arg0: string) => {
                    // 858 obf: bootstrap.save
                    save: () => void;

                    // 858 obf: bootstrap.scale
                    scale: (arg0: number, arg1: number) => void;

                    // 858 obf: bootstrap.drawImage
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

                    // 858 obf: bootstrap.restore
                    restore: () => void;
                    // 858 obf: bootstrap.fillStyle
                    fillStyle: string;

                    // 858 obf: bootstrap.fillRect
                    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                };
            }
        ).getContext('2d');
        (
            TextureManager as typeof TextureManager & {
                method_7: (arg0: { field_33: typeof DummyRT7Core; js5ResourceProvider: unknown }) => void;
            }
        ).method_7({
            field_33: DummyRT7Core,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        (
            DummyGUIManager.method_7 as ((arg0: { field_33: typeof DummyRT7Core; textureManager: {} }) => void) &
                typeof DummyGUIManager.method_7
        )({
            field_33: DummyRT7Core,
            textureManager: TextureManager
        });
        DummyRT7Core.field_930 = DummyGUIManager;
    }

    // 858 obf: bootstrap.bnc._jvz
    static resetPool(): void {}

    // 858 obf: bootstrap.bnc._rv
    static mainLogic(): void {
        if ((field_4856 as typeof field_4856 & { width: number }).width !== field_4855.offsetWidth) {
            (field_4856 as typeof field_4856 & { width: number }).width = field_4855.offsetWidth;
        }
        if ((field_4856 as typeof field_4856 & { height: number }).height !== field_4855.offsetHeight) {
            (field_4856 as typeof field_4856 & { height: number }).height = field_4855.offsetHeight;
        }
    }

    // 858 obf: bootstrap.bnc._il
    static mainDraw(): void {
        TextureManager.mainDraw();
    }

    // 858 obf: bootstrap.bnc._mhh
    static method_1001(): void {}

    // 858 obf: bootstrap.bnc._mhk
    static getCanvasWidth(): number {
        return (field_4856 as typeof field_4856 & { width: number }).width;
    }

    // 858 obf: bootstrap.bnc._mhm
    static getCanvasHeight(): number {
        return (field_4856 as typeof field_4856 & { height: number }).height;
    }

    // 858 obf: bootstrap.bnc._nuc
    static method_2708(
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
        DummyRT7Core.getClipping(field_4854);
        if (field_4854[0] !== -1) {
            const var1 = arg5 - arg3;
            const var2 = arg6 - arg4;
            const var3 = arg9 - arg7;
            const var4 = arg10 - arg8;
            if (arg3 < field_4854[0]) {
                arg7 += ((field_4854[0] - arg3) / var1) * var3;
                arg3 = field_4854[0];
            }
            if (arg4 < field_4854[1]) {
                arg10 -= ((field_4854[1] - arg4) / var2) * var4;
                arg4 = field_4854[1];
            }
            if (arg5 > field_4854[2]) {
                arg9 -= ((arg5 - field_4854[2]) / var1) * var3;
                arg5 = field_4854[2];
            }
            if (arg6 > field_4854[3]) {
                arg8 += ((arg6 - field_4854[3]) / var2) * var4;
                arg6 = field_4854[3];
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
        DummyRT7Core.#field_4857.save();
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
        DummyRT7Core.#field_4857.scale(var13, var15);
        DummyRT7Core.#field_4857.drawImage(arg0, var5, var6, var9, var10, var14, var16, var9 * var11, var10 * var12);
        DummyRT7Core.#field_4857.restore();
    }

    // 858 obf: bootstrap.bnc.fillRect
    static fillRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): undefined {
        DummyRT7Core.getClipping(field_4854);
        if (field_4854[0] !== -1) {
            if (arg0 < field_4854[0]) {
                arg2 -= field_4854[0] - arg0;
                arg0 = field_4854[0];
            }
            if (arg1 < field_4854[1]) {
                arg3 -= field_4854[1] - arg1;
                arg1 = field_4854[1];
            }
            if (arg0 + arg2 > field_4854[2]) {
                arg2 = field_4854[2] - arg0;
            }
            if (arg1 + arg3 > field_4854[3]) {
                arg3 = field_4854[3] - arg1;
            }
        }
        if (arg2 <= 0 || arg3 <= 0) {
            return;
        }
        DummyRT7Core.#field_4857.save();
        DummyRT7Core.#field_4857.fillStyle =
            'rgba( ' + ((arg4 >> 24) & 255) + ', ' + ((arg4 >> 16) & 255) + ', ' + ((arg4 >> 8) & 255) + ', ' + (arg4 & 255) / 255 + ' )';
        DummyRT7Core.#field_4857.fillRect(arg0, arg1, arg2, arg3);
        DummyRT7Core.#field_4857.restore();
    }

    // 858 obf: bootstrap.bnc._nuf
    static method_158(arg0: number, arg1: number, arg2: ArrayBuffer | ArrayLike<number> | number): HTMLCanvasElement {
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

    // 858 obf: bootstrap.bnc._mic
    static setClipping(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_4046(arg0, arg1, arg2, arg3, true);
    }

    // 858 obf: bootstrap.bnc._mid
    static setSubClipping(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_4046(arg0, arg1, arg2, arg3, false);
    }

    // 858 obf: bootstrap.bnc._mie
    static getClipping(arg0: Float32Array): void {
        arg0[0] = DummyRT7Core.cliprectLeft;
        arg0[1] = DummyRT7Core.clipRectTop;
        arg0[2] = DummyRT7Core.clipRectRight;
        arg0[3] = DummyRT7Core.clipRectBottom;
    }

    // 858 obf: bootstrap.bnc.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return DummyRT7Core.clipRectWidth / DummyRT7Core.clipRectHeight;
    }

    // 858 obf: bootstrap.bnc._mif
    static pushClipping(): void {
        DummyRT7Core.#field_4859.push([
            DummyRT7Core.cliprectLeft,
            DummyRT7Core.clipRectTop,
            DummyRT7Core.clipRectWidth,
            DummyRT7Core.clipRectHeight
        ]);
    }

    // 858 obf: bootstrap.bnc._mih
    static popClipping(): void {
        const var1 = DummyRT7Core.#field_4859.pop();
        DummyRT7Core.#method_4046(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 858 obf: bootstrap.bnc._mho
    static pushViewportClipping(): void {
        DummyRT7Core.pushClipping();
    }

    // 858 obf: bootstrap.bnc._mhq
    static popViewportClipping(): void {
        DummyRT7Core.popClipping();
    }

    // 858 obf: bootstrap.bnc._hoo
    static isClipped(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (DummyRT7Core.cliprectLeft === -1) {
            return true;
        }
        if (arg0 > DummyRT7Core.clipRectRight || arg2 < DummyRT7Core.cliprectLeft || arg1 > DummyRT7Core.clipRectBottom || arg3 < DummyRT7Core.clipRectTop) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.bnc._mkw
    static pushDebugEvent(arg0: unknown): void {
        DummyRT7Core.#field_4860.push(arg0);
    }

    // 858 obf: bootstrap.bnc._mkx
    static clearDebugEvents(): void {
        DummyRT7Core.#field_4860.length = 0;
    }

    // 858 obf: bootstrap.bnc._mkz
    static getDebugEvents(): unknown[] {
        return DummyRT7Core.#field_4860;
    }

    // 858 obf: bootstrap.bnc._mfj
    static method_994(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mfk
    static getOESVaoExt(): undefined {
        return undefined;
    }

    // 858 obf: bootstrap.bnc._mfl
    static isElementIndexUintSupported(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mfm
    static isTextureFloatSupported(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mfo
    static isColourBufferFloatSupported(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mfp
    static isDepthTextureSupported(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mfr
    static getTextureAnistropicFilter(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mft
    static method_161(): void {
        throw new Error('1442 ');
    }

    // 858 obf: bootstrap.bnc._mfv
    static getMaxAnistropy(): void {
        throw new Error('1443 ');
    }

    // 858 obf: bootstrap.bnc._mfx
    static getMaxAnisotropy(): void {
        throw new Error('1444 ');
    }

    // 858 obf: bootstrap.bnc._mfy
    static method_995(): void {
        throw new Error('1445 ');
    }

    // 858 obf: bootstrap.bnc._mfz
    static method_159(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mga
    static method_996(): void {}

    // 858 obf: bootstrap.bnc._mgc
    static method_160(): undefined {
        return undefined;
    }

    // 858 obf: bootstrap.bnc._mgd
    static method_997(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mge
    static method_998(): void {
        throw new Error('1446 ');
    }

    // 858 obf: bootstrap.bnc._mgf
    static method_999(): void {
        throw new Error('1447 ');
    }

    // 858 obf: bootstrap.bnc._mhj
    static method_1002(): void {}

    // 858 obf: bootstrap.bnc._mgg
    static getMaxTextureSize(): number {
        return 0;
    }

    // 858 obf: bootstrap.bnc._mgv
    static isWireframe(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc.setWireframe
    static setWireframe(): void {
        throw new Error('1448 ');
    }

    // 858 obf: bootstrap.bnc._mhr
    static getBlendState(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._mht
    static setBlendState(): void {
        throw new Error('1449 ');
    }

    // 858 obf: bootstrap.bnc._mij
    static disableDepth(): void {}

    // 858 obf: bootstrap.bnc._mil
    static enableDepth(): void {}

    // 858 obf: bootstrap.bnc._mim
    static enableDepthTest(): void {
        throw new Error('1450 ');
    }

    // 858 obf: bootstrap.bnc._miq
    static enableDepthMask(): void {
        throw new Error('1451 ');
    }

    // 858 obf: bootstrap.bnc._mio
    static disableDepthTest(): void {
        throw new Error('1452 ');
    }

    // 858 obf: bootstrap.bnc._mis
    static disableDepthMask(): void {
        throw new Error('1453 ');
    }

    // 858 obf: bootstrap.bnc._miu
    static getDepthMask(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bnc._miw
    static setDepthMask(): void {
        throw new Error('1454 ');
    }

    // 858 obf: bootstrap.bnc.enableScissorTest
    static enableScissorTest(): void {}

    // 858 obf: bootstrap.bnc._mii
    static disableScissorTest(): void {}

    // 858 obf: bootstrap.bnc._mhu
    static setViewport(): void {}

    // 858 obf: bootstrap.bnc._mhw
    static pushViewport(): void {
        throw new Error('1455 ');
    }

    // 858 obf: bootstrap.bnc._mhx
    static popViewport(): void {
        throw new Error('1456 ');
    }

    // 858 obf: bootstrap.bnc._mhz
    static getViewportAspectRatio(): void {
        throw new Error('1457 ');
    }

    // 858 obf: bootstrap.bnc._mib
    static getViewportSize(): void {
        throw new Error('1458 ');
    }

    // 858 obf: bootstrap.bnc._mjd
    static method_193(): void {
        throw new Error('1459 ');
    }

    // 858 obf: bootstrap.bnc._gbc
    static method_696(): void {
        throw new Error('1460 ');
    }

    // 858 obf: bootstrap.bnc._mjf
    static blitTextureToFramebuffer(): void {
        throw new Error('1461 ');
    }

    // 858 obf: bootstrap.bnc._mjh
    static bindOnscreenFramebuffer(): void {
        throw new Error('1462 ');
    }

    // 858 obf: bootstrap.bnc.bindTexture
    static bindTexture(): void {
        throw new Error('1463 ');
    }

    // 858 obf: bootstrap.bnc._mji
    static method_194(): void {
        throw new Error('1464 ');
    }

    // 858 obf: bootstrap.bnc._mjj
    static method_561(): void {
        throw new Error('1465 ');
    }

    // 858 obf: bootstrap.bnc._mjk
    static method_1003(): void {
        throw new Error('1466 ');
    }

    // 858 obf: bootstrap.bnc._mjm
    static method_163(): void {
        throw new Error('1467 ');
    }

    // 858 obf: bootstrap.bnc._mjo
    static method_1004(): void {
        throw new Error('1468 ');
    }

    // 858 obf: bootstrap.bnc._mjq
    static incrementTexBindsCount(): void {
        throw new Error('1469 ');
    }

    // 858 obf: bootstrap.bnc._mjs
    static getTexBindsCount(): void {
        throw new Error('1470 ');
    }

    // 858 obf: bootstrap.bnc._mju
    static incrementActiveBatchesCount(): void {
        throw new Error('1471 ');
    }

    // 858 obf: bootstrap.bnc._mjv
    static getActiveBatchesCount(): void {
        throw new Error('1472 ');
    }

    // 858 obf: bootstrap.bnc._mjx
    static incrementTotalBatchesCount(): void {
        throw new Error('1473 ');
    }

    // 858 obf: bootstrap.bnc._mjz
    static getTotalBatchesCount(): void {
        throw new Error('1474 ');
    }

    // 858 obf: bootstrap.bnc._mkb
    static incrementTrianglesCount(): void {
        throw new Error('1475 ');
    }

    // 858 obf: bootstrap.bnc._mkd
    static getTrianglesCount(): void {
        throw new Error('1476 ');
    }

    // 858 obf: bootstrap.bnc._mkf
    static method_821(): void {
        throw new Error('1477 ');
    }

    // 858 obf: bootstrap.bnc._mkg
    static method_508(): void {
        throw new Error('1478 ');
    }

    // 858 obf: bootstrap.bnc._mkh
    static method_822(): void {
        throw new Error('1479 ');
    }

    // 858 obf: bootstrap.bnc._mkj
    static method_1005(): void {
        throw new Error('1480 ');
    }

    // 858 obf: bootstrap.bnc._mkk
    static method_819(): void {
        throw new Error('1481 ');
    }

    // 858 obf: bootstrap.bnc._mkm
    static method_1006(): void {
        throw new Error('1482 ');
    }

    // 858 obf: bootstrap.bnc._mkn
    static method_818(): void {
        throw new Error('1483 ');
    }

    // 858 obf: bootstrap.bnc._mkp
    static method_1007(): void {
        throw new Error('1484 ');
    }

    // 858 obf: bootstrap.bnc._mkq
    static method_820(): void {
        throw new Error('1485 ');
    }

    // 858 obf: bootstrap.bnc._jrb
    static method_524(): void {
        throw new Error('1486 ');
    }

    // 858 obf: bootstrap.bnc._mai
    static method_500(): void {
        throw new Error('1487 ');
    }

    // 858 obf: bootstrap.bnc._mkr
    static incrementEnabledVAttAttrCount(): void {
        throw new Error('1488 ');
    }

    // 858 obf: bootstrap.bnc._mkt
    static incrementDisabledVAttAttrCount(): void {
        throw new Error('1489 ');
    }

    // 858 obf: bootstrap.bnc._mku
    static getEnabledVAttArrCount(): void {
        throw new Error('1490 ');
    }

    // 858 obf: bootstrap.bnc._mkv
    static getDisabledVAttArrCount(): void {
        throw new Error('1491 ');
    }

    // 858 obf: bootstrap.bnc._mhf
    static field_930: GUIBase;
}
