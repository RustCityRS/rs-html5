import type { class_68 } from '../../unidentified/class_68';
import { DummyGUIManager } from './gui/DummyGUIManager';
import { TextureManager } from './materials/textures/TextureManager';

// 854 obf: bootstrap.mc.e
const field_7058 = new Float32Array(4);
// 854 obf: bootstrap.mc.h
let field_7059: {
    // 854 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 854 obf: bootstrap.offsetHeight
    offsetHeight: number;
};
// 854 obf: bootstrap.mc.i
let field_7060:
    | {
          // 854 obf: bootstrap.width
          width: number;
          // 854 obf: bootstrap.height
          height: number;

          // 854 obf: bootstrap.getContext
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
// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.mc.c
// 854 obf: bootstrap.mc
export class DummyRT7Core {
    // 854 obf: bootstrap.mc.a
    static #field_7061: {
        // 854 obf: bootstrap.save
        save: () => void;

        // 854 obf: bootstrap.scale
        scale: (arg0: number, arg1: number) => void;

        // 854 obf: bootstrap.drawImage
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

        // 854 obf: bootstrap.restore
        restore: () => void;
        // 854 obf: bootstrap.fillStyle
        fillStyle: string;

        // 854 obf: bootstrap.fillRect
        fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };

    // 854 obf: bootstrap.mc.j
    static readonly #field_7062 = false;

    // 854 obf: bootstrap.mc.d
    static readonly #field_7063 = new Array<number[]>();

    // 854 obf: bootstrap.mc.b
    static #method_5412(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        if (arg4 || arg0 !== DummyRT7Core.field_1362 || arg1 !== DummyRT7Core.field_1363 || arg2 !== DummyRT7Core.field_1366 || arg3 !== DummyRT7Core.field_1367) {
            if (arg4 || DummyRT7Core.field_1362 === -1) {
                DummyRT7Core.field_1362 = arg0;
                DummyRT7Core.field_1363 = arg1;
                DummyRT7Core.field_1364 = arg0 + arg2;
                DummyRT7Core.field_1365 = arg1 + arg3;
            } else {
                DummyRT7Core.field_1362 = Math.max(DummyRT7Core.field_1362, arg0);
                DummyRT7Core.field_1363 = Math.max(DummyRT7Core.field_1363, arg1);
                DummyRT7Core.field_1364 = Math.min(DummyRT7Core.field_1364, arg0 + arg2);
                DummyRT7Core.field_1365 = Math.min(DummyRT7Core.field_1365, arg1 + arg3);
            }
            DummyRT7Core.field_1366 = DummyRT7Core.field_1364 - DummyRT7Core.field_1362;
            DummyRT7Core.field_1367 = DummyRT7Core.field_1365 - DummyRT7Core.field_1363;
        }
    }

    // 854 obf: bootstrap.mc.g
    static readonly #field_7064 = new Array<unknown>(0);

    private constructor() {}

    // 854 obf: bootstrap.mc._mgo
    static field_1362: number = -1;

    // 854 obf: bootstrap.mc._mgp
    static field_1363: number = -1;

    // 854 obf: bootstrap.mc._mgq
    static field_1364: number = -1;

    // 854 obf: bootstrap.mc._mgs
    static field_1365: number = -1;

    // 854 obf: bootstrap.mc._mgu
    static field_1366: number = -1;

    // 854 obf: bootstrap.mc._mgw
    static field_1367: number = -1;

    // 854 obf: bootstrap.mc._bg
    static method_1(arg0: {
        // 854 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 854 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }): void {
        field_7059 = document.getElementById(arg0.canvasContainerElementID as string)!;
        field_7060 = document.getElementById(arg0.canvasElementID as string);
        (field_7060 as typeof field_7060 & { width: number }).width = field_7059.offsetWidth;
        (field_7060 as typeof field_7060 & { height: number }).height = field_7059.offsetHeight;
        DummyRT7Core.#field_7061 = (
            field_7060 as typeof field_7060 & {
                getContext: (arg0: string) => {
                    // 854 obf: bootstrap.save
                    save: () => void;

                    // 854 obf: bootstrap.scale
                    scale: (arg0: number, arg1: number) => void;

                    // 854 obf: bootstrap.drawImage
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

                    // 854 obf: bootstrap.restore
                    restore: () => void;
                    // 854 obf: bootstrap.fillStyle
                    fillStyle: string;

                    // 854 obf: bootstrap.fillRect
                    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                };
            }
        ).getContext('2d');
        (
            TextureManager as typeof TextureManager & {
                method_1: (arg0: { field_261: typeof DummyRT7Core; js5ResourceProvider: unknown }) => void;
            }
        ).method_1({
            field_261: DummyRT7Core,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        (DummyGUIManager.method_1 as ((arg0: { field_261: typeof DummyRT7Core; field_520: {} }) => void) & typeof DummyGUIManager.method_1)(
            {
                field_261: DummyRT7Core,
                field_520: TextureManager
            }
        );
        DummyRT7Core.field_1369 = DummyGUIManager;
    }

    // 854 obf: bootstrap.mc._jvh
    static resetPool(): void {}

    // 854 obf: bootstrap.mc._rz
    static method_291(): void {
        if ((field_7060 as typeof field_7060 & { width: number }).width !== field_7059.offsetWidth) {
            (field_7060 as typeof field_7060 & { width: number }).width = field_7059.offsetWidth;
        }
        if ((field_7060 as typeof field_7060 & { height: number }).height !== field_7059.offsetHeight) {
            (field_7060 as typeof field_7060 & { height: number }).height = field_7059.offsetHeight;
        }
    }

    // 854 obf: bootstrap.mc._jg
    static mainDraw(): void {
        TextureManager.mainDraw();
    }

    // 854 obf: bootstrap.mc._mhj
    static method_1289(): void {}

    // 854 obf: bootstrap.mc._mhm
    static getCanvasWidth(): number {
        return (field_7060 as typeof field_7060 & { width: number }).width;
    }

    // 854 obf: bootstrap.mc._mho
    static getCanvasHeight(): number {
        return (field_7060 as typeof field_7060 & { height: number }).height;
    }

    // 854 obf: bootstrap.mc._nuc
    static method_3796(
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
        DummyRT7Core.method_1268(field_7058);
        if (field_7058[0] !== -1) {
            const var1 = arg5 - arg3;
            const var2 = arg6 - arg4;
            const var3 = arg9 - arg7;
            const var4 = arg10 - arg8;
            if (arg3 < field_7058[0]) {
                arg7 += ((field_7058[0] - arg3) / var1) * var3;
                arg3 = field_7058[0];
            }
            if (arg4 < field_7058[1]) {
                arg10 -= ((field_7058[1] - arg4) / var2) * var4;
                arg4 = field_7058[1];
            }
            if (arg5 > field_7058[2]) {
                arg9 -= ((arg5 - field_7058[2]) / var1) * var3;
                arg5 = field_7058[2];
            }
            if (arg6 > field_7058[3]) {
                arg8 += ((arg6 - field_7058[3]) / var2) * var4;
                arg6 = field_7058[3];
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
        DummyRT7Core.#field_7061.save();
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
        DummyRT7Core.#field_7061.scale(var13, var15);
        DummyRT7Core.#field_7061.drawImage(arg0, var5, var6, var9, var10, var14, var16, var9 * var11, var10 * var12);
        DummyRT7Core.#field_7061.restore();
    }

    // 854 obf: bootstrap.mc.fillRect
    static fillRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): undefined {
        DummyRT7Core.method_1268(field_7058);
        if (field_7058[0] !== -1) {
            if (arg0 < field_7058[0]) {
                arg2 -= field_7058[0] - arg0;
                arg0 = field_7058[0];
            }
            if (arg1 < field_7058[1]) {
                arg3 -= field_7058[1] - arg1;
                arg1 = field_7058[1];
            }
            if (arg0 + arg2 > field_7058[2]) {
                arg2 = field_7058[2] - arg0;
            }
            if (arg1 + arg3 > field_7058[3]) {
                arg3 = field_7058[3] - arg1;
            }
        }
        if (arg2 <= 0 || arg3 <= 0) {
            return;
        }
        DummyRT7Core.#field_7061.save();
        DummyRT7Core.#field_7061.fillStyle =
            'rgba( ' + ((arg4 >> 24) & 255) + ', ' + ((arg4 >> 16) & 255) + ', ' + ((arg4 >> 8) & 255) + ', ' + (arg4 & 255) / 255 + ' )';
        DummyRT7Core.#field_7061.fillRect(arg0, arg1, arg2, arg3);
        DummyRT7Core.#field_7061.restore();
    }

    // 854 obf: bootstrap.mc._nuf
    static method_306(arg0: number, arg1: number, arg2: ArrayBuffer | ArrayLike<number> | number): HTMLCanvasElement {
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

    // 854 obf: bootstrap.mc._mif
    static method_432(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5412(arg0, arg1, arg2, arg3, true);
    }

    // 854 obf: bootstrap.mc._mig
    static method_1296(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5412(arg0, arg1, arg2, arg3, false);
    }

    // 854 obf: bootstrap.mc._mih
    static method_1268(arg0: Float32Array): void {
        arg0[0] = DummyRT7Core.field_1362;
        arg0[1] = DummyRT7Core.field_1363;
        arg0[2] = DummyRT7Core.field_1364;
        arg0[3] = DummyRT7Core.field_1365;
    }

    // 854 obf: bootstrap.mc.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return DummyRT7Core.field_1366 / DummyRT7Core.field_1367;
    }

    // 854 obf: bootstrap.mc._mij
    static method_430(): void {
        DummyRT7Core.#field_7063.push([DummyRT7Core.field_1362, DummyRT7Core.field_1363, DummyRT7Core.field_1366, DummyRT7Core.field_1367]);
    }

    // 854 obf: bootstrap.mc._mik
    static method_431(): void {
        const var1 = DummyRT7Core.#field_7063.pop();
        DummyRT7Core.#method_5412(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 854 obf: bootstrap.mc._mhq
    static method_1291(): void {
        DummyRT7Core.method_430();
    }

    // 854 obf: bootstrap.mc._mhs
    static method_1293(): void {
        DummyRT7Core.method_431();
    }

    // 854 obf: bootstrap.mc._hos
    static method_1267(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (DummyRT7Core.field_1362 === -1) {
            return true;
        }
        if (arg0 > DummyRT7Core.field_1364 || arg2 < DummyRT7Core.field_1362 || arg1 > DummyRT7Core.field_1365 || arg3 < DummyRT7Core.field_1363) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.mc._mkw
    static method_1317(arg0: unknown): void {
        DummyRT7Core.#field_7064.push(arg0);
    }

    // 854 obf: bootstrap.mc._mky
    static method_1318(): void {
        DummyRT7Core.#field_7064.length = 0;
    }

    // 854 obf: bootstrap.mc._mkz
    static method_1319(): unknown[] {
        return DummyRT7Core.#field_7064;
    }

    // 854 obf: bootstrap.mc._mfl
    static method_1278(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mfm
    static method_321(): undefined {
        return undefined;
    }

    // 854 obf: bootstrap.mc._mfn
    static method_1279(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mfo
    static method_305(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mfp
    static method_1237(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mfq
    static method_624(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mfs
    static method_308(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mft
    static method_310(): void {
        throw new Error('1578 ');
    }

    // 854 obf: bootstrap.mc._mfu
    static method_1280(): void {
        throw new Error('1579 ');
    }

    // 854 obf: bootstrap.mc._mfw
    static method_311(): void {
        throw new Error('1580 ');
    }

    // 854 obf: bootstrap.mc._mfx
    static method_1281(): void {
        throw new Error('1581 ');
    }

    // 854 obf: bootstrap.mc._mfy
    static method_307(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mga
    static method_1282(): void {}

    // 854 obf: bootstrap.mc._mgc
    static method_309(): undefined {
        return undefined;
    }

    // 854 obf: bootstrap.mc._mge
    static method_1283(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mgf
    static method_1284(): void {
        throw new Error('1582 ');
    }

    // 854 obf: bootstrap.mc._mgg
    static method_1285(): void {
        throw new Error('1583 ');
    }

    // 854 obf: bootstrap.mc._mhk
    static method_1290(): void {}

    // 854 obf: bootstrap.mc._mgi
    static method_1286(): number {
        return 0;
    }

    // 854 obf: bootstrap.mc._mgy
    static method_1287(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc.setWireframe
    static setWireframe(): void {
        throw new Error('1584 ');
    }

    // 854 obf: bootstrap.mc._mhu
    static method_889(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mhv
    static setBlendState(): void {
        throw new Error('1585 ');
    }

    // 854 obf: bootstrap.mc._mip
    static method_325(): void {}

    // 854 obf: bootstrap.mc._miq
    static method_324(): void {}

    // 854 obf: bootstrap.mc._mir
    static method_1297(): void {
        throw new Error('1586 ');
    }

    // 854 obf: bootstrap.mc._miv
    static method_607(): void {
        throw new Error('1587 ');
    }

    // 854 obf: bootstrap.mc._mit
    static method_1298(): void {
        throw new Error('1588 ');
    }

    // 854 obf: bootstrap.mc._mix
    static method_606(): void {
        throw new Error('1589 ');
    }

    // 854 obf: bootstrap.mc._miz
    static method_890(): boolean {
        return false;
    }

    // 854 obf: bootstrap.mc._mja
    static method_891(): void {
        throw new Error('1590 ');
    }

    // 854 obf: bootstrap.mc.enableScissorTest
    static enableScissorTest(): void {}

    // 854 obf: bootstrap.mc._mil
    static method_433(): void {}

    // 854 obf: bootstrap.mc._mhx
    static method_323(): void {}

    // 854 obf: bootstrap.mc._mhz
    static method_1292(): void {
        throw new Error('1591 ');
    }

    // 854 obf: bootstrap.mc._mib
    static method_1294(): void {
        throw new Error('1592 ');
    }

    // 854 obf: bootstrap.mc._mic
    static method_1295(): void {
        throw new Error('1593 ');
    }

    // 854 obf: bootstrap.mc._mid
    static method_730(): void {
        throw new Error('1594 ');
    }

    // 854 obf: bootstrap.mc._mjh
    static method_320(): void {
        throw new Error('1595 ');
    }

    // 854 obf: bootstrap.mc._gbw
    static method_1299(): void {
        throw new Error('1596 ');
    }

    // 854 obf: bootstrap.mc._mjj
    static method_429(): void {
        throw new Error('1597 ');
    }

    // 854 obf: bootstrap.mc._mjl
    static bindOnscreenFramebuffer(): void {
        throw new Error('1598 ');
    }

    // 854 obf: bootstrap.mc.bindTexture
    static bindTexture(): void {
        throw new Error('1599 ');
    }

    // 854 obf: bootstrap.mc._mjn
    static method_326(): void {
        throw new Error('1600 ');
    }

    // 854 obf: bootstrap.mc._mjo
    static method_915(): void {
        throw new Error('1601 ');
    }

    // 854 obf: bootstrap.mc._mjq
    static method_1301(): void {
        throw new Error('1602 ');
    }

    // 854 obf: bootstrap.mc._mjs
    static method_261(): void {
        throw new Error('1603 ');
    }

    // 854 obf: bootstrap.mc._mju
    static method_1302(): void {
        throw new Error('1604 ');
    }

    // 854 obf: bootstrap.mc._mjv
    static method_1300(): void {
        throw new Error('1605 ');
    }

    // 854 obf: bootstrap.mc._mjw
    static method_1303(): void {
        throw new Error('1606 ');
    }

    // 854 obf: bootstrap.mc._mjx
    static method_731(): void {
        throw new Error('1607 ');
    }

    // 854 obf: bootstrap.mc._mjz
    static method_1304(): void {
        throw new Error('1608 ');
    }

    // 854 obf: bootstrap.mc._mka
    static method_1269(): void {
        throw new Error('1609 ');
    }

    // 854 obf: bootstrap.mc._mkb
    static method_1305(): void {
        throw new Error('1610 ');
    }

    // 854 obf: bootstrap.mc._mkd
    static method_732(): void {
        throw new Error('1611 ');
    }

    // 854 obf: bootstrap.mc._mke
    static method_1306(): void {
        throw new Error('1612 ');
    }

    // 854 obf: bootstrap.mc._mkg
    static method_1307(): void {
        throw new Error('1613 ');
    }

    // 854 obf: bootstrap.mc._mkh
    static method_851(): void {
        throw new Error('1614 ');
    }

    // 854 obf: bootstrap.mc._mki
    static method_1308(): void {
        throw new Error('1615 ');
    }

    // 854 obf: bootstrap.mc._mkj
    static method_1309(): void {
        throw new Error('1616 ');
    }

    // 854 obf: bootstrap.mc._mkl
    static method_1310(): void {
        throw new Error('1617 ');
    }

    // 854 obf: bootstrap.mc._mkn
    static method_1311(): void {
        throw new Error('1618 ');
    }

    // 854 obf: bootstrap.mc._mko
    static method_1312(): void {
        throw new Error('1619 ');
    }

    // 854 obf: bootstrap.mc._mkp
    static method_1313(): void {
        throw new Error('1620 ');
    }

    // 854 obf: bootstrap.mc._mkr
    static method_1314(): void {
        throw new Error('1621 ');
    }

    // 854 obf: bootstrap.mc._jqo
    static method_872(): void {
        throw new Error('1622 ');
    }

    // 854 obf: bootstrap.mc._mao
    static method_843(): void {
        throw new Error('1623 ');
    }

    // 854 obf: bootstrap.mc._mks
    static method_282(): void {
        throw new Error('1624 ');
    }

    // 854 obf: bootstrap.mc._mkt
    static method_281(): void {
        throw new Error('1625 ');
    }

    // 854 obf: bootstrap.mc._mku
    static method_1315(): void {
        throw new Error('1626 ');
    }

    // 854 obf: bootstrap.mc._mkv
    static method_1316(): void {
        throw new Error('1627 ');
    }

    // 854 obf: bootstrap.mc._mhi
    static field_1369: class_68;
}
