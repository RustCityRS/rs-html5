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

// 855 obf: h.erd.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 855 obf: h.erd.m
let method_7189: (
    arg0: {
        // 855 obf: h._dsb
        field_8880: number | undefined;
    },
    arg1: {
        // 855 obf: h._dsb
        field_8880: number | undefined;
    }
) => number;

// 855 obf: h.erd.d
let field_9596: number;

// 855 obf: h.erd.g
const field_9597 = new Float32Array(3);
// 855 obf: h.erd.k
const field_9598 = new Float32Array(4);
// 855 obf: h.erd.l
const field_9599 = new EffectList();
// 855 obf: h.erd.c
const field_9600 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9596 = 0; field_9596 < 12; field_9596++) {
    field_9600[field_9596] = AnimationConstants.boneMatrixBuffer[field_9596];
}
// 855 obf: h.erd.b
const field_9601 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9596 = 0; field_9596 < 4; field_9596++) {
    field_9601[field_9596] = AnimationConstants.field_8796[field_9596];
}
// 855 obf: h.erd.a
let field_9602 = 0;
field_9602 += 12;
field_9602 += 4;
field_9602 += 4;
field_9602 += 4;
field_9602 += 8;
field_9602 += 8;
field_9602 += 4;
field_9602 += 1;
field_9602 += 2;
field_9602 += 1;
// 855 obf: h.erd
export class GeometryBatch {
    // 855 obf: h.erd._cab
    faceCount: number;
    // 855 obf: h.erd._sot
    private field_9006: number[] | undefined;
    // 855 obf: h.erd._sou
    field_8966: number;
    // 855 obf: h.erd._sov
    private field_9007:
        | {
              field_8977: number | undefined;
              field_8978: unknown;
              field_8979: number;
              field_8957: number;
              field_8980: number;
              field_8981: number;
              v: number;
              field_8982: number;
              field_8983: number;
              field_8984: number;
              field_8985: number;
              field_8986: number;
              field_8987: number;
              field_8988: number;
              field_8989: number;
              field_8990: number;
              field_8991: number;
              field_8992: number | undefined;
              field_8993: number;
              field_8994: number;
          }[][]
        | undefined;
    // 855 obf: h.erd._hvf
    field_8967: number;
    // 855 obf: h.erd._hvh
    field_8968: number[];
    // 855 obf: h.erd._sow
    field_9008: Int32Array | undefined;
    // 855 obf: h.erd._soy
    field_8969: number;
    // 855 obf: h.erd._spa
    field_8970: number[];
    // 855 obf: h.erd._dcd
    alphaMode!: number;
    // 855 obf: h.erd._dtm
    field_8528!: number;
    // 855 obf: h.erd._dbc
    blendMode!: number;
    // 855 obf: h.erd._spc
    field_8971!: boolean;
    // 855 obf: h.erd._dsr
    field_8519!: boolean;
    // 855 obf: h.erd._dsp
    field_8518!: boolean;
    // 855 obf: h.erd._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 855 obf: h.erd._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 855 obf: h.erd._caf
    field_8972!: number;
    // 855 obf: h.erd._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 855 obf: h.erd._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 855 obf: h.erd._hvr
    field_8973!: number;
    // 855 obf: h.erd._cai
    field_9009!: Record<string, unknown>;
    // 855 obf: h.erd._hva
    field_9010: { field_8995: GeometryBatch; field_8880: number | undefined }[] | undefined;
    // 855 obf: h.erd._hvb
    field_8974: { field_8880: number; field_8975: number; field_8976: number }[] | undefined;
    // 855 obf: h.erd._hvn
    field_9011!: number;
    // 855 obf: h.erd._hvo
    field_9012!: number;

