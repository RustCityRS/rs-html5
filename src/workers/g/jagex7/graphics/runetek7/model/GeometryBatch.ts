import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { AssetTransferBuffer } from '../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';

import type { Material } from '../materials/Material';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureWrapMode } from '../../graphicutils/textureatlas/TextureWrapMode';
import { AnimationConstants } from '../animation/AnimationConstants';
import { AlphaMode } from '../constants/AlphaMode';
import { BlendMode } from '../constants/BlendMode';
import { EffectId } from '../effects/EffectId';
import { EffectList } from '../effects/EffectList';
import { EffectManager } from '../effects/EffectManager';
import { EffectType } from '../effects/EffectType';
import { MaterialManager } from '../materials/MaterialManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { ReflectionManager } from '../reflection/ReflectionManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandPriority } from '../renderer/DrawCommandPriority';
import { DrawCommandType } from '../renderer/DrawCommandType';

// 822 obf: g.erd.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 822 obf: g.erd.m
let method_7202: (
    arg0: {
        // 822 obf: g._dsb
        field_8907: number | undefined;
    },
    arg1: {
        // 822 obf: g._dsb
        field_8907: number | undefined;
    }
) => number;

// 822 obf: g.erd.d
let field_9623: number;

// 822 obf: g.erd.g
const field_9624 = new Float32Array(3);
// 822 obf: g.erd.k
const field_9625 = new Float32Array(4);
// 822 obf: g.erd.l
const field_9626 = new EffectList();
// 822 obf: g.erd.c
const field_9627 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9623 = 0; field_9623 < 12; field_9623++) {
    field_9627[field_9623] = AnimationConstants.boneMatrixBuffer[field_9623];
}
// 822 obf: g.erd.b
const field_9628 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9623 = 0; field_9623 < 4; field_9623++) {
    field_9628[field_9623] = AnimationConstants.field_8823[field_9623];
}
// 822 obf: g.erd.a
let field_9629 = 0;
field_9629 += 12;
field_9629 += 4;
field_9629 += 4;
field_9629 += 4;
field_9629 += 8;
field_9629 += 8;
field_9629 += 4;
field_9629 += 1;
field_9629 += 2;
field_9629 += 1;
// 822 obf: g.erd
export class GeometryBatch {
    // 822 obf: g.erd._cab
    faceCount: number;
    // 822 obf: g.erd._sot
    private field_9033: number[] | undefined;
    // 822 obf: g.erd._sou
    field_8993: number;
    // 822 obf: g.erd._sov
    private field_9034:
        | {
              field_9004: number | undefined;
              field_9005: unknown;
              field_9006: number;
              field_8984: number;
              field_9007: number;
              field_9008: number;
              v: number;
              field_9009: number;
              field_9010: number;
              field_9011: number;
              field_9012: number;
              field_9013: number;
              field_9014: number;
              field_9015: number;
              field_9016: number;
              field_9017: number;
              field_9018: number;
              field_9019: number | undefined;
              field_9020: number;
              field_9021: number;
          }[][]
        | undefined;
    // 822 obf: g.erd._hvf
    field_8994: number;
    // 822 obf: g.erd._hvh
    field_8995: number[];
    // 822 obf: g.erd._sow
    field_9035: Int32Array | undefined;
    // 822 obf: g.erd._soy
    field_8996: number;
    // 822 obf: g.erd._spa
    field_8997: number[];
    // 822 obf: g.erd._dcd
    alphaMode!: number;
    // 822 obf: g.erd._dtm
    field_8556!: number;
    // 822 obf: g.erd._dbx
    blendMode!: number;
    // 822 obf: g.erd._spc
    field_8998!: boolean;
    // 822 obf: g.erd._dsr
    field_8547!: boolean;
    // 822 obf: g.erd._dsp
    field_8546!: boolean;
    // 822 obf: g.erd._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 822 obf: g.erd._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 822 obf: g.erd._caf
    field_8999!: number;
    // 822 obf: g.erd._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 822 obf: g.erd._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 822 obf: g.erd._hvr
    field_9000!: number;
    // 822 obf: g.erd._cai
    field_9036!: Record<string, unknown>;
    // 822 obf: g.erd._hva
    field_9037: { field_9022: GeometryBatch; field_8907: number | undefined }[] | undefined;
    // 822 obf: g.erd._hvb
    field_9001: { field_8907: number; field_9002: number; field_9003: number }[] | undefined;
    // 822 obf: g.erd._hvn
    field_9038!: number;
    // 822 obf: g.erd._hvo
    field_9039!: number;

