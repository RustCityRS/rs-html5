import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { class_130 } from '../../unidentified/class_130';
import { DummyGUIManager } from './gui/DummyGUIManager';
import { TextureManager } from './materials/textures/TextureManager';

// 783 obf: bootstrap.byx.e
const field_6602 = new Float32Array(4);
// 783 obf: bootstrap.byx.h
let field_6603: {
    // 783 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 783 obf: bootstrap.offsetHeight
    offsetHeight: number;
};
// 783 obf: bootstrap.byx.f
let field_6604:
    | {
          // 783 obf: bootstrap.width
          width: number;
          // 783 obf: bootstrap.height
          height: number;

          // 783 obf: bootstrap.getContext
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
// Candidate method: _rq = mainLogic

// 783 obf: bootstrap.byx.c
// 783 obf: bootstrap.byx
export class DummyRT7Core {
    // 783 obf: bootstrap.byx.a
    static #field_6605: {
        // 783 obf: bootstrap.save
        save: () => void;

        // 783 obf: bootstrap.scale
        scale: (arg0: number, arg1: number) => void;

        // 783 obf: bootstrap.drawImage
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

        // 783 obf: bootstrap.restore
        restore: () => void;
        // 783 obf: bootstrap.fillStyle
        fillStyle: string;

        // 783 obf: bootstrap.fillRect
        fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };

    // 783 obf: bootstrap.byx.i
    static readonly #field_6606 = false;

    // 783 obf: bootstrap.byx.d
    static readonly #field_6607 = new Array<number[]>();

    // 783 obf: bootstrap.byx.b
    static #method_5125(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        if (arg4 || arg0 !== DummyRT7Core.field_1577 || arg1 !== DummyRT7Core.field_1578 || arg2 !== DummyRT7Core.field_1581 || arg3 !== DummyRT7Core.field_1582) {
            if (arg4 || DummyRT7Core.field_1577 === -1) {
                DummyRT7Core.field_1577 = arg0;
                DummyRT7Core.field_1578 = arg1;
                DummyRT7Core.field_1579 = arg0 + arg2;
                DummyRT7Core.field_1580 = arg1 + arg3;
            } else {
                DummyRT7Core.field_1577 = Math.max(DummyRT7Core.field_1577, arg0);
                DummyRT7Core.field_1578 = Math.max(DummyRT7Core.field_1578, arg1);
                DummyRT7Core.field_1579 = Math.min(DummyRT7Core.field_1579, arg0 + arg2);
                DummyRT7Core.field_1580 = Math.min(DummyRT7Core.field_1580, arg1 + arg3);
            }
            DummyRT7Core.field_1581 = DummyRT7Core.field_1579 - DummyRT7Core.field_1577;
            DummyRT7Core.field_1582 = DummyRT7Core.field_1580 - DummyRT7Core.field_1578;
        }
    }

    // 783 obf: bootstrap.byx.g
    static readonly #field_6608 = new Array<unknown>(0);

    private constructor() {}

    // 783 obf: bootstrap.byx._lrf
    static field_1577: number = -1;

    // 783 obf: bootstrap.byx._lrh
    static field_1578: number = -1;

    // 783 obf: bootstrap.byx._lrj
    static field_1579: number = -1;

    // 783 obf: bootstrap.byx._lrk
    static field_1580: number = -1;

    // 783 obf: bootstrap.byx._lrl
    static field_1581: number = -1;

    // 783 obf: bootstrap.byx._lrm
    static field_1582: number = -1;

    // 783 obf: bootstrap.byx._bg
    static method_1(arg0: {
        // 783 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 783 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_6603 = document.getElementById(arg0.canvasContainerElementID as string)!;
        field_6604 = document.getElementById(arg0.canvasElementID as string);
        (field_6604 as typeof field_6604 & { width: number }).width = field_6603.offsetWidth;
        (field_6604 as typeof field_6604 & { height: number }).height = field_6603.offsetHeight;
        DummyRT7Core.#field_6605 = (
            field_6604 as typeof field_6604 & {
                getContext: (arg0: string) => {
                    // 783 obf: bootstrap.save
                    save: () => void;

                    // 783 obf: bootstrap.scale
                    scale: (arg0: number, arg1: number) => void;

                    // 783 obf: bootstrap.drawImage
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

                    // 783 obf: bootstrap.restore
                    restore: () => void;
                    // 783 obf: bootstrap.fillStyle
                    fillStyle: string;

                    // 783 obf: bootstrap.fillRect
                    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                };
            }
        ).getContext('2d');
        (
            TextureManager.method_1 as ((arg0: { field_159: typeof DummyRT7Core; js5ResourceProvider: unknown }) => void) &
                typeof TextureManager.method_1
        )({
            field_159: DummyRT7Core,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        (DummyGUIManager.method_1 as ((arg0: unknown) => void) & typeof DummyGUIManager.method_1)({
            field_159: DummyRT7Core,
            field_938: TextureManager
        });
        DummyRT7Core.field_215 = DummyGUIManager;
    }

    // 783 obf: bootstrap.byx._jkx
    static method_329(): void {}

    // 783 obf: bootstrap.byx._rq
    static method_698(): void {
        if ((field_6604 as typeof field_6604 & { width: number }).width !== field_6603.offsetWidth) {
            (field_6604 as typeof field_6604 & { width: number }).width = field_6603.offsetWidth;
        }
        if ((field_6604 as typeof field_6604 & { height: number }).height !== field_6603.offsetHeight) {
            (field_6604 as typeof field_6604 & { height: number }).height = field_6603.offsetHeight;
        }
    }

    // 783 obf: bootstrap.byx._io
    static mainDraw(): void {
        TextureManager.mainDraw();
    }

    // 783 obf: bootstrap.byx._lsa
    static method_1552(): void {}

    // 783 obf: bootstrap.byx._lsd
    static getCanvasWidth(): number {
        return (field_6604 as typeof field_6604 & { width: number }).width;
    }

    // 783 obf: bootstrap.byx._lse
    static getCanvasHeight(): number {
        return (field_6604 as typeof field_6604 & { height: number }).height;
    }

    // 783 obf: bootstrap.byx._mzz
    static method_2703(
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
        DummyRT7Core.method_1531(field_6602);
        if (field_6602[0] !== -1) {
            const var1 = arg5 - arg3;
            const var2 = arg6 - arg4;
            const var3 = arg9 - arg7;
            const var4 = arg10 - arg8;
            if (arg3 < field_6602[0]) {
                arg7 += ((field_6602[0] - arg3) / var1) * var3;
                arg3 = field_6602[0];
            }
            if (arg4 < field_6602[1]) {
                arg10 -= ((field_6602[1] - arg4) / var2) * var4;
                arg4 = field_6602[1];
            }
            if (arg5 > field_6602[2]) {
                arg9 -= ((arg5 - field_6602[2]) / var1) * var3;
                arg5 = field_6602[2];
            }
            if (arg6 > field_6602[3]) {
                arg8 += ((arg6 - field_6602[3]) / var2) * var4;
                arg6 = field_6602[3];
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
        DummyRT7Core.#field_6605.save();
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
        DummyRT7Core.#field_6605.scale(var13, var15);
        DummyRT7Core.#field_6605.drawImage(arg0, var5, var6, var9, var10, var14, var16, var9 * var11, var10 * var12);
        DummyRT7Core.#field_6605.restore();
    }

    // 783 obf: bootstrap.byx.fillRect
    static fillRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): undefined {
        DummyRT7Core.method_1531(field_6602);
        if (field_6602[0] !== -1) {
            if (arg0 < field_6602[0]) {
                arg2 -= field_6602[0] - arg0;
                arg0 = field_6602[0];
            }
            if (arg1 < field_6602[1]) {
                arg3 -= field_6602[1] - arg1;
                arg1 = field_6602[1];
            }
            if (arg0 + arg2 > field_6602[2]) {
                arg2 = field_6602[2] - arg0;
            }
            if (arg1 + arg3 > field_6602[3]) {
                arg3 = field_6602[3] - arg1;
            }
        }
        if (arg2 <= 0 || arg3 <= 0) {
            return;
        }
        DummyRT7Core.#field_6605.save();
        DummyRT7Core.#field_6605.fillStyle =
            'rgba( ' + ((arg4 >> 24) & 255) + ', ' + ((arg4 >> 16) & 255) + ', ' + ((arg4 >> 8) & 255) + ', ' + (arg4 & 255) / 255 + ' )';
        DummyRT7Core.#field_6605.fillRect(arg0, arg1, arg2, arg3);
        DummyRT7Core.#field_6605.restore();
    }

    // 783 obf: bootstrap.byx._nac
    static method_174(arg0: number, arg1: number, arg2: ArrayBuffer | ArrayLike<number> | number): HTMLCanvasElement {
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

    // 783 obf: bootstrap.byx._lsu
    static method_808(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5125(arg0, arg1, arg2, arg3, true);
    }

    // 783 obf: bootstrap.byx._lsw
    static method_1557(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5125(arg0, arg1, arg2, arg3, false);
    }

    // 783 obf: bootstrap.byx._lsy
    static method_1531(arg0: Float32Array): void {
        arg0[0] = DummyRT7Core.field_1577;
        arg0[1] = DummyRT7Core.field_1578;
        arg0[2] = DummyRT7Core.field_1579;
        arg0[3] = DummyRT7Core.field_1580;
    }

    // 783 obf: bootstrap.byx.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return DummyRT7Core.field_1581 / DummyRT7Core.field_1582;
    }

    // 783 obf: bootstrap.byx._lta
    static method_806(): void {
        DummyRT7Core.#field_6607.push([DummyRT7Core.field_1577, DummyRT7Core.field_1578, DummyRT7Core.field_1581, DummyRT7Core.field_1582]);
    }

    // 783 obf: bootstrap.byx._ltb
    static method_807(): void {
        const var1 = DummyRT7Core.#field_6607.pop();
        DummyRT7Core.#method_5125(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 783 obf: bootstrap.byx._lsg
    static method_1147(): void {
        DummyRT7Core.method_806();
    }

    // 783 obf: bootstrap.byx._lsi
    static method_1148(): void {
        DummyRT7Core.method_807();
    }

    // 783 obf: bootstrap.byx._hih
    static method_191(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (DummyRT7Core.field_1577 === -1) {
            return true;
        }
        if (arg0 > DummyRT7Core.field_1579 || arg2 < DummyRT7Core.field_1577 || arg1 > DummyRT7Core.field_1580 || arg3 < DummyRT7Core.field_1578) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.byx._lvm
    static method_1578(arg0: unknown): void {
        DummyRT7Core.#field_6608.push(arg0);
    }

    // 783 obf: bootstrap.byx._lvn
    static method_1579(): void {
        DummyRT7Core.#field_6608.length = 0;
    }

    // 783 obf: bootstrap.byx._lvp
    static method_1580(): unknown[] {
        return DummyRT7Core.#field_6608;
    }

    // 783 obf: bootstrap.byx._lpw
    static method_1542(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lqb
    static method_925(): undefined {
        return undefined;
    }

    // 783 obf: bootstrap.byx._lqc
    static method_1543(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lqd
    static method_173(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lqf
    static method_1318(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lqh
    static method_956(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lqi
    static method_176(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lqk
    static method_178(): void {
        throw new Error('1461 ');
    }

    // 783 obf: bootstrap.byx._lqm
    static method_1544(): void {
        throw new Error('1462 ');
    }

    // 783 obf: bootstrap.byx._lqo
    static method_179(): void {
        throw new Error('1463 ');
    }

    // 783 obf: bootstrap.byx._lqp
    static method_1545(): void {
        throw new Error('1464 ');
    }

    // 783 obf: bootstrap.byx._lqq
    static method_175(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lqs
    static method_1546(): void {}

    // 783 obf: bootstrap.byx._lqt
    static method_177(): undefined {
        return undefined;
    }

    // 783 obf: bootstrap.byx._lqv
    static method_1547(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lqx
    static method_1548(): void {
        throw new Error('1465 ');
    }

    // 783 obf: bootstrap.byx._lqy
    static method_1549(): void {
        throw new Error('1466 ');
    }

    // 783 obf: bootstrap.byx._lsb
    static method_1553(): void {}

    // 783 obf: bootstrap.byx._lra
    static method_1317(): number {
        return 0;
    }

    // 783 obf: bootstrap.byx._lrr
    static method_1550(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx.setWireframe
    static setWireframe(): void {
        throw new Error('1467 ');
    }

    // 783 obf: bootstrap.byx._lsj
    static method_1225(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._lsk
    static setBlendState(): void {
        throw new Error('1468 ');
    }

    // 783 obf: bootstrap.byx._ltd
    static method_712(): void {}

    // 783 obf: bootstrap.byx._ltf
    static method_711(): void {}

    // 783 obf: bootstrap.byx._lth
    static method_1558(): void {
        throw new Error('1469 ');
    }

    // 783 obf: bootstrap.byx._ltk
    static method_1005(): void {
        throw new Error('1470 ');
    }

    // 783 obf: bootstrap.byx._lti
    static method_1559(): void {
        throw new Error('1471 ');
    }

    // 783 obf: bootstrap.byx._ltm
    static method_1004(): void {
        throw new Error('1472 ');
    }

    // 783 obf: bootstrap.byx._lto
    static method_1226(): boolean {
        return false;
    }

    // 783 obf: bootstrap.byx._ltq
    static method_1227(): void {
        throw new Error('1473 ');
    }

    // 783 obf: bootstrap.byx.enableScissorTest
    static enableScissorTest(): void {}

    // 783 obf: bootstrap.byx._ltc
    static method_809(): void {}

    // 783 obf: bootstrap.byx._lsm
    static method_710(): void {}

    // 783 obf: bootstrap.byx._lso
    static method_1554(): void {
        throw new Error('1474 ');
    }

    // 783 obf: bootstrap.byx._lsq
    static method_1555(): void {
        throw new Error('1475 ');
    }

    // 783 obf: bootstrap.byx._lsr
    static method_1556(): void {
        throw new Error('1476 ');
    }

    // 783 obf: bootstrap.byx._lss
    static method_1095(): void {
        throw new Error('1477 ');
    }

    // 783 obf: bootstrap.byx._ltw
    static method_709(): void {
        throw new Error('1478 ');
    }

    // 783 obf: bootstrap.byx._fxp
    static method_1560(): void {
        throw new Error('1479 ');
    }

    // 783 obf: bootstrap.byx._ltx
    static method_805(): void {
        throw new Error('1480 ');
    }

    // 783 obf: bootstrap.byx._lty
    static bindOnscreenFramebuffer(): void {
        throw new Error('1481 ');
    }

    // 783 obf: bootstrap.byx.bindTexture
    static bindTexture(): void {
        throw new Error('1482 ');
    }

    // 783 obf: bootstrap.byx._lua
    static method_713(): void {
        throw new Error('1483 ');
    }

    // 783 obf: bootstrap.byx._luc
    static method_1295(): void {
        throw new Error('1484 ');
    }

    // 783 obf: bootstrap.byx._lue
    static method_1562(): void {
        throw new Error('1485 ');
    }

    // 783 obf: bootstrap.byx._lug
    static method_645(): void {
        throw new Error('1486 ');
    }

    // 783 obf: bootstrap.byx._lui
    static method_1563(): void {
        throw new Error('1487 ');
    }

    // 783 obf: bootstrap.byx._luj
    static method_1561(): void {
        throw new Error('1488 ');
    }

    // 783 obf: bootstrap.byx._lul
    static method_1564(): void {
        throw new Error('1489 ');
    }

    // 783 obf: bootstrap.byx._lum
    static method_1096(): void {
        throw new Error('1490 ');
    }

    // 783 obf: bootstrap.byx._lun
    static method_1565(): void {
        throw new Error('1491 ');
    }

    // 783 obf: bootstrap.byx._luo
    static method_1532(): void {
        throw new Error('1492 ');
    }

    // 783 obf: bootstrap.byx._lup
    static method_1566(): void {
        throw new Error('1493 ');
    }

    // 783 obf: bootstrap.byx._luq
    static method_1097(): void {
        throw new Error('1494 ');
    }

    // 783 obf: bootstrap.byx._lur
    static method_1567(): void {
        throw new Error('1495 ');
    }

    // 783 obf: bootstrap.byx._lut
    static method_1568(): void {
        throw new Error('1496 ');
    }

    // 783 obf: bootstrap.byx._luu
    static method_1273(): void {
        throw new Error('1497 ');
    }

    // 783 obf: bootstrap.byx._luv
    static method_1569(): void {
        throw new Error('1498 ');
    }

    // 783 obf: bootstrap.byx._lux
    static method_1570(): void {
        throw new Error('1499 ');
    }

    // 783 obf: bootstrap.byx._luz
    static method_1571(): void {
        throw new Error('1500 ');
    }

    // 783 obf: bootstrap.byx._lvb
    static method_1572(): void {
        throw new Error('1501 ');
    }

    // 783 obf: bootstrap.byx._lvc
    static method_1573(): void {
        throw new Error('1502 ');
    }

    // 783 obf: bootstrap.byx._lve
    static method_1574(): void {
        throw new Error('1503 ');
    }

    // 783 obf: bootstrap.byx._lvf
    static method_1575(): void {
        throw new Error('1504 ');
    }

    // 783 obf: bootstrap.byx._jgc
    static method_1136(): void {
        throw new Error('1505 ');
    }

    // 783 obf: bootstrap.byx._llm
    static method_1265(): void {
        throw new Error('1506 ');
    }

    // 783 obf: bootstrap.byx._lvg
    static method_689(): void {
        throw new Error('1507 ');
    }

    // 783 obf: bootstrap.byx._lvi
    static method_688(): void {
        throw new Error('1508 ');
    }

    // 783 obf: bootstrap.byx._lvk
    static method_1576(): void {
        throw new Error('1509 ');
    }

    // 783 obf: bootstrap.byx._lvl
    static method_1577(): void {
        throw new Error('1510 ');
    }

    // 783 obf: bootstrap.byx._lry
    static field_215: class_130;
}
