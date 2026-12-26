import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { class_104 } from '../../unidentified/class_104';
import { DummyGUIManager } from './gui/DummyGUIManager';
import { TextureManager } from './materials/textures/TextureManager';

// 780 obf: bootstrap.mj.e
const field_6547 = new Float32Array(4);
// 780 obf: bootstrap.mj.g
let field_6548: {
    // 780 obf: bootstrap.offsetWidth
    offsetWidth: number;
    // 780 obf: bootstrap.offsetHeight
    offsetHeight: number;
};
// 780 obf: bootstrap.mj.i
let field_6549:
    | {
          // 780 obf: bootstrap.width
          width: number;
          // 780 obf: bootstrap.height
          height: number;

          // 780 obf: bootstrap.getContext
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
// Candidate method: _rn = mainLogic

// 780 obf: bootstrap.mj.c
// 780 obf: bootstrap.mj
export class DummyRT7Core {
    // 780 obf: bootstrap.mj.a
    static #field_6550: {
        // 780 obf: bootstrap.save
        save: () => void;

        // 780 obf: bootstrap.scale
        scale: (arg0: number, arg1: number) => void;

        // 780 obf: bootstrap.drawImage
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

        // 780 obf: bootstrap.restore
        restore: () => void;
        // 780 obf: bootstrap.fillStyle
        fillStyle: string;

        // 780 obf: bootstrap.fillRect
        fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };

    // 780 obf: bootstrap.mj.h
    static readonly #field_6551 = false;

    // 780 obf: bootstrap.mj.d
    static readonly #field_6552 = new Array<number[]>();

    // 780 obf: bootstrap.mj.b
    static #method_5075(arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        if (arg4 || arg0 !== DummyRT7Core.field_1261 || arg1 !== DummyRT7Core.field_1262 || arg2 !== DummyRT7Core.field_1265 || arg3 !== DummyRT7Core.field_1266) {
            if (arg4 || DummyRT7Core.field_1261 === -1) {
                DummyRT7Core.field_1261 = arg0;
                DummyRT7Core.field_1262 = arg1;
                DummyRT7Core.field_1263 = arg0 + arg2;
                DummyRT7Core.field_1264 = arg1 + arg3;
            } else {
                DummyRT7Core.field_1261 = Math.max(DummyRT7Core.field_1261, arg0);
                DummyRT7Core.field_1262 = Math.max(DummyRT7Core.field_1262, arg1);
                DummyRT7Core.field_1263 = Math.min(DummyRT7Core.field_1263, arg0 + arg2);
                DummyRT7Core.field_1264 = Math.min(DummyRT7Core.field_1264, arg1 + arg3);
            }
            DummyRT7Core.field_1265 = DummyRT7Core.field_1263 - DummyRT7Core.field_1261;
            DummyRT7Core.field_1266 = DummyRT7Core.field_1264 - DummyRT7Core.field_1262;
        }
    }

    // 780 obf: bootstrap.mj.f
    static readonly #field_6553 = new Array<unknown>(0);

    private constructor() {}

    // 780 obf: bootstrap.mj._lrw
    static field_1261: number = -1;

    // 780 obf: bootstrap.mj._lry
    static field_1262: number = -1;

    // 780 obf: bootstrap.mj._lsa
    static field_1263: number = -1;

    // 780 obf: bootstrap.mj._lsb
    static field_1264: number = -1;

    // 780 obf: bootstrap.mj._lsc
    static field_1265: number = -1;

    // 780 obf: bootstrap.mj._lse
    static field_1266: number = -1;

    // 780 obf: bootstrap.mj._bi
    static method_7(arg0: {
        // 780 obf: bootstrap.canvasContainerElementID
        canvasContainerElementID: unknown;
        // 780 obf: bootstrap.canvasElementID
        canvasElementID: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_6548 = document.getElementById(arg0.canvasContainerElementID as string)!;
        field_6549 = document.getElementById(arg0.canvasElementID as string);
        (field_6549 as typeof field_6549 & { width: number }).width = field_6548.offsetWidth;
        (field_6549 as typeof field_6549 & { height: number }).height = field_6548.offsetHeight;
        DummyRT7Core.#field_6550 = (
            field_6549 as typeof field_6549 & {
                getContext: (arg0: string) => {
                    // 780 obf: bootstrap.save
                    save: () => void;

                    // 780 obf: bootstrap.scale
                    scale: (arg0: number, arg1: number) => void;

                    // 780 obf: bootstrap.drawImage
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

                    // 780 obf: bootstrap.restore
                    restore: () => void;
                    // 780 obf: bootstrap.fillStyle
                    fillStyle: string;

                    // 780 obf: bootstrap.fillRect
                    fillRect: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                };
            }
        ).getContext('2d');
        (
            TextureManager.method_7 as ((arg0: { field_266: typeof DummyRT7Core; js5ResourceProvider: unknown }) => void) &
                typeof TextureManager.method_7
        )({
            field_266: DummyRT7Core,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        (DummyGUIManager.method_7 as ((arg0: unknown) => void) & typeof DummyGUIManager.method_7)({
            field_266: DummyRT7Core,
            field_926: TextureManager
        });
        DummyRT7Core.field_927 = DummyGUIManager;
    }

    // 780 obf: bootstrap.mj._jkr
    static method_258(): void {}

    // 780 obf: bootstrap.mj._rn
    static method_567(): void {
        if ((field_6549 as typeof field_6549 & { width: number }).width !== field_6548.offsetWidth) {
            (field_6549 as typeof field_6549 & { width: number }).width = field_6548.offsetWidth;
        }
        if ((field_6549 as typeof field_6549 & { height: number }).height !== field_6548.offsetHeight) {
            (field_6549 as typeof field_6549 & { height: number }).height = field_6548.offsetHeight;
        }
    }

    // 780 obf: bootstrap.mj._ij
    static mainDraw(): void {
        TextureManager.mainDraw();
    }

    // 780 obf: bootstrap.mj._lsq
    static method_1277(): void {}

    // 780 obf: bootstrap.mj._lst
    static getCanvasWidth(): number {
        return (field_6549 as typeof field_6549 & { width: number }).width;
    }

    // 780 obf: bootstrap.mj._lsv
    static getCanvasHeight(): number {
        return (field_6549 as typeof field_6549 & { height: number }).height;
    }

    // 780 obf: bootstrap.mj._nax
    static method_3810(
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
        DummyRT7Core.method_1230(field_6547);
        if (field_6547[0] !== -1) {
            const var1 = arg5 - arg3;
            const var2 = arg6 - arg4;
            const var3 = arg9 - arg7;
            const var4 = arg10 - arg8;
            if (arg3 < field_6547[0]) {
                arg7 += ((field_6547[0] - arg3) / var1) * var3;
                arg3 = field_6547[0];
            }
            if (arg4 < field_6547[1]) {
                arg10 -= ((field_6547[1] - arg4) / var2) * var4;
                arg4 = field_6547[1];
            }
            if (arg5 > field_6547[2]) {
                arg9 -= ((arg5 - field_6547[2]) / var1) * var3;
                arg5 = field_6547[2];
            }
            if (arg6 > field_6547[3]) {
                arg8 += ((arg6 - field_6547[3]) / var2) * var4;
                arg6 = field_6547[3];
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
        DummyRT7Core.#field_6550.save();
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
        DummyRT7Core.#field_6550.scale(var13, var15);
        DummyRT7Core.#field_6550.drawImage(arg0, var5, var6, var9, var10, var14, var16, var9 * var11, var10 * var12);
        DummyRT7Core.#field_6550.restore();
    }

    // 780 obf: bootstrap.mj.fillRect
    static fillRect(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number): undefined {
        DummyRT7Core.method_1230(field_6547);
        if (field_6547[0] !== -1) {
            if (arg0 < field_6547[0]) {
                arg2 -= field_6547[0] - arg0;
                arg0 = field_6547[0];
            }
            if (arg1 < field_6547[1]) {
                arg3 -= field_6547[1] - arg1;
                arg1 = field_6547[1];
            }
            if (arg0 + arg2 > field_6547[2]) {
                arg2 = field_6547[2] - arg0;
            }
            if (arg1 + arg3 > field_6547[3]) {
                arg3 = field_6547[3] - arg1;
            }
        }
        if (arg2 <= 0 || arg3 <= 0) {
            return;
        }
        DummyRT7Core.#field_6550.save();
        DummyRT7Core.#field_6550.fillStyle =
            'rgba( ' + ((arg4 >> 24) & 255) + ', ' + ((arg4 >> 16) & 255) + ', ' + ((arg4 >> 8) & 255) + ', ' + (arg4 & 255) / 255 + ' )';
        DummyRT7Core.#field_6550.fillRect(arg0, arg1, arg2, arg3);
        DummyRT7Core.#field_6550.restore();
    }

    // 780 obf: bootstrap.mj._nba
    static method_609(arg0: number, arg1: number, arg2: ArrayBuffer | ArrayLike<number> | number): HTMLCanvasElement {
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

    // 780 obf: bootstrap.mj._lti
    static method_750(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5075(arg0, arg1, arg2, arg3, true);
    }

    // 780 obf: bootstrap.mj._ltj
    static method_1282(arg0: number, arg1: number, arg2: number, arg3: number): void {
        DummyRT7Core.#method_5075(arg0, arg1, arg2, arg3, false);
    }

    // 780 obf: bootstrap.mj._ltk
    static method_1230(arg0: Float32Array): void {
        arg0[0] = DummyRT7Core.field_1261;
        arg0[1] = DummyRT7Core.field_1262;
        arg0[2] = DummyRT7Core.field_1263;
        arg0[3] = DummyRT7Core.field_1264;
    }

    // 780 obf: bootstrap.mj.getClippingAspectRatio
    static getClippingAspectRatio(): number {
        return DummyRT7Core.field_1265 / DummyRT7Core.field_1266;
    }

    // 780 obf: bootstrap.mj._ltl
    static method_748(): void {
        DummyRT7Core.#field_6552.push([DummyRT7Core.field_1261, DummyRT7Core.field_1262, DummyRT7Core.field_1265, DummyRT7Core.field_1266]);
    }

    // 780 obf: bootstrap.mj._ltn
    static method_749(): void {
        const var1 = DummyRT7Core.#field_6552.pop();
        DummyRT7Core.#method_5075(var1![0], var1![1], var1![2], var1![3], true);
    }

    // 780 obf: bootstrap.mj._lsx
    static method_769(): void {
        DummyRT7Core.method_748();
    }

    // 780 obf: bootstrap.mj._lsz
    static method_770(): void {
        DummyRT7Core.method_749();
    }

    // 780 obf: bootstrap.mj._hiw
    static method_1229(arg0: number, arg1: number, arg2: number, arg3: number): boolean {
        if (DummyRT7Core.field_1261 === -1) {
            return true;
        }
        if (arg0 > DummyRT7Core.field_1263 || arg2 < DummyRT7Core.field_1261 || arg1 > DummyRT7Core.field_1264 || arg3 < DummyRT7Core.field_1262) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.mj._lwg
    static method_1303(arg0: unknown): void {
        DummyRT7Core.#field_6553.push(arg0);
    }

    // 780 obf: bootstrap.mj._lwh
    static method_1304(): void {
        DummyRT7Core.#field_6553.length = 0;
    }

    // 780 obf: bootstrap.mj._lwi
    static method_1305(): unknown[] {
        return DummyRT7Core.#field_6553;
    }

    // 780 obf: bootstrap.mj._lqp
    static method_1266(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._lqq
    static method_934(): undefined {
        return undefined;
    }

    // 780 obf: bootstrap.mj._lqs
    static method_1267(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._lqt
    static method_608(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._lqv
    static method_1268(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._lqx
    static method_628(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._lqy
    static method_134(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._lra
    static method_612(): void {
        throw new Error('1177 ');
    }

    // 780 obf: bootstrap.mj._lrc
    static method_1269(): void {
        throw new Error('1178 ');
    }

    // 780 obf: bootstrap.mj._lre
    static method_613(): void {
        throw new Error('1179 ');
    }

    // 780 obf: bootstrap.mj._lrg
    static method_1270(): void {
        throw new Error('1180 ');
    }

    // 780 obf: bootstrap.mj._lrh
    static method_610(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._lrj
    static method_1271(): void {}

    // 780 obf: bootstrap.mj._lrl
    static method_611(): undefined {
        return undefined;
    }

    // 780 obf: bootstrap.mj._lrm
    static method_1272(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._lro
    static method_1273(): void {
        throw new Error('1181 ');
    }

    // 780 obf: bootstrap.mj._lrr
    static method_1274(): void {
        throw new Error('1182 ');
    }

    // 780 obf: bootstrap.mj._lss
    static method_1278(): void {}

    // 780 obf: bootstrap.mj._lrs
    static method_1103(): number {
        return 0;
    }

    // 780 obf: bootstrap.mj._lsh
    static method_1275(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj.setWireframe
    static setWireframe(): void {
        throw new Error('1183 ');
    }

    // 780 obf: bootstrap.mj._ltb
    static method_1039(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._ltc
    static setBlendState(): void {
        throw new Error('1184 ');
    }

    // 780 obf: bootstrap.mj._ltq
    static method_570(): void {}

    // 780 obf: bootstrap.mj._ltr
    static method_569(): void {}

    // 780 obf: bootstrap.mj._ltt
    static method_1283(): void {
        throw new Error('1185 ');
    }

    // 780 obf: bootstrap.mj._ltx
    static method_702(): void {
        throw new Error('1186 ');
    }

    // 780 obf: bootstrap.mj._ltv
    static method_1284(): void {
        throw new Error('1187 ');
    }

    // 780 obf: bootstrap.mj._lty
    static method_701(): void {
        throw new Error('1188 ');
    }

    // 780 obf: bootstrap.mj._lua
    static method_1040(): boolean {
        return false;
    }

    // 780 obf: bootstrap.mj._luc
    static method_1041(): void {
        throw new Error('1189 ');
    }

    // 780 obf: bootstrap.mj.enableScissorTest
    static enableScissorTest(): void {}

    // 780 obf: bootstrap.mj._ltp
    static method_652(): void {}

    // 780 obf: bootstrap.mj._ltd
    static method_572(): void {}

    // 780 obf: bootstrap.mj._lte
    static method_1279(): void {
        throw new Error('1190 ');
    }

    // 780 obf: bootstrap.mj._ltf
    static method_1280(): void {
        throw new Error('1191 ');
    }

    // 780 obf: bootstrap.mj._ltg
    static method_1281(): void {
        throw new Error('1192 ');
    }

    // 780 obf: bootstrap.mj._lth
    static method_985(): void {
        throw new Error('1193 ');
    }

    // 780 obf: bootstrap.mj._luh
    static method_568(): void {
        throw new Error('1194 ');
    }

    // 780 obf: bootstrap.mj._luj
    static method_1285(): void {
        throw new Error('1195 ');
    }

    // 780 obf: bootstrap.mj._luk
    static method_747(): void {
        throw new Error('1196 ');
    }

    // 780 obf: bootstrap.mj._lum
    static bindOnscreenFramebuffer(): void {
        throw new Error('1197 ');
    }

    // 780 obf: bootstrap.mj.bindTexture
    static bindTexture(): void {
        throw new Error('1198 ');
    }

    // 780 obf: bootstrap.mj._lun
    static method_571(): void {
        throw new Error('1199 ');
    }

    // 780 obf: bootstrap.mj._luo
    static method_1065(): void {
        throw new Error('1200 ');
    }

    // 780 obf: bootstrap.mj._luq
    static method_1287(): void {
        throw new Error('1201 ');
    }

    // 780 obf: bootstrap.mj._lus
    static method_136(): void {
        throw new Error('1202 ');
    }

    // 780 obf: bootstrap.mj._lut
    static method_1288(): void {
        throw new Error('1203 ');
    }

    // 780 obf: bootstrap.mj._luu
    static method_1286(): void {
        throw new Error('1204 ');
    }

    // 780 obf: bootstrap.mj._luw
    static method_1289(): void {
        throw new Error('1205 ');
    }

    // 780 obf: bootstrap.mj._luy
    static method_986(): void {
        throw new Error('1206 ');
    }

    // 780 obf: bootstrap.mj._lva
    static method_1290(): void {
        throw new Error('1207 ');
    }

    // 780 obf: bootstrap.mj._lvc
    static method_1231(): void {
        throw new Error('1208 ');
    }

    // 780 obf: bootstrap.mj._lve
    static method_1291(): void {
        throw new Error('1209 ');
    }

    // 780 obf: bootstrap.mj._lvf
    static method_987(): void {
        throw new Error('1210 ');
    }

    // 780 obf: bootstrap.mj._lvh
    static method_1292(): void {
        throw new Error('1211 ');
    }

    // 780 obf: bootstrap.mj._lvj
    static method_1293(): void {
        throw new Error('1212 ');
    }

    // 780 obf: bootstrap.mj._lvk
    static method_858(): void {
        throw new Error('1213 ');
    }

    // 780 obf: bootstrap.mj._lvm
    static method_1294(): void {
        throw new Error('1214 ');
    }

    // 780 obf: bootstrap.mj._lvn
    static method_1295(): void {
        throw new Error('1215 ');
    }

    // 780 obf: bootstrap.mj._lvp
    static method_1296(): void {
        throw new Error('1216 ');
    }

    // 780 obf: bootstrap.mj._lvr
    static method_1297(): void {
        throw new Error('1217 ');
    }

    // 780 obf: bootstrap.mj._lvs
    static method_1298(): void {
        throw new Error('1218 ');
    }

    // 780 obf: bootstrap.mj._lvu
    static method_1299(): void {
        throw new Error('1219 ');
    }

    // 780 obf: bootstrap.mj._lvw
    static method_1300(): void {
        throw new Error('1220 ');
    }

    // 780 obf: bootstrap.mj._jgo
    static method_886(): void {
        throw new Error('1221 ');
    }

    // 780 obf: bootstrap.mj._llm
    static method_850(): void {
        throw new Error('1222 ');
    }

    // 780 obf: bootstrap.mj._lvy
    static method_558(): void {
        throw new Error('1223 ');
    }

    // 780 obf: bootstrap.mj._lwa
    static method_557(): void {
        throw new Error('1224 ');
    }

    // 780 obf: bootstrap.mj._lwc
    static method_1301(): void {
        throw new Error('1225 ');
    }

    // 780 obf: bootstrap.mj._lwe
    static method_1302(): void {
        throw new Error('1226 ');
    }

    // 780 obf: bootstrap.mj._lsp
    static field_927: class_104;
}
