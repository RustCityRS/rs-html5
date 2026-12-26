import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import type { Model } from '../../runetek5/model/Model';
import type { ViewTransforms } from '../../view/ViewTransforms';

import type { class_103 } from '../../../unidentified/class_103';
import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_174 } from '../../../unidentified/class_174';
import { class_98 } from '../../../unidentified/class_98';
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

// 780 obf: bootstrap.bxs.f
type GeometryBatchFInstance = GeometryBatchFInstanceImpl;

// 780 obf: bootstrap.bxs.m
let method_4267: (
    arg0: {
        // 780 obf: bootstrap._fvc
        batchGroupId: number | undefined;
    },
    arg1: {
        // 780 obf: bootstrap._fvc
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _fvq = serializeToPacket

// 780 obf: bootstrap.bxs.c
let field_4810: number;

// 780 obf: bootstrap.bxs.e
const field_4811 = new Float32Array(3);
// 780 obf: bootstrap.bxs.i
const field_4812 = new Float32Array(4);
// 780 obf: bootstrap.bxs.k
const field_4813 = new EffectList();
// 780 obf: bootstrap.bxs.b
const field_4814 = new Float32Array(AnimationConstants.field_478 * 12);
for (field_4810 = 0; field_4810 < 12; field_4810++) {
    field_4814[field_4810] = AnimationConstants.boneMatrixBuffer[field_4810];
}
// 780 obf: bootstrap.bxs.a
const field_4815 = new Float32Array(AnimationConstants.field_479 * 4);
for (field_4810 = 0; field_4810 < 4; field_4810++) {
    field_4815[field_4810] = AnimationConstants.field_482[field_4810];
}
// 780 obf: bootstrap.bxs.g
let field_4816 = 0;
field_4816 += 12;
field_4816 += 4;
field_4816 += 4;
field_4816 += 4;
field_4816 += 8;
field_4816 += 8;
field_4816 += 4;
field_4816 += 1;
field_4816 += 2;
field_4816 += 1;
// 780 obf: bootstrap.bxs
export class GeometryBatch {
    // 780 obf: bootstrap.bxs._bnv
    faceCount: number;
    // 780 obf: bootstrap.bxs._wam
    private field_1117: number[] | undefined;
    // 780 obf: bootstrap.bxs._wan
    field_1078: number;
    // 780 obf: bootstrap.bxs._wap
    private field_1118:
        | {
              field_1086: number | undefined;
              field_1087: unknown;
              field_1088: number;
              field_1044: number;
              field_1089: number;
              u: number;
              field_1033: number;
              field_1090: number;
              field_1091: number;
              field_1092: number;
              field_1093: number;
              field_1094: number;
              field_1095: number;
              field_1096: number;
              field_1097: number;
              field_1098: number;
              field_1099: number;
              field_1100: number;
              field_1101: number;
              field_1102: number | undefined;
              field_1103: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 780 obf: bootstrap.bxs._ful
    field_1079: number;
    // 780 obf: bootstrap.bxs._fum
    field_1080: number[];
    // 780 obf: bootstrap.bxs._waq
    field_1119: Int32Array | undefined;
    // 780 obf: bootstrap.bxs._war
    field_1081: number;
    // 780 obf: bootstrap.bxs._wat
    field_1082: number[];
    // 780 obf: bootstrap.bxs._ctl
    alphaMode!: number;
    // 780 obf: bootstrap.bxs._czz
    field_243!: number;
    // 780 obf: bootstrap.bxs._czy
    blendMode!: number;
    // 780 obf: bootstrap.bxs._wau
    field_1083!: boolean;
    // 780 obf: bootstrap.bxs._czg
    field_232!: boolean;
    // 780 obf: bootstrap.bxs._czf
    field_231!: boolean;
    // 780 obf: bootstrap.bxs._bny
    arrayBufferData: ArrayBuffer | undefined;
    // 780 obf: bootstrap.bxs._bob
    arrayBufferId: WebGLBuffer | null | undefined;
    // 780 obf: bootstrap.bxs._boa
    field_1084!: number;
    // 780 obf: bootstrap.bxs._fuy
    indexBufferData: ArrayBuffer | undefined;
    // 780 obf: bootstrap.bxs._fwd
    indexBufferId: WebGLBuffer | null | undefined;
    // 780 obf: bootstrap.bxs._fva
    field_1085!: number;
    // 780 obf: bootstrap.bxs._bod
    field_1120!: Record<string, unknown>;
    // 780 obf: bootstrap.bxs._fuh
    field_1121: { field_1104: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 780 obf: bootstrap.bxs._fui
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 780 obf: bootstrap.bxs._fuv
    field_1122!: number;
    // 780 obf: bootstrap.bxs._fuw
    field_1123!: number;

    // 780 obf: bootstrap.bxs.<init>
    constructor(
        arg0?: class_103,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 780 obf: bootstrap._bnv
            faceCount: number;
            // 780 obf: bootstrap._wan
            field_1078: number;
            // 780 obf: bootstrap._ful
            field_1079: number;
            // 780 obf: bootstrap._fum
            field_1080: number[];
            // 780 obf: bootstrap._war
            field_1081: number;
            // 780 obf: bootstrap._wat
            field_1082: number[];
            // 780 obf: bootstrap._ctl
            alphaMode: number;
            // 780 obf: bootstrap._czz
            field_243: number;
            // 780 obf: bootstrap._czy
            blendMode: number;
            // 780 obf: bootstrap._wau
            field_1083: boolean;
            // 780 obf: bootstrap._czg
            field_232: boolean;
            // 780 obf: bootstrap._czf
            field_231: boolean;
            // 780 obf: bootstrap._bny
            arrayBufferData: ArrayBuffer;
            // 780 obf: bootstrap._boa
            field_1084: number;
            // 780 obf: bootstrap._fuy
            indexBufferData: ArrayBuffer;
            // 780 obf: bootstrap._fva
            field_1085: number;
            // 780 obf: bootstrap._fui
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_1117 = new Array<number>(0);
        this.field_1078 = 0;
        this.field_1118 = new Array<
            {
                field_1086: number | undefined;
                field_1087: unknown;
                field_1088: number;
                field_1044: number;
                field_1089: number;
                u: number;
                field_1033: number;
                field_1090: number;
                field_1091: number;
                field_1092: number;
                field_1093: number;
                field_1094: number;
                field_1095: number;
                field_1096: number;
                field_1097: number;
                field_1098: number;
                field_1099: number;
                field_1100: number;
                field_1101: number;
                field_1102: number | undefined;
                field_1103: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_1079 = 1;
        this.field_1080 = new Array<number>(0);
        this.field_1119 = undefined;
        this.field_1081 = 1;
        this.field_1082 = new Array<number>(0);

        this.field_1120 = {};
        this.field_1121 = undefined;
        this.batchRanges = undefined;
        this.method_7(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 780 obf: bootstrap.bxs._bi
    method_7(
        arg0?: class_103,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 780 obf: bootstrap._bnv
            faceCount: number;
            // 780 obf: bootstrap._wan
            field_1078: number;
            // 780 obf: bootstrap._ful
            field_1079: number;
            // 780 obf: bootstrap._fum
            field_1080: number[];
            // 780 obf: bootstrap._war
            field_1081: number;
            // 780 obf: bootstrap._wat
            field_1082: number[];
            // 780 obf: bootstrap._ctl
            alphaMode: number;
            // 780 obf: bootstrap._czz
            field_243: number;
            // 780 obf: bootstrap._czy
            blendMode: number;
            // 780 obf: bootstrap._wau
            field_1083: boolean;
            // 780 obf: bootstrap._czg
            field_232: boolean;
            // 780 obf: bootstrap._czf
            field_231: boolean;
            // 780 obf: bootstrap._bny
            arrayBufferData: ArrayBuffer;
            // 780 obf: bootstrap._boa
            field_1084: number;
            // 780 obf: bootstrap._fuy
            indexBufferData: ArrayBuffer;
            // 780 obf: bootstrap._fva
            field_1085: number;
            // 780 obf: bootstrap._fui
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.method_114();
            }
            this.field_243 = arg0.method_115();
            this.blendMode = arg0.method_113();
            this.field_1083 = arg0.method_106() > 0;
            this.field_232 = arg0.method_819();
            this.field_231 = arg0.method_818();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_243 = 255;
            this.blendMode = class_174.field_959;
            this.field_1083 = false;
            this.field_232 = false;
            this.field_231 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_1078 = arg4.field_1078;
            this.field_1079 = arg4.field_1079;
            this.field_1080 = arg4.field_1080;
            this.field_1081 = arg4.field_1081;
            this.field_1082 = arg4.field_1082;
            this.alphaMode = arg4.alphaMode;
            this.field_243 = arg4.field_243;
            this.blendMode = arg4.blendMode;
            this.field_1083 = arg4.field_1083;
            this.field_232 = arg4.field_232;
            this.field_231 = arg4.field_231;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_1084 = arg4.field_1084;
            this.indexBufferData = arg4.indexBufferData;
            this.field_1085 = arg4.field_1085;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.method_69();
            this.field_1078 = arg6.method_69();
            this.field_1079 = arg6.method_69();
            this.field_1080 = [];
            for (let var1 = 0; var1 < this.field_1079 - 1; var1++) {
                this.field_1080[arg6.method_69()] = arg6.method_69();
            }
            this.field_1081 = arg6.method_69();
            this.field_1082 = [];
            for (let var2 = 0; var2 < this.field_1081 - 1; var2++) {
                this.field_1082[arg6.method_69()] = arg6.method_69();
            }
            this.alphaMode = arg6.g1();
            this.field_243 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_1122 = arg6.g1();
            this.field_1123 = arg6.g1();
            this.field_1083 = arg6.g1() === 1;
            this.field_232 = arg6.g1() === 1;
            this.field_231 = arg6.g1() === 1;
            const var3 = arg6.method_69();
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
            arg6.method_318(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_318(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.method_114();
            this.field_243 = arg3.method_115();
            this.blendMode = arg3.method_113();
            this.field_1083 = arg3.method_992();
            this.field_232 = arg3.method_819();
            this.field_231 = arg3.method_818();
            this.field_1121 = new Array(0);
            this.method_995(arg3, arg5);
        } else {
            throw new Error('1531 ');
        }
    }

    // 780 obf: bootstrap.bxs._jep
    method_860(): number {
        return this.faceCount;
    }

    // 780 obf: bootstrap.bxs._wav
    method_990(arg0: number): number {
        return this.field_1117![arg0];
    }

    // 780 obf: bootstrap.bxs._wax
    method_991(): number {
        return this.field_1078;
    }

    // 780 obf: bootstrap.bxs._ddt
    method_114(): number {
        return this.alphaMode;
    }

    // 780 obf: bootstrap.bxs._ddv
    method_115(): number {
        return this.field_243;
    }

    // 780 obf: bootstrap.bxs._ddr
    method_113(): number {
        return this.blendMode;
    }

    // 780 obf: bootstrap.bxs._way
    method_992(): boolean {
        return this.field_1083;
    }

    // 780 obf: bootstrap.bxs._ktd
    method_819(): boolean {
        return this.field_232;
    }

    // 780 obf: bootstrap.bxs._ktb
    method_818(): boolean {
        return this.field_231;
    }

    // 780 obf: bootstrap.bxs._fvk
    method_993(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 780 obf: bootstrap.bxs._fvl
    method_994(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 780 obf: bootstrap.bxs._fvn
    method_995(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.method_860();
        this.field_1078 += arg0.method_991();
        this.field_1121!.push({
            field_1104: arg0,
            batchGroupId: arg1
        });
    }

    // 780 obf: bootstrap.bxs._bcy
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_1078: number;
        field_1079: number;
        field_1080: number[];
        field_1081: number;
        field_1082: number[];
        alphaMode: number;
        field_243: number;
        blendMode: number;
        field_1083: boolean;
        field_232: boolean;
        field_231: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_1084: number;
        indexBufferData: ArrayBuffer | undefined;
        field_1085: number;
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
            field_1078: this.field_1078,
            field_1079: this.field_1079,
            field_1080: this.field_1080,
            field_1081: this.field_1081,
            field_1082: this.field_1082,
            alphaMode: this.alphaMode,
            field_243: this.field_243,
            blendMode: this.blendMode,
            field_1083: this.field_1083,
            field_232: this.field_232,
            field_231: this.field_231,
            arrayBufferData: var1,
            field_1084: this.field_1084,
            indexBufferData: var2,
            field_1085: this.field_1085,
            batchRanges: this.batchRanges
        };
    }

    // 780 obf: bootstrap.bxs._fvq
    method_764(arg0: {
        // 780 obf: bootstrap._gcf
        method_288: (arg0: number) => void;

        // 780 obf: bootstrap._gcd
        method_286: (arg0: number) => void;

        // 780 obf: bootstrap._isr
        method_290: (arg0: number) => void;

        // 780 obf: bootstrap._itf
        method_299: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_288(this.faceCount);
        arg0.method_288(this.field_1078);
        arg0.method_288(this.field_1079);
        for (let var1 = 0; var1 < this.field_1080.length; var1++) {
            if (this.field_1080[var1] !== undefined) {
                arg0.method_288(var1);
                arg0.method_288(this.field_1080[var1]);
            }
        }
        arg0.method_288(this.field_1081);
        for (let var2 = 0; var2 < this.field_1082.length; var2++) {
            if (this.field_1082[var2] !== undefined) {
                arg0.method_288(var2);
                arg0.method_288(this.field_1082[var2]);
            }
        }
        arg0.method_286(this.alphaMode);
        arg0.method_286(this.field_243);
        arg0.method_286(this.blendMode);
        arg0.method_286(this.field_1122);
        arg0.method_286(this.field_1123);
        arg0.method_286(this.field_1083 ? 1 : 0);
        arg0.method_286(this.field_232 ? 1 : 0);
        arg0.method_286(this.field_231 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.method_288(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.method_290(this.batchRanges[var3].batchGroupId);
                arg0.method_290(this.batchRanges[var3].firstVertex);
                arg0.method_290(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.method_288(0);
        }
        arg0.method_290(this.arrayBufferData!.byteLength);
        arg0.method_299(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_290(this.indexBufferData!.byteLength);
        arg0.method_299(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 780 obf: bootstrap.bxs._fvs
    method_996(): boolean {
        if (this.field_1079 > 1 || this.field_1081 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: bootstrap.bxs._fvu
    method_997(): number {
        return this.field_1084 + this.field_1085;
    }

    // 780 obf: bootstrap.bxs._fvw
    method_998(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.method_114()) {
            return false;
        }
        if (this.blendMode !== arg0.method_113()) {
            return false;
        }
        if (this.field_1083 !== arg0.method_992()) {
            return false;
        }
        if (this.field_232 !== arg0.method_819()) {
            return false;
        }
        if (this.field_231 !== arg0.method_818()) {
            return false;
        }
        if ((this.faceCount + arg0.method_860()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_924 && this.field_243 !== arg0.method_115()) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.bxs._fvx
    method_999(): void {
        this.field_1121!.sort(method_4267);
        this.arrayBufferData = new ArrayBuffer(this.field_1078 * field_4816);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_1121!.length; var7++) {
            const var8 = this.field_1121![var7].field_1104;
            const var9 = this.field_1121![var7].batchGroupId;
            const buffer = var8.method_994();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4816;
            if (var9 !== undefined && (var7 === 0 || this.field_1121![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_1121!.length - 1 || this.field_1121![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_993();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_1079 = 1;
        this.field_1080 = [];
        this.field_1081 = 1;
        this.field_1082 = [];
        this.field_1121 = undefined;
    }

    // 780 obf: bootstrap.bxs._wbb
    method_1000(arg0: number, arg1?: class_103, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_113()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.method_114()) {
                return false;
            }
            if (this.field_1083 !== arg1.method_106() > 0) {
                return false;
            }
            if (this.field_232 !== arg1.method_819()) {
                return false;
            }
            if (this.field_231 !== arg1.method_818()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_924 && this.field_243 !== arg1.method_115()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_1080[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_1080[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_1080[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_1079 + var1 > AnimationConstants.field_478) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1082[arg3] === undefined && this.field_1081 + 1 > AnimationConstants.field_479) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_1117!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_1080[arg2[0]] === undefined) {
                this.field_1080[arg2[0]] = this.field_1079++;
            }
            if (arg2[1] !== undefined && this.field_1080[arg2[1]] === undefined) {
                this.field_1080[arg2[1]] = this.field_1079++;
            }
            if (arg2[2] !== undefined && this.field_1080[arg2[2]] === undefined) {
                this.field_1080[arg2[2]] = this.field_1079++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1082[arg3] === undefined) {
                this.field_1082[arg3] = this.field_1081++;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.bxs._wbd
    method_1001(arg0: {
        // 780 obf: bootstrap._jez
        method_883: () => unknown;

        // 780 obf: bootstrap._jfb
        method_981: (arg0: unknown) => number;
    }): void {
        if (arg0.method_883()) {
            this.field_1117!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_981(arg0_2) - arg0.method_981(arg1);
            });
        }
    }

    // 780 obf: bootstrap.bxs._wbf
    method_1002(
        arg0: {
            // 780 obf: bootstrap._jff
            method_882: (arg0: number) => number | undefined;

            // 780 obf: bootstrap._jfn
            method_876: (arg0: number) => number;

            // 780 obf: bootstrap._jev
            method_881: (arg0: number) => boolean;

            // 780 obf: bootstrap._jfk
            method_879: (arg0: number, arg1: class_103 | undefined) => number;

            // 780 obf: bootstrap._jex
            method_880: (arg0: number) => boolean;

            // 780 obf: bootstrap._jer
            method_873: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 780 obf: bootstrap._jfq
            method_874: (arg0: number, arg1: Float32Array) => void;

            // 780 obf: bootstrap._jfs
            method_982: (arg0: number) => number;

            // 780 obf: bootstrap._jft
            method_983: (arg0: number) => number;

            // 780 obf: bootstrap._bck
            method_884: (arg0: number) => number;

            // 780 obf: bootstrap._jeq
            method_872: (arg0: number, arg1: number) => number;

            // 780 obf: bootstrap._jiq
            method_868: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_1115: Float32Array; field_1116: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: class_103 | undefined = undefined;

        const var4 = this.field_1117!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_1117!.length; var7++) {
            const var8 = this.field_1117![var7];
            const var9 = arg0.method_882(var8);
            const var10 = arg0.method_876(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.method_801(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_96();
                    var12 = var3.method_97();
                    if (arg3 !== undefined) {
                        const var16 = var3.method_71();
                        if (var16 !== -1) {
                            if (var3.method_822() && TextureManager.method_608()) {
                                var13 = (
                                    arg3.method_970() as (
                                        { method_754: (arg0: number) => number } | { method_755: (arg0: number) => number }
                                    ) & {
                                        method_754: (arg0: number) => number;
                                    }
                                ).method_754(var16);
                                var1 = (
                                    arg3.method_970() as (
                                        { method_754: (arg0: number) => number } | { method_755: (arg0: number) => number }
                                    ) & {
                                        method_755: (arg0: number) => number;
                                    }
                                ).method_755(var16);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.method_969() as (
                                        { method_754: (arg0: number) => number } | { method_755: (arg0: number) => number }
                                    ) & {
                                        method_754: (arg0: number) => number;
                                    }
                                ).method_754(var16);
                                var1 = (
                                    arg3.method_969() as (
                                        { method_754: (arg0: number) => number } | { method_755: (arg0: number) => number }
                                    ) & {
                                        method_755: (arg0: number) => number;
                                    }
                                ).method_755(var16);
                            }
                        }
                        const var17 = var3.method_74();
                        if (var17 !== -1) {
                            var15 = (
                                arg3.method_969() as (
                                    { method_754: (arg0: number) => number } | { method_755: (arg0: number) => number }
                                ) & {
                                    method_754: (arg0: number) => number;
                                }
                            ).method_754(var17);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.method_969() as (
                                        { method_754: (arg0: number) => number } | { method_755: (arg0: number) => number }
                                    ) & {
                                        method_755: (arg0: number) => number;
                                    }
                                ).method_755(var17);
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

            if (arg0.method_881(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_879(var8, var3);
            }
            const var19 = arg0.method_880(var8);
            arg1[var8] = arg0.method_873(var8);
            arg0.method_874(var8, var6);
            let var20 = 0;
            let var21 = 0;
            if (arg3 !== undefined && var18) {
                var20 = arg0.method_982(var8);
                var21 = arg0.method_983(var8);
            }
            const var22 = arg0.method_884(var8);
            let var23 = 0;
            let var24 = 0;
            let var25 = 0;
            let var26 = 0;
            let var27 = 0;
            if (var3 !== undefined) {
                var23 = var3.method_116() === class_98.field_321 || var3.method_116() === class_98.field_996 ? 1 : 0;
                var25 = var3.method_116() === class_98.field_322 ? 1 : 0;
                var24 = var3.method_117() === class_98.field_321 || var3.method_117() === class_98.field_996 ? 1 : 0;
                var26 = var3.method_117() === class_98.field_322 ? 1 : 0;
                var27 = var3.method_106();
            }
            for (let var28 = 0; var28 < 3; var28++) {
                const var29 = arg0.method_872(var8, var28);
                if (arg2[var29] === undefined) {
                    arg2[var29] = {
                        field_1115: vec3.create(arg1[var8] as number[] | undefined),
                        field_1116: 1
                    };
                } else {
                    (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown) => unknown[]) & typeof vec3.add)(
                        arg2[var29].field_1115,
                        arg1[var8]
                    );
                    arg2[var29].field_1116++;
                }
                const var30 = arg0.method_868(var29);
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
                let var35 = this.field_1118![var29];
                let var36 = false;
                if (var35 === undefined) {
                    this.field_1118![var29] = var35 = new Array<{
                        // 780 obf: bootstrap._wbi
                        field_1086: number | undefined;
                        // 780 obf: bootstrap._wbj
                        field_1087: unknown;
                        // 780 obf: bootstrap._wbl
                        field_1088: number;
                        // 780 obf: bootstrap._bcr
                        field_1044: number;
                        // 780 obf: bootstrap._wbn
                        field_1089: number;
                        // 780 obf: bootstrap.u
                        u: number;
                        // 780 obf: bootstrap._jhv
                        field_1033: number;
                        // 780 obf: bootstrap._wbo
                        field_1090: number;
                        // 780 obf: bootstrap._wbq
                        field_1091: number;
                        // 780 obf: bootstrap._wbs
                        field_1092: number;
                        // 780 obf: bootstrap._wbu
                        field_1093: number;
                        // 780 obf: bootstrap._wbw
                        field_1094: number;
                        // 780 obf: bootstrap._wby
                        field_1095: number;
                        // 780 obf: bootstrap._wbz
                        field_1096: number;
                        // 780 obf: bootstrap._wcb
                        field_1097: number;
                        // 780 obf: bootstrap._wcd
                        field_1098: number;
                        // 780 obf: bootstrap._wce
                        field_1099: number;
                        // 780 obf: bootstrap._wcf
                        field_1100: number;
                        // 780 obf: bootstrap._wcg
                        field_1101: number;
                        // 780 obf: bootstrap._wci
                        field_1102: number | undefined;
                        // 780 obf: bootstrap._wcj
                        field_1103: number;
                        // 780 obf: bootstrap._fbk
                        specularFactor: number;
                    }>(0);
                    var34 = this.field_1078++;
                } else {
                    for (let var37 = 0; var37 < var35.length; var37++) {
                        const var38 = var35[var37];
                        if (var38.field_1087 === var9 && var38.field_1088 === var10 && var38.field_1090 === var23 && var38.field_1091 === var24 && var38.field_1092 === var25 && var38.field_1093 === var26 && var38.field_1094 === var20 && var38.field_1095 === var21 && var38.field_1044 === var2 && var38.field_1089 === var22 && var38.field_1102 === var33 && var38.field_1103 === var30 && var38.specularFactor === var27) {
                            var34 = var38.field_1086;
                            var36 = true;
                            break;
                        }
                    }
                    if (!var36) {
                        var34 = this.field_1078++;
                    }
                }
                if (!var36) {
                    var35.push({
                        field_1086: var34,
                        field_1087: var9,
                        field_1088: var10,
                        field_1044: var2,
                        field_1089: var22,
                        u: var31,
                        field_1033: var32,
                        field_1090: var23,
                        field_1091: var24,
                        field_1092: var25,
                        field_1093: var26,
                        field_1094: var20,
                        field_1095: var21,
                        field_1096: var13,
                        field_1097: var14,
                        field_1098: var15,
                        field_1099: var1,
                        field_1100: var11,
                        field_1101: var12,
                        field_1102: var33,
                        field_1103: var30,
                        specularFactor: var27
                    });
                }
                var5[var7 * 3 + var28] = var34!;
            }
        }
    }

    // 780 obf: bootstrap.bxs._fwb
    method_1003(arg0: Model, arg1: { field_1115: unknown }[], arg2: unknown[], arg3: number[], arg4: number[]): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_1078 * field_4816);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_1118!.length; var7++) {
            const var8 = this.field_1118![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_1086! * field_4816;
                let var12 = var11 / 4;
                const var13 = arg0.method_865(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_866(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_867(var7);
                var3[var12++] = var15;

                if (var10.field_1102! > -1) {
                    var1 = arg2[var10.field_1102!] as number[];
                } else {
                    var1 = arg1[var7].field_1115 as number[];
                }
                this.method_1004(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_1044 !== undefined) {
                    var2 = var10.field_1044;
                } else {
                    var2 = var10.field_1103;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.u;
                var3[var12++] = var10.field_1033;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_1096;
                var4[var16++] = var10.field_1099;
                let var17 = var10.field_1100 * 8192;
                var17 += 32768;
                let var18 = var10.field_1101 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_1090;
                var6[var11++] = var10.field_1091;
                var6[var11++] = var10.field_1092;
                var6[var11++] = var10.field_1093;
                var6[var11++] = var10.field_1097;
                if (arg0.method_870(var7) !== undefined) {
                    var6[var11++] = this.field_1080[arg0.method_870(var7) as number];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_1089 !== undefined) {
                    var6[var11++] = this.field_1082[var10.field_1089];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_4816 !== 0) {
                    throw new Error('1532 ');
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
        this.field_1117 = undefined;
        this.field_1118 = undefined;
    }

    // 780 obf: bootstrap.bxs._wck
    method_1004(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 780 obf: bootstrap.bxs._bqa
    method_617(arg0: {
        // 780 obf: bootstrap.gl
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
        this.field_1084 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_1085 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 780 obf: bootstrap.bxs._iq
    method_607(arg0?: {
        // 780 obf: bootstrap._lqq
        method_934: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_934();
            if (var1 !== undefined) {
                for (const var2 in this.field_1120) {
                    var1.deleteVertexArrayOES(this.field_1120[var2]);
                }
                this.field_1120 = {};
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

    // 780 obf: bootstrap.bxs.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_4816 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1078; var3++) {
            field_4811[0] = var2[var3 * var1 + 0];
            field_4811[1] = var2[var3 * var1 + 1];
            field_4811[2] = var2[var3 * var1 + 2];
            mat4.method_38(arg0, field_4811);
            var2[var3 * var1 + 0] = field_4811[0];
            var2[var3 * var1 + 1] = field_4811[1];
            var2[var3 * var1 + 2] = field_4811[2];
        }
    }

    // 780 obf: bootstrap.bxs.translate
    translate(arg0: number[]): void {
        const var1 = field_4816 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1078; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 780 obf: bootstrap.bxs.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_4816 / 4;
        const var2 = field_4816 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1078; var5++) {
            field_4811[0] = var3[var5 * var1 + 0];
            field_4811[1] = var3[var5 * var1 + 1];
            field_4811[2] = var3[var5 * var1 + 2];
            quat4.method_38(arg0, field_4811);
            var3[var5 * var1 + 0] = field_4811[0];
            var3[var5 * var1 + 1] = field_4811[1];
            var3[var5 * var1 + 2] = field_4811[2];
            if (arg1) {
                field_4811[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4811[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4811[2] = 0;
                const var6 = (vec3.method_28 as ((arg0: typeof field_4811, arg1: typeof field_4811) => number) & typeof vec3.method_28)(
                    field_4811,
                    field_4811
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4811[0] *= var7;
                field_4811[1] *= var7;
                field_4811[2] = 1 - var6 / 2;
                quat4.method_38(arg0, field_4811);
                this.method_1004(var4, var5 * var2 + 6, field_4811[0], field_4811[1], field_4811[2]);
            }
        }
    }

    // 780 obf: bootstrap.bxs._fwf
    method_1005(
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
        const var1 = field_4816 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1078; var3++) {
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

    // 780 obf: bootstrap.bxs._fwg
    method_1006(arg0: {
        // 780 obf: bootstrap._pkm
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 780 obf: bootstrap._pko
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_4816 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_1078; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_4816 + 44] === 1;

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

    // 780 obf: bootstrap.bxs._ih
    method_707(
        arg0: {
            // 780 obf: bootstrap._pfi
            method_984: () => number;
            // 780 obf: bootstrap._brh
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 780 obf: bootstrap.id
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
            // 780 obf: bootstrap._bkx
            method_263: () => boolean;
        },
        arg12: unknown
    ): unknown;
    method_707(
        this: GeometryBatch,
        arg0: {
            // 780 obf: bootstrap._pfi
            method_984: () => number;
            // 780 obf: bootstrap._brh
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 780 obf: bootstrap.id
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
            // 780 obf: bootstrap._bkx
            method_263: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_4813.method_179();
        arg4.method_253(field_4813);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_510;
        if ((field_4813.isEnabled(EffectType.field_304) || field_4813.isEnabled(EffectType.field_288)) && (this.alphaMode === AlphaMode.field_925 || field_4813.isEnabled(EffectType.field_295) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.method_263()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_511;
        }
        if (this.field_231 || !arg2.method_729()) {
            field_4813.disable(EffectType.field_283);
            field_4813.disable(EffectType.field_284);
            field_4813.disable(EffectType.field_285);
            field_4813.disable(EffectType.field_286);
            field_4813.disable(EffectType.field_290);
            field_4813.enable(EffectType.field_287);
        }
        if ((field_4813.isEnabled(EffectType.field_304) || field_4813.isEnabled(EffectType.field_288)) && field_4813.method_164(EffectType.field_312) && field_4813.method_164(EffectType.field_305)) {
            if (this.field_1083 === true) {
                if (field_4813.isEnabled(EffectType.field_284)) {
                    field_4813.enable(EffectType.field_285);
                } else {
                    field_4813.enable(EffectType.field_317);
                }
            }
            if (this.field_232) {
                if (arg2.method_735(EffectId.field_387)) {
                    field_4813.enable(EffectType.field_298);
                } else {
                    field_4813.enable(EffectType.field_317);
                }
            }
        }
        if (this.alphaMode === AlphaMode.field_924) {
            field_4813.enable(EffectType.field_316);
        }
        let var3 = this.field_243;
        if (var1 && this.alphaMode !== AlphaMode.field_924) {
            field_4813.enable(EffectType.field_316);
            var3 = 0;
        }
        const var4 = ShaderManager.method_555(arg3.id, field_4813);
        const var5 = var4.method_137();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_824, method_4268);
        const var7 = EffectManager.method_889();
        const var8 = var7!.method_703(EffectId.field_384);
        const var9 = var8.method_648();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_984();
        }
        (var6 as { field_909: boolean }).field_909 = var1;
        (var6 as { field_910: number }).field_910 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_793: unknown }).field_793 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_1104: GeometryBatch }).field_1104 = this;
        (var6 as { field_1105: unknown }).field_1105 = var8;
        (var6 as { field_1106: unknown }).field_1106 = var9;
        (var6 as { field_1107: unknown }).field_1107 = var4;
        (var6 as { field_1108: boolean }).field_1108 = var1;
        (var6 as { field_266: unknown }).field_266 = arg1;
        (var6 as { priority: number }).priority = var2;
        (var6 as { viewTransforms: EffectState }).viewTransforms = arg2;
        (
            var6 as {
                field_792: {
                    // 780 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_792 = arg3;
        (var6 as { field_243: number }).field_243 = var3;
        (var6 as { field_280: unknown }).field_280 = arg5;
        (var6 as { field_1109: unknown }).field_1109 = arg6;
        (var6 as { field_1110: unknown }).field_1110 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_1111: number[] }).field_1111 = arg9;
        (var6 as { field_1112: unknown }).field_1112 = arg10;
        (
            var6 as {
                field_1113: {
                    // 780 obf: bootstrap._bkx
                    method_263: () => boolean;
                };
            }
        ).field_1113 = arg11;
        (var6 as { field_1114: unknown }).field_1114 = arg12;
        return var6;
    }

    // 780 obf: bootstrap.bxs._brk
    method_768(
        arg0: typeof RT7Core,
        arg1: EffectState,
        arg2: {
            // 780 obf: bootstrap.id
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
        field_4813.method_179();
        arg3.method_253(field_4813);
        let var1 = false;
        if ((field_4813.isEnabled(EffectType.field_304) || field_4813.isEnabled(EffectType.field_288)) && (this.alphaMode === AlphaMode.field_925 || field_4813.isEnabled(EffectType.field_295) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.method_263()))) {
            var1 = true;
        }
        if (this.field_231 || !arg1.method_729()) {
            field_4813.disable(EffectType.field_283);
            field_4813.disable(EffectType.field_284);
            field_4813.disable(EffectType.field_285);
            field_4813.disable(EffectType.field_286);
            field_4813.disable(EffectType.field_290);
            field_4813.enable(EffectType.field_287);
        }
        if ((field_4813.isEnabled(EffectType.field_304) || field_4813.isEnabled(EffectType.field_288)) && field_4813.method_164(EffectType.field_305) && field_4813.method_164(EffectType.field_312)) {
            if (this.field_1083 === true) {
                if (field_4813.isEnabled(EffectType.field_284)) {
                    field_4813.enable(EffectType.field_285);
                } else {
                    field_4813.enable(EffectType.field_317);
                }
            }
            if (this.field_232) {
                if (arg1.method_735(EffectId.field_387)) {
                    field_4813.enable(EffectType.field_298);
                } else {
                    field_4813.enable(EffectType.field_317);
                }
            }
        }
        if (this.alphaMode === AlphaMode.field_924) {
            field_4813.enable(EffectType.field_316);
        }
        let var2 = this.field_243;
        if (var1 && this.alphaMode !== AlphaMode.field_924) {
            field_4813.enable(EffectType.field_316);
            var2 = 0;
        }
        const var3 = ShaderManager.method_555(arg2.id, field_4813);
        const var4 = var3.method_137();
        const var5 = var4.method_254(field_4813);
        (
            this.method_989 as ((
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
                typeof this.method_989
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 780 obf: bootstrap.bxs._wco
    method_1007(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_1080.length; var2++) {
            if (this.field_1080[var2] !== undefined) {
                var1++;
            }
        }
        this.field_1119 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_1080.length; var4++) {
            if (this.field_1080[var4] == undefined) {
                continue;
            }
            this.field_1119[var3++] = var4;
            this.field_1119[var3++] = this.field_1080[var4];
        }
        (this.field_1080 as number[] & { field_1119: Int32Array<ArrayBufferLike> }).field_1119 = this.field_1119;
    }

    // 780 obf: bootstrap.bxs._wcq
    method_1008(
        arg0: {
            // 780 obf: bootstrap._tfd
            method_155: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 780 obf: bootstrap._vpk
            method_704: (arg0: {
                // 780 obf: bootstrap._tfd
                method_155: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 780 obf: bootstrap._vpv
            method_736: (
                arg0: number,
                arg1: {
                    // 780 obf: bootstrap._tfd
                    method_155: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 780 obf: bootstrap._kff
            method_703: (arg0: number) => {
                method_671: () => Float32Array<ArrayBufferLike>;
                method_674: (arg0: { method_155: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_291)) {
        } else if (arg1.isEnabled(EffectType.field_312)) {
        } else if (arg1.isEnabled(EffectType.field_305)) {
        } else {
            if ((!arg1.isEnabled(EffectType.field_298) && arg1.isEnabled(EffectType.field_283)) || arg1.isEnabled(EffectType.field_284)) {
                arg2.method_704(arg0);
            }
            if (arg1.isEnabled(EffectType.field_286)) {
                arg2.method_736(EffectId.field_384, arg0);
            }
            if (arg1.isEnabled(EffectType.field_290)) {
                const var1 = arg2.method_703(EffectId.field_385);
                arg0.method_155(ShaderElement.field_86, var1.method_671());
                var1.method_674(arg0);
            }
            if (arg1.isEnabled(EffectType.field_295)) {
                arg2.method_736(EffectId.field_386, arg0);
            }
            if (arg1.isEnabled(EffectType.field_296)) {
                arg2.method_736(EffectId.field_392, arg0);
            }
            if (arg1.isEnabled(EffectType.field_313)) {
                arg2.method_736(EffectId.field_313, arg0);
            }
            if (arg1.isEnabled(EffectType.field_297)) {
                arg2.method_736(EffectId.field_297, arg0);
            }
            if (arg1.isEnabled(EffectType.field_298)) {
                arg2.method_736(EffectId.field_387, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_301)) {
            arg0.method_155(ShaderElement.field_135, ReflectionManager.method_938());
        }
    }

    // 780 obf: bootstrap.bxs._wcs
    method_1009(
        arg0: {
            // 780 obf: bootstrap._tfd
            method_155: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.method_155(ShaderElement.field_65, arg3);
        if (arg1.isEnabled(EffectType.field_291) || (!arg1.isEnabled(EffectType.field_312) && !arg1.isEnabled(EffectType.field_305) && (arg1.isEnabled(EffectType.field_283) || arg1.isEnabled(EffectType.field_284) || arg1.isEnabled(EffectType.field_298)))) {
            arg0.method_155(ShaderElement.field_66, arg4);
        }
        if (arg1.isEnabled(EffectType.field_288)) {
            (
                TextureAtlasManager.method_968 as ((
                    arg0_2: { method_969: () => unknown; method_970: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.method_968
            )(arg2 as { method_969: () => unknown; method_970: () => unknown }, arg0);
            arg0.method_155(ShaderElement.field_81, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_304)) {
            if (arg6 !== undefined) {
                arg0.method_155(ShaderElement.field_150, arg6);
            } else {
                arg0.method_155(ShaderElement.field_150, field_4812);
            }
        }
    }

    // 780 obf: bootstrap.bxs._wcu
    method_1010(
        arg0: {
            // 780 obf: bootstrap._tfd
            method_155: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 780 obf: bootstrap._gbn
            method_269: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 780 obf: bootstrap._gbo
            method_270: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_299)) {
            if (this.field_1080 !== undefined && this.field_1119 === undefined) {
                this.method_1007();
            }
            if (this.field_1079 > 1) {
                arg2.method_269(this.field_1080, -1, field_4814);
            }
            arg0.method_155(ShaderElement.field_82, field_4814);
            if (arg1.isEnabled(EffectType.field_304)) {
                if (this.field_1081 > 1) {
                    arg2.method_270(this.field_1082, field_4815);
                }
                arg0.method_155(ShaderElement.field_83, field_4815);
            }
        }
    }

    // 780 obf: bootstrap.bxs._wcv
    method_1011(
        arg0: {
            // 780 obf: bootstrap._tfd
            method_155: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.field_316)) {
            arg0.method_155(ShaderElement.field_139, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 780 obf: bootstrap.bxs._brm
    method_989(
        arg0: {
            // 780 obf: bootstrap._ten
            method_151: (arg0: number) => number;

            // 780 obf: bootstrap._tfd
            method_155: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 780 obf: bootstrap.gl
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

            // 780 obf: bootstrap._ltc
            setBlendState: (arg0: boolean) => void;

            // 780 obf: bootstrap._lqq
            method_934: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 780 obf: bootstrap._lvy
            method_558: () => void;

            // 780 obf: bootstrap._lth
            method_985: () => unknown;
            // 780 obf: bootstrap._lsg
            field_1068: number;

            // 780 obf: bootstrap._luy
            method_986: () => void;

            // 780 obf: bootstrap._lvf
            method_987: (arg0: number) => void;
        },
        arg3: {
            // 780 obf: bootstrap._vpk
            method_704: (arg0: {
                // 780 obf: bootstrap._tfd
                method_155: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 780 obf: bootstrap._vpv
            method_736: (
                arg0: number,
                arg1: {
                    // 780 obf: bootstrap._tfd
                    method_155: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 780 obf: bootstrap._kff
            method_703: (arg0: number) => {
                method_671: () => Float32Array<ArrayBufferLike>;
                method_674: (arg0: { method_155: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 780 obf: bootstrap._jae
            method_988: (
                arg0: {
                    // 780 obf: bootstrap._ten
                    method_151: (arg0: number) => number;

                    // 780 obf: bootstrap._tfd
                    method_155: (arg0: unknown, arg1: unknown) => void;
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
        const var2 = arg2.method_934();
        let var3 = this.field_1120[String(arg5)];
        (ShaderManager.method_564 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.method_564)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_1120[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.method_558();
                var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_182.id));
                if (arg5.isEnabled(EffectType.field_291)) {
                    arg2.method_558();
                    var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_183.id));
                } else if (arg5.isEnabled(EffectType.field_312)) {
                } else if (arg5.isEnabled(EffectType.field_305)) {
                } else if (arg5.isEnabled(EffectType.field_283) || arg5.isEnabled(EffectType.field_284) || arg5.isEnabled(EffectType.field_298)) {
                    arg2.method_558();
                    var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_183.id));
                    if (arg5.isEnabled(EffectType.field_285)) {
                        arg2.method_558();
                        var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_200.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_304)) {
                    arg2.method_558();
                    var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_184.id));
                }
                if (arg5.isEnabled(EffectType.field_288)) {
                    arg2.method_558();
                    arg2.method_558();
                    arg2.method_558();
                    var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_188.id));
                    var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_189.id));
                    var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_199.id));
                }
                if (arg5.isEnabled(EffectType.field_289) || arg5.isEnabled(EffectType.field_299)) {
                    arg2.method_558();
                    var1.enableVertexAttribArray(arg0.method_151(ShaderElement.field_185.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_182.id), 3, var1.FLOAT, false, field_4816, 0);
            if (arg5.isEnabled(EffectType.field_299)) {
                var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_185.id), 4, var1.UNSIGNED_BYTE, false, field_4816, 44);
            }
            if (arg5.isEnabled(EffectType.field_291)) {
                var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_183.id), 2, var1.UNSIGNED_SHORT, false, field_4816, 12);
            } else if (arg5.isEnabled(EffectType.field_312)) {
            } else if (arg5.isEnabled(EffectType.field_305)) {
            } else if (arg5.isEnabled(EffectType.field_283) || arg5.isEnabled(EffectType.field_284) || arg5.isEnabled(EffectType.field_298)) {
                var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_183.id), 2, var1.UNSIGNED_SHORT, false, field_4816, 12);
                if (arg5.isEnabled(EffectType.field_285)) {
                    var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_200.id), 1, var1.FLOAT, false, field_4816, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_304)) {
                var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_184.id), 4, var1.UNSIGNED_BYTE, true, field_4816, 20);
            }
            if (arg5.isEnabled(EffectType.field_288)) {
                var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_188.id), 2, var1.FLOAT, false, field_4816, 24);
                var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_189.id), 4, var1.UNSIGNED_SHORT, false, field_4816, 32);
                var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_199.id), 4, var1.UNSIGNED_BYTE, false, field_4816, 40);
            }
            if (arg5.isEnabled(EffectType.field_289) || arg5.isEnabled(EffectType.field_299)) {
                var1.vertexAttribPointer(arg0.method_151(ShaderElement.field_185.id), 4, var1.UNSIGNED_BYTE, false, field_4816, 44);
            }
        }
        arg7.method_988(arg0, arg5);
        this.method_1008(arg0, arg5, arg3, arg2.method_985());
        this.method_1009(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_1010(arg0, arg5, arg13);
        this.method_1011(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.field_1068, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_986();
                        arg2.method_987((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.field_1068, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_986();
                        arg2.method_987((var7.batchCount - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.field_1068, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.method_986();
            arg2.method_987(this.faceCount);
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

// 780 obf: bootstrap.bxs.m
method_4267 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 780 obf: bootstrap.bxs.f
class GeometryBatchFInstanceImpl {
    // 780 obf: bootstrap.bxs.f._waz
    field_1104:
        | {
              method_989: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_571: () => void } | undefined,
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
    // 780 obf: bootstrap.bxs.f._bqf
    field_1105: { method_650: (arg0: undefined) => void } | undefined;
    // 780 obf: bootstrap.bxs.f._fwh
    field_1106: undefined;
    // 780 obf: bootstrap.bxs.f._bqt
    field_1107: undefined;
    // 780 obf: bootstrap.bxs.f._wcm
    field_1108: undefined;
    // 780 obf: bootstrap.bxs.f._bk
    field_266: { method_571: () => void } | undefined;
    // 780 obf: bootstrap.bxs.f._fwj
    viewTransforms: undefined;
    // 780 obf: bootstrap.bxs.f._duv
    field_792: undefined;
    // 780 obf: bootstrap.bxs.f._czz
    field_243: undefined;
    // 780 obf: bootstrap.bxs.f._bqh
    field_280: undefined;
    // 780 obf: bootstrap.bxs.f._bqj
    field_1109: undefined;
    // 780 obf: bootstrap.bxs.f._bql
    field_1110: undefined;
    // 780 obf: bootstrap.bxs.f._bnw
    textureAtlasesInfo: undefined;
    // 780 obf: bootstrap.bxs.f._bqm
    field_1111: undefined;
    // 780 obf: bootstrap.bxs.f._uwy
    field_1112: undefined;
    // 780 obf: bootstrap.bxs.f._foc
    field_1113: undefined;
    // 780 obf: bootstrap.bxs.f._fwk
    field_1114: undefined;
    // 780 obf: bootstrap.gi._bqb
    shaderTypeID: unknown;
    // 780 obf: bootstrap.gi._duw
    field_793: unknown;
    // 780 obf: bootstrap.gi._brh
    drawEyeDepth!: number;
    // 780 obf: bootstrap.gi._fwm
    field_909!: boolean;
    // 780 obf: bootstrap.gi._ofu
    field_910!: number;
    // 780 obf: bootstrap.gi._fwn
    field_911!: boolean;

    // 780 obf: bootstrap.bxs.f.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: GeometryBatchFInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1104 = undefined;
        this.field_1105 = undefined;
        this.field_1106 = undefined;
        this.field_1107 = undefined;
        this.field_1108 = undefined;
        this.field_266 = undefined;
        this.viewTransforms = undefined;
        this.field_792 = undefined;
        this.field_243 = undefined;
        this.field_280 = undefined;
        this.field_1109 = undefined;
        this.field_1110 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_1111 = undefined;
        this.field_1112 = undefined;
        this.field_1113 = undefined;
        this.field_1114 = undefined;
    }

    // 780 obf: bootstrap.bxs.f._bce
    execute(): void {
        this.field_1105!.method_650(this.field_1106);
        this.field_1104!.method_989(
            this.field_1107,
            this.field_1108,
            this.field_266,
            this.viewTransforms,
            this.field_792,
            this.field_793,
            this.field_243,
            this.field_280,
            this.field_1109,
            this.field_1110,
            this.textureAtlasesInfo,
            this.field_1111,
            this.field_1112,
            this.field_1113,
            this.field_1114
        );
        this.field_266!.method_571();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: bootstrap.bxs.d
const method_4268 = () => {
    return new GeometryBatchFInstanceImpl();
};
