import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import type { Model } from '../../runetek5/model/Model';
import type { ViewTransforms } from '../../view/ViewTransforms';

import type { class_145 } from '../../../unidentified/class_145';
import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_115 } from '../../../unidentified/class_115';
import { class_88 } from '../../../unidentified/class_88';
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

// 789 obf: bootstrap.bfe.f
type GeometryBatchFInstance = GeometryBatchFInstanceImpl;

// 789 obf: bootstrap.bfe.m
let method_4332: (
    arg0: {
        // 789 obf: bootstrap._fxr
        batchGroupId: number | undefined;
    },
    arg1: {
        // 789 obf: bootstrap._fxr
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _fyf = serializeToPacket
// Candidate method: _ir = gatherDrawCommands

// 789 obf: bootstrap.bfe.c
let field_4853: number;

// 789 obf: bootstrap.bfe.e
const field_4854 = new Float32Array(3);
// 789 obf: bootstrap.bfe.h
const field_4855 = new Float32Array(4);
// 789 obf: bootstrap.bfe.k
const field_4856 = new EffectList();
// 789 obf: bootstrap.bfe.b
const field_4857 = new Float32Array(AnimationConstants.field_637 * 12);
for (field_4853 = 0; field_4853 < 12; field_4853++) {
    field_4857[field_4853] = AnimationConstants.boneMatrixBuffer[field_4853];
}
// 789 obf: bootstrap.bfe.a
const field_4858 = new Float32Array(AnimationConstants.field_638 * 4);
for (field_4853 = 0; field_4853 < 4; field_4853++) {
    field_4858[field_4853] = AnimationConstants.field_641[field_4853];
}
// 789 obf: bootstrap.bfe.i
let field_4859 = 0;
field_4859 += 12;
field_4859 += 4;
field_4859 += 4;
field_4859 += 4;
field_4859 += 8;
field_4859 += 8;
field_4859 += 4;
field_4859 += 1;
field_4859 += 2;
field_4859 += 1;
// 789 obf: bootstrap.bfe
export class GeometryBatch {
    // 789 obf: bootstrap.bfe._bnk
    faceCount: number;
    // 789 obf: bootstrap.bfe._wow
    private field_1074: number[] | undefined;
    // 789 obf: bootstrap.bfe._wox
    field_1045: number;
    // 789 obf: bootstrap.bfe._woz
    private field_1075:
        | {
              field_1049: number | undefined;
              field_1050: unknown;
              field_1051: number;
              field_1032: number;
              field_1052: number;
              u: number;
              field_569: number;
              field_1053: number;
              field_1054: number;
              field_1055: number;
              field_1056: number;
              field_1057: number;
              field_1058: number;
              field_1059: number;
              field_1060: number;
              field_1061: number;
              field_1062: number;
              field_1063: number;
              field_1064: number;
              field_1065: number | undefined;
              field_1066: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 789 obf: bootstrap.bfe._fxc
    field_875: number;
    // 789 obf: bootstrap.bfe._fxd
    field_876: number[];
    // 789 obf: bootstrap.bfe._wpb
    field_1076: Int32Array | undefined;
    // 789 obf: bootstrap.bfe._wpd
    field_1046: number;
    // 789 obf: bootstrap.bfe._wpe
    field_1047: number[];
    // 789 obf: bootstrap.bfe._cua
    alphaMode!: number;
    // 789 obf: bootstrap.bfe._dbg
    field_163!: number;
    // 789 obf: bootstrap.bfe._dbf
    blendMode!: number;
    // 789 obf: bootstrap.bfe._wpg
    field_1048!: boolean;
    // 789 obf: bootstrap.bfe._dal
    field_152!: boolean;
    // 789 obf: bootstrap.bfe._dak
    field_151!: boolean;
    // 789 obf: bootstrap.bfe._bno
    arrayBufferData: ArrayBuffer | undefined;
    // 789 obf: bootstrap.bfe._bnr
    arrayBufferId: WebGLBuffer | null | undefined;
    // 789 obf: bootstrap.bfe._bnq
    field_883!: number;
    // 789 obf: bootstrap.bfe._fxo
    indexBufferData: ArrayBuffer | undefined;
    // 789 obf: bootstrap.bfe._fys
    indexBufferId: WebGLBuffer | null | undefined;
    // 789 obf: bootstrap.bfe._fxq
    field_884!: number;
    // 789 obf: bootstrap.bfe._bns
    field_895!: Record<string, unknown>;
    // 789 obf: bootstrap.bfe._fww
    field_894: { field_1067: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 789 obf: bootstrap.bfe._fwx
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 789 obf: bootstrap.bfe._fxl
    field_881!: number;
    // 789 obf: bootstrap.bfe._fxn
    field_882!: number;

    // 789 obf: bootstrap.bfe.<init>
    constructor(
        arg0?: class_145,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 789 obf: bootstrap._bnk
            faceCount: number;
            // 789 obf: bootstrap._wox
            field_1045: number;
            // 789 obf: bootstrap._fxc
            field_875: number;
            // 789 obf: bootstrap._fxd
            field_876: number[];
            // 789 obf: bootstrap._wpd
            field_1046: number;
            // 789 obf: bootstrap._wpe
            field_1047: number[];
            // 789 obf: bootstrap._cua
            alphaMode: number;
            // 789 obf: bootstrap._dbg
            field_163: number;
            // 789 obf: bootstrap._dbf
            blendMode: number;
            // 789 obf: bootstrap._wpg
            field_1048: boolean;
            // 789 obf: bootstrap._dal
            field_152: boolean;
            // 789 obf: bootstrap._dak
            field_151: boolean;
            // 789 obf: bootstrap._bno
            arrayBufferData: ArrayBuffer;
            // 789 obf: bootstrap._bnq
            field_883: number;
            // 789 obf: bootstrap._fxo
            indexBufferData: ArrayBuffer;
            // 789 obf: bootstrap._fxq
            field_884: number;
            // 789 obf: bootstrap._fwx
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_1074 = new Array<number>(0);
        this.field_1045 = 0;
        this.field_1075 = new Array<
            {
                field_1049: number | undefined;
                field_1050: unknown;
                field_1051: number;
                field_1032: number;
                field_1052: number;
                u: number;
                field_569: number;
                field_1053: number;
                field_1054: number;
                field_1055: number;
                field_1056: number;
                field_1057: number;
                field_1058: number;
                field_1059: number;
                field_1060: number;
                field_1061: number;
                field_1062: number;
                field_1063: number;
                field_1064: number;
                field_1065: number | undefined;
                field_1066: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_875 = 1;
        this.field_876 = new Array<number>(0);
        this.field_1076 = undefined;
        this.field_1046 = 1;
        this.field_1047 = new Array<number>(0);

        this.field_895 = {};
        this.field_894 = undefined;
        this.batchRanges = undefined;
        this.method_27(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 789 obf: bootstrap.bfe._bi
    method_27(
        arg0?: class_145,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 789 obf: bootstrap._bnk
            faceCount: number;
            // 789 obf: bootstrap._wox
            field_1045: number;
            // 789 obf: bootstrap._fxc
            field_875: number;
            // 789 obf: bootstrap._fxd
            field_876: number[];
            // 789 obf: bootstrap._wpd
            field_1046: number;
            // 789 obf: bootstrap._wpe
            field_1047: number[];
            // 789 obf: bootstrap._cua
            alphaMode: number;
            // 789 obf: bootstrap._dbg
            field_163: number;
            // 789 obf: bootstrap._dbf
            blendMode: number;
            // 789 obf: bootstrap._wpg
            field_1048: boolean;
            // 789 obf: bootstrap._dal
            field_152: boolean;
            // 789 obf: bootstrap._dak
            field_151: boolean;
            // 789 obf: bootstrap._bno
            arrayBufferData: ArrayBuffer;
            // 789 obf: bootstrap._bnq
            field_883: number;
            // 789 obf: bootstrap._fxo
            indexBufferData: ArrayBuffer;
            // 789 obf: bootstrap._fxq
            field_884: number;
            // 789 obf: bootstrap._fwx
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.method_92();
            }
            this.field_163 = arg0.method_93();
            this.blendMode = arg0.method_91();
            this.field_1048 = arg0.method_84() > 0;
            this.field_152 = arg0.method_117();
            this.field_151 = arg0.method_116();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_163 = 0;
            this.blendMode = class_115.field_189;
            this.field_1048 = false;
            this.field_152 = false;
            this.field_151 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_1045 = arg4.field_1045;
            this.field_875 = arg4.field_875;
            this.field_876 = arg4.field_876;
            this.field_1046 = arg4.field_1046;
            this.field_1047 = arg4.field_1047;
            this.alphaMode = arg4.alphaMode;
            this.field_163 = arg4.field_163;
            this.blendMode = arg4.blendMode;
            this.field_1048 = arg4.field_1048;
            this.field_152 = arg4.field_152;
            this.field_151 = arg4.field_151;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_883 = arg4.field_883;
            this.indexBufferData = arg4.indexBufferData;
            this.field_884 = arg4.field_884;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.method_46();
            this.field_1045 = arg6.method_46();
            this.field_875 = arg6.method_46();
            this.field_876 = [];
            for (let var1 = 0; var1 < this.field_875 - 1; var1++) {
                this.field_876[arg6.method_46()] = arg6.method_46();
            }
            this.field_1046 = arg6.method_46();
            this.field_1047 = [];
            for (let var2 = 0; var2 < this.field_1046 - 1; var2++) {
                this.field_1047[arg6.method_46()] = arg6.method_46();
            }
            this.alphaMode = arg6.g1();
            this.field_163 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_881 = arg6.g1();
            this.field_882 = arg6.g1();
            this.field_1048 = arg6.g1() === 1;
            this.field_152 = arg6.g1() === 1;
            this.field_151 = arg6.g1() === 1;
            const var3 = arg6.method_46();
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
            arg6.method_308(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_308(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.method_92();
            this.field_163 = arg3.method_93();
            this.blendMode = arg3.method_91();
            this.field_1048 = arg3.method_982();
            this.field_152 = arg3.method_117();
            this.field_151 = arg3.method_116();
            this.field_894 = new Array(0);
            this.method_878(arg3, arg5);
        } else {
            throw new Error('1357 ');
        }
    }

    // 789 obf: bootstrap.bfe._jga
    method_384(): number {
        return this.faceCount;
    }

    // 789 obf: bootstrap.bfe._wph
    method_980(arg0: number): number {
        return this.field_1074![arg0];
    }

    // 789 obf: bootstrap.bfe._wpi
    method_981(): number {
        return this.field_1045;
    }

    // 789 obf: bootstrap.bfe._dfb
    method_92(): number {
        return this.alphaMode;
    }

    // 789 obf: bootstrap.bfe._dfc
    method_93(): number {
        return this.field_163;
    }

    // 789 obf: bootstrap.bfe._dfa
    method_91(): number {
        return this.blendMode;
    }

    // 789 obf: bootstrap.bfe._wpk
    method_982(): boolean {
        return this.field_1048;
    }

    // 789 obf: bootstrap.bfe._kwy
    method_117(): boolean {
        return this.field_152;
    }

    // 789 obf: bootstrap.bfe._kwx
    method_116(): boolean {
        return this.field_151;
    }

    // 789 obf: bootstrap.bfe._fxy
    method_876(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 789 obf: bootstrap.bfe._fxz
    method_877(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 789 obf: bootstrap.bfe._fyb
    method_878(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.method_384();
        this.field_1045 += arg0.method_981();
        this.field_894!.push({
            field_1067: arg0,
            batchGroupId: arg1
        });
    }

    // 789 obf: bootstrap.bfe._bch
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_1045: number;
        field_875: number;
        field_876: number[];
        field_1046: number;
        field_1047: number[];
        alphaMode: number;
        field_163: number;
        blendMode: number;
        field_1048: boolean;
        field_152: boolean;
        field_151: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_883: number;
        indexBufferData: ArrayBuffer | undefined;
        field_884: number;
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
            field_1045: this.field_1045,
            field_875: this.field_875,
            field_876: this.field_876,
            field_1046: this.field_1046,
            field_1047: this.field_1047,
            alphaMode: this.alphaMode,
            field_163: this.field_163,
            blendMode: this.blendMode,
            field_1048: this.field_1048,
            field_152: this.field_152,
            field_151: this.field_151,
            arrayBufferData: var1,
            field_883: this.field_883,
            indexBufferData: var2,
            field_884: this.field_884,
            batchRanges: this.batchRanges
        };
    }

    // 789 obf: bootstrap.bfe._fyf
    method_209(arg0: {
        // 789 obf: bootstrap._gfe
        method_186: (arg0: number) => void;

        // 789 obf: bootstrap._gfd
        method_187: (arg0: number) => void;

        // 789 obf: bootstrap._iuv
        method_196: (arg0: number) => void;

        // 789 obf: bootstrap._ivi
        method_289: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_186(this.faceCount);
        arg0.method_186(this.field_1045);
        arg0.method_186(this.field_875);
        for (let var1 = 0; var1 < this.field_876.length; var1++) {
            if (this.field_876[var1] !== undefined) {
                arg0.method_186(var1);
                arg0.method_186(this.field_876[var1]);
            }
        }
        arg0.method_186(this.field_1046);
        for (let var2 = 0; var2 < this.field_1047.length; var2++) {
            if (this.field_1047[var2] !== undefined) {
                arg0.method_186(var2);
                arg0.method_186(this.field_1047[var2]);
            }
        }
        arg0.method_187(this.alphaMode);
        arg0.method_187(this.field_163);
        arg0.method_187(this.blendMode);
        arg0.method_187(this.field_881);
        arg0.method_187(this.field_882);
        arg0.method_187(this.field_1048 ? 1 : 0);
        arg0.method_187(this.field_152 ? 1 : 0);
        arg0.method_187(this.field_151 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.method_186(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.method_196(this.batchRanges[var3].batchGroupId);
                arg0.method_196(this.batchRanges[var3].firstVertex);
                arg0.method_196(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.method_186(0);
        }
        arg0.method_196(this.arrayBufferData!.byteLength);
        arg0.method_289(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_196(this.indexBufferData!.byteLength);
        arg0.method_289(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 789 obf: bootstrap.bfe._fyg
    method_879(): boolean {
        if (this.field_875 > 1 || this.field_1046 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: bootstrap.bfe._fyi
    method_880(): number {
        return this.field_883 + this.field_884;
    }

    // 789 obf: bootstrap.bfe._fyj
    method_881(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.method_92()) {
            return false;
        }
        if (this.blendMode !== arg0.method_91()) {
            return false;
        }
        if (this.field_1048 !== arg0.method_982()) {
            return false;
        }
        if (this.field_152 !== arg0.method_117()) {
            return false;
        }
        if (this.field_151 !== arg0.method_116()) {
            return false;
        }
        if ((this.faceCount + arg0.method_384()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_195 && this.field_163 !== arg0.method_93()) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.bfe._fyk
    method_882(): void {
        this.field_894!.sort(method_4332);
        this.arrayBufferData = new ArrayBuffer(this.field_1045 * field_4859);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_894!.length; var7++) {
            const var8 = this.field_894![var7].field_1067;
            const var9 = this.field_894![var7].batchGroupId;
            const buffer = var8.method_877();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4859;
            if (var9 !== undefined && (var7 === 0 || this.field_894![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_894!.length - 1 || this.field_894![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_876();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_875 = 1;
        this.field_876 = [];
        this.field_1046 = 1;
        this.field_1047 = [];
        this.field_894 = undefined;
    }

    // 789 obf: bootstrap.bfe._wpm
    method_983(arg0: number, arg1?: class_145, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_91()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.method_92()) {
                return false;
            }
            if (this.field_1048 !== arg1.method_84() > 0) {
                return false;
            }
            if (this.field_152 !== arg1.method_117()) {
                return false;
            }
            if (this.field_151 !== arg1.method_116()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_195 && this.field_163 !== arg1.method_93()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_876[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_876[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_876[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_875 + var1 > AnimationConstants.field_637) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1047[arg3] === undefined && this.field_1046 + 1 > AnimationConstants.field_638) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_1074!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_876[arg2[0]] === undefined) {
                this.field_876[arg2[0]] = this.field_875++;
            }
            if (arg2[1] !== undefined && this.field_876[arg2[1]] === undefined) {
                this.field_876[arg2[1]] = this.field_875++;
            }
            if (arg2[2] !== undefined && this.field_876[arg2[2]] === undefined) {
                this.field_876[arg2[2]] = this.field_875++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1047[arg3] === undefined) {
                this.field_1047[arg3] = this.field_1046++;
            }
        }
        return true;
    }

    // 789 obf: bootstrap.bfe._wpn
    method_984(arg0: {
        // 789 obf: bootstrap._jgn
        method_407: () => unknown;

        // 789 obf: bootstrap._jgp
        method_973: (arg0: unknown) => number;
    }): void {
        if (arg0.method_407()) {
            this.field_1074!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_973(arg0_2) - arg0.method_973(arg1);
            });
        }
    }

    // 789 obf: bootstrap.bfe._wpo
    method_985(
        arg0: {
            // 789 obf: bootstrap._jgu
            method_406: (arg0: number) => number | undefined;

            // 789 obf: bootstrap._jhg
            method_400: (arg0: number) => number;

            // 789 obf: bootstrap._jgj
            method_405: (arg0: number) => boolean;

            // 789 obf: bootstrap._jha
            method_403: (arg0: number, arg1: class_145 | undefined) => number;

            // 789 obf: bootstrap._jgl
            method_404: (arg0: number) => boolean;

            // 789 obf: bootstrap._jge
            method_397: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 789 obf: bootstrap._jhk
            method_398: (arg0: number, arg1: Float32Array) => void;

            // 789 obf: bootstrap._jhm
            method_974: (arg0: number) => number;

            // 789 obf: bootstrap._jhn
            method_975: (arg0: number) => number;

            // 789 obf: bootstrap._bbu
            method_408: (arg0: number) => number;

            // 789 obf: bootstrap._jgc
            method_396: (arg0: number, arg1: number) => number;

            // 789 obf: bootstrap._jkn
            method_392: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_1072: Float32Array; field_1073: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: class_145 | undefined = undefined;

        const var4 = this.field_1074!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_1074!.length; var7++) {
            const var8 = this.field_1074![var7];
            const var9 = arg0.method_406(var8);
            const var10 = arg0.method_400(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.method_141(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_74();
                    var12 = var3.method_75();
                    if (arg3 !== undefined) {
                        const var16 = var3.method_49();
                        if (var16 !== -1) {
                            if (var3.method_120() && TextureManager.method_171()) {
                                var13 = (
                                    arg3.method_554() as (
                                        { method_200: (arg0: number) => number } | { method_201: (arg0: number) => number }
                                    ) & {
                                        method_200: (arg0: number) => number;
                                    }
                                ).method_200(var16);
                                var1 = (
                                    arg3.method_554() as (
                                        { method_200: (arg0: number) => number } | { method_201: (arg0: number) => number }
                                    ) & {
                                        method_201: (arg0: number) => number;
                                    }
                                ).method_201(var16);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.method_553() as (
                                        { method_200: (arg0: number) => number } | { method_201: (arg0: number) => number }
                                    ) & {
                                        method_200: (arg0: number) => number;
                                    }
                                ).method_200(var16);
                                var1 = (
                                    arg3.method_553() as (
                                        { method_200: (arg0: number) => number } | { method_201: (arg0: number) => number }
                                    ) & {
                                        method_201: (arg0: number) => number;
                                    }
                                ).method_201(var16);
                            }
                        }
                        const var17 = var3.method_52();
                        if (var17 !== -1) {
                            var15 = (
                                arg3.method_553() as (
                                    { method_200: (arg0: number) => number } | { method_201: (arg0: number) => number }
                                ) & {
                                    method_200: (arg0: number) => number;
                                }
                            ).method_200(var17);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.method_553() as (
                                        { method_200: (arg0: number) => number } | { method_201: (arg0: number) => number }
                                    ) & {
                                        method_201: (arg0: number) => number;
                                    }
                                ).method_201(var17);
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

            if (arg0.method_405(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_403(var8, var3);
            }
            const var19 = arg0.method_404(var8);
            arg1[var8] = arg0.method_397(var8);
            arg0.method_398(var8, var6);
            let var20 = 0;
            let var21 = 0;
            if (arg3 !== undefined && var18) {
                var20 = arg0.method_974(var8);
                var21 = arg0.method_975(var8);
            }
            const var22 = arg0.method_408(var8);
            let var23 = 0;
            let var24 = 0;
            let var25 = 0;
            let var26 = 0;
            let var27 = 0;
            if (var3 !== undefined) {
                var23 = var3.method_94() === class_88.field_184 || var3.method_94() === class_88.field_187 ? 1 : 0;
                var25 = var3.method_94() === class_88.field_185 ? 1 : 0;
                var24 = var3.method_95() === class_88.field_184 || var3.method_95() === class_88.field_187 ? 1 : 0;
                var26 = var3.method_95() === class_88.field_185 ? 1 : 0;
                var27 = var3.method_84();
            }
            for (let var28 = 0; var28 < 3; var28++) {
                const var29 = arg0.method_396(var8, var28);
                if (arg2[var29] === undefined) {
                    arg2[var29] = {
                        field_1072: vec3.create(arg1[var8] as number[] | undefined),
                        field_1073: 1
                    };
                } else {
                    (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown) => unknown[]) & typeof vec3.add)(
                        arg2[var29].field_1072,
                        arg1[var8]
                    );
                    arg2[var29].field_1073++;
                }
                const var30 = arg0.method_392(var29);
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
                let var35 = this.field_1075![var29];
                let var36 = false;
                if (var35 === undefined) {
                    this.field_1075![var29] = var35 = new Array<{
                        // 789 obf: bootstrap._wps
                        field_1049: number | undefined;
                        // 789 obf: bootstrap._wpu
                        field_1050: unknown;
                        // 789 obf: bootstrap._wpw
                        field_1051: number;
                        // 789 obf: bootstrap._bcb
                        field_1032: number;
                        // 789 obf: bootstrap._wpx
                        field_1052: number;
                        // 789 obf: bootstrap.u
                        u: number;
                        // 789 obf: bootstrap._jjv
                        field_569: number;
                        // 789 obf: bootstrap._wpy
                        field_1053: number;
                        // 789 obf: bootstrap._wpz
                        field_1054: number;
                        // 789 obf: bootstrap._wqb
                        field_1055: number;
                        // 789 obf: bootstrap._wqc
                        field_1056: number;
                        // 789 obf: bootstrap._wqd
                        field_1057: number;
                        // 789 obf: bootstrap._wqe
                        field_1058: number;
                        // 789 obf: bootstrap._wqf
                        field_1059: number;
                        // 789 obf: bootstrap._wqg
                        field_1060: number;
                        // 789 obf: bootstrap._wqh
                        field_1061: number;
                        // 789 obf: bootstrap._wqj
                        field_1062: number;
                        // 789 obf: bootstrap._wqk
                        field_1063: number;
                        // 789 obf: bootstrap._wqm
                        field_1064: number;
                        // 789 obf: bootstrap._wqn
                        field_1065: number | undefined;
                        // 789 obf: bootstrap._wqp
                        field_1066: number;
                        // 789 obf: bootstrap._fdk
                        specularFactor: number;
                    }>(0);
                    var34 = this.field_1045++;
                } else {
                    for (let var37 = 0; var37 < var35.length; var37++) {
                        const var38 = var35[var37];
                        if (var38.field_1050 === var9 && var38.field_1051 === var10 && var38.field_1053 === var23 && var38.field_1054 === var24 && var38.field_1055 === var25 && var38.field_1056 === var26 && var38.field_1057 === var20 && var38.field_1058 === var21 && var38.field_1032 === var2 && var38.field_1052 === var22 && var38.field_1065 === var33 && var38.field_1066 === var30 && var38.specularFactor === var27) {
                            var34 = var38.field_1049;
                            var36 = true;
                            break;
                        }
                    }
                    if (!var36) {
                        var34 = this.field_1045++;
                    }
                }
                if (!var36) {
                    var35.push({
                        field_1049: var34,
                        field_1050: var9,
                        field_1051: var10,
                        field_1032: var2,
                        field_1052: var22,
                        u: var31,
                        field_569: var32,
                        field_1053: var23,
                        field_1054: var24,
                        field_1055: var25,
                        field_1056: var26,
                        field_1057: var20,
                        field_1058: var21,
                        field_1059: var13,
                        field_1060: var14,
                        field_1061: var15,
                        field_1062: var1,
                        field_1063: var11,
                        field_1064: var12,
                        field_1065: var33,
                        field_1066: var30,
                        specularFactor: var27
                    });
                }
                var5[var7 * 3 + var28] = var34!;
            }
        }
    }

    // 789 obf: bootstrap.bfe._fyq
    method_884(arg0: Model, arg1: { field_1072: unknown }[], arg2: unknown[], arg3: number[], arg4: number[]): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_1045 * field_4859);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_1075!.length; var7++) {
            const var8 = this.field_1075![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_1049! * field_4859;
                let var12 = var11 / 4;
                const var13 = arg0.method_389(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_390(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_391(var7);
                var3[var12++] = var15;

                if (var10.field_1065! > -1) {
                    var1 = arg2[var10.field_1065!] as number[];
                } else {
                    var1 = arg1[var7].field_1072 as number[];
                }
                this.method_986(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_1032 !== undefined) {
                    var2 = var10.field_1032;
                } else {
                    var2 = var10.field_1066;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.u;
                var3[var12++] = var10.field_569;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_1059;
                var4[var16++] = var10.field_1062;
                let var17 = var10.field_1063 * 8192;
                var17 += 32768;
                let var18 = var10.field_1064 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_1053;
                var6[var11++] = var10.field_1054;
                var6[var11++] = var10.field_1055;
                var6[var11++] = var10.field_1056;
                var6[var11++] = var10.field_1060;
                if (arg0.method_394(var7) !== undefined) {
                    var6[var11++] = this.field_876[arg0.method_394(var7) as number];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_1052 !== undefined) {
                    var6[var11++] = this.field_1047[var10.field_1052];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_4859 !== 0) {
                    throw new Error('1358 ');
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
        this.field_1074 = undefined;
        this.field_1075 = undefined;
    }

    // 789 obf: bootstrap.bfe._wqq
    method_986(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 789 obf: bootstrap.bfe._bqg
    method_182(arg0: {
        // 789 obf: bootstrap.gl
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
        this.field_883 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_884 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 789 obf: bootstrap.bfe._jc
    method_135(arg0?: {
        // 789 obf: bootstrap._lva
        method_787: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_787();
            if (var1 !== undefined) {
                for (const var2 in this.field_895) {
                    var1.deleteVertexArrayOES(this.field_895[var2]);
                }
                this.field_895 = {};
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

    // 789 obf: bootstrap.bfe.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_4859 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1045; var3++) {
            field_4854[0] = var2[var3 * var1 + 0];
            field_4854[1] = var2[var3 * var1 + 1];
            field_4854[2] = var2[var3 * var1 + 2];
            mat4.method_414(arg0, field_4854);
            var2[var3 * var1 + 0] = field_4854[0];
            var2[var3 * var1 + 1] = field_4854[1];
            var2[var3 * var1 + 2] = field_4854[2];
        }
    }

    // 789 obf: bootstrap.bfe.translate
    translate(arg0: number[]): void {
        const var1 = field_4859 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1045; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 789 obf: bootstrap.bfe.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_4859 / 4;
        const var2 = field_4859 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1045; var5++) {
            field_4854[0] = var3[var5 * var1 + 0];
            field_4854[1] = var3[var5 * var1 + 1];
            field_4854[2] = var3[var5 * var1 + 2];
            quat4.method_414(arg0, field_4854);
            var3[var5 * var1 + 0] = field_4854[0];
            var3[var5 * var1 + 1] = field_4854[1];
            var3[var5 * var1 + 2] = field_4854[2];
            if (arg1) {
                field_4854[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4854[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4854[2] = 0;
                const var6 = (vec3.method_375 as ((arg0: typeof field_4854, arg1: typeof field_4854) => number) & typeof vec3.method_375)(
                    field_4854,
                    field_4854
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4854[0] *= var7;
                field_4854[1] *= var7;
                field_4854[2] = 1 - var6 / 2;
                quat4.method_414(arg0, field_4854);
                this.method_986(var4, var5 * var2 + 6, field_4854[0], field_4854[1], field_4854[2]);
            }
        }
    }

    // 789 obf: bootstrap.bfe._fyt
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_4859 / 4;
        const var2 = field_4859 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1045; var5++) {
            field_4854[0] = var3[var5 * var1 + 0];
            field_4854[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_4854[2];
                var3[var5 * var1 + 2] = -field_4854[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_4854[0];
                var3[var5 * var1 + 2] = -field_4854[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_4854[2];
                var3[var5 * var1 + 2] = field_4854[0];
            }

            if (arg1) {
                field_4854[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4854[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4854[2] = 0;
                const var6 = (vec3.method_375 as ((arg0: typeof field_4854, arg1: typeof field_4854) => number) & typeof vec3.method_375)(
                    field_4854,
                    field_4854
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4854[0] *= var7;
                field_4854[1] *= var7;
                field_4854[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_4854[2];
                    field_4854[2] = -field_4854[0];
                    field_4854[0] = var8;
                } else if (arg0 == 2) {
                    field_4854[0] = -field_4854[0];
                    field_4854[2] = -field_4854[2];
                } else if (arg0 == 3) {
                    const var9 = -field_4854[2];
                    field_4854[2] = field_4854[0];
                    field_4854[0] = var9;
                }

                this.method_986(var4, var5 * var2 + 6, field_4854[0], field_4854[1], field_4854[2]);
            }
        }
    }

    // 789 obf: bootstrap.bfe._fyv
    method_885(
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
        const var1 = field_4859 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1045; var3++) {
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

    // 789 obf: bootstrap.bfe._fyx
    method_886(arg0: {
        // 789 obf: bootstrap._psf
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 789 obf: bootstrap._psh
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_4859 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_1045; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_4859 + 44] === 1;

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

    // 789 obf: bootstrap.bfe._ir
    method_647(
        arg0: {
            // 789 obf: bootstrap._plz
            method_976: () => number;
            // 789 obf: bootstrap._brj
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 789 obf: bootstrap.id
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
            // 789 obf: bootstrap._bkn
            method_977: () => boolean;
        },
        arg12: unknown
    ): unknown;
    method_647(
        this: GeometryBatch,
        arg0: {
            // 789 obf: bootstrap._plz
            method_976: () => number;
            // 789 obf: bootstrap._brj
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 789 obf: bootstrap.id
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
            // 789 obf: bootstrap._bkn
            method_977: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_4856.method_444();
        arg4.method_445(field_4856);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_749;
        if ((field_4856.isEnabled(EffectType.field_610) || field_4856.isEnabled(EffectType.field_597)) && (this.alphaMode === AlphaMode.field_196 || field_4856.isEnabled(EffectType.field_602) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.method_977()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_750;
        }
        if (this.field_151 || !arg2.method_705()) {
            field_4856.disable(EffectType.field_592);
            field_4856.disable(EffectType.field_593);
            field_4856.disable(EffectType.field_594);
            field_4856.disable(EffectType.field_595);
            field_4856.disable(EffectType.field_251);
            field_4856.enable(EffectType.field_596);
        }
        if ((field_4856.isEnabled(EffectType.field_610) || field_4856.isEnabled(EffectType.field_597)) && field_4856.method_450(EffectType.field_552) && field_4856.method_450(EffectType.field_611)) {
            if (this.field_1048 === true) {
                if (field_4856.isEnabled(EffectType.field_593)) {
                    field_4856.enable(EffectType.field_594);
                } else {
                    field_4856.enable(EffectType.field_622);
                }
            }
            if (this.field_152) {
                if (arg2.method_711(EffectId.field_250)) {
                    field_4856.enable(EffectType.field_604);
                } else {
                    field_4856.enable(EffectType.field_622);
                }
            }
        }
        const var3 = this.field_163;
        if (this.alphaMode === AlphaMode.field_195) {
            field_4856.enable(EffectType.field_620);
        } else if (var1) {
            field_4856.enable(EffectType.field_621);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_4856);
        const var5 = var4.method_476();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_722, method_4333);
        const var7 = EffectManager.method_715();
        const var8 = var7!.method_643(EffectId.field_540);
        const var9 = var8.method_629();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_976();
        }
        (var6 as { field_737: boolean }).field_737 = var1;
        (var6 as { field_738: number }).field_738 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_703: unknown }).field_703 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_1067: GeometryBatch }).field_1067 = this;
        (var6 as { field_886: unknown }).field_886 = var8;
        (var6 as { field_887: unknown }).field_887 = var9;
        (var6 as { field_1068: unknown }).field_1068 = var4;
        (var6 as { field_1069: boolean }).field_1069 = var1;
        (var6 as { field_259: unknown }).field_259 = arg1;
        (var6 as { priority: number }).priority = var2;
        (var6 as { viewTransforms: EffectState }).viewTransforms = arg2;
        (
            var6 as {
                field_702: {
                    // 789 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_702 = arg3;
        (var6 as { field_163: number }).field_163 = var3;
        (var6 as { field_699: unknown }).field_699 = arg5;
        (var6 as { field_888: unknown }).field_888 = arg6;
        (var6 as { field_1070: unknown }).field_1070 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_889: number[] }).field_889 = arg9;
        (var6 as { field_1071: unknown }).field_1071 = arg10;
        (
            var6 as {
                field_890: {
                    // 789 obf: bootstrap._bkn
                    method_977: () => boolean;
                };
            }
        ).field_890 = arg11;
        (var6 as { field_891: unknown }).field_891 = arg12;
        return var6;
    }

    // 789 obf: bootstrap.bfe._brn
    method_870(
        arg0: typeof RT7Core,
        arg1: EffectState,
        arg2: {
            // 789 obf: bootstrap.id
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
        field_4856.method_444();
        arg3.method_445(field_4856);
        let var1 = false;
        if ((field_4856.isEnabled(EffectType.field_610) || field_4856.isEnabled(EffectType.field_597)) && (this.alphaMode === AlphaMode.field_196 || field_4856.isEnabled(EffectType.field_602) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.method_977()))) {
            var1 = true;
        }
        if (this.field_151 || !arg1.method_705()) {
            field_4856.disable(EffectType.field_592);
            field_4856.disable(EffectType.field_593);
            field_4856.disable(EffectType.field_594);
            field_4856.disable(EffectType.field_595);
            field_4856.disable(EffectType.field_251);
            field_4856.enable(EffectType.field_596);
        }
        if ((field_4856.isEnabled(EffectType.field_610) || field_4856.isEnabled(EffectType.field_597)) && field_4856.method_450(EffectType.field_611) && field_4856.method_450(EffectType.field_552)) {
            if (this.field_1048 === true) {
                if (field_4856.isEnabled(EffectType.field_593)) {
                    field_4856.enable(EffectType.field_594);
                } else {
                    field_4856.enable(EffectType.field_622);
                }
            }
            if (this.field_152) {
                if (arg1.method_711(EffectId.field_250)) {
                    field_4856.enable(EffectType.field_604);
                } else {
                    field_4856.enable(EffectType.field_622);
                }
            }
        }
        const var2 = this.field_163;
        if (this.alphaMode === AlphaMode.field_195) {
            field_4856.enable(EffectType.field_620);
        } else if (var1) {
            field_4856.enable(EffectType.field_621);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_4856);
        const var4 = var3.method_476();
        const var5 = var4.method_446(field_4856);
        (
            this.method_979 as ((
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
                typeof this.method_979
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 789 obf: bootstrap.bfe._wqt
    method_987(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_876.length; var2++) {
            if (this.field_876[var2] !== undefined) {
                var1++;
            }
        }
        this.field_1076 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_876.length; var4++) {
            if (this.field_876[var4] == undefined) {
                continue;
            }
            this.field_1076[var3++] = var4;
            this.field_1076[var3++] = this.field_876[var4];
        }
        (this.field_876 as number[] & { field_1076: Int32Array<ArrayBufferLike> }).field_1076 = this.field_1076;
    }

    // 789 obf: bootstrap.bfe._wqu
    method_988(
        arg0: {
            // 789 obf: bootstrap._trg
            method_494: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 789 obf: bootstrap._wed
            method_644: (arg0: {
                // 789 obf: bootstrap._trg
                method_494: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 789 obf: bootstrap._wem
            method_712: (
                arg0: number,
                arg1: {
                    // 789 obf: bootstrap._trg
                    method_494: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 789 obf: bootstrap._kiz
            method_643: (arg0: number) => {
                method_611: () => Float32Array<ArrayBufferLike>;
                method_614: (arg0: { method_494: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_541)) {
        } else if (arg1.isEnabled(EffectType.field_552)) {
        } else if (arg1.isEnabled(EffectType.field_611)) {
        } else {
            if ((!arg1.isEnabled(EffectType.field_604) && arg1.isEnabled(EffectType.field_592)) || arg1.isEnabled(EffectType.field_593)) {
                arg2.method_644(arg0);
            }
            if (arg1.isEnabled(EffectType.field_595)) {
                arg2.method_712(EffectId.field_540, arg0);
            }
            if (arg1.isEnabled(EffectType.field_251)) {
                const var1 = arg2.method_643(EffectId.field_542);
                arg0.method_494(ShaderElement.field_363, var1.method_611());
                var1.method_614(arg0);
            }
            if (arg1.isEnabled(EffectType.field_602)) {
                arg2.method_712(EffectId.field_543, arg0);
            }
            if (arg1.isEnabled(EffectType.field_603)) {
                arg2.method_712(EffectId.field_547, arg0);
            }
            if (arg1.isEnabled(EffectType.field_553)) {
                arg2.method_712(EffectId.field_553, arg0);
            }
            if (arg1.isEnabled(EffectType.field_549)) {
                arg2.method_712(EffectId.field_549, arg0);
            }
            if (arg1.isEnabled(EffectType.field_604)) {
                arg2.method_712(EffectId.field_250, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_607)) {
            arg0.method_494(ShaderElement.field_412, ReflectionManager.method_791());
        }
    }

    // 789 obf: bootstrap.bfe._wqv
    method_989(
        arg0: {
            // 789 obf: bootstrap._trg
            method_494: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.method_494(ShaderElement.field_342, arg3);
        if (arg1.isEnabled(EffectType.field_541) || (!arg1.isEnabled(EffectType.field_552) && !arg1.isEnabled(EffectType.field_611) && (arg1.isEnabled(EffectType.field_592) || arg1.isEnabled(EffectType.field_593) || arg1.isEnabled(EffectType.field_604)))) {
            arg0.method_494(ShaderElement.field_343, arg4);
        }
        if (arg1.isEnabled(EffectType.field_597)) {
            (
                TextureAtlasManager.method_552 as ((
                    arg0_2: { method_553: () => unknown; method_554: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.method_552
            )(arg2 as { method_553: () => unknown; method_554: () => unknown }, arg0);
            arg0.method_494(ShaderElement.field_358, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_610)) {
            if (arg6 !== undefined) {
                arg0.method_494(ShaderElement.field_427, arg6);
            } else {
                arg0.method_494(ShaderElement.field_427, field_4855);
            }
        }
    }

    // 789 obf: bootstrap.bfe._wqw
    method_990(
        arg0: {
            // 789 obf: bootstrap._trg
            method_494: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 789 obf: bootstrap._gen
            method_867: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 789 obf: bootstrap._geo
            method_868: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_605)) {
            if (this.field_876 !== undefined && this.field_1076 === undefined) {
                this.method_987();
            }
            if (this.field_875 > 1) {
                arg2.method_867(this.field_876, -1, field_4857);
            }
            arg0.method_494(ShaderElement.field_359, field_4857);
            if (arg1.isEnabled(EffectType.field_610)) {
                if (this.field_1046 > 1) {
                    arg2.method_868(this.field_1047, field_4858);
                }
                arg0.method_494(ShaderElement.field_360, field_4858);
            }
        }
    }

    // 789 obf: bootstrap.bfe._wqy
    method_991(
        arg0: {
            // 789 obf: bootstrap._trg
            method_494: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.field_620)) {
            arg0.method_494(ShaderElement.field_416, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 789 obf: bootstrap.bfe._brp
    method_979(
        arg0: {
            // 789 obf: bootstrap._tqs
            method_490: (arg0: number) => number;

            // 789 obf: bootstrap._trg
            method_494: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 789 obf: bootstrap.gl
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

            // 789 obf: bootstrap._lxl
            setBlendState: (arg0: boolean) => void;

            // 789 obf: bootstrap._lva
            method_787: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 789 obf: bootstrap._mab
            method_501: () => void;

            // 789 obf: bootstrap._lxs
            method_978: () => unknown;
            // 789 obf: bootstrap._lwq
            field_854: number;

            // 789 obf: bootstrap._lze
            method_865: () => void;

            // 789 obf: bootstrap._lzk
            method_866: (arg0: number) => void;
        },
        arg3: {
            // 789 obf: bootstrap._wed
            method_644: (arg0: {
                // 789 obf: bootstrap._trg
                method_494: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 789 obf: bootstrap._wem
            method_712: (
                arg0: number,
                arg1: {
                    // 789 obf: bootstrap._trg
                    method_494: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 789 obf: bootstrap._kiz
            method_643: (arg0: number) => {
                method_611: () => Float32Array<ArrayBufferLike>;
                method_614: (arg0: { method_494: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 789 obf: bootstrap._jbw
            method_887: (
                arg0: {
                    // 789 obf: bootstrap._tqs
                    method_490: (arg0: number) => number;

                    // 789 obf: bootstrap._trg
                    method_494: (arg0: unknown, arg1: unknown) => void;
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
        const var2 = arg2.method_787();
        let var3 = this.field_895[String(arg5)];
        (ShaderManager.method_507 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.method_507)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_895[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.method_501();
                var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_459.id));
                if (arg5.isEnabled(EffectType.field_541)) {
                    arg2.method_501();
                    var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_460.id));
                } else if (arg5.isEnabled(EffectType.field_552)) {
                } else if (arg5.isEnabled(EffectType.field_611)) {
                } else if (arg5.isEnabled(EffectType.field_592) || arg5.isEnabled(EffectType.field_593) || arg5.isEnabled(EffectType.field_604)) {
                    arg2.method_501();
                    var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_460.id));
                    if (arg5.isEnabled(EffectType.field_594)) {
                        arg2.method_501();
                        var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_477.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_610)) {
                    arg2.method_501();
                    var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_461.id));
                }
                if (arg5.isEnabled(EffectType.field_597)) {
                    arg2.method_501();
                    arg2.method_501();
                    arg2.method_501();
                    var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_465.id));
                    var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_466.id));
                    var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_476.id));
                }
                if (arg5.isEnabled(EffectType.field_598) || arg5.isEnabled(EffectType.field_605)) {
                    arg2.method_501();
                    var1.enableVertexAttribArray(arg0.method_490(ShaderElement.field_462.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_459.id), 3, var1.FLOAT, false, field_4859, 0);
            if (arg5.isEnabled(EffectType.field_605)) {
                var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_462.id), 4, var1.UNSIGNED_BYTE, false, field_4859, 44);
            }
            if (arg5.isEnabled(EffectType.field_541)) {
                var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_460.id), 2, var1.UNSIGNED_SHORT, false, field_4859, 12);
            } else if (arg5.isEnabled(EffectType.field_552)) {
            } else if (arg5.isEnabled(EffectType.field_611)) {
            } else if (arg5.isEnabled(EffectType.field_592) || arg5.isEnabled(EffectType.field_593) || arg5.isEnabled(EffectType.field_604)) {
                var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_460.id), 2, var1.UNSIGNED_SHORT, false, field_4859, 12);
                if (arg5.isEnabled(EffectType.field_594)) {
                    var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_477.id), 1, var1.FLOAT, false, field_4859, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_610)) {
                var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_461.id), 4, var1.UNSIGNED_BYTE, true, field_4859, 20);
            }
            if (arg5.isEnabled(EffectType.field_597)) {
                var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_465.id), 2, var1.FLOAT, false, field_4859, 24);
                var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_466.id), 4, var1.UNSIGNED_SHORT, false, field_4859, 32);
                var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_476.id), 4, var1.UNSIGNED_BYTE, false, field_4859, 40);
            }
            if (arg5.isEnabled(EffectType.field_598) || arg5.isEnabled(EffectType.field_605)) {
                var1.vertexAttribPointer(arg0.method_490(ShaderElement.field_462.id), 4, var1.UNSIGNED_BYTE, false, field_4859, 44);
            }
        }
        arg7.method_887(arg0, arg5);
        this.method_988(arg0, arg5, arg3, arg2.method_978());
        this.method_989(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_990(arg0, arg5, arg13);
        this.method_991(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.field_854, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_865();
                        arg2.method_866((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.field_854, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_865();
                        arg2.method_866((var7.batchCount - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.field_854, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.method_865();
            arg2.method_866(this.faceCount);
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

// 789 obf: bootstrap.bfe.m
method_4332 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 789 obf: bootstrap.bfe.f
class GeometryBatchFInstanceImpl {
    // 789 obf: bootstrap.bfe.f._wpl
    field_1067:
        | {
              method_979: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_511: () => void } | undefined,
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
    // 789 obf: bootstrap.bfe.f._bql
    field_886: { method_631: (arg0: undefined) => void } | undefined;
    // 789 obf: bootstrap.bfe.f._fyz
    field_887: undefined;
    // 789 obf: bootstrap.bfe.f._bqy
    field_1068: undefined;
    // 789 obf: bootstrap.bfe.f._wqs
    field_1069: undefined;
    // 789 obf: bootstrap.bfe.f._bj
    field_259: { method_511: () => void } | undefined;
    // 789 obf: bootstrap.bfe.f._fzb
    viewTransforms: undefined;
    // 789 obf: bootstrap.bfe.f._dvi
    field_702: undefined;
    // 789 obf: bootstrap.bfe.f._dbg
    field_163: undefined;
    // 789 obf: bootstrap.bfe.f._bqo
    field_699: undefined;
    // 789 obf: bootstrap.bfe.f._bqp
    field_888: undefined;
    // 789 obf: bootstrap.bfe.f._bqq
    field_1070: undefined;
    // 789 obf: bootstrap.bfe.f._bnm
    textureAtlasesInfo: undefined;
    // 789 obf: bootstrap.bfe.f._bqr
    field_889: undefined;
    // 789 obf: bootstrap.bfe.f._vkr
    field_1071: undefined;
    // 789 obf: bootstrap.bfe.f._fqn
    field_890: undefined;
    // 789 obf: bootstrap.bfe.f._fzc
    field_891: undefined;
    // 789 obf: bootstrap.bqf._bqh
    shaderTypeID: unknown;
    // 789 obf: bootstrap.bqf._dvk
    field_703: unknown;
    // 789 obf: bootstrap.bqf._brj
    drawEyeDepth!: number;
    // 789 obf: bootstrap.bqf._fzd
    field_737!: boolean;
    // 789 obf: bootstrap.bqf._olo
    field_738!: number;
    // 789 obf: bootstrap.bqf._fzf
    field_739!: boolean;

    // 789 obf: bootstrap.bfe.f.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: GeometryBatchFInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1067 = undefined;
        this.field_886 = undefined;
        this.field_887 = undefined;
        this.field_1068 = undefined;
        this.field_1069 = undefined;
        this.field_259 = undefined;
        this.viewTransforms = undefined;
        this.field_702 = undefined;
        this.field_163 = undefined;
        this.field_699 = undefined;
        this.field_888 = undefined;
        this.field_1070 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_889 = undefined;
        this.field_1071 = undefined;
        this.field_890 = undefined;
        this.field_891 = undefined;
    }

    // 789 obf: bootstrap.bfe.f._bbn
    execute(): void {
        this.field_886!.method_631(this.field_887);
        this.field_1067!.method_979(
            this.field_1068,
            this.field_1069,
            this.field_259,
            this.viewTransforms,
            this.field_702,
            this.field_703,
            this.field_163,
            this.field_699,
            this.field_888,
            this.field_1070,
            this.textureAtlasesInfo,
            this.field_889,
            this.field_1071,
            this.field_890,
            this.field_891
        );
        this.field_259!.method_511();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: bootstrap.bfe.d
const method_4333 = () => {
    return new GeometryBatchFInstanceImpl();
};
