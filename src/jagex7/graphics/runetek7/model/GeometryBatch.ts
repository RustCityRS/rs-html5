import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import type { Model } from '../../runetek5/model/Model';
import type { ViewTransforms } from '../../view/ViewTransforms';

import type { class_114 } from '../../../unidentified/class_114';
import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_120 } from '../../../unidentified/class_120';
import { class_153 } from '../../../unidentified/class_153';
import { AnimationConstants } from '../animation/AnimationConstants';
import { AlphaMode } from '../constants/AlphaMode';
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

// 783 obf: bootstrap.bex.f
type GeometryBatchFInstance = GeometryBatchFInstanceImpl;

// 783 obf: bootstrap.bex.m
let method_4273: (
    arg0: {
        // 783 obf: bootstrap._fup
        batchGroupId: number | undefined;
    },
    arg1: {
        // 783 obf: bootstrap._fup
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _fve = serializeToPacket
// Candidate method: _il = gatherDrawCommands

// 783 obf: bootstrap.bex.c
let field_4759: number;

// 783 obf: bootstrap.bex.e
const field_4760 = new Float32Array(3);
// 783 obf: bootstrap.bex.i
const field_4761 = new Float32Array(4);
// 783 obf: bootstrap.bex.k
const field_4762 = new EffectList();
// 783 obf: bootstrap.bex.b
const field_4763 = new Float32Array(AnimationConstants.field_854 * 12);
for (field_4759 = 0; field_4759 < 12; field_4759++) {
    field_4763[field_4759] = AnimationConstants.boneMatrixBuffer[field_4759];
}
// 783 obf: bootstrap.bex.a
const field_4764 = new Float32Array(AnimationConstants.field_855 * 4);
for (field_4759 = 0; field_4759 < 4; field_4759++) {
    field_4764[field_4759] = AnimationConstants.field_858[field_4759];
}
// 783 obf: bootstrap.bex.g
let field_4765 = 0;
field_4765 += 12;
field_4765 += 4;
field_4765 += 4;
field_4765 += 4;
field_4765 += 8;
field_4765 += 8;
field_4765 += 4;
field_4765 += 1;
field_4765 += 2;
field_4765 += 1;
// 783 obf: bootstrap.bex
export class GeometryBatch {
    // 783 obf: bootstrap.bex._bnk
    faceCount: number;
    // 783 obf: bootstrap.bex._wbe
    private field_1256: number[] | undefined;
    // 783 obf: bootstrap.bex._wbg
    field_1215: number;
    // 783 obf: bootstrap.bex._wbi
    private field_1257:
        | {
              field_1223: number | undefined;
              field_1224: unknown;
              field_1225: number;
              field_1226: number;
              field_1227: number;
              u: number;
              field_1228: number;
              field_1229: number;
              field_1230: number;
              field_1231: number;
              field_1232: number;
              field_1233: number;
              field_1234: number;
              field_1235: number;
              field_1236: number;
              field_1237: number;
              field_1238: number;
              field_1239: number;
              field_1240: number;
              field_1241: number | undefined;
              field_1242: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 783 obf: bootstrap.bex._fua
    field_1216: number;
    // 783 obf: bootstrap.bex._fub
    field_1217: number[];
    // 783 obf: bootstrap.bex._wbj
    field_1258: Int32Array | undefined;
    // 783 obf: bootstrap.bex._wbl
    field_1218: number;
    // 783 obf: bootstrap.bex._wbm
    field_1219: number[];
    // 783 obf: bootstrap.bex._cte
    alphaMode!: number;
    // 783 obf: bootstrap.bex._czv
    field_1082!: number;
    // 783 obf: bootstrap.bex._czt
    blendMode!: number;
    // 783 obf: bootstrap.bex._wbo
    field_1220!: boolean;
    // 783 obf: bootstrap.bex._czc
    field_1074!: boolean;
    // 783 obf: bootstrap.bex._czb
    field_1073!: boolean;
    // 783 obf: bootstrap.bex._bnn
    arrayBufferData: ArrayBuffer | undefined;
    // 783 obf: bootstrap.bex._bnq
    arrayBufferId: WebGLBuffer | null | undefined;
    // 783 obf: bootstrap.bex._bno
    field_1221!: number;
    // 783 obf: bootstrap.bex._fum
    indexBufferData: ArrayBuffer | undefined;
    // 783 obf: bootstrap.bex._fvp
    indexBufferId: WebGLBuffer | null | undefined;
    // 783 obf: bootstrap.bex._fuo
    field_1222!: number;
    // 783 obf: bootstrap.bex._bns
    field_1259!: Record<string, unknown>;
    // 783 obf: bootstrap.bex._ftw
    field_1260: { field_1243: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 783 obf: bootstrap.bex._ftx
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 783 obf: bootstrap.bex._fuj
    field_1261!: number;
    // 783 obf: bootstrap.bex._ful
    field_1262!: number;

    // 783 obf: bootstrap.bex.<init>
    constructor(
        arg0?: class_114,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 783 obf: bootstrap._bnk
            faceCount: number;
            // 783 obf: bootstrap._wbg
            field_1215: number;
            // 783 obf: bootstrap._fua
            field_1216: number;
            // 783 obf: bootstrap._fub
            field_1217: number[];
            // 783 obf: bootstrap._wbl
            field_1218: number;
            // 783 obf: bootstrap._wbm
            field_1219: number[];
            // 783 obf: bootstrap._cte
            alphaMode: number;
            // 783 obf: bootstrap._czv
            field_1082: number;
            // 783 obf: bootstrap._czt
            blendMode: number;
            // 783 obf: bootstrap._wbo
            field_1220: boolean;
            // 783 obf: bootstrap._czc
            field_1074: boolean;
            // 783 obf: bootstrap._czb
            field_1073: boolean;
            // 783 obf: bootstrap._bnn
            arrayBufferData: ArrayBuffer;
            // 783 obf: bootstrap._bno
            field_1221: number;
            // 783 obf: bootstrap._fum
            indexBufferData: ArrayBuffer;
            // 783 obf: bootstrap._fuo
            field_1222: number;
            // 783 obf: bootstrap._ftx
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_1256 = new Array<number>(0);
        this.field_1215 = 0;
        this.field_1257 = new Array<
            {
                field_1223: number | undefined;
                field_1224: unknown;
                field_1225: number;
                field_1226: number;
                field_1227: number;
                u: number;
                field_1228: number;
                field_1229: number;
                field_1230: number;
                field_1231: number;
                field_1232: number;
                field_1233: number;
                field_1234: number;
                field_1235: number;
                field_1236: number;
                field_1237: number;
                field_1238: number;
                field_1239: number;
                field_1240: number;
                field_1241: number | undefined;
                field_1242: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_1216 = 1;
        this.field_1217 = new Array<number>(0);
        this.field_1258 = undefined;
        this.field_1218 = 1;
        this.field_1219 = new Array<number>(0);

        this.field_1259 = {};
        this.field_1260 = undefined;
        this.batchRanges = undefined;
        this.method_1(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 783 obf: bootstrap.bex._bg
    method_1(
        arg0?: class_114,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 783 obf: bootstrap._bnk
            faceCount: number;
            // 783 obf: bootstrap._wbg
            field_1215: number;
            // 783 obf: bootstrap._fua
            field_1216: number;
            // 783 obf: bootstrap._fub
            field_1217: number[];
            // 783 obf: bootstrap._wbl
            field_1218: number;
            // 783 obf: bootstrap._wbm
            field_1219: number[];
            // 783 obf: bootstrap._cte
            alphaMode: number;
            // 783 obf: bootstrap._czv
            field_1082: number;
            // 783 obf: bootstrap._czt
            blendMode: number;
            // 783 obf: bootstrap._wbo
            field_1220: boolean;
            // 783 obf: bootstrap._czc
            field_1074: boolean;
            // 783 obf: bootstrap._czb
            field_1073: boolean;
            // 783 obf: bootstrap._bnn
            arrayBufferData: ArrayBuffer;
            // 783 obf: bootstrap._bno
            field_1221: number;
            // 783 obf: bootstrap._fum
            indexBufferData: ArrayBuffer;
            // 783 obf: bootstrap._fuo
            field_1222: number;
            // 783 obf: bootstrap._ftx
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.method_864();
            }
            this.field_1082 = arg0.method_865();
            this.blendMode = arg0.method_303();
            this.field_1220 = arg0.method_857() > 0;
            this.field_1074 = arg0.method_876();
            this.field_1073 = arg0.method_875();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_1082 = 0;
            this.blendMode = class_153.field_1038;
            this.field_1220 = false;
            this.field_1074 = false;
            this.field_1073 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_1215 = arg4.field_1215;
            this.field_1216 = arg4.field_1216;
            this.field_1217 = arg4.field_1217;
            this.field_1218 = arg4.field_1218;
            this.field_1219 = arg4.field_1219;
            this.alphaMode = arg4.alphaMode;
            this.field_1082 = arg4.field_1082;
            this.blendMode = arg4.blendMode;
            this.field_1220 = arg4.field_1220;
            this.field_1074 = arg4.field_1074;
            this.field_1073 = arg4.field_1073;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_1221 = arg4.field_1221;
            this.indexBufferData = arg4.indexBufferData;
            this.field_1222 = arg4.field_1222;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.method_171();
            this.field_1215 = arg6.method_171();
            this.field_1216 = arg6.method_171();
            this.field_1217 = [];
            for (let var1 = 0; var1 < this.field_1216 - 1; var1++) {
                this.field_1217[arg6.method_171()] = arg6.method_171();
            }
            this.field_1218 = arg6.method_171();
            this.field_1219 = [];
            for (let var2 = 0; var2 < this.field_1218 - 1; var2++) {
                this.field_1219[arg6.method_171()] = arg6.method_171();
            }
            this.alphaMode = arg6.g1();
            this.field_1082 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_1261 = arg6.g1();
            this.field_1262 = arg6.g1();
            this.field_1220 = arg6.g1() === 1;
            this.field_1074 = arg6.g1() === 1;
            this.field_1073 = arg6.g1() === 1;
            const var3 = arg6.method_171();
            if (var3 > 0) {
                this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(var3);
                for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                    this.batchRanges[var4] = {
                        batchGroupId: arg6.g4(),
                        firstVertex: arg6.g4(),
                        batchCount: arg6.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_485(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_485(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.method_864();
            this.field_1082 = arg3.method_865();
            this.blendMode = arg3.method_303();
            this.field_1220 = arg3.method_1105();
            this.field_1074 = arg3.method_876();
            this.field_1073 = arg3.method_875();
            this.field_1260 = new Array(0);
            this.method_1108(arg3, arg5);
        } else {
            throw new Error('1816 ');
        }
    }

    // 783 obf: bootstrap.bex._jdz
    method_1102(): number {
        return this.faceCount;
    }

    // 783 obf: bootstrap.bex._wbp
    method_1103(arg0: number): number {
        return this.field_1256![arg0];
    }

    // 783 obf: bootstrap.bex._wbr
    method_1104(): number {
        return this.field_1215;
    }

    // 783 obf: bootstrap.bex._ddq
    method_864(): number {
        return this.alphaMode;
    }

    // 783 obf: bootstrap.bex._ddr
    method_865(): number {
        return this.field_1082;
    }

    // 783 obf: bootstrap.bex._ddo
    method_303(): number {
        return this.blendMode;
    }

    // 783 obf: bootstrap.bex._wbt
    method_1105(): boolean {
        return this.field_1220;
    }

    // 783 obf: bootstrap.bex._ksu
    method_876(): boolean {
        return this.field_1074;
    }

    // 783 obf: bootstrap.bex._kst
    method_875(): boolean {
        return this.field_1073;
    }

    // 783 obf: bootstrap.bex._fux
    method_1106(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 783 obf: bootstrap.bex._fuz
    method_1107(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 783 obf: bootstrap.bex._fva
    method_1108(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.method_1102();
        this.field_1215 += arg0.method_1104();
        this.field_1260!.push({
            field_1243: arg0,
            batchGroupId: arg1
        });
    }

    // 783 obf: bootstrap.bex._bcp
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_1215: number;
        field_1216: number;
        field_1217: number[];
        field_1218: number;
        field_1219: number[];
        alphaMode: number;
        field_1082: number;
        blendMode: number;
        field_1220: boolean;
        field_1074: boolean;
        field_1073: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_1221: number;
        indexBufferData: ArrayBuffer | undefined;
        field_1222: number;
        batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            faceCount: this.faceCount,
            field_1215: this.field_1215,
            field_1216: this.field_1216,
            field_1217: this.field_1217,
            field_1218: this.field_1218,
            field_1219: this.field_1219,
            alphaMode: this.alphaMode,
            field_1082: this.field_1082,
            blendMode: this.blendMode,
            field_1220: this.field_1220,
            field_1074: this.field_1074,
            field_1073: this.field_1073,
            arrayBufferData: var1,
            field_1221: this.field_1221,
            indexBufferData: var2,
            field_1222: this.field_1222,
            batchRanges: this.batchRanges
        };
    }

    // 783 obf: bootstrap.bex._fve
    method_798(arg0: {
        // 783 obf: bootstrap._gbz
        method_456: (arg0: number) => void;

        // 783 obf: bootstrap._gby
        method_454: (arg0: number) => void;

        // 783 obf: bootstrap._isk
        method_458: (arg0: number) => void;

        // 783 obf: bootstrap._isw
        method_467: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_456(this.faceCount);
        arg0.method_456(this.field_1215);
        arg0.method_456(this.field_1216);
        for (let var1 = 0; var1 < this.field_1217.length; var1++) {
            if (this.field_1217[var1] !== undefined) {
                arg0.method_456(var1);
                arg0.method_456(this.field_1217[var1]);
            }
        }
        arg0.method_456(this.field_1218);
        for (let var2 = 0; var2 < this.field_1219.length; var2++) {
            if (this.field_1219[var2] !== undefined) {
                arg0.method_456(var2);
                arg0.method_456(this.field_1219[var2]);
            }
        }
        arg0.method_454(this.alphaMode);
        arg0.method_454(this.field_1082);
        arg0.method_454(this.blendMode);
        arg0.method_454(this.field_1261);
        arg0.method_454(this.field_1262);
        arg0.method_454(this.field_1220 ? 1 : 0);
        arg0.method_454(this.field_1074 ? 1 : 0);
        arg0.method_454(this.field_1073 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.method_456(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.method_458(this.batchRanges[var3].batchGroupId);
                arg0.method_458(this.batchRanges[var3].firstVertex);
                arg0.method_458(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.method_456(0);
        }
        arg0.method_458(this.arrayBufferData!.byteLength);
        arg0.method_467(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_458(this.indexBufferData!.byteLength);
        arg0.method_467(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 783 obf: bootstrap.bex._fvg
    method_1109(): boolean {
        if (this.field_1216 > 1 || this.field_1218 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: bootstrap.bex._fvh
    method_1110(): number {
        return this.field_1221 + this.field_1222;
    }

    // 783 obf: bootstrap.bex._fvj
    method_1111(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.method_864()) {
            return false;
        }
        if (this.blendMode !== arg0.method_303()) {
            return false;
        }
        if (this.field_1220 !== arg0.method_1105()) {
            return false;
        }
        if (this.field_1074 !== arg0.method_876()) {
            return false;
        }
        if (this.field_1073 !== arg0.method_875()) {
            return false;
        }
        if ((this.faceCount + arg0.method_1102()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_936 && this.field_1082 !== arg0.method_865()) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bex._fvk
    method_1112(): void {
        this.field_1260!.sort(method_4273);
        this.arrayBufferData = new ArrayBuffer(this.field_1215 * field_4765);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_1260!.length; var7++) {
            const var8 = this.field_1260![var7].field_1243;
            const var9 = this.field_1260![var7].batchGroupId;
            const buffer = var8.method_1107();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4765;
            if (var9 !== undefined && (var7 === 0 || this.field_1260![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_1260!.length - 1 || this.field_1260![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_1106();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_1216 = 1;
        this.field_1217 = [];
        this.field_1218 = 1;
        this.field_1219 = [];
        this.field_1260 = undefined;
    }

    // 783 obf: bootstrap.bex._wbx
    method_1113(arg0: number, arg1?: class_114, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_303()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.method_864()) {
                return false;
            }
            if (this.field_1220 !== arg1.method_857() > 0) {
                return false;
            }
            if (this.field_1074 !== arg1.method_876()) {
                return false;
            }
            if (this.field_1073 !== arg1.method_875()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_936 && this.field_1082 !== arg1.method_865()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_1217[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_1217[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_1217[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_1216 + var1 > AnimationConstants.field_854) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1219[arg3] === undefined && this.field_1218 + 1 > AnimationConstants.field_855) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_1256!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_1217[arg2[0]] === undefined) {
                this.field_1217[arg2[0]] = this.field_1216++;
            }
            if (arg2[1] !== undefined && this.field_1217[arg2[1]] === undefined) {
                this.field_1217[arg2[1]] = this.field_1216++;
            }
            if (arg2[2] !== undefined && this.field_1217[arg2[2]] === undefined) {
                this.field_1217[arg2[2]] = this.field_1216++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1219[arg3] === undefined) {
                this.field_1219[arg3] = this.field_1218++;
            }
        }
        return true;
    }

    // 783 obf: bootstrap.bex._wbz
    method_1114(arg0: {
        // 783 obf: bootstrap._jek
        method_1075: () => unknown;

        // 783 obf: bootstrap._jem
        method_1076: (arg0: unknown) => number;
    }): void {
        if (arg0.method_1075()) {
            this.field_1256!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_1076(arg0_2) - arg0.method_1076(arg1);
            });
        }
    }

    // 783 obf: bootstrap.bex._wca
    method_1115(
        arg0: {
            // 783 obf: bootstrap._jer
            method_1077: (arg0: number) => number | undefined;

            // 783 obf: bootstrap._jfc
            method_1078: (arg0: number) => number;

            // 783 obf: bootstrap._jei
            method_1079: (arg0: number) => boolean;

            // 783 obf: bootstrap._jex
            method_1080: (arg0: number, arg1: class_114 | undefined) => number;

            // 783 obf: bootstrap._jej
            method_1081: (arg0: number) => boolean;

            // 783 obf: bootstrap._jec
            method_1082: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 783 obf: bootstrap._jfe
            method_1083: (arg0: number, arg1: Float32Array) => void;

            // 783 obf: bootstrap._jfg
            method_1084: (arg0: number) => number;

            // 783 obf: bootstrap._jfh
            method_1085: (arg0: number) => number;

            // 783 obf: bootstrap._bbx
            method_1086: (arg0: number) => number;

            // 783 obf: bootstrap._jea
            method_1087: (arg0: number, arg1: number) => number;

            // 783 obf: bootstrap._jif
            method_1088: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_1254: Float32Array; field_1255: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: class_114 | undefined = undefined;

        const var4 = this.field_1256!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_1256!.length; var7++) {
            const var8 = this.field_1256![var7];
            const var9 = arg0.method_1077(var8);
            const var10 = arg0.method_1078(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.method_901(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_847();
                    var12 = var3.method_848();
                    if (arg3 !== undefined) {
                        const var16 = var3.method_822();
                        if (var16 !== -1) {
                            if (var3.method_879() && TextureManager.method_173()) {
                                var13 = (
                                    arg3.method_1064() as (
                                        { method_813: (arg0: number) => number } | { method_814: (arg0: number) => number }
                                    ) & {
                                        method_813: (arg0: number) => number;
                                    }
                                ).method_813(var16);
                                var1 = (
                                    arg3.method_1064() as (
                                        { method_813: (arg0: number) => number } | { method_814: (arg0: number) => number }
                                    ) & {
                                        method_814: (arg0: number) => number;
                                    }
                                ).method_814(var16);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.method_1063() as (
                                        { method_813: (arg0: number) => number } | { method_814: (arg0: number) => number }
                                    ) & {
                                        method_813: (arg0: number) => number;
                                    }
                                ).method_813(var16);
                                var1 = (
                                    arg3.method_1063() as (
                                        { method_813: (arg0: number) => number } | { method_814: (arg0: number) => number }
                                    ) & {
                                        method_814: (arg0: number) => number;
                                    }
                                ).method_814(var16);
                            }
                        }
                        const var17 = var3.method_824();
                        if (var17 !== -1) {
                            var15 = (
                                arg3.method_1063() as (
                                    { method_813: (arg0: number) => number } | { method_814: (arg0: number) => number }
                                ) & {
                                    method_813: (arg0: number) => number;
                                }
                            ).method_813(var17);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.method_1063() as (
                                        { method_813: (arg0: number) => number } | { method_814: (arg0: number) => number }
                                    ) & {
                                        method_814: (arg0: number) => number;
                                    }
                                ).method_814(var17);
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
            const var18 = var13 !== 0 || var15 !== 0;

            if (arg0.method_1079(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_1080(var8, var3);
            }
            const var19 = arg0.method_1081(var8);
            arg1[var8] = arg0.method_1082(var8);
            arg0.method_1083(var8, var6);
            let var20 = 0;
            let var21 = 0;
            if (arg3 !== undefined && var18) {
                var20 = arg0.method_1084(var8);
                var21 = arg0.method_1085(var8);
            }
            const var22 = arg0.method_1086(var8);
            let var23 = 0;
            let var24 = 0;
            let var25 = 0;
            let var26 = 0;
            let var27 = 0;
            if (var3 !== undefined) {
                var23 = var3.method_866() === class_120.field_846 || var3.method_866() === class_120.field_1036 ? 1 : 0;
                var25 = var3.method_866() === class_120.field_847 ? 1 : 0;
                var24 = var3.method_867() === class_120.field_846 || var3.method_867() === class_120.field_1036 ? 1 : 0;
                var26 = var3.method_867() === class_120.field_847 ? 1 : 0;
                var27 = var3.method_857();
            }
            for (let var28 = 0; var28 < 3; var28++) {
                const var29 = arg0.method_1087(var8, var28);
                if (arg2[var29] === undefined) {
                    arg2[var29] = {
                        field_1254: vec3.create(arg1[var8] as number[] | undefined),
                        field_1255: 1
                    };
                } else {
                    (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown) => unknown[]) & typeof vec3.add)(
                        arg2[var29].field_1254,
                        arg1[var8]
                    );
                    arg2[var29].field_1255++;
                }
                const var30 = arg0.method_1088(var29);
                let var31 = 0.01;
                let var32 = 0.01;
                if (arg3 !== undefined && var18) {
                    var31 = var6[var28];
                    var32 = var6[var28 + 3];
                }
                let var33: number | undefined = undefined;
                if (var19 === true) {
                    var33 = var8;
                }
                let var34: number | undefined = undefined;
                let var35 = this.field_1257![var29];
                let var36 = false;
                if (var35 === undefined) {
                    this.field_1257![var29] = var35 = new Array<{
                        // 783 obf: bootstrap._wcd
                        field_1223: number | undefined;
                        // 783 obf: bootstrap._wce
                        field_1224: unknown;
                        // 783 obf: bootstrap._wcg
                        field_1225: number;
                        // 783 obf: bootstrap._bch
                        field_1226: number;
                        // 783 obf: bootstrap._wch
                        field_1227: number;
                        // 783 obf: bootstrap.u
                        u: number;
                        // 783 obf: bootstrap._jhk
                        field_1228: number;
                        // 783 obf: bootstrap._wci
                        field_1229: number;
                        // 783 obf: bootstrap._wck
                        field_1230: number;
                        // 783 obf: bootstrap._wcl
                        field_1231: number;
                        // 783 obf: bootstrap._wcn
                        field_1232: number;
                        // 783 obf: bootstrap._wco
                        field_1233: number;
                        // 783 obf: bootstrap._wcp
                        field_1234: number;
                        // 783 obf: bootstrap._wcq
                        field_1235: number;
                        // 783 obf: bootstrap._wcs
                        field_1236: number;
                        // 783 obf: bootstrap._wct
                        field_1237: number;
                        // 783 obf: bootstrap._wcu
                        field_1238: number;
                        // 783 obf: bootstrap._wcv
                        field_1239: number;
                        // 783 obf: bootstrap._wcx
                        field_1240: number;
                        // 783 obf: bootstrap._wcy
                        field_1241: number | undefined;
                        // 783 obf: bootstrap._wcz
                        field_1242: number;
                        // 783 obf: bootstrap._fbh
                        specularFactor: number;
                    }>(0);
                    var34 = this.field_1215++;
                } else {
                    for (let var37 = 0; var37 < var35.length; var37++) {
                        const var38 = var35[var37];
                        if (var38.field_1224 === var9 && var38.field_1225 === var10 && var38.field_1229 === var23 && var38.field_1230 === var24 && var38.field_1231 === var25 && var38.field_1232 === var26 && var38.field_1233 === var20 && var38.field_1234 === var21 && var38.field_1226 === var2 && var38.field_1227 === var22 && var38.field_1241 === var33 && var38.field_1242 === var30 && var38.specularFactor === var27) {
                            var34 = var38.field_1223;
                            var36 = true;
                            break;
                        }
                    }
                    if (!var36) {
                        var34 = this.field_1215++;
                    }
                }
                if (!var36) {
                    var35.push({
                        field_1223: var34,
                        field_1224: var9,
                        field_1225: var10,
                        field_1226: var2,
                        field_1227: var22,
                        u: var31,
                        field_1228: var32,
                        field_1229: var23,
                        field_1230: var24,
                        field_1231: var25,
                        field_1232: var26,
                        field_1233: var20,
                        field_1234: var21,
                        field_1235: var13,
                        field_1236: var14,
                        field_1237: var15,
                        field_1238: var1,
                        field_1239: var11,
                        field_1240: var12,
                        field_1241: var33,
                        field_1242: var30,
                        specularFactor: var27
                    });
                }
                var5[var7 * 3 + var28] = var34!;
            }
        }
    }

    // 783 obf: bootstrap.bex._fvo
    method_1116(arg0: Model, arg1: { field_1254: unknown }[], arg2: unknown[], arg3: number[], arg4: number[]): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_1215 * field_4765);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_1257!.length; var7++) {
            const var8 = this.field_1257![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_1223! * field_4765;
                let var12 = var11 / 4;
                const var13 = arg0.method_1089(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_1090(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_1091(var7);
                var3[var12++] = var15;

                if (var10.field_1241! > -1) {
                    var1 = arg2[var10.field_1241!] as number[];
                } else {
                    var1 = arg1[var7].field_1254 as number[];
                }
                this.method_1117(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_1226 !== undefined) {
                    var2 = var10.field_1226;
                } else {
                    var2 = var10.field_1242;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.u;
                var3[var12++] = var10.field_1228;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_1235;
                var4[var16++] = var10.field_1238;
                let var17 = var10.field_1239 * 8192;
                var17 += 32768;
                let var18 = var10.field_1240 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_1229;
                var6[var11++] = var10.field_1230;
                var6[var11++] = var10.field_1231;
                var6[var11++] = var10.field_1232;
                var6[var11++] = var10.field_1236;
                if (arg0.method_1092(var7) !== undefined) {
                    var6[var11++] = this.field_1217[arg0.method_1092(var7) as number];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_1227 !== undefined) {
                    var6[var11++] = this.field_1219[var10.field_1227];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_4765 !== 0) {
                    throw new Error('1817 ');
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
        this.field_1256 = undefined;
        this.field_1257 = undefined;
    }

    // 783 obf: bootstrap.bex._wdb
    method_1117(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 783 obf: bootstrap.bex._bpy
    method_184(arg0: {
        // 783 obf: bootstrap.gl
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
        this.field_1221 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_1222 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 783 obf: bootstrap.bex._it
    method_68(arg0?: {
        // 783 obf: bootstrap._lqb
        method_925: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_925();
            if (var1 !== undefined) {
                for (const var2 in this.field_1259) {
                    var1.deleteVertexArrayOES(this.field_1259[var2]);
                }
                this.field_1259 = {};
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

    // 783 obf: bootstrap.bex.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_4765 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1215; var3++) {
            field_4760[0] = var2[var3 * var1 + 0];
            field_4760[1] = var2[var3 * var1 + 1];
            field_4760[2] = var2[var3 * var1 + 2];
            mat4.method_594(arg0, field_4760);
            var2[var3 * var1 + 0] = field_4760[0];
            var2[var3 * var1 + 1] = field_4760[1];
            var2[var3 * var1 + 2] = field_4760[2];
        }
    }

    // 783 obf: bootstrap.bex.translate
    translate(arg0: number[]): void {
        const var1 = field_4765 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1215; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 783 obf: bootstrap.bex.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_4765 / 4;
        const var2 = field_4765 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1215; var5++) {
            field_4760[0] = var3[var5 * var1 + 0];
            field_4760[1] = var3[var5 * var1 + 1];
            field_4760[2] = var3[var5 * var1 + 2];
            quat4.method_594(arg0, field_4760);
            var3[var5 * var1 + 0] = field_4760[0];
            var3[var5 * var1 + 1] = field_4760[1];
            var3[var5 * var1 + 2] = field_4760[2];
            if (arg1) {
                field_4760[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4760[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4760[2] = 0;
                const var6 = (vec3.method_602 as ((arg0: typeof field_4760, arg1: typeof field_4760) => number) & typeof vec3.method_602)(
                    field_4760,
                    field_4760
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4760[0] *= var7;
                field_4760[1] *= var7;
                field_4760[2] = 1 - var6 / 2;
                quat4.method_594(arg0, field_4760);
                this.method_1117(var4, var5 * var2 + 6, field_4760[0], field_4760[1], field_4760[2]);
            }
        }
    }

    // 783 obf: bootstrap.bex._fvr
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_4765 / 4;
        const var2 = field_4765 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1215; var5++) {
            field_4760[0] = var3[var5 * var1 + 0];
            field_4760[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_4760[2];
                var3[var5 * var1 + 2] = -field_4760[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_4760[0];
                var3[var5 * var1 + 2] = -field_4760[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_4760[2];
                var3[var5 * var1 + 2] = field_4760[0];
            }

            if (arg1) {
                field_4760[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4760[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4760[2] = 0;
                const var6 = (vec3.method_602 as ((arg0: typeof field_4760, arg1: typeof field_4760) => number) & typeof vec3.method_602)(
                    field_4760,
                    field_4760
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4760[0] *= var7;
                field_4760[1] *= var7;
                field_4760[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_4760[2];
                    field_4760[2] = -field_4760[0];
                    field_4760[0] = var8;
                } else if (arg0 == 2) {
                    field_4760[0] = -field_4760[0];
                    field_4760[2] = -field_4760[2];
                } else if (arg0 == 3) {
                    const var9 = -field_4760[2];
                    field_4760[2] = field_4760[0];
                    field_4760[0] = var9;
                }

                this.method_1117(var4, var5 * var2 + 6, field_4760[0], field_4760[1], field_4760[2]);
            }
        }
    }

    // 783 obf: bootstrap.bex._fvs
    method_1118(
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
    ): void {
        const var1 = field_4765 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1215; var3++) {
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
            ) as number;
        }
    }

    // 783 obf: bootstrap.bex._fvu
    method_1119(arg0: {
        // 783 obf: bootstrap._pkm
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 783 obf: bootstrap._pko
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_4765 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_1215; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_4765 + 44] === 1;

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

    // 783 obf: bootstrap.bex._il
    method_1009(
        arg0: {
            // 783 obf: bootstrap._per
            method_1093: () => number;
            // 783 obf: bootstrap._brb
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 783 obf: bootstrap.id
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
            // 783 obf: bootstrap._bkn
            method_1094: () => boolean;
        },
        arg12: unknown
    ): unknown;
    method_1009(
        this: GeometryBatch,
        arg0: {
            // 783 obf: bootstrap._per
            method_1093: () => number;
            // 783 obf: bootstrap._brb
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 783 obf: bootstrap.id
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
            // 783 obf: bootstrap._bkn
            method_1094: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_4762.method_388();
        arg4.method_674(field_4762);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_1179;
        if ((field_4762.isEnabled(EffectType.field_413) || field_4762.isEnabled(EffectType.field_400)) && (this.alphaMode === AlphaMode.field_937 || field_4762.isEnabled(EffectType.field_405) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.method_1094()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_1180;
        }
        if (this.field_1073 || !arg2.method_1048()) {
            field_4762.disable(EffectType.field_395);
            field_4762.disable(EffectType.field_396);
            field_4762.disable(EffectType.field_397);
            field_4762.disable(EffectType.field_398);
            field_4762.disable(EffectType.field_151);
            field_4762.enable(EffectType.field_399);
        }
        if ((field_4762.isEnabled(EffectType.field_413) || field_4762.isEnabled(EffectType.field_400)) && field_4762.method_673(EffectType.field_381) && field_4762.method_673(EffectType.field_414)) {
            if (this.field_1220 === true) {
                if (field_4762.isEnabled(EffectType.field_396)) {
                    field_4762.enable(EffectType.field_397);
                } else {
                    field_4762.enable(EffectType.field_425);
                }
            }
            if (this.field_1074) {
                if (arg2.method_1051(EffectId.field_150)) {
                    field_4762.enable(EffectType.field_407);
                } else {
                    field_4762.enable(EffectType.field_425);
                }
            }
        }
        const var3 = this.field_1082;
        if (this.alphaMode === AlphaMode.field_936) {
            field_4762.enable(EffectType.field_423);
        } else if (var1) {
            field_4762.enable(EffectType.field_424);
        }

        const var4 = ShaderManager.method_682(arg3.id, field_4762);
        const var5 = var4.method_646();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_1191, method_4274);
        const var7 = EffectManager.method_1055();
        const var8 = var7!.method_642(EffectId.field_368);
        const var9 = var8.method_1034();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_1093();
        }
        (var6 as { field_1197: boolean }).field_1197 = var1;
        (var6 as { field_1198: number }).field_1198 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_912: unknown }).field_912 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_1243: GeometryBatch }).field_1243 = this;
        (var6 as { field_1244: unknown }).field_1244 = var8;
        (var6 as { field_1245: unknown }).field_1245 = var9;
        (var6 as { field_1246: unknown }).field_1246 = var4;
        (var6 as { field_1247: boolean }).field_1247 = var1;
        (var6 as { field_159: unknown }).field_159 = arg1;
        (var6 as { priority: number }).priority = var2;
        (var6 as { viewTransforms: EffectState }).viewTransforms = arg2;
        (
            var6 as {
                field_911: {
                    // 783 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_911 = arg3;
        (var6 as { field_1082: number }).field_1082 = var3;
        (var6 as { field_842: unknown }).field_842 = arg5;
        (var6 as { field_1248: unknown }).field_1248 = arg6;
        (var6 as { field_1249: unknown }).field_1249 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_1250: number[] }).field_1250 = arg9;
        (var6 as { field_1251: unknown }).field_1251 = arg10;
        (
            var6 as {
                field_1252: {
                    // 783 obf: bootstrap._bkn
                    method_1094: () => boolean;
                };
            }
        ).field_1252 = arg11;
        (var6 as { field_1253: unknown }).field_1253 = arg12;
        return var6;
    }

    // 783 obf: bootstrap.bex._bre
    method_1120(
        arg0: typeof RT7Core,
        arg1: EffectState,
        arg2: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number[],
        arg9: number,
        arg10: AnimationFrameRT7,
        arg11: number[]
    ): boolean {
        field_4762.method_388();
        arg3.method_674(field_4762);
        let var1 = false;
        if ((field_4762.isEnabled(EffectType.field_413) || field_4762.isEnabled(EffectType.field_400)) && (this.alphaMode === AlphaMode.field_937 || field_4762.isEnabled(EffectType.field_405) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.method_1094()))) {
            var1 = true;
        }
        if (this.field_1073 || !arg1.method_1048()) {
            field_4762.disable(EffectType.field_395);
            field_4762.disable(EffectType.field_396);
            field_4762.disable(EffectType.field_397);
            field_4762.disable(EffectType.field_398);
            field_4762.disable(EffectType.field_151);
            field_4762.enable(EffectType.field_399);
        }
        if ((field_4762.isEnabled(EffectType.field_413) || field_4762.isEnabled(EffectType.field_400)) && field_4762.method_673(EffectType.field_414) && field_4762.method_673(EffectType.field_381)) {
            if (this.field_1220 === true) {
                if (field_4762.isEnabled(EffectType.field_396)) {
                    field_4762.enable(EffectType.field_397);
                } else {
                    field_4762.enable(EffectType.field_425);
                }
            }
            if (this.field_1074) {
                if (arg1.method_1051(EffectId.field_150)) {
                    field_4762.enable(EffectType.field_407);
                } else {
                    field_4762.enable(EffectType.field_425);
                }
            }
        }
        const var2 = this.field_1082;
        if (this.alphaMode === AlphaMode.field_936) {
            field_4762.enable(EffectType.field_423);
        } else if (var1) {
            field_4762.enable(EffectType.field_424);
        }

        const var3 = ShaderManager.method_682(arg2.id, field_4762);
        const var4 = var3.method_646();
        const var5 = var4.method_675(field_4762);
        (
            this.method_1101 as ((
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
                typeof this.method_1101
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 783 obf: bootstrap.bex._wde
    method_1121(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_1217.length; var2++) {
            if (this.field_1217[var2] !== undefined) {
                var1++;
            }
        }
        this.field_1258 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_1217.length; var4++) {
            if (this.field_1217[var4] == undefined) {
                continue;
            }
            this.field_1258[var3++] = var4;
            this.field_1258[var3++] = this.field_1217[var4];
        }
        (this.field_1217 as number[] & { field_1258: Int32Array<ArrayBufferLike> }).field_1258 = this.field_1258;
    }

    // 783 obf: bootstrap.bex._wdf
    method_1122(
        arg0: {
            // 783 obf: bootstrap._tgh
            method_664: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 783 obf: bootstrap._vqn
            method_1006: (arg0: {
                // 783 obf: bootstrap._tgh
                method_664: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 783 obf: bootstrap._vqw
            method_1052: (
                arg0: number,
                arg1: {
                    // 783 obf: bootstrap._tgh
                    method_664: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 783 obf: bootstrap._kez
            method_642: (arg0: number) => {
                method_995: () => Float32Array<ArrayBufferLike>;
                method_998: (arg0: { method_664: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_369)) {
        } else if (arg1.isEnabled(EffectType.field_381)) {
        } else if (arg1.isEnabled(EffectType.field_414)) {
        } else {
            if ((!arg1.isEnabled(EffectType.field_407) && arg1.isEnabled(EffectType.field_395)) || arg1.isEnabled(EffectType.field_396)) {
                arg2.method_1006(arg0);
            }
            if (arg1.isEnabled(EffectType.field_398)) {
                arg2.method_1052(EffectId.field_368, arg0);
            }
            if (arg1.isEnabled(EffectType.field_151)) {
                const var1 = arg2.method_642(EffectId.field_370);
                arg0.method_664(ShaderElement.field_252, var1.method_995());
                var1.method_998(arg0);
            }
            if (arg1.isEnabled(EffectType.field_405)) {
                arg2.method_1052(EffectId.field_371, arg0);
            }
            if (arg1.isEnabled(EffectType.field_406)) {
                arg2.method_1052(EffectId.field_376, arg0);
            }
            if (arg1.isEnabled(EffectType.field_382)) {
                arg2.method_1052(EffectId.field_382, arg0);
            }
            if (arg1.isEnabled(EffectType.field_378)) {
                arg2.method_1052(EffectId.field_378, arg0);
            }
            if (arg1.isEnabled(EffectType.field_407)) {
                arg2.method_1052(EffectId.field_150, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_410)) {
            arg0.method_664(ShaderElement.field_301, ReflectionManager.method_929());
        }
    }

    // 783 obf: bootstrap.bex._wdg
    method_1123(
        arg0: {
            // 783 obf: bootstrap._tgh
            method_664: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.method_664(ShaderElement.field_231, arg3);
        if (arg1.isEnabled(EffectType.field_369) || (!arg1.isEnabled(EffectType.field_381) && !arg1.isEnabled(EffectType.field_414) && (arg1.isEnabled(EffectType.field_395) || arg1.isEnabled(EffectType.field_396) || arg1.isEnabled(EffectType.field_407)))) {
            arg0.method_664(ShaderElement.field_232, arg4);
        }
        if (arg1.isEnabled(EffectType.field_400)) {
            (
                TextureAtlasManager.method_1062 as ((
                    arg0_2: { method_1063: () => unknown; method_1064: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.method_1062
            )(arg2 as { method_1063: () => unknown; method_1064: () => unknown }, arg0);
            arg0.method_664(ShaderElement.field_247, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_413)) {
            if (arg6 !== undefined) {
                arg0.method_664(ShaderElement.field_316, arg6);
            } else {
                arg0.method_664(ShaderElement.field_316, field_4761);
            }
        }
    }

    // 783 obf: bootstrap.bex._wdh
    method_1124(
        arg0: {
            // 783 obf: bootstrap._tgh
            method_664: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 783 obf: bootstrap._gbh
            method_1099: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 783 obf: bootstrap._gbj
            method_1100: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_408)) {
            if (this.field_1217 !== undefined && this.field_1258 === undefined) {
                this.method_1121();
            }
            if (this.field_1216 > 1) {
                arg2.method_1099(this.field_1217, -1, field_4763);
            }
            arg0.method_664(ShaderElement.field_248, field_4763);
            if (arg1.isEnabled(EffectType.field_413)) {
                if (this.field_1218 > 1) {
                    arg2.method_1100(this.field_1219, field_4764);
                }
                arg0.method_664(ShaderElement.field_249, field_4764);
            }
        }
    }

    // 783 obf: bootstrap.bex._wdj
    method_1125(
        arg0: {
            // 783 obf: bootstrap._tgh
            method_664: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.field_423)) {
            arg0.method_664(ShaderElement.field_305, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 783 obf: bootstrap.bex._brf
    method_1101(
        arg0: {
            // 783 obf: bootstrap._tft
            method_660: (arg0: number) => number;

            // 783 obf: bootstrap._tgh
            method_664: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 783 obf: bootstrap.gl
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

            // 783 obf: bootstrap._lsk
            setBlendState: (arg0: boolean) => void;

            // 783 obf: bootstrap._lqb
            method_925: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 783 obf: bootstrap._lvg
            method_689: () => void;

            // 783 obf: bootstrap._lss
            method_1095: () => unknown;
            // 783 obf: bootstrap._lro
            field_1178: number;

            // 783 obf: bootstrap._lum
            method_1096: () => void;

            // 783 obf: bootstrap._luq
            method_1097: (arg0: number) => void;
        },
        arg3: {
            // 783 obf: bootstrap._vqn
            method_1006: (arg0: {
                // 783 obf: bootstrap._tgh
                method_664: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 783 obf: bootstrap._vqw
            method_1052: (
                arg0: number,
                arg1: {
                    // 783 obf: bootstrap._tgh
                    method_664: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 783 obf: bootstrap._kez
            method_642: (arg0: number) => {
                method_995: () => Float32Array<ArrayBufferLike>;
                method_998: (arg0: { method_664: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 783 obf: bootstrap._izr
            method_1098: (
                arg0: {
                    // 783 obf: bootstrap._tft
                    method_660: (arg0: number) => number;

                    // 783 obf: bootstrap._tgh
                    method_664: (arg0: unknown, arg1: unknown) => void;
                },
                arg1: EffectList
            ) => void;
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: number[],
        arg12: number,
        arg13: AnimationFrameRT7,
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.method_925();
        let var3 = this.field_1259[String(arg5)];
        (ShaderManager.method_695 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.method_695)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_1259[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.method_689();
                var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_348.id));
                if (arg5.isEnabled(EffectType.field_369)) {
                    arg2.method_689();
                    var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_349.id));
                } else if (arg5.isEnabled(EffectType.field_381)) {
                } else if (arg5.isEnabled(EffectType.field_414)) {
                } else if (arg5.isEnabled(EffectType.field_395) || arg5.isEnabled(EffectType.field_396) || arg5.isEnabled(EffectType.field_407)) {
                    arg2.method_689();
                    var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_349.id));
                    if (arg5.isEnabled(EffectType.field_397)) {
                        arg2.method_689();
                        var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_366.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_413)) {
                    arg2.method_689();
                    var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_350.id));
                }
                if (arg5.isEnabled(EffectType.field_400)) {
                    arg2.method_689();
                    arg2.method_689();
                    arg2.method_689();
                    var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_354.id));
                    var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_355.id));
                    var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_365.id));
                }
                if (arg5.isEnabled(EffectType.field_401) || arg5.isEnabled(EffectType.field_408)) {
                    arg2.method_689();
                    var1.enableVertexAttribArray(arg0.method_660(ShaderElement.field_351.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_348.id), 3, var1.FLOAT, false, field_4765, 0);
            if (arg5.isEnabled(EffectType.field_408)) {
                var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_351.id), 4, var1.UNSIGNED_BYTE, false, field_4765, 44);
            }
            if (arg5.isEnabled(EffectType.field_369)) {
                var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_349.id), 2, var1.UNSIGNED_SHORT, false, field_4765, 12);
            } else if (arg5.isEnabled(EffectType.field_381)) {
            } else if (arg5.isEnabled(EffectType.field_414)) {
            } else if (arg5.isEnabled(EffectType.field_395) || arg5.isEnabled(EffectType.field_396) || arg5.isEnabled(EffectType.field_407)) {
                var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_349.id), 2, var1.UNSIGNED_SHORT, false, field_4765, 12);
                if (arg5.isEnabled(EffectType.field_397)) {
                    var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_366.id), 1, var1.FLOAT, false, field_4765, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_413)) {
                var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_350.id), 4, var1.UNSIGNED_BYTE, true, field_4765, 20);
            }
            if (arg5.isEnabled(EffectType.field_400)) {
                var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_354.id), 2, var1.FLOAT, false, field_4765, 24);
                var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_355.id), 4, var1.UNSIGNED_SHORT, false, field_4765, 32);
                var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_365.id), 4, var1.UNSIGNED_BYTE, false, field_4765, 40);
            }
            if (arg5.isEnabled(EffectType.field_401) || arg5.isEnabled(EffectType.field_408)) {
                var1.vertexAttribPointer(arg0.method_660(ShaderElement.field_351.id), 4, var1.UNSIGNED_BYTE, false, field_4765, 44);
            }
        }
        arg7.method_1098(arg0, arg5);
        this.method_1122(arg0, arg5, arg3, arg2.method_1095());
        this.method_1123(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_1124(arg0, arg5, arg13);
        this.method_1125(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.field_1178, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_1096();
                        arg2.method_1097((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.field_1178, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_1096();
                        arg2.method_1097((var7.batchCount - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.field_1178, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.method_1096();
            arg2.method_1097(this.faceCount);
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

// 783 obf: bootstrap.bex.m
method_4273 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 783 obf: bootstrap.bex.f
class GeometryBatchFInstanceImpl {
    // 783 obf: bootstrap.bex.f._wbv
    field_1243:
        | {
              method_1101: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_713: () => void } | undefined,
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
    // 783 obf: bootstrap.bex.f._bqb
    field_1244: { method_1036: (arg0: undefined) => void } | undefined;
    // 783 obf: bootstrap.bex.f._fvw
    field_1245: undefined;
    // 783 obf: bootstrap.bex.f._bqo
    field_1246: undefined;
    // 783 obf: bootstrap.bex.f._wdc
    field_1247: undefined;
    // 783 obf: bootstrap.bex.f._bh
    field_159: { method_713: () => void } | undefined;
    // 783 obf: bootstrap.bex.f._fvx
    viewTransforms: undefined;
    // 783 obf: bootstrap.bex.f._dub
    field_911: undefined;
    // 783 obf: bootstrap.bex.f._czv
    field_1082: undefined;
    // 783 obf: bootstrap.bex.f._bqd
    field_842: undefined;
    // 783 obf: bootstrap.bex.f._bqf
    field_1248: undefined;
    // 783 obf: bootstrap.bex.f._bqh
    field_1249: undefined;
    // 783 obf: bootstrap.bex.f._bnm
    textureAtlasesInfo: undefined;
    // 783 obf: bootstrap.bex.f._bqj
    field_1250: undefined;
    // 783 obf: bootstrap.bex.f._uyg
    field_1251: undefined;
    // 783 obf: bootstrap.bex.f._foa
    field_1252: undefined;
    // 783 obf: bootstrap.bex.f._fvz
    field_1253: undefined;
    // 783 obf: bootstrap.bzt._bpz
    shaderTypeID: unknown;
    // 783 obf: bootstrap.bzt._duc
    field_912: unknown;
    // 783 obf: bootstrap.bzt._brb
    drawEyeDepth!: number;
    // 783 obf: bootstrap.bzt._fwb
    field_1197!: boolean;
    // 783 obf: bootstrap.bzt._oex
    field_1198!: number;
    // 783 obf: bootstrap.bzt._fwc
    field_1199!: boolean;

    // 783 obf: bootstrap.bex.f.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: GeometryBatchFInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1243 = undefined;
        this.field_1244 = undefined;
        this.field_1245 = undefined;
        this.field_1246 = undefined;
        this.field_1247 = undefined;
        this.field_159 = undefined;
        this.viewTransforms = undefined;
        this.field_911 = undefined;
        this.field_1082 = undefined;
        this.field_842 = undefined;
        this.field_1248 = undefined;
        this.field_1249 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_1250 = undefined;
        this.field_1251 = undefined;
        this.field_1252 = undefined;
        this.field_1253 = undefined;
    }

    // 783 obf: bootstrap.bex.f._bbq
    execute(): void {
        this.field_1244!.method_1036(this.field_1245);
        this.field_1243!.method_1101(
            this.field_1246,
            this.field_1247,
            this.field_159,
            this.viewTransforms,
            this.field_911,
            this.field_912,
            this.field_1082,
            this.field_842,
            this.field_1248,
            this.field_1249,
            this.textureAtlasesInfo,
            this.field_1250,
            this.field_1251,
            this.field_1252,
            this.field_1253
        );
        this.field_159!.method_713();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 783 obf: bootstrap.bex.d
const method_4274 = () => {
    return new GeometryBatchFInstanceImpl();
};
