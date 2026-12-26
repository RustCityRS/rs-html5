import type { class_3 } from '../../unidentified/class_3';
import { DummyGUIManager } from './gui/DummyGUIManager';
import { TextureManager } from './materials/textures/TextureManager';

// 831 obf: bootstrap.bnx.g
const field_6903 = new Float32Array(4);
// 831 obf: bootstrap.bnx.i
let field_6904: {
    // 831 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 831 obf: bootstrap.offsetHeight
    offsetHeight: number;
};
// 831 obf: bootstrap.bnx.d
let field_6905:
    | {
          // 831 obf: bootstrap.width
          width: number;
          // 831 obf: bootstrap.height
          height: number;

          // 831 obf: bootstrap.getContext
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
// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.bnx.c
// 831 obf: bootstrap.bnx
export class DummyRT7Core {
    // 831 obf: bootstrap.bnx.a
    static #field_6906: {
        // 831 obf: bootstrap.save
        save: () => void;

        // 831 obf: bootstrap.scale
        scale: (arg0: number, arg1: number) => void;

        // 831 obf: bootstrap.drawImage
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

        // 831 obf: bootstrap.restore
        restore: () => void;
        // 831 obf: bootstrap.fillStyle
        fillStyle: string;

        // 831 obf: bootstrap.fillRect
        fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };

    // 831 obf: bootstrap.bnx.j
    static readonly #field_6907 = false;

    // 831 obf: bootstrap.bnx.e
    static readonly #field_6908 = new Array<number[]>();

    // 831 obf: bootstrap.bnx.b
    static #method_5214(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        if (arg4 || arg0 !== DummyRT7Core.field_1536 || arg1 !== DummyRT7Core.field_1537 || arg2 !== DummyRT7Core.field_1540 || arg3 !== DummyRT7Core.field_1541) {
            if (arg4 || DummyRT7Core.field_1536 === -1) {
                DummyRT7Core.field_1536 = arg0;
                DummyRT7Core.field_1537 = arg1;
                DummyRT7Core.field_1538 = arg0 + arg2;
                DummyRT7Core.field_1539 = arg1 + arg3;
            } else {
                DummyRT7Core.field_1536 = Math.max(DummyRT7Core.field_1536, arg0);
                DummyRT7Core.field_1537 = Math.max(DummyRT7Core.field_1537, arg1);
                DummyRT7Core.field_1538 = Math.min(DummyRT7Core.field_1538, arg0 + arg2);
                DummyRT7Core.field_1539 = Math.min(DummyRT7Core.field_1539, arg1 + arg3);
            }
            DummyRT7Core.field_1540 = DummyRT7Core.field_1538 - DummyRT7Core.field_1536;
            DummyRT7Core.field_1541 = DummyRT7Core.field_1539 - DummyRT7Core.field_1537;
        }
    }

    // 831 obf: bootstrap.bnx.h
    static readonly #field_6909 = new Array<unknown>(0);

    private constructor() {}

    // 831 obf: bootstrap.bnx._mhu
    static field_1536: number = -1;

    // 831 obf: bootstrap.bnx._mhv
    static field_1537: number = -1;

    // 831 obf: bootstrap.bnx._mhx
    static field_1538: number = -1;

    // 831 obf: bootstrap.bnx._mhz
    static field_1539: number = -1;

    // 831 obf: bootstrap.bnx._mib
    static field_1540: number = -1;

    // 831 obf: bootstrap.bnx._mic
    static field_1541: number = -1;

    // 831 obf: bootstrap.bnx._bg
    static method_21(arg0: {
        // 831 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 831 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: unknown;
    }): void {
        field_6904 = document.getElementById(arg0.canvasContainerElementID as string)!;
        field_6905 = document.getElementById(arg0.canvasElementID as string);
        (field_6905 as typeof field_6905 & { width: number }).width = field_6904.offsetWidth;
        (field_6905 as typeof field_6905 & { height: number }).height = field_6904.offsetHeight;
        DummyRT7Core.#field_6906 = (
            field_6905 as typeof field_6905 & {
                getContext: (arg0: string) => {
                    // 831 obf: bootstrap.save
                    save: () => void;

                    // 831 obf: bootstrap.scale
                    scale: (arg0: number, arg1: number) => void;

                    // 831 obf: bootstrap.drawImage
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

                    // 831 obf: bootstrap.restore
                    restore: () => void;
                    // 831 obf: bootstrap.fillStyle
                    fillStyle: string;

                    // 831 obf: bootstrap.fillRect
                    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                };
            }
        ).getContext('2d');
        (
            TextureManager.method_21 as ((arg0: { field_936: typeof DummyRT7Core; js5ResourceProvider: unknown }) => void) &
                typeof TextureManager.method_21
        )({
            field_936: DummyRT7Core,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        (DummyGUIManager.method_21 as ((arg0: unknown) => void) & typeof DummyGUIManager.method_21)({
            field_936: DummyRT7Core,
            field_1252: TextureManager
        });
        DummyRT7Core.field_1543 = DummyGUIManager;
    }

    // 831 obf: bootstrap.bnx._jxq
    static resetPool(): void {}

    // 831 obf: bootstrap.bnx._sg
    static method_434(): void {
        if ((field_6905 as typeof field_6905 & { width: number }).width !== field_6904.offsetWidth) {
            (field_6905 as typeof field_6905 & { width: number }).width = field_6904.offsetWidth;
        }
        if ((field_6905 as typeof field_6905 & { height: number }).height !== field_6904.offsetHeight) {
            (field_6905 as typeof field_6905 & { height: number }).height = field_6904.offsetHeight;
        }
    }

    // 831 obf: bootstrap.bnx._iv
    static mainDraw(): void {
        TextureManager.mainDraw();
    }

    // 831 obf: bootstrap.bnx._miu
    static method_1110(): void {}

    // 831 obf: bootstrap.bnx._miy
    static getCanvasWidth(): number {
        return (field_6905 as typeof field_6905 & { width: number }).width;
    }

    // 831 obf: bootstrap.bnx._mja
    static getCanvasHeight(): number {
        return (field_6905 as typeof field_6905 & { height: number }).height;
    }

    // 831 obf: bootstrap.bnx._nva
    static method_3865(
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
        DummyRT7Core.method_1081(field_6903);
        if (field_6903[0] !== -1) {
            const var1 = arg5 - arg3;
            const var2 = arg6 - arg4;
            const var3 = arg9 - arg7;
            const var4 = arg10 - arg8;
            if (arg3 < field_6903[0]) {
                arg7 += ((field_6903[0] - arg3) / var1) * var3;
                arg3 = field_6903[0];
            }
            if (arg4 < field_6903[1]) {
                arg10 -= ((field_6903[1] - arg4) / var2) * var4;
                arg4 = field_6903[1];
            }
            if (arg5 > field_6903[2]) {
                arg9 -= ((arg5 - field_6903[2]) / var1) * var3;
                arg5 = field_6903[2];
            }
            if (arg6 > field_6903[3]) {
                arg8 += ((arg6 - field_6903[3]) / var2) * var4;
                arg6 = field_6903[3];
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
        DummyRT7Core.#field_6906.save();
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
        DummyRT7Core.#field_6906.scale(var13, var15);
        DummyRT7Core.#field_6906.drawImage(arg0, var5, var6, var9, var10, var14, var16, var9 * var11, var10 * var12);
        DummyRT7Core.#field_6906.restore();
    }

    // 831 obf: bootstrap.bnx.fillRect
    static fillRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): undefined {
        DummyRT7Core.method_1081(field_6903);
        if (field_6903[0] !== -1) {
            if (arg0 < field_6903[0]) {
                arg2 -= field_6903[0] - arg0;
                arg0 = field_6903[0];
            }
            if (arg1 < field_6903[1]) {
                arg3 -= field_6903[1] - arg1;
                arg1 = field_6903[1];
            }
            if (arg0 + arg2 > field_6903[2]) {
                arg2 = field_6903[2] - arg0;
            }
            if (arg1 + arg3 > field_6903[3]) {
                arg3 = field_6903[3] - arg1;
            }
        }
        if (arg2 <= 0 || arg3 <= 0) {
            return;
        }
        DummyRT7Core.#field_6906.save();
        DummyRT7Core.#field_6906.fillStyle =
            'rgba( ' + ((arg4 >> 24) & 255) + ', ' + ((arg4 >> 16) & 255) + ', ' + ((arg4 >> 8) & 255) + ', ' + (arg4 & 255) / 255 + ' )';
        DummyRT7Core.#field_6906.fillRect(arg0, arg1, arg2, arg3);
        DummyRT7Core.#field_6906.restore();
    }

    // 831 obf: bootstrap.bnx._nve
    static method_436(arg0: number, arg1: number, arg2: ArrayBuffer | ArrayLike<number> | number): HTMLCanvasElement {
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

    // 831 obf: bootstrap.bnx._mjp
    static method_766(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5214(arg0, arg1, arg2, arg3, true);
    }

    // 831 obf: bootstrap.bnx._mjq
    static method_1117(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5214(arg0, arg1, arg2, arg3, false);
    }

    // 831 obf: bootstrap.bnx._mjr
    static method_1081(arg0: Float32Array): void {
        arg0[0] = DummyRT7Core.field_1536;
        arg0[1] = DummyRT7Core.field_1537;
        arg0[2] = DummyRT7Core.field_1538;
        arg0[3] = DummyRT7Core.field_1539;
    }

    // 831 obf: bootstrap.bnx.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return DummyRT7Core.field_1540 / DummyRT7Core.field_1541;
    }

    // 831 obf: bootstrap.bnx._mjs
    static method_764(): void {
        DummyRT7Core.#field_6908.push([DummyRT7Core.field_1536, DummyRT7Core.field_1537, DummyRT7Core.field_1540, DummyRT7Core.field_1541]);
    }

    // 831 obf: bootstrap.bnx._mju
    static method_765(): void {
        const var1 = DummyRT7Core.#field_6908.pop();
        DummyRT7Core.#method_5214(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 831 obf: bootstrap.bnx._mjb
    static method_1112(): void {
        DummyRT7Core.method_764();
    }

    // 831 obf: bootstrap.bnx._mjd
    static method_1114(): void {
        DummyRT7Core.method_765();
    }

    // 831 obf: bootstrap.bnx._hql
    static method_1080(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (DummyRT7Core.field_1536 === -1) {
            return true;
        }
        if (arg0 > DummyRT7Core.field_1538 || arg2 < DummyRT7Core.field_1536 || arg1 > DummyRT7Core.field_1539 || arg3 < DummyRT7Core.field_1537) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.bnx._mme
    static method_1138(arg0: unknown): void {
        DummyRT7Core.#field_6909.push(arg0);
    }

    // 831 obf: bootstrap.bnx._mmf
    static method_1139(): void {
        DummyRT7Core.#field_6909.length = 0;
    }

    // 831 obf: bootstrap.bnx._mmg
    static method_1140(): unknown[] {
        return DummyRT7Core.#field_6909;
    }

    // 831 obf: bootstrap.bnx._mgq
    static method_1099(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mgr
    static method_840(): undefined {
        return undefined;
    }

    // 831 obf: bootstrap.bnx._mgs
    static method_1100(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mgu
    static method_435(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mgv
    static method_1101(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mgw
    static method_521(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mgy
    static method_438(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mha
    static method_440(): void {
        throw new Error('573 ');
    }

    // 831 obf: bootstrap.bnx._mhc
    static method_1102(): void {
        throw new Error('574 ');
    }

    // 831 obf: bootstrap.bnx._mhd
    static method_441(): void {
        throw new Error('575 ');
    }

    // 831 obf: bootstrap.bnx._mhf
    static method_1103(): void {
        throw new Error('576 ');
    }

    // 831 obf: bootstrap.bnx._mhh
    static method_437(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mhi
    static method_1104(): void {}

    // 831 obf: bootstrap.bnx._mhj
    static method_439(): undefined {
        return undefined;
    }

    // 831 obf: bootstrap.bnx._mhk
    static method_1105(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mhm
    static method_1106(): void {
        throw new Error('577 ');
    }

    // 831 obf: bootstrap.bnx._mhn
    static method_1107(): void {
        throw new Error('578 ');
    }

    // 831 obf: bootstrap.bnx._miw
    static method_1111(): void {}

    // 831 obf: bootstrap.bnx._mhp
    static method_334(): number {
        return 0;
    }

    // 831 obf: bootstrap.bnx._mif
    static method_1108(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx.setWireframe
    static setWireframe(): void {
        throw new Error('579 ');
    }

    // 831 obf: bootstrap.bnx._mjf
    static method_845(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mjh
    static setBlendState(): void {
        throw new Error('580 ');
    }

    // 831 obf: bootstrap.bnx._mjx
    static method_479(): void {}

    // 831 obf: bootstrap.bnx._mjz
    static method_478(): void {}

    // 831 obf: bootstrap.bnx._mkb
    static method_1118(): void {
        throw new Error('581 ');
    }

    // 831 obf: bootstrap.bnx._mke
    static method_565(): void {
        throw new Error('582 ');
    }

    // 831 obf: bootstrap.bnx._mkd
    static method_1119(): void {
        throw new Error('583 ');
    }

    // 831 obf: bootstrap.bnx._mkf
    static method_564(): void {
        throw new Error('584 ');
    }

    // 831 obf: bootstrap.bnx._mkg
    static method_846(): boolean {
        return false;
    }

    // 831 obf: bootstrap.bnx._mki
    static method_847(): void {
        throw new Error('585 ');
    }

    // 831 obf: bootstrap.bnx.enableScissorTest
    static enableScissorTest(): void {}

    // 831 obf: bootstrap.bnx._mjv
    static method_519(): void {}

    // 831 obf: bootstrap.bnx._mji
    static method_452(): void {}

    // 831 obf: bootstrap.bnx._mjj
    static method_1113(): void {
        throw new Error('586 ');
    }

    // 831 obf: bootstrap.bnx._mjk
    static method_1115(): void {
        throw new Error('587 ');
    }

    // 831 obf: bootstrap.bnx._mjm
    static method_1116(): void {
        throw new Error('588 ');
    }

    // 831 obf: bootstrap.bnx._mjo
    static method_924(): void {
        throw new Error('589 ');
    }

    // 831 obf: bootstrap.bnx._mko
    static method_450(): void {
        throw new Error('590 ');
    }

    // 831 obf: bootstrap.bnx._gee
    static method_1120(): void {
        throw new Error('591 ');
    }

    // 831 obf: bootstrap.bnx._mkq
    static method_763(): void {
        throw new Error('592 ');
    }

    // 831 obf: bootstrap.bnx._mkr
    static bindOnscreenFramebuffer(): void {
        throw new Error('593 ');
    }

    // 831 obf: bootstrap.bnx.bindTexture
    static bindTexture(): void {
        throw new Error('594 ');
    }

    // 831 obf: bootstrap.bnx._mks
    static method_484(): void {
        throw new Error('595 ');
    }

    // 831 obf: bootstrap.bnx._mkt
    static method_1032(): void {
        throw new Error('596 ');
    }

    // 831 obf: bootstrap.bnx._mkv
    static method_1122(): void {
        throw new Error('597 ');
    }

    // 831 obf: bootstrap.bnx._mkw
    static method_397(): void {
        throw new Error('598 ');
    }

    // 831 obf: bootstrap.bnx._mky
    static method_1123(): void {
        throw new Error('599 ');
    }

    // 831 obf: bootstrap.bnx._mla
    static method_1121(): void {
        throw new Error('600 ');
    }

    // 831 obf: bootstrap.bnx._mlb
    static method_1124(): void {
        throw new Error('601 ');
    }

    // 831 obf: bootstrap.bnx._mld
    static method_841(): void {
        throw new Error('602 ');
    }

    // 831 obf: bootstrap.bnx._mle
    static method_1125(): void {
        throw new Error('603 ');
    }

    // 831 obf: bootstrap.bnx._mlf
    static method_1082(): void {
        throw new Error('604 ');
    }

    // 831 obf: bootstrap.bnx._mlh
    static method_1126(): void {
        throw new Error('605 ');
    }

    // 831 obf: bootstrap.bnx._mli
    static method_842(): void {
        throw new Error('606 ');
    }

    // 831 obf: bootstrap.bnx._mlj
    static method_1127(): void {
        throw new Error('607 ');
    }

    // 831 obf: bootstrap.bnx._mll
    static method_1128(): void {
        throw new Error('608 ');
    }

    // 831 obf: bootstrap.bnx._mlm
    static method_988(): void {
        throw new Error('609 ');
    }

    // 831 obf: bootstrap.bnx._mln
    static method_1129(): void {
        throw new Error('610 ');
    }

    // 831 obf: bootstrap.bnx._mlp
    static method_1130(): void {
        throw new Error('611 ');
    }

    // 831 obf: bootstrap.bnx._mlr
    static method_1131(): void {
        throw new Error('612 ');
    }

    // 831 obf: bootstrap.bnx._mls
    static method_1132(): void {
        throw new Error('613 ');
    }

    // 831 obf: bootstrap.bnx._mlu
    static method_1133(): void {
        throw new Error('614 ');
    }

    // 831 obf: bootstrap.bnx._mlw
    static method_1134(): void {
        throw new Error('615 ');
    }

    // 831 obf: bootstrap.bnx._mlx
    static method_1135(): void {
        throw new Error('616 ');
    }

    // 831 obf: bootstrap.bnx._jtb
    static method_331(): void {
        throw new Error('617 ');
    }

    // 831 obf: bootstrap.bnx._mbv
    static method_980(): void {
        throw new Error('618 ');
    }

    // 831 obf: bootstrap.bnx._mlz
    static method_425(): void {
        throw new Error('619 ');
    }

    // 831 obf: bootstrap.bnx._mma
    static method_424(): void {
        throw new Error('620 ');
    }

    // 831 obf: bootstrap.bnx._mmb
    static method_1136(): void {
        throw new Error('621 ');
    }

    // 831 obf: bootstrap.bnx._mmd
    static method_1137(): void {
        throw new Error('622 ');
    }

    // 831 obf: bootstrap.bnx._mit
    static field_1543: class_3;
}