    // 822 obf: g.erd.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 822 obf: g._cab
            faceCount: number;
            // 822 obf: g._sou
            field_8993: number;
            // 822 obf: g._hvf
            field_8994: number;
            // 822 obf: g._hvh
            field_8995: number[];
            // 822 obf: g._soy
            field_8996: number;
            // 822 obf: g._spa
            field_8997: number[];
            // 822 obf: g._dcd
            alphaMode: number;
            // 822 obf: g._dtm
            field_8556: number;
            // 822 obf: g._dbx
            blendMode: number;
            // 822 obf: g._spc
            field_8998: boolean;
            // 822 obf: g._dsr
            field_8547: boolean;
            // 822 obf: g._dsp
            field_8546: boolean;
            // 822 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 822 obf: g._caf
            field_8999: number;
            // 822 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 822 obf: g._hvr
            field_9000: number;
            // 822 obf: g._hvb
            field_9001: { field_8907: number; field_9002: number; field_9003: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ) {
        this.faceCount = 0;
        this.field_9033 = new Array<number>(0);
        this.field_8993 = 0;
        this.field_9034 = new Array<
            {
                field_9004: number | undefined;
                field_9005: unknown;
                field_9006: number;
                field_8984: number;
                field_9007: number;
                field_9008: number;
                v: number;
                field_9009: number;
                field_9010: number;
                field_9011: number;
                field_9012: number;
                field_9013: number;
                field_9014: number;
                field_9015: number;
                field_9016: number;
                field_9017: number;
                field_9018: number;
                field_9019: number | undefined;
                field_9020: number;
                field_9021: number;
            }[]
        >(0);
        this.field_8994 = 1;
        this.field_8995 = new Array<number>(0);
        this.field_9035 = undefined;
        this.field_8996 = 1;
        this.field_8997 = new Array<number>(0);

        this.field_9036 = {};
        this.field_9037 = undefined;
        this.field_9001 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 822 obf: g.erd._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 822 obf: g._cab
            faceCount: number;
            // 822 obf: g._sou
            field_8993: number;
            // 822 obf: g._hvf
            field_8994: number;
            // 822 obf: g._hvh
            field_8995: number[];
            // 822 obf: g._soy
            field_8996: number;
            // 822 obf: g._spa
            field_8997: number[];
            // 822 obf: g._dcd
            alphaMode: number;
            // 822 obf: g._dtm
            field_8556: number;
            // 822 obf: g._dbx
            blendMode: number;
            // 822 obf: g._spc
            field_8998: boolean;
            // 822 obf: g._dsr
            field_8547: boolean;
            // 822 obf: g._dsp
            field_8546: boolean;
            // 822 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 822 obf: g._caf
            field_8999: number;
            // 822 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 822 obf: g._hvr
            field_9000: number;
            // 822 obf: g._hvb
            field_9001: { field_8907: number; field_9002: number; field_9003: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.getAlphaMode();
            }
            this.field_8556 = arg0.method_6450();
            this.blendMode = arg0.getBlendMode();
            this.field_8998 = arg0.method_6444() > 0;
            this.field_8547 = arg0.method_6714();
            this.field_8546 = arg0.method_6713();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_8556 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_8998 = false;
            this.field_8547 = false;
            this.field_8546 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_8993 = arg4.field_8993;
            this.field_8994 = arg4.field_8994;
            this.field_8995 = arg4.field_8995;
            this.field_8996 = arg4.field_8996;
            this.field_8997 = arg4.field_8997;
            this.alphaMode = arg4.alphaMode;
            this.field_8556 = arg4.field_8556;
            this.blendMode = arg4.blendMode;
            this.field_8998 = arg4.field_8998;
            this.field_8547 = arg4.field_8547;
            this.field_8546 = arg4.field_8546;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_8999 = arg4.field_8999;
            this.indexBufferData = arg4.indexBufferData;
            this.field_9000 = arg4.field_9000;
            this.field_9001 = arg4.field_9001;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_8993 = arg6.g2();
            this.field_8994 = arg6.g2();
            this.field_8995 = [];
            for (let var1 = 0; var1 < this.field_8994 - 1; var1++) {
                this.field_8995[arg6.g2()] = arg6.g2();
            }
            this.field_8996 = arg6.g2();
            this.field_8997 = [];
            for (let var2 = 0; var2 < this.field_8996 - 1; var2++) {
                this.field_8997[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_8556 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_9038 = arg6.g1();
            this.field_9039 = arg6.g1();
            this.field_8998 = arg6.g1() === 1;
            this.field_8547 = arg6.g1() === 1;
            this.field_8546 = arg6.g1() === 1;
            const var3 = arg6.g2();
            if (var3 > 0) {
                this.field_9001 = new Array<{ field_8907: number; field_9002: number; field_9003: number }>(var3);
                for (let var4 = 0; var4 < this.field_9001.length; var4++) {
                    this.field_9001[var4] = {
                        field_8907: arg6.g4(),
                        field_9002: arg6.g4(),
                        field_9003: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_8556 = arg3.method_6450();
            this.blendMode = arg3.getBlendMode();
            this.field_8998 = arg3.method_6830();
            this.field_8547 = arg3.method_6714();
            this.field_8546 = arg3.method_6713();
            this.field_9037 = new Array(0);
            this.method_6833(arg3, arg5);
        } else {
            throw new Error('2944 ');
        }
    }

    // 822 obf: g.erd._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 822 obf: g.erd._spd
    method_6828(arg0: number): number {
        return this.field_9033![arg0];
    }

    // 822 obf: g.erd._spf
    method_6829(): number {
        return this.field_8993;
    }

    // 822 obf: g.erd._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 822 obf: g.erd._dvu
    method_6450(): number {
        return this.field_8556;
    }

    // 822 obf: g.erd._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: g.erd._spg
    method_6830(): boolean {
        return this.field_8998;
    }

    // 822 obf: g.erd._rqt
    method_6714(): boolean {
        return this.field_8547;
    }

    // 822 obf: g.erd._rqs
    method_6713(): boolean {
        return this.field_8546;
    }

    // 822 obf: g.erd._hvy
    method_6831(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 822 obf: g.erd._hwa
    method_6832(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 822 obf: g.erd._hwb
    method_6833(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_8993 += arg0.method_6829();
        this.field_9037!.push({
            field_9022: arg0,
            field_8907: arg1
        });
    }

    // 822 obf: g.erd._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_8993: number;
        field_8994: number;
        field_8995: number[];
        field_8996: number;
        field_8997: number[];
        alphaMode: number;
        field_8556: number;
        blendMode: number;
        field_8998: boolean;
        field_8547: boolean;
        field_8546: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_8999: number;
        indexBufferData: ArrayBuffer | undefined;
        field_9000: number;
        field_9001: { field_8907: number; field_9002: number; field_9003: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_8993: this.field_8993,
            field_8994: this.field_8994,
            field_8995: this.field_8995,
            field_8996: this.field_8996,
            field_8997: this.field_8997,
            alphaMode: this.alphaMode,
            field_8556: this.field_8556,
            blendMode: this.blendMode,
            field_8998: this.field_8998,
            field_8547: this.field_8547,
            field_8546: this.field_8546,
            arrayBufferData: var1,
            field_8999: this.field_8999,
            indexBufferData: var2,
            field_9000: this.field_9000,
            field_9001: this.field_9001
        };
    }

    // 822 obf: g.erd._dsf
    serializeToPacket(arg0: {
        // 822 obf: g._lhi
        p2: (arg0: number) => void;

        // 822 obf: g._lhh
        p1: (arg0: number) => void;

        // 822 obf: g._loz
        p4: (arg0: number) => void;

        // 822 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_8993);
        arg0.p2(this.field_8994);
        for (let var1 = 0; var1 < this.field_8995.length; var1++) {
            if (this.field_8995[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8995[var1]);
            }
        }
        arg0.p2(this.field_8996);
        for (let var2 = 0; var2 < this.field_8997.length; var2++) {
            if (this.field_8997[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_8997[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8556);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_9038);
        arg0.p1(this.field_9039);
        arg0.p1(this.field_8998 ? 1 : 0);
        arg0.p1(this.field_8547 ? 1 : 0);
        arg0.p1(this.field_8546 ? 1 : 0);
        if (this.field_9001 !== undefined) {
            arg0.p2(this.field_9001.length);
            for (let var3 = 0; var3 < this.field_9001.length; var3++) {
                arg0.p4(this.field_9001[var3].field_8907);
                arg0.p4(this.field_9001[var3].field_9002);
                arg0.p4(this.field_9001[var3].field_9003);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 822 obf: g.erd._hwe
    method_6834(): boolean {
        if (this.field_8994 > 1 || this.field_8996 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: g.erd._hwg
    method_6835(): number {
        return this.field_8999 + this.field_9000;
    }

    // 822 obf: g.erd._hwi
    method_6836(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_8998 !== arg0.method_6830()) {
            return false;
        }
        if (this.field_8547 !== arg0.method_6714()) {
            return false;
        }
        if (this.field_8546 !== arg0.method_6713()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8556 !== arg0.method_6450()) {
            return false;
        }
        return true;
    }

    // 822 obf: g.erd._hwj
    method_6837(): void {
        this.field_9037!.sort(method_7202);
        this.arrayBufferData = new ArrayBuffer(this.field_8993 * field_9629);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_9037!.length; var7++) {
            const var8 = this.field_9037![var7].field_9022;
            const var9 = this.field_9037![var7].field_8907;
            const buffer = var8.method_6832();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9629;
            if (var9 !== undefined && (var7 === 0 || this.field_9037![var7 - 1].field_8907 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_9037!.length - 1 || this.field_9037![var7 + 1].field_8907 !== var9)) {
                if (this.field_9001 === undefined) {
                    this.field_9001 = new Array<{ field_8907: number; field_9002: number; field_9003: number }>(0);
                }
                this.field_9001.push({
                    field_8907: var9,
                    field_9002: var5,
                    field_9003: var4
                });
            }
            const buffer2 = var8.method_6831();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_8994 = 1;
        this.field_8995 = [];
        this.field_8996 = 1;
        this.field_8997 = [];
        this.field_9037 = undefined;
    }

    // 822 obf: g.erd._spj
    method_6838(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.getBlendMode()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.getAlphaMode()) {
                return false;
            }
            if (this.field_8998 !== arg1.method_6444() > 0) {
                return false;
            }
            if (this.field_8547 !== arg1.method_6714()) {
                return false;
            }
            if (this.field_8546 !== arg1.method_6713()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_8556 !== arg1.method_6450()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_8995[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_8995[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_8995[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_8994 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8997[arg3] === undefined && this.field_8996 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_9033!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_8995[arg2[0]] === undefined) {
                this.field_8995[arg2[0]] = this.field_8994++;
            }
            if (arg2[1] !== undefined && this.field_8995[arg2[1]] === undefined) {
                this.field_8995[arg2[1]] = this.field_8994++;
            }
            if (arg2[2] !== undefined && this.field_8995[arg2[2]] === undefined) {
                this.field_8995[arg2[2]] = this.field_8994++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8997[arg3] === undefined) {
                this.field_8997[arg3] = this.field_8996++;
            }
        }
        return true;
    }

    // 822 obf: g.erd._spl
    method_6839(arg0: {
        // 822 obf: g._gmu
        method_6810: () => unknown;

        // 822 obf: g._pii
        method_6811: (arg0: unknown) => number;
    }): void {
        if (arg0.method_6810()) {
            this.field_9033!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_6811(arg0_2) - arg0.method_6811(arg1);
            });
        }
    }

    // 822 obf: g.erd._spn
    method_6840(
        arg0: {
            // 822 obf: g._gms
            method_6812: (arg0: number) => number | undefined;

            // 822 obf: g._gmg
            getFaceMaterial: (arg0: number) => number;

            // 822 obf: g._gmq
            method_6813: (arg0: number) => boolean;

            // 822 obf: g._gmo
            method_6814: (arg0: number, arg1: Material | undefined) => number;

            // 822 obf: g._gmp
            method_6815: (arg0: number) => boolean;

            // 822 obf: g._glz
            method_6816: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 822 obf: g._gmb
            method_6817: (arg0: number, arg1: Float32Array) => void;

            // 822 obf: g._bib
            method_6804: (arg0: number) => number;

            // 822 obf: g._glx
            method_6818: (arg0: number, arg1: number) => number;

            // 822 obf: g._glq
            method_6819: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_9032: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_9033!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_9033!.length; var7++) {
            const var8 = this.field_9033![var7];
            const var9 = arg0.method_6812(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_6437();
                    var12 = var3.method_6438();
                    if (arg3 !== undefined) {
                        if (var3.method_6457()) {
                            if (var3.isHdr() && TextureManager.isTextureFloatSupported()) {
                                var13 = (
                                    arg3.getSecondaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSlotID: (arg0: number) => number }
                                ).getTextureSlotID(var10);
                                var1 = (
                                    arg3.getSecondaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSize: (arg0: number) => number }
                                ).getTextureSize(var10);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.getPrimaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSlotID: (arg0: number) => number }
                                ).getTextureSlotID(var10);
                                var1 = (
                                    arg3.getPrimaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSize: (arg0: number) => number }
                                ).getTextureSize(var10);
                            }
                        }
                        if (var3.method_6458()) {
                            var15 = (
                                arg3.getPrimaryTextureAtlas() as (
                                    { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                ) & { getTextureSlotID: (arg0: number) => number }
                            ).getTextureSlotID(var10);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.getPrimaryTextureAtlas() as (
                                        { getTextureSlotID: (arg0: number) => number } | { getTextureSize: (arg0: number) => number }
                                    ) & { getTextureSize: (arg0: number) => number }
                                ).getTextureSize(var10);
                            }
                        }
                    }
                }
            } else {
                var3 = undefined;
            }
            if (var1 === undefined) {
                var1 = 64;
            }
            const var16 = var13 !== 0 || var15 !== 0;

            if (arg0.method_6813(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_6814(var8, var3);
            }
            const var17 = arg0.method_6815(var8);
            arg1[var8] = arg0.method_6816(var8);
            arg0.method_6817(var8, var6);
            const var18 = arg0.method_6804(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_8736 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_8736 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_6444();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_6818(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_9032: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_9032, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_6819(var25);
                let var27 = 0.01;
                let var28 = 0.01;
                if (arg3 !== undefined && var16) {
                    var27 = var6[var24];
                    var28 = var6[var24 + 3];
                }
                let var29: number | undefined = undefined;
                if (var17 === true) {
                    var29 = var8;
                }
                let var30: number | undefined = undefined;
                let var31 = this.field_9034![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_9034![var25] = var31 = new Array<{
                        // 822 obf: g._spq
                        field_9004: number | undefined;
                        // 822 obf: g._sps
                        field_9005: unknown;
                        // 822 obf: g._spu
                        field_9006: number;
                        // 822 obf: g._bii
                        field_8984: number;
                        // 822 obf: g._spv
                        field_9007: number;
                        // 822 obf: g._gmc
                        field_9008: number;
                        // 822 obf: g._gmd
                        v: number;
                        // 822 obf: g._spw
                        field_9009: number;
                        // 822 obf: g._spx
                        field_9010: number;
                        // 822 obf: g._spz
                        field_9011: number;
                        // 822 obf: g._sqa
                        field_9012: number;
                        // 822 obf: g._sqb
                        field_9013: number;
                        // 822 obf: g._sqc
                        field_9014: number;
                        // 822 obf: g._sqd
                        field_9015: number;
                        // 822 obf: g._sqf
                        field_9016: number;
                        // 822 obf: g._sqg
                        field_9017: number;
                        // 822 obf: g._sqi
                        field_9018: number;
                        // 822 obf: g._sqk
                        field_9019: number | undefined;
                        // 822 obf: g._sql
                        field_9020: number;
                        // 822 obf: g._hlt
                        field_9021: number;
                    }>(0);
                    var30 = this.field_8993++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_9005 === var9 && var34.field_9006 === var10 && var34.field_9009 === var19 && var34.field_9010 === var20 && var34.field_9011 === var21 && var34.field_9012 === var22 && var34.field_9008 === var27 && var34.v === var28 && var34.field_8984 === var2 && var34.field_9007 === var18 && var34.field_9019 === var29 && var34.field_9020 === var26 && var34.field_9021 === var23) {
                            var30 = var34.field_9004;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_8993++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_9004: var30,
                        field_9005: var9,
                        field_9006: var10,
                        field_8984: var2,
                        field_9007: var18,
                        field_9008: var27,
                        v: var28,
                        field_9009: var19,
                        field_9010: var20,
                        field_9011: var21,
                        field_9012: var22,
                        field_9013: var13,
                        field_9014: var14,
                        field_9015: var15,
                        field_9016: var1,
                        field_9017: var11,
                        field_9018: var12,
                        field_9019: var29,
                        field_9020: var26,
                        field_9021: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 822 obf: g.erd._hwm
    method_6841(
        arg0: {
            // 822 obf: g._gll
            method_6820: (arg0: number) => number;

            // 822 obf: g._gln
            method_6821: (arg0: number) => number;

            // 822 obf: g._glp
            method_6822: (arg0: number) => number;

            // 822 obf: g._bhz
            method_6803: (arg0: number) => number;
        },
        arg1: { field_9032: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_6841(
        this: GeometryBatch,
        arg0: {
            // 822 obf: g._gll
            method_6820: (arg0: number) => number;

            // 822 obf: g._gln
            method_6821: (arg0: number) => number;

            // 822 obf: g._glp
            method_6822: (arg0: number) => number;

            // 822 obf: g._bhz
            method_6803: (arg0: number) => number;
        },
        arg1: { field_9032: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_8993 * field_9629);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_9034!.length; var7++) {
            const var8 = this.field_9034![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_9004! * field_9629;
                let var12 = var11 / 4;
                const var13 = arg0.method_6820(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_6821(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_6822(var7);
                var3[var12++] = var15;

                if (var10.field_9019! > -1) {
                    var1 = arg2[var10.field_9019!];
                } else {
                    var1 = arg1[var7].field_9032;
                }
                this.method_6842(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.field_9021;
                var11 = 4 * var12++;

                if (var10.field_8984 !== undefined) {
                    var2 = var10.field_8984;
                } else {
                    var2 = var10.field_9020;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_9008;
                var3[var12++] = var10.v;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_9013;
                var4[var16++] = var10.field_9016;
                let var17 = var10.field_9017 * 8192;
                var17 += 32768;
                let var18 = var10.field_9018 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_9009;
                var6[var11++] = var10.field_9010;
                var6[var11++] = var10.field_9011;
                var6[var11++] = var10.field_9012;
                var6[var11++] = var10.field_9014;
                if (arg0.method_6803(var7) !== undefined) {
                    var6[var11++] = this.field_8995[arg0.method_6803(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_9007 !== undefined) {
                    var6[var11++] = this.field_8997[var10.field_9007];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_9629 !== 0) {
                    throw new Error('2945 ');
                }
                if (var13 < arg3[0]) {
                    arg3[0] = var13;
                }
                if (var13 > arg4[0]) {
                    arg4[0] = var13;
                }
                if (var14 < arg3[1]) {
                    arg3[1] = var14;
                }
                if (var14 > arg4[1]) {
                    arg4[1] = var14;
                }
                if (var15 < arg3[2]) {
                    arg3[2] = var15;
                }
                if (var15 > arg4[2]) {
                    arg4[2] = var15;
                }
            }
        }
        var3 = undefined;
        var4 = undefined;
        var5 = undefined;
        var6 = undefined;
        this.field_9033 = undefined;
        this.field_9034 = undefined;
    }

    // 822 obf: g.erd._sqm
    method_6842(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 822 obf: g.erd._ccj
    uploadState(arg0: {
        // 822 obf: g.gl
        gl: {
            createBuffer: () => WebGLBuffer | null;
            bindBuffer: (arg0: unknown, arg1: WebGLBuffer | null | undefined) => void;
            ARRAY_BUFFER: unknown;
            bufferData: (arg0: unknown, arg1: ArrayBuffer | undefined, arg2: unknown) => void;
            DYNAMIC_DRAW: unknown;
            ELEMENT_ARRAY_BUFFER: unknown;
        };
    }): void {
        const var1 = arg0.gl;
        this.arrayBufferId = var1.createBuffer();
        var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
        var1.bufferData(var1.ARRAY_BUFFER, this.arrayBufferData, var1.DYNAMIC_DRAW);
        this.indexBufferId = var1.createBuffer();
        var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
        var1.bufferData(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferData, var1.DYNAMIC_DRAW);
        this.field_8999 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_9000 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 822 obf: g.erd._kb
    destroy(arg0?: {
        // 822 obf: g._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 822 obf: g.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_9036) {
                    var1.deleteVertexArrayOES(this.field_9036[var2]);
                }
                this.field_9036 = {};
            }
        }
        if (this.arrayBufferData !== undefined) {
            this.arrayBufferData = undefined;
        }
        if (this.arrayBufferId !== undefined) {
            arg0!.gl.deleteBuffer(this.arrayBufferId);
            this.arrayBufferId = undefined;
        }
        if (this.indexBufferData !== undefined) {
            this.indexBufferData = undefined;
        }
        if (this.indexBufferId !== undefined) {
            arg0!.gl.deleteBuffer(this.indexBufferId);
            this.indexBufferId = undefined;
        }
    }

    // 822 obf: g.erd.transform
    transform(arg0: number[] | Float32Array | undefined): void {
        const var1 = field_9629 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8993; var3++) {
            field_9624[0] = var2[var3 * var1 + 0];
            field_9624[1] = var2[var3 * var1 + 1];
            field_9624[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0 as number[] | Float32Array<ArrayBufferLike>, field_9624);
            var2[var3 * var1 + 0] = field_9624[0];
            var2[var3 * var1 + 1] = field_9624[1];
            var2[var3 * var1 + 2] = field_9624[2];
        }
    }

    // 822 obf: g.erd.translate
    translate(arg0: number[]): void {
        const var1 = field_9629 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8993; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 822 obf: g.erd.rotate
    rotate(arg0: number[] | Float32Array, arg1: boolean): void {
        const var1 = field_9629 / 4;
        const var2 = field_9629 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8993; var5++) {
            field_9624[0] = var3[var5 * var1 + 0];
            field_9624[1] = var3[var5 * var1 + 1];
            field_9624[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_9624);
            var3[var5 * var1 + 0] = field_9624[0];
            var3[var5 * var1 + 1] = field_9624[1];
            var3[var5 * var1 + 2] = field_9624[2];
            if (arg1) {
                field_9624[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9624[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9624[2] = 0;
                const var6 = vec3.dot(field_9624, field_9624);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9624[0] *= var7;
                field_9624[1] *= var7;
                field_9624[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_9624);
                this.method_6842(var4, var5 * var2 + 6, field_9624[0], field_9624[1], field_9624[2]);
            }
        }
    }

    // 822 obf: g.erd._dsg
    zoneAngle(arg0: number, arg1: boolean): void {
        const var1 = field_9629 / 4;
        const var2 = field_9629 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8993; var5++) {
            field_9624[0] = var3[var5 * var1 + 0];
            field_9624[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_9624[2];
                var3[var5 * var1 + 2] = -field_9624[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_9624[0];
                var3[var5 * var1 + 2] = -field_9624[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_9624[2];
                var3[var5 * var1 + 2] = field_9624[0];
            }

            if (arg1) {
                field_9624[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9624[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9624[2] = 0;
                const var6 = vec3.dot(field_9624, field_9624);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9624[0] *= var7;
                field_9624[1] *= var7;
                field_9624[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_9624[2];
                    field_9624[2] = -field_9624[0];
                    field_9624[0] = var8;
                } else if (arg0 == 2) {
                    field_9624[0] = -field_9624[0];
                    field_9624[2] = -field_9624[2];
                } else if (arg0 == 3) {
                    const var9 = -field_9624[2];
                    field_9624[2] = field_9624[0];
                    field_9624[0] = var9;
                }

                this.method_6842(var4, var5 * var2 + 6, field_9624[0], field_9624[1], field_9624[2]);
            }
        }
    }

    // 822 obf: g.erd._hwp
    method_6843(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown,
            arg5: unknown,
            arg6: number,
            arg7: number,
            arg8: number
        ) => unknown
    ): void;
    method_6843(
        this: GeometryBatch,
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: unknown,
            arg5: unknown,
            arg6: number,
            arg7: number,
            arg8: number
        ) => number
    ): void {
        const var1 = field_9629 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8993; var3++) {
            var2[var3 * var1 + 1] = arg6(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4,
                arg5,
                var2[var3 * var1 + 0],
                var2[var3 * var1 + 1],
                var2[var3 * var1 + 2]
            );
        }
    }

    // 822 obf: g.erd._hwr
    method_6844(arg0: {
        // 822 obf: g._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 822 obf: g._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_9629 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_8993; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_9629 + 44] === 1;

            if (var6 === 0) {
                var1 = 0;
            } else if (!var7) {
                var1 = arg0.primaryTextureInfoSlotIDs[var6];
            } else {
                var1 = arg0.secondaryTextureInfoSlotIDs[var6];
            }

            var4[var5 * var2 + 16] = var1;
        }
    }

    // 822 obf: g.erd._cdp
    gatherDrawCommands(
        arg0: {
            // 822 obf: g._gyx
            method_6823: () => number;
            // 822 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 822 obf: g.id
            id: number;
        },
        arg4: EffectList,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: number[],
        arg10: unknown,
        arg11: {
            // 822 obf: g._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 822 obf: g._gyx
            method_6823: () => number;
            // 822 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 822 obf: g.id
            id: number;
        },
        arg4: EffectList,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: number[],
        arg10: unknown,
        arg11: {
            // 822 obf: g._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_9626.reset();
        arg4.copyState(field_9626);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_8869;
        if ((field_9626.isEnabled(EffectType.field_8683) || field_9626.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9626.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_8870;
        }
        if (this.field_8546 || !arg2.method_6678()) {
            field_9626.disable(EffectType.field_8672);
            field_9626.disable(EffectType.field_8673);
            field_9626.disable(EffectType.SPECULAR_LIGHTING);
            field_9626.disable(EffectType.POINT_LIGHTING);
            field_9626.disable(EffectType.SHADOW_MAP);
            field_9626.enable(EffectType.field_8674);
        }
        if ((field_9626.isEnabled(EffectType.field_8683) || field_9626.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9626.isDisabled(EffectType.field_8689) && field_9626.isDisabled(EffectType.field_8684)) {
            if (this.field_8998 === true) {
                if (field_9626.isEnabled(EffectType.field_8673)) {
                    field_9626.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9626.enable(EffectType.field_8693);
                }
            }
            if (this.field_8547) {
                if (arg2.isEffectEnabled(EffectId.field_8720)) {
                    field_9626.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9626.enable(EffectType.field_8693);
                }
            }
        }
        const var3 = this.field_8556;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9626.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9626.enable(EffectType.field_8692);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_9626);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_8737, method_7203);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.getEffect(EffectId.POINTLIGHT);
        const var9 = var8.method_6651();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_6823();
        }
        (var6 as { field_8699: boolean }).field_8699 = var1;
        (var6 as { field_8700: number }).field_8700 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_8698: unknown }).field_8698 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_9022: GeometryBatch }).field_9022 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_9023: unknown }).field_9023 = var9;
        (var6 as { field_9024: unknown }).field_9024 = var4;
        (var6 as { field_9025: boolean }).field_9025 = var1;
        (var6 as { field_8725: unknown }).field_8725 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 822 obf: g._rxz
                    method_6678: () => unknown;

                    // 822 obf: g._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_8863: {
                    // 822 obf: g.id
                    id: number;
                };
            }
        ).field_8863 = arg3;
        (var6 as { field_8556: number }).field_8556 = var3;
        (var6 as { field_8818: unknown }).field_8818 = arg5;
        (var6 as { field_9026: unknown }).field_9026 = arg6;
        (var6 as { field_9027: unknown }).field_9027 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_9028: number[] }).field_9028 = arg9;
        (var6 as { field_9029: unknown }).field_9029 = arg10;
        (
            var6 as {
                field_9030: {
                    // 822 obf: g._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_9030 = arg11;
        (var6 as { field_9031: unknown }).field_9031 = arg12;
        return var6;
    }

    // 822 obf: g.erd._cdt
    method_6845(
        arg0: {
            // 822 obf: g.gl
            gl: {
                enableVertexAttribArray: (arg0: unknown) => void;
                bindBuffer: (arg0: unknown, arg1: WebGLBuffer | null | undefined) => void;
                ARRAY_BUFFER: unknown;
                ELEMENT_ARRAY_BUFFER: unknown;
                vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
                FLOAT: unknown;
                UNSIGNED_BYTE: unknown;
                UNSIGNED_SHORT: unknown;
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
            };

            // 822 obf: g._dkc
            setBlendState: (arg0: boolean) => void;

            // 822 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 822 obf: g._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 822 obf: g._dkx
            getViewportSize: () => unknown;
            // 822 obf: g._szw
            polygonMode: unknown;

            // 822 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 822 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 822 obf: g._rxz
            method_6678: () => boolean;

            // 822 obf: g._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 822 obf: g._rxy
            method_6611: (arg0: {
                // 822 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 822 obf: g._ryi
            method_6684: (
                arg0: number,
                arg1: {
                    // 822 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 822 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6633: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 822 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 822 obf: g._pes
            method_6824: (
                arg0: {
                    // 822 obf: g._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 822 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                },
                arg1: EffectList
            ) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: TextureAtlasesInfo | undefined,
        arg8: number[],
        arg9: number,
        arg10: {
            // 822 obf: g._rm
            isModifiesAlpha: () => boolean;

            // 822 obf: g._rh
            method_6825: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 822 obf: g._ri
            method_6826: (arg0: number[], arg1: Float32Array) => void;
        },
        arg11: number[]
    ): boolean {
        field_9626.reset();
        arg3.copyState(field_9626);
        let var1 = false;
        if ((field_9626.isEnabled(EffectType.field_8683) || field_9626.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9626.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_8546 || !arg1.method_6678()) {
            field_9626.disable(EffectType.field_8672);
            field_9626.disable(EffectType.field_8673);
            field_9626.disable(EffectType.SPECULAR_LIGHTING);
            field_9626.disable(EffectType.POINT_LIGHTING);
            field_9626.disable(EffectType.SHADOW_MAP);
            field_9626.enable(EffectType.field_8674);
        }
        if ((field_9626.isEnabled(EffectType.field_8683) || field_9626.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9626.isDisabled(EffectType.field_8684) && field_9626.isDisabled(EffectType.field_8689)) {
            if (this.field_8998 === true) {
                if (field_9626.isEnabled(EffectType.field_8673)) {
                    field_9626.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9626.enable(EffectType.field_8693);
                }
            }
            if (this.field_8547) {
                if (arg1.isEffectEnabled(EffectId.field_8720)) {
                    field_9626.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9626.enable(EffectType.field_8693);
                }
            }
        }
        const var2 = this.field_8556;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9626.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9626.enable(EffectType.field_8692);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_9626);
        const var4 = var3.getEffectList();
        const var5 = var4.method_6476(field_9626);
        (
            this.method_6827 as ((
                arg0_2: typeof var3,
                arg1_2: boolean,
                arg2_2: typeof arg0,
                arg3: typeof arg1,
                arg4_2: typeof arg2,
                arg5_2: unknown,
                arg6_2: number,
                arg7_2: typeof arg4,
                arg8_2: typeof arg5,
                arg9: typeof arg6,
                arg10_2: typeof arg7,
                arg11_2: typeof arg8,
                arg12: number,
                arg13: typeof arg10,
                arg14: typeof arg11
            ) => void) &
                typeof this.method_6827
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 822 obf: g.erd._sqq
    method_6846(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_8995.length; var2++) {
            if (this.field_8995[var2] !== undefined) {
                var1++;
            }
        }
        this.field_9035 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_8995.length; var4++) {
            if (this.field_8995[var4] == undefined) {
                continue;
            }
            this.field_9035[var3++] = var4;
            this.field_9035[var3++] = this.field_8995[var4];
        }
        (this.field_8995 as number[] & { field_9035: Int32Array<ArrayBufferLike> }).field_9035 = this.field_9035;
    }

    // 822 obf: g.erd._sqs
    method_6847(
        arg0: {
            // 822 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 822 obf: g._rxy
            method_6611: (arg0: {
                // 822 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 822 obf: g._ryi
            method_6684: (
                arg0: number,
                arg1: {
                    // 822 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 822 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6633: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_8675)) {
        } else if (arg1.isEnabled(EffectType.field_8689)) {
        } else if (arg1.isEnabled(EffectType.field_8684)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_8672)) || arg1.isEnabled(EffectType.field_8673)) {
                arg2.method_6611(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_6684(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_6633(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_6684(EffectId.field_8742, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8676)) {
                arg2.method_6684(EffectId.field_8745, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_6684(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8677)) {
                arg2.method_6684(EffectId.field_8677, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_6684(EffectId.field_8720, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_8680)) {
            arg0.setUniform(ShaderElement.field_8612, ReflectionManager.method_6728());
        }
    }

    // 822 obf: g.erd._squ
    method_6848(
        arg0: {
            // 822 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: TextureAtlasesInfo | undefined,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.setUniform(ShaderElement.uModelMatrix, arg3);
        if (arg1.isEnabled(EffectType.field_8675) || (!arg1.isEnabled(EffectType.field_8689) && !arg1.isEnabled(EffectType.field_8684) && (arg1.isEnabled(EffectType.field_8672) || arg1.isEnabled(EffectType.field_8673) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_8567, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_8577, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_8683)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_8624, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_8624, field_9625);
            }
        }
    }

    // 822 obf: g.erd._sqw
    method_6849(
        arg0: {
            // 822 obf: g._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 822 obf: g._rh
            method_6825: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 822 obf: g._ri
            method_6826: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_8678)) {
            if (this.field_8995 !== undefined && this.field_9035 === undefined) {
                this.method_6846();
            }
            if (this.field_8994 > 1) {
                arg2.method_6825(this.field_8995, -1, field_9627);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_9627);
            if (arg1.isEnabled(EffectType.field_8683)) {
                if (this.field_8996 > 1) {
                    arg2.method_6826(this.field_8997, field_9628);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_9628);
            }
        }
    }

    // 822 obf: g.erd._sqy
    method_6850(
        arg0: {
            // 822 obf: g._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 822 obf: g.erd._cdu
    method_6827(
        arg0: {
            // 822 obf: g._nkh
            getAttributeLocation: (arg0: number) => number;

            // 822 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 822 obf: g.gl
            gl: {
                enableVertexAttribArray: (arg0: unknown) => void;
                bindBuffer: (arg0: unknown, arg1: WebGLBuffer | null | undefined) => void;
                ARRAY_BUFFER: unknown;
                ELEMENT_ARRAY_BUFFER: unknown;
                vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
                FLOAT: unknown;
                UNSIGNED_BYTE: unknown;
                UNSIGNED_SHORT: unknown;
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
            };

            // 822 obf: g._dkc
            setBlendState: (arg0: boolean) => void;

            // 822 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 822 obf: g._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 822 obf: g._dkx
            getViewportSize: () => unknown;
            // 822 obf: g._szw
            polygonMode: unknown;

            // 822 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 822 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 822 obf: g._rxy
            method_6611: (arg0: {
                // 822 obf: g._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 822 obf: g._ryi
            method_6684: (
                arg0: number,
                arg1: {
                    // 822 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 822 obf: g._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6633: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 822 obf: g.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 822 obf: g._pes
            method_6824: (
                arg0: {
                    // 822 obf: g._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 822 obf: g._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                },
                arg1: EffectList
            ) => void;
        },
        arg8: unknown,
        arg9: unknown,
        arg10: TextureAtlasesInfo | undefined,
        arg11: number[],
        arg12: number,
        arg13: {
            // 822 obf: g._rh
            method_6825: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 822 obf: g._ri
            method_6826: (arg0: number[], arg1: Float32Array) => void;
        },
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_9036[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_9036[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_8675)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8654.id));
                } else if (arg5.isEnabled(EffectType.field_8689)) {
                } else if (arg5.isEnabled(EffectType.field_8684)) {
                } else if (arg5.isEnabled(EffectType.field_8672) || arg5.isEnabled(EffectType.field_8673) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8654.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8670.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_8683)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8655.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8659.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8669.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8678)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8656.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_9629, 0);
            if (arg5.isEnabled(EffectType.field_8678)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8656.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9629,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_8675)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8654.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9629,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_8689)) {
            } else if (arg5.isEnabled(EffectType.field_8684)) {
            } else if (arg5.isEnabled(EffectType.field_8672) || arg5.isEnabled(EffectType.field_8673) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8654.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9629,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8670.id), 1, var1.FLOAT, false, field_9629, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_8683)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8655.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_9629,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8659.id), 2, var1.FLOAT, false, field_9629, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9629,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8669.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9629,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8678)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8656.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9629,
                    44
                );
            }
        }
        arg7.method_6824(arg0, arg5);
        this.method_6847(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_6848(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_6849(arg0, arg5, arg13);
        this.method_6850(arg0, arg5, arg6);
        if (arg14 !== undefined && this.field_9001 !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.field_9001.length; var6++) {
                const var7 = this.field_9001[var6];
                const var8 = arg14[var7.field_8907] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.field_9002 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_9002 - var4) / 3);
                    }
                    var4 = var7.field_9003;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.field_9001.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.field_9003 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_9003 - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.polygonMode, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.incrementActiveBatchesCount();
            arg2.incrementTrianglesCount(this.faceCount);
        }
        if (var2 !== undefined) {
            var2.bindVertexArrayOES(null);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.erd.m
method_7202 = (arg0, arg1): number => {
    if (arg0.field_8907 === undefined) {
        return -1;
    }
    if (arg1.field_8907 === undefined) {
        return 1;
    }
    return arg0.field_8907 - arg1.field_8907;
};
// 822 obf: g.erd.h
class GeometryBatchHInstanceImpl {
    // 822 obf: g.erd.h._sph
    field_9022:
        | {
              method_6827: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_6575: () => void } | undefined,
                  arg3: undefined,
                  arg4: undefined,
                  arg5: unknown,
                  arg6: undefined,
                  arg7: undefined,
                  arg8: undefined,
                  arg9: undefined,
                  arg10: undefined,
                  arg11: undefined,
                  arg12: undefined,
                  arg13: undefined,
                  arg14: undefined
              ) => void;
          }
        | undefined;
    // 822 obf: g.erd.h._cco
    pointLightEffect: { method_6653: (arg0: undefined) => void } | undefined;
    // 822 obf: g.erd.h._hws
    field_9023: undefined;
    // 822 obf: g.erd.h._cdc
    field_9024: undefined;
    // 822 obf: g.erd.h._sqn
    field_9025: undefined;
    // 822 obf: g.erd.h._bi
    field_8725: { method_6575: () => void } | undefined;
    // 822 obf: g.erd.h._hwu
    viewTransforms: undefined;
    // 822 obf: g.erd.h._ewv
    field_8863: undefined;
    // 822 obf: g.erd.h._dtm
    field_8556: undefined;
    // 822 obf: g.erd.h._ccr
    field_8818: undefined;
    // 822 obf: g.erd.h._cct
    field_9026: undefined;
    // 822 obf: g.erd.h._ccu
    field_9027: undefined;
    // 822 obf: g.erd.h._cac
    textureAtlasesInfo: undefined;
    // 822 obf: g.erd.h._ccw
    field_9028: undefined;
    // 822 obf: g.erd.h._sqo
    field_9029: undefined;
    // 822 obf: g.erd.h._hoh
    field_9030: undefined;
    // 822 obf: g.erd.h._hwv
    field_9031: undefined;
    // 822 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 822 obf: g.enc._cdr
    drawEyeDepth!: number;
    // 822 obf: g.enc._ewx
    field_8698: unknown;
    // 822 obf: g.enc._fem
    field_8699!: boolean;
    // 822 obf: g.enc._fen
    field_8700!: number;
    // 822 obf: g.enc._fep
    field_8701!: boolean;

    // 822 obf: g.erd.h.<init>
    constructor() {
        (BrowserRuntime.method_6417 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_9022 = undefined;
        this.pointLightEffect = undefined;
        this.field_9023 = undefined;
        this.field_9024 = undefined;
        this.field_9025 = undefined;
        this.field_8725 = undefined;
        this.viewTransforms = undefined;
        this.field_8863 = undefined;
        this.field_8556 = undefined;
        this.field_8818 = undefined;
        this.field_9026 = undefined;
        this.field_9027 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_9028 = undefined;
        this.field_9029 = undefined;
        this.field_9030 = undefined;
        this.field_9031 = undefined;
    }

    // 822 obf: g.erd.h._cdf
    execute(): void {
        this.pointLightEffect!.method_6653(this.field_9023);
        this.field_9022!.method_6827(
            this.field_9024,
            this.field_9025,
            this.field_8725,
            this.viewTransforms,
            this.field_8863,
            this.field_8698,
            this.field_8556,
            this.field_8818,
            this.field_9026,
            this.field_9027,
            this.textureAtlasesInfo,
            this.field_9028,
            this.field_9029,
            this.field_9030,
            this.field_9031
        );
        this.field_8725!.method_6575();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8505', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 822 obf: g.erd.e
const method_7203 = () => {
    return new GeometryBatchHInstanceImpl();
};