    // 855 obf: h.erd.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 855 obf: h._cab
            faceCount: number;
            // 855 obf: h._sou
            field_8966: number;
            // 855 obf: h._hvf
            field_8967: number;
            // 855 obf: h._hvh
            field_8968: number[];
            // 855 obf: h._soy
            field_8969: number;
            // 855 obf: h._spa
            field_8970: number[];
            // 855 obf: h._dcd
            alphaMode: number;
            // 855 obf: h._dtm
            field_8528: number;
            // 855 obf: h._dbc
            blendMode: number;
            // 855 obf: h._spc
            field_8971: boolean;
            // 855 obf: h._dsr
            field_8519: boolean;
            // 855 obf: h._dsp
            field_8518: boolean;
            // 855 obf: h._cad
            arrayBufferData: ArrayBuffer;
            // 855 obf: h._caf
            field_8972: number;
            // 855 obf: h._hvq
            indexBufferData: ArrayBuffer;
            // 855 obf: h._hvr
            field_8973: number;
            // 855 obf: h._hvb
            field_8974: { field_8880: number; field_8975: number; field_8976: number }[];
        },
        arg5?: number,
        arg6?: AssetTransferBuffer
    ) {
        this.faceCount = 0;
        this.field_9006 = new Array<number>(0);
        this.field_8966 = 0;
        this.field_9007 = new Array<
            {
                field_8977: number | undefined;
                field_8978: unknown;
                field_8979: number;
                field_8957: number;
                field_8980: number;
                field_8981: number;
                v: number;
                field_8982: number;
                field_8983: number;
                field_8984: number;
                field_8985: number;
                field_8986: number;
                field_8987: number;
                field_8988: number;
                field_8989: number;
                field_8990: number;
                field_8991: number;
                field_8992: number | undefined;
                field_8993: number;
                field_8994: number;
            }[]
        >(0);
        this.field_8967 = 1;
        this.field_8968 = new Array<number>(0);
        this.field_9008 = undefined;
        this.field_8969 = 1;
        this.field_8970 = new Array<number>(0);

        this.field_9009 = {};
        this.field_9010 = undefined;
        this.field_8974 = undefined;
        this.init(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 855 obf: h.erd._bg
    init(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 855 obf: h._cab
            faceCount: number;
            // 855 obf: h._sou
            field_8966: number;
            // 855 obf: h._hvf
            field_8967: number;
            // 855 obf: h._hvh
            field_8968: number[];
            // 855 obf: h._soy
            field_8969: number;
            // 855 obf: h._spa
            field_8970: number[];
            // 855 obf: h._dcd
            alphaMode: number;
            // 855 obf: h._dtm
            field_8528: number;
            // 855 obf: h._dbc
            blendMode: number;
            // 855 obf: h._spc
            field_8971: boolean;
            // 855 obf: h._dsr
            field_8519: boolean;
            // 855 obf: h._dsp
            field_8518: boolean;
            // 855 obf: h._cad
            arrayBufferData: ArrayBuffer;
            // 855 obf: h._caf
            field_8972: number;
            // 855 obf: h._hvq
            indexBufferData: ArrayBuffer;
            // 855 obf: h._hvr
            field_8973: number;
            // 855 obf: h._hvb
            field_8974: { field_8880: number; field_8975: number; field_8976: number }[];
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
            this.field_8528 = arg0.method_6439();
            this.blendMode = arg0.getBlendMode();
            this.field_8971 = arg0.method_6433() > 0;
            this.field_8519 = arg0.method_6703();
            this.field_8518 = arg0.method_6702();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_8528 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_8971 = false;
            this.field_8519 = false;
            this.field_8518 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_8966 = arg4.field_8966;
            this.field_8967 = arg4.field_8967;
            this.field_8968 = arg4.field_8968;
            this.field_8969 = arg4.field_8969;
            this.field_8970 = arg4.field_8970;
            this.alphaMode = arg4.alphaMode;
            this.field_8528 = arg4.field_8528;
            this.blendMode = arg4.blendMode;
            this.field_8971 = arg4.field_8971;
            this.field_8519 = arg4.field_8519;
            this.field_8518 = arg4.field_8518;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_8972 = arg4.field_8972;
            this.indexBufferData = arg4.indexBufferData;
            this.field_8973 = arg4.field_8973;
            this.field_8974 = arg4.field_8974;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_8966 = arg6.g2();
            this.field_8967 = arg6.g2();
            this.field_8968 = [];
            for (let var1 = 0; var1 < this.field_8967 - 1; var1++) {
                this.field_8968[arg6.g2()] = arg6.g2();
            }
            this.field_8969 = arg6.g2();
            this.field_8970 = [];
            for (let var2 = 0; var2 < this.field_8969 - 1; var2++) {
                this.field_8970[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_8528 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_9011 = arg6.g1();
            this.field_9012 = arg6.g1();
            this.field_8971 = arg6.g1() === 1;
            this.field_8519 = arg6.g1() === 1;
            this.field_8518 = arg6.g1() === 1;
            const var3 = arg6.g2();
            if (var3 > 0) {
                this.field_8974 = new Array<{ field_8880: number; field_8975: number; field_8976: number }>(var3);
                for (let var4 = 0; var4 < this.field_8974.length; var4++) {
                    this.field_8974[var4] = {
                        field_8880: arg6.g4(),
                        field_8975: arg6.g4(),
                        field_8976: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_8528 = arg3.method_6439();
            this.blendMode = arg3.getBlendMode();
            this.field_8971 = arg3.method_6819();
            this.field_8519 = arg3.method_6703();
            this.field_8518 = arg3.method_6702();
            this.field_9010 = new Array(0);
            this.method_6822(arg3, arg5);
        } else {
            throw new Error('2944 ');
        }
    }

    // 855 obf: h.erd._glw
    getFaceCount(): number {
        return this.faceCount;
    }

    // 855 obf: h.erd._spd
    method_6817(arg0: number): number {
        return this.field_9006![arg0];
    }

    // 855 obf: h.erd._spf
    method_6818(): number {
        return this.field_8966;
    }

    // 855 obf: h.erd._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 855 obf: h.erd._dvu
    method_6439(): number {
        return this.field_8528;
    }

    // 855 obf: h.erd._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: h.erd._spg
    method_6819(): boolean {
        return this.field_8971;
    }

    // 855 obf: h.erd._rqt
    method_6703(): boolean {
        return this.field_8519;
    }

    // 855 obf: h.erd._rqs
    method_6702(): boolean {
        return this.field_8518;
    }

    // 855 obf: h.erd._hvy
    method_6820(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 855 obf: h.erd._hwa
    method_6821(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 855 obf: h.erd._hwb
    method_6822(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_8966 += arg0.method_6818();
        this.field_9010!.push({
            field_8995: arg0,
            field_8880: arg1
        });
    }

    // 855 obf: h.erd._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_8966: number;
        field_8967: number;
        field_8968: number[];
        field_8969: number;
        field_8970: number[];
        alphaMode: number;
        field_8528: number;
        blendMode: number;
        field_8971: boolean;
        field_8519: boolean;
        field_8518: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_8972: number;
        indexBufferData: ArrayBuffer | undefined;
        field_8973: number;
        field_8974: { field_8880: number; field_8975: number; field_8976: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_8966: this.field_8966,
            field_8967: this.field_8967,
            field_8968: this.field_8968,
            field_8969: this.field_8969,
            field_8970: this.field_8970,
            alphaMode: this.alphaMode,
            field_8528: this.field_8528,
            blendMode: this.blendMode,
            field_8971: this.field_8971,
            field_8519: this.field_8519,
            field_8518: this.field_8518,
            arrayBufferData: var1,
            field_8972: this.field_8972,
            indexBufferData: var2,
            field_8973: this.field_8973,
            field_8974: this.field_8974
        };
    }

    // 855 obf: h.erd._dsf
    serializeToPacket(arg0: {
        // 855 obf: h._lhi
        p2: (arg0: number) => void;

        // 855 obf: h._lhh
        p1: (arg0: number) => void;

        // 855 obf: h._loz
        p4: (arg0: number) => void;

        // 855 obf: h._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_8966);
        arg0.p2(this.field_8967);
        for (let var1 = 0; var1 < this.field_8968.length; var1++) {
            if (this.field_8968[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8968[var1]);
            }
        }
        arg0.p2(this.field_8969);
        for (let var2 = 0; var2 < this.field_8970.length; var2++) {
            if (this.field_8970[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_8970[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8528);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_9011);
        arg0.p1(this.field_9012);
        arg0.p1(this.field_8971 ? 1 : 0);
        arg0.p1(this.field_8519 ? 1 : 0);
        arg0.p1(this.field_8518 ? 1 : 0);
        if (this.field_8974 !== undefined) {
            arg0.p2(this.field_8974.length);
            for (let var3 = 0; var3 < this.field_8974.length; var3++) {
                arg0.p4(this.field_8974[var3].field_8880);
                arg0.p4(this.field_8974[var3].field_8975);
                arg0.p4(this.field_8974[var3].field_8976);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 855 obf: h.erd._hwe
    method_6823(): boolean {
        if (this.field_8967 > 1 || this.field_8969 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: h.erd._hwg
    method_6824(): number {
        return this.field_8972 + this.field_8973;
    }

    // 855 obf: h.erd._hwi
    method_6825(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_8971 !== arg0.method_6819()) {
            return false;
        }
        if (this.field_8519 !== arg0.method_6703()) {
            return false;
        }
        if (this.field_8518 !== arg0.method_6702()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8528 !== arg0.method_6439()) {
            return false;
        }
        return true;
    }

    // 855 obf: h.erd._hwj
    method_6826(): void {
        this.field_9010!.sort(method_7189);
        this.arrayBufferData = new ArrayBuffer(this.field_8966 * field_9602);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_9010!.length; var7++) {
            const var8 = this.field_9010![var7].field_8995;
            const var9 = this.field_9010![var7].field_8880;
            const buffer = var8.method_6821();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9602;
            if (var9 !== undefined && (var7 === 0 || this.field_9010![var7 - 1].field_8880 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_9010!.length - 1 || this.field_9010![var7 + 1].field_8880 !== var9)) {
                if (this.field_8974 === undefined) {
                    this.field_8974 = new Array<{ field_8880: number; field_8975: number; field_8976: number }>(0);
                }
                this.field_8974.push({
                    field_8880: var9,
                    field_8975: var5,
                    field_8976: var4
                });
            }
            const buffer2 = var8.method_6820();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_8967 = 1;
        this.field_8968 = [];
        this.field_8969 = 1;
        this.field_8970 = [];
        this.field_9010 = undefined;
    }

    // 855 obf: h.erd._spj
    method_6827(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_8971 !== arg1.method_6433() > 0) {
                return false;
            }
            if (this.field_8519 !== arg1.method_6703()) {
                return false;
            }
            if (this.field_8518 !== arg1.method_6702()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_8528 !== arg1.method_6439()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_8968[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_8968[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_8968[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_8967 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8970[arg3] === undefined && this.field_8969 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_9006!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_8968[arg2[0]] === undefined) {
                this.field_8968[arg2[0]] = this.field_8967++;
            }
            if (arg2[1] !== undefined && this.field_8968[arg2[1]] === undefined) {
                this.field_8968[arg2[1]] = this.field_8967++;
            }
            if (arg2[2] !== undefined && this.field_8968[arg2[2]] === undefined) {
                this.field_8968[arg2[2]] = this.field_8967++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8970[arg3] === undefined) {
                this.field_8970[arg3] = this.field_8969++;
            }
        }
        return true;
    }

    // 855 obf: h.erd._spl
    method_6828(arg0: {
        // 855 obf: h._gmu
        method_6799: () => unknown;

        // 855 obf: h._pii
        method_6800: (arg0: unknown) => number;
    }): void {
        if (arg0.method_6799()) {
            this.field_9006!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_6800(arg0_2) - arg0.method_6800(arg1);
            });
        }
    }

    // 855 obf: h.erd._spn
    method_6829(
        arg0: {
            // 855 obf: h._gms
            method_6801: (arg0: number) => number | undefined;

            // 855 obf: h._gmg
            getFaceMaterial: (arg0: number) => number;

            // 855 obf: h._gmq
            method_6802: (arg0: number) => boolean;

            // 855 obf: h._gmo
            method_6803: (arg0: number, arg1: Material | undefined) => number;

            // 855 obf: h._gmp
            method_6804: (arg0: number) => boolean;

            // 855 obf: h._glz
            method_6805: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 855 obf: h._gmb
            method_6806: (arg0: number, arg1: Float32Array) => void;

            // 855 obf: h._bib
            method_6793: (arg0: number) => number;

            // 855 obf: h._glx
            method_6807: (arg0: number, arg1: number) => number;

            // 855 obf: h._glq
            method_6808: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_9005: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_9006!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_9006!.length; var7++) {
            const var8 = this.field_9006![var7];
            const var9 = arg0.method_6801(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_6426();
                    var12 = var3.method_6427();
                    if (arg3 !== undefined) {
                        if (var3.method_6446()) {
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
                        if (var3.method_6447()) {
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

            if (arg0.method_6802(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_6803(var8, var3);
            }
            const var17 = arg0.method_6804(var8);
            arg1[var8] = arg0.method_6805(var8);
            arg0.method_6806(var8, var6);
            const var18 = arg0.method_6793(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_8709 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_8709 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_6433();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_6807(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_9005: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_9005, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_6808(var25);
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
                let var31 = this.field_9007![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_9007![var25] = var31 = new Array<{
                        // 855 obf: h._spq
                        field_8977: number | undefined;
                        // 855 obf: h._sps
                        field_8978: unknown;
                        // 855 obf: h._spu
                        field_8979: number;
                        // 855 obf: h._bii
                        field_8957: number;
                        // 855 obf: h._spv
                        field_8980: number;
                        // 855 obf: h._gmc
                        field_8981: number;
                        // 855 obf: h._gmd
                        v: number;
                        // 855 obf: h._spw
                        field_8982: number;
                        // 855 obf: h._spx
                        field_8983: number;
                        // 855 obf: h._spz
                        field_8984: number;
                        // 855 obf: h._sqa
                        field_8985: number;
                        // 855 obf: h._sqb
                        field_8986: number;
                        // 855 obf: h._sqc
                        field_8987: number;
                        // 855 obf: h._sqd
                        field_8988: number;
                        // 855 obf: h._sqf
                        field_8989: number;
                        // 855 obf: h._sqg
                        field_8990: number;
                        // 855 obf: h._sqi
                        field_8991: number;
                        // 855 obf: h._sqk
                        field_8992: number | undefined;
                        // 855 obf: h._sql
                        field_8993: number;
                        // 855 obf: h._hlt
                        field_8994: number;
                    }>(0);
                    var30 = this.field_8966++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_8978 === var9 && var34.field_8979 === var10 && var34.field_8982 === var19 && var34.field_8983 === var20 && var34.field_8984 === var21 && var34.field_8985 === var22 && var34.field_8981 === var27 && var34.v === var28 && var34.field_8957 === var2 && var34.field_8980 === var18 && var34.field_8992 === var29 && var34.field_8993 === var26 && var34.field_8994 === var23) {
                            var30 = var34.field_8977;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_8966++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_8977: var30,
                        field_8978: var9,
                        field_8979: var10,
                        field_8957: var2,
                        field_8980: var18,
                        field_8981: var27,
                        v: var28,
                        field_8982: var19,
                        field_8983: var20,
                        field_8984: var21,
                        field_8985: var22,
                        field_8986: var13,
                        field_8987: var14,
                        field_8988: var15,
                        field_8989: var1,
                        field_8990: var11,
                        field_8991: var12,
                        field_8992: var29,
                        field_8993: var26,
                        field_8994: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 855 obf: h.erd._hwm
    method_6830(
        arg0: {
            // 855 obf: h._gll
            method_6809: (arg0: number) => number;

            // 855 obf: h._gln
            method_6810: (arg0: number) => number;

            // 855 obf: h._glp
            method_6811: (arg0: number) => number;

            // 855 obf: h._bhz
            method_6792: (arg0: number) => number;
        },
        arg1: { field_9005: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_6830(
        this: GeometryBatch,
        arg0: {
            // 855 obf: h._gll
            method_6809: (arg0: number) => number;

            // 855 obf: h._gln
            method_6810: (arg0: number) => number;

            // 855 obf: h._glp
            method_6811: (arg0: number) => number;

            // 855 obf: h._bhz
            method_6792: (arg0: number) => number;
        },
        arg1: { field_9005: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_8966 * field_9602);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_9007!.length; var7++) {
            const var8 = this.field_9007![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_8977! * field_9602;
                let var12 = var11 / 4;
                const var13 = arg0.method_6809(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_6810(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_6811(var7);
                var3[var12++] = var15;

                if (var10.field_8992! > -1) {
                    var1 = arg2[var10.field_8992!];
                } else {
                    var1 = arg1[var7].field_9005;
                }
                this.method_6831(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.field_8994;
                var11 = 4 * var12++;

                if (var10.field_8957 !== undefined) {
                    var2 = var10.field_8957;
                } else {
                    var2 = var10.field_8993;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.field_8981;
                var3[var12++] = var10.v;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_8986;
                var4[var16++] = var10.field_8989;
                let var17 = var10.field_8990 * 8192;
                var17 += 32768;
                let var18 = var10.field_8991 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_8982;
                var6[var11++] = var10.field_8983;
                var6[var11++] = var10.field_8984;
                var6[var11++] = var10.field_8985;
                var6[var11++] = var10.field_8987;
                if (arg0.method_6792(var7) !== undefined) {
                    var6[var11++] = this.field_8968[arg0.method_6792(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_8980 !== undefined) {
                    var6[var11++] = this.field_8970[var10.field_8980];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_9602 !== 0) {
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
        this.field_9006 = undefined;
        this.field_9007 = undefined;
    }

    // 855 obf: h.erd._sqm
    method_6831(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 855 obf: h.erd._ccj
    uploadState(arg0: {
        // 855 obf: h.gl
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
        this.field_8972 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_8973 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 855 obf: h.erd._kb
    destroy(arg0?: {
        // 855 obf: h._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 855 obf: h.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_9009) {
                    var1.deleteVertexArrayOES(this.field_9009[var2]);
                }
                this.field_9009 = {};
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

    // 855 obf: h.erd.transform
    transform(arg0: number[] | Float32Array | undefined): void {
        const var1 = field_9602 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8966; var3++) {
            field_9597[0] = var2[var3 * var1 + 0];
            field_9597[1] = var2[var3 * var1 + 1];
            field_9597[2] = var2[var3 * var1 + 2];
            mat4_.multiplyVec3(arg0 as number[] | Float32Array<ArrayBufferLike>, field_9597);
            var2[var3 * var1 + 0] = field_9597[0];
            var2[var3 * var1 + 1] = field_9597[1];
            var2[var3 * var1 + 2] = field_9597[2];
        }
    }

    // 855 obf: h.erd.translate
    translate(arg0: number[]): void {
        const var1 = field_9602 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8966; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 855 obf: h.erd.rotate
    rotate(arg0: number[] | Float32Array, arg1: boolean): void {
        const var1 = field_9602 / 4;
        const var2 = field_9602 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8966; var5++) {
            field_9597[0] = var3[var5 * var1 + 0];
            field_9597[1] = var3[var5 * var1 + 1];
            field_9597[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_9597);
            var3[var5 * var1 + 0] = field_9597[0];
            var3[var5 * var1 + 1] = field_9597[1];
            var3[var5 * var1 + 2] = field_9597[2];
            if (arg1) {
                field_9597[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9597[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9597[2] = 0;
                const var6 = vec3.dot(field_9597, field_9597);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9597[0] *= var7;
                field_9597[1] *= var7;
                field_9597[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_9597);
                this.method_6831(var4, var5 * var2 + 6, field_9597[0], field_9597[1], field_9597[2]);
            }
        }
    }

    // 855 obf: h.erd._dsg
    zoneAngle(arg0: number, arg1: boolean): void {
        const var1 = field_9602 / 4;
        const var2 = field_9602 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_8966; var5++) {
            field_9597[0] = var3[var5 * var1 + 0];
            field_9597[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_9597[2];
                var3[var5 * var1 + 2] = -field_9597[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_9597[0];
                var3[var5 * var1 + 2] = -field_9597[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_9597[2];
                var3[var5 * var1 + 2] = field_9597[0];
            }

            if (arg1) {
                field_9597[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_9597[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_9597[2] = 0;
                const var6 = vec3.dot(field_9597, field_9597);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_9597[0] *= var7;
                field_9597[1] *= var7;
                field_9597[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_9597[2];
                    field_9597[2] = -field_9597[0];
                    field_9597[0] = var8;
                } else if (arg0 == 2) {
                    field_9597[0] = -field_9597[0];
                    field_9597[2] = -field_9597[2];
                } else if (arg0 == 3) {
                    const var9 = -field_9597[2];
                    field_9597[2] = field_9597[0];
                    field_9597[0] = var9;
                }

                this.method_6831(var4, var5 * var2 + 6, field_9597[0], field_9597[1], field_9597[2]);
            }
        }
    }

    // 855 obf: h.erd._hwp
    method_6832(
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
    method_6832(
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
        const var1 = field_9602 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_8966; var3++) {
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

    // 855 obf: h.erd._hwr
    method_6833(arg0: {
        // 855 obf: h._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 855 obf: h._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_9602 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_8966; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_9602 + 44] === 1;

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

    // 855 obf: h.erd._cdp
    gatherDrawCommands(
        arg0: {
            // 855 obf: h._gyx
            method_6812: () => number;
            // 855 obf: h._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 855 obf: h.id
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
            // 855 obf: h._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 855 obf: h._gyx
            method_6812: () => number;
            // 855 obf: h._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 855 obf: h.id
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
            // 855 obf: h._rm
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_9599.reset();
        arg4.copyState(field_9599);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_8842;
        if ((field_9599.isEnabled(EffectType.field_8656) || field_9599.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9599.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_8843;
        }
        if (this.field_8518 || !arg2.method_6667()) {
            field_9599.disable(EffectType.field_8645);
            field_9599.disable(EffectType.field_8646);
            field_9599.disable(EffectType.SPECULAR_LIGHTING);
            field_9599.disable(EffectType.POINT_LIGHTING);
            field_9599.disable(EffectType.SHADOW_MAP);
            field_9599.enable(EffectType.field_8647);
        }
        if ((field_9599.isEnabled(EffectType.field_8656) || field_9599.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9599.isDisabled(EffectType.field_8662) && field_9599.isDisabled(EffectType.field_8657)) {
            if (this.field_8971 === true) {
                if (field_9599.isEnabled(EffectType.field_8646)) {
                    field_9599.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9599.enable(EffectType.field_8666);
                }
            }
            if (this.field_8519) {
                if (arg2.isEffectEnabled(EffectId.field_8693)) {
                    field_9599.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9599.enable(EffectType.field_8666);
                }
            }
        }
        const var3 = this.field_8528;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9599.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9599.enable(EffectType.field_8665);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_9599);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_8710, method_7190);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.getEffect(EffectId.POINTLIGHT);
        const var9 = var8.method_6640();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_6812();
        }
        (var6 as { field_8672: boolean }).field_8672 = var1;
        (var6 as { field_8673: number }).field_8673 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_8671: unknown }).field_8671 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_8995: GeometryBatch }).field_8995 = this;
        (var6 as { pointLightEffect: unknown }).pointLightEffect = var8;
        (var6 as { field_8996: unknown }).field_8996 = var9;
        (var6 as { field_8997: unknown }).field_8997 = var4;
        (var6 as { field_8998: boolean }).field_8998 = var1;
        (var6 as { field_8698: unknown }).field_8698 = arg1;
        (var6 as { priority: number }).priority = var2;
        (
            var6 as {
                viewTransforms: {
                    // 855 obf: h._rxz
                    method_6667: () => unknown;

                    // 855 obf: h._ryh
                    isEffectEnabled: (arg0: number) => unknown;
                };
            }
        ).viewTransforms = arg2;
        (
            var6 as {
                field_8836: {
                    // 855 obf: h.id
                    id: number;
                };
            }
        ).field_8836 = arg3;
        (var6 as { field_8528: number }).field_8528 = var3;
        (var6 as { field_8791: unknown }).field_8791 = arg5;
        (var6 as { field_8999: unknown }).field_8999 = arg6;
        (var6 as { field_9000: unknown }).field_9000 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_9001: number[] }).field_9001 = arg9;
        (var6 as { field_9002: unknown }).field_9002 = arg10;
        (
            var6 as {
                field_9003: {
                    // 855 obf: h._rm
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_9003 = arg11;
        (var6 as { field_9004: unknown }).field_9004 = arg12;
        return var6;
    }

    // 855 obf: h.erd._cdt
    method_6834(
        arg0: {
            // 855 obf: h.gl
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

            // 855 obf: h._dkc
            setBlendState: (arg0: boolean) => void;

            // 855 obf: h._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 855 obf: h._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 855 obf: h._dkx
            getViewportSize: () => unknown;
            // 855 obf: h._szw
            polygonMode: unknown;

            // 855 obf: h._dln
            incrementActiveBatchesCount: () => void;

            // 855 obf: h._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: {
            // 855 obf: h._rxz
            method_6667: () => boolean;

            // 855 obf: h._ryh
            isEffectEnabled: (arg0: number) => boolean;

            // 855 obf: h._rxy
            method_6600: (arg0: {
                // 855 obf: h._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 855 obf: h._ryi
            method_6673: (
                arg0: number,
                arg1: {
                    // 855 obf: h._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 855 obf: h._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6622: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg2: {
            // 855 obf: h.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 855 obf: h._pes
            method_6813: (
                arg0: {
                    // 855 obf: h._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 855 obf: h._nky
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
            // 855 obf: h._rm
            isModifiesAlpha: () => boolean;

            // 855 obf: h._rh
            method_6814: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 855 obf: h._ri
            method_6815: (arg0: number[], arg1: Float32Array) => void;
        },
        arg11: number[]
    ): boolean {
        field_9599.reset();
        arg3.copyState(field_9599);
        let var1 = false;
        if ((field_9599.isEnabled(EffectType.field_8656) || field_9599.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_9599.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_8518 || !arg1.method_6667()) {
            field_9599.disable(EffectType.field_8645);
            field_9599.disable(EffectType.field_8646);
            field_9599.disable(EffectType.SPECULAR_LIGHTING);
            field_9599.disable(EffectType.POINT_LIGHTING);
            field_9599.disable(EffectType.SHADOW_MAP);
            field_9599.enable(EffectType.field_8647);
        }
        if ((field_9599.isEnabled(EffectType.field_8656) || field_9599.isEnabled(EffectType.TEXTURE_ATLAS)) && field_9599.isDisabled(EffectType.field_8657) && field_9599.isDisabled(EffectType.field_8662)) {
            if (this.field_8971 === true) {
                if (field_9599.isEnabled(EffectType.field_8646)) {
                    field_9599.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_9599.enable(EffectType.field_8666);
                }
            }
            if (this.field_8519) {
                if (arg1.isEffectEnabled(EffectId.field_8693)) {
                    field_9599.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_9599.enable(EffectType.field_8666);
                }
            }
        }
        const var2 = this.field_8528;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_9599.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_9599.enable(EffectType.field_8665);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_9599);
        const var4 = var3.getEffectList();
        const var5 = var4.method_6465(field_9599);
        (
            this.method_6816 as ((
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
                typeof this.method_6816
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 855 obf: h.erd._sqq
    method_6835(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_8968.length; var2++) {
            if (this.field_8968[var2] !== undefined) {
                var1++;
            }
        }
        this.field_9008 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_8968.length; var4++) {
            if (this.field_8968[var4] == undefined) {
                continue;
            }
            this.field_9008[var3++] = var4;
            this.field_9008[var3++] = this.field_8968[var4];
        }
        (this.field_8968 as number[] & { field_9008: Int32Array<ArrayBufferLike> }).field_9008 = this.field_9008;
    }

    // 855 obf: h.erd._sqs
    method_6836(
        arg0: {
            // 855 obf: h._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 855 obf: h._rxy
            method_6600: (arg0: {
                // 855 obf: h._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 855 obf: h._ryi
            method_6673: (
                arg0: number,
                arg1: {
                    // 855 obf: h._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 855 obf: h._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6622: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_8648)) {
        } else if (arg1.isEnabled(EffectType.field_8662)) {
        } else if (arg1.isEnabled(EffectType.field_8657)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_8645)) || arg1.isEnabled(EffectType.field_8646)) {
                arg2.method_6600(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_6673(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_6622(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_6673(EffectId.field_8715, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8649)) {
                arg2.method_6673(EffectId.field_8718, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_6673(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_8650)) {
                arg2.method_6673(EffectId.field_8650, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_6673(EffectId.field_8693, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_8653)) {
            arg0.setUniform(ShaderElement.field_8585, ReflectionManager.method_6717());
        }
    }

    // 855 obf: h.erd._squ
    method_6837(
        arg0: {
            // 855 obf: h._nky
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
        if (arg1.isEnabled(EffectType.field_8648) || (!arg1.isEnabled(EffectType.field_8662) && !arg1.isEnabled(EffectType.field_8657) && (arg1.isEnabled(EffectType.field_8645) || arg1.isEnabled(EffectType.field_8646) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_8539, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_8549, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_8656)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_8597, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_8597, field_9598);
            }
        }
    }

    // 855 obf: h.erd._sqw
    method_6838(
        arg0: {
            // 855 obf: h._nky
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 855 obf: h._rh
            method_6814: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 855 obf: h._ri
            method_6815: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_8651)) {
            if (this.field_8968 !== undefined && this.field_9008 === undefined) {
                this.method_6835();
            }
            if (this.field_8967 > 1) {
                arg2.method_6814(this.field_8968, -1, field_9600);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_9600);
            if (arg1.isEnabled(EffectType.field_8656)) {
                if (this.field_8969 > 1) {
                    arg2.method_6815(this.field_8970, field_9601);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_9601);
            }
        }
    }

    // 855 obf: h.erd._sqy
    method_6839(
        arg0: {
            // 855 obf: h._nky
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 855 obf: h.erd._cdu
    method_6816(
        arg0: {
            // 855 obf: h._nkh
            getAttributeLocation: (arg0: number) => number;

            // 855 obf: h._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 855 obf: h.gl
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

            // 855 obf: h._dkc
            setBlendState: (arg0: boolean) => void;

            // 855 obf: h._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 855 obf: h._dmk
            incrementEnabledVAttAttrCount: () => void;

            // 855 obf: h._dkx
            getViewportSize: () => unknown;
            // 855 obf: h._szw
            polygonMode: unknown;

            // 855 obf: h._dln
            incrementActiveBatchesCount: () => void;

            // 855 obf: h._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 855 obf: h._rxy
            method_6600: (arg0: {
                // 855 obf: h._nky
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 855 obf: h._ryi
            method_6673: (
                arg0: number,
                arg1: {
                    // 855 obf: h._nky
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 855 obf: h._qow
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_6622: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 855 obf: h.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 855 obf: h._pes
            method_6813: (
                arg0: {
                    // 855 obf: h._nkh
                    getAttributeLocation: (arg0: number) => number;

                    // 855 obf: h._nky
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
            // 855 obf: h._rh
            method_6814: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 855 obf: h._ri
            method_6815: (arg0: number[], arg1: Float32Array) => void;
        },
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_9009[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_9009[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_8648)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8627.id));
                } else if (arg5.isEnabled(EffectType.field_8662)) {
                } else if (arg5.isEnabled(EffectType.field_8657)) {
                } else if (arg5.isEnabled(EffectType.field_8645) || arg5.isEnabled(EffectType.field_8646) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8627.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8643.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_8656)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8628.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8632.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8642.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8651)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_8629.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_9602, 0);
            if (arg5.isEnabled(EffectType.field_8651)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8629.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9602,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_8648)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8627.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9602,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_8662)) {
            } else if (arg5.isEnabled(EffectType.field_8657)) {
            } else if (arg5.isEnabled(EffectType.field_8645) || arg5.isEnabled(EffectType.field_8646) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8627.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9602,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8643.id), 1, var1.FLOAT, false, field_9602, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_8656)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8628.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_9602,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_8632.id), 2, var1.FLOAT, false, field_9602, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_9602,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8642.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9602,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_8651)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_8629.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9602,
                    44
                );
            }
        }
        arg7.method_6813(arg0, arg5);
        this.method_6836(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_6837(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_6838(arg0, arg5, arg13);
        this.method_6839(arg0, arg5, arg6);
        if (arg14 !== undefined && this.field_8974 !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.field_8974.length; var6++) {
                const var7 = this.field_8974[var6];
                const var8 = arg14[var7.field_8880] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.field_8975 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_8975 - var4) / 3);
                    }
                    var4 = var7.field_8976;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.field_8974.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.field_8976 - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.field_8976 - var4) / 3);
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

// 855 obf: h.erd.m
method_7189 = (arg0, arg1): number => {
    if (arg0.field_8880 === undefined) {
        return -1;
    }
    if (arg1.field_8880 === undefined) {
        return 1;
    }
    return arg0.field_8880 - arg1.field_8880;
};
// 855 obf: h.erd.h
class GeometryBatchHInstanceImpl {
    // 855 obf: h.erd.h._sph
    field_8995:
        | {
              method_6816: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_6564: () => void } | undefined,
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
    // 855 obf: h.erd.h._cco
    pointLightEffect: { method_6642: (arg0: undefined) => void } | undefined;
    // 855 obf: h.erd.h._hws
    field_8996: undefined;
    // 855 obf: h.erd.h._cdc
    field_8997: undefined;
    // 855 obf: h.erd.h._sqn
    field_8998: undefined;
    // 855 obf: h.erd.h._bi
    field_8698: { method_6564: () => void } | undefined;
    // 855 obf: h.erd.h._hwu
    viewTransforms: undefined;
    // 855 obf: h.erd.h._ewv
    field_8836: undefined;
    // 855 obf: h.erd.h._dtm
    field_8528: undefined;
    // 855 obf: h.erd.h._ccr
    field_8791: undefined;
    // 855 obf: h.erd.h._cct
    field_8999: undefined;
    // 855 obf: h.erd.h._ccu
    field_9000: undefined;
    // 855 obf: h.erd.h._cac
    textureAtlasesInfo: undefined;
    // 855 obf: h.erd.h._ccw
    field_9001: undefined;
    // 855 obf: h.erd.h._sqo
    field_9002: undefined;
    // 855 obf: h.erd.h._hoh
    field_9003: undefined;
    // 855 obf: h.erd.h._hwv
    field_9004: undefined;
    // 855 obf: h.enc._ccl
    shaderTypeID: unknown;
    // 855 obf: h.enc._cdr
    drawEyeDepth!: number;
    // 855 obf: h.enc._ewx
    field_8671: unknown;
    // 855 obf: h.enc._fem
    field_8672!: boolean;
    // 855 obf: h.enc._fen
    field_8673!: number;
    // 855 obf: h.enc._fep
    field_8674!: boolean;

    // 855 obf: h.erd.h.<init>
    constructor() {
        (BrowserRuntime.method_6406 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_8995 = undefined;
        this.pointLightEffect = undefined;
        this.field_8996 = undefined;
        this.field_8997 = undefined;
        this.field_8998 = undefined;
        this.field_8698 = undefined;
        this.viewTransforms = undefined;
        this.field_8836 = undefined;
        this.field_8528 = undefined;
        this.field_8791 = undefined;
        this.field_8999 = undefined;
        this.field_9000 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_9001 = undefined;
        this.field_9002 = undefined;
        this.field_9003 = undefined;
        this.field_9004 = undefined;
    }

    // 855 obf: h.erd.h._cdf
    execute(): void {
        this.pointLightEffect!.method_6642(this.field_8996);
        this.field_8995!.method_6816(
            this.field_8997,
            this.field_8998,
            this.field_8698,
            this.viewTransforms,
            this.field_8836,
            this.field_8671,
            this.field_8528,
            this.field_8791,
            this.field_8999,
            this.field_9000,
            this.textureAtlasesInfo,
            this.field_9001,
            this.field_9002,
            this.field_9003,
            this.field_9004
        );
        this.field_8698!.method_6564();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8477', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 855 obf: h.erd.e
const method_7190 = () => {
    return new GeometryBatchHInstanceImpl();
};
