import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import type { Model } from '../../runetek5/model/Model';
import type { ViewTransforms } from '../../view/ViewTransforms';

import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { EffectState } from '../effects/EffectState';
import type { Material } from '../materials/Material';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_10 } from '../../../unidentified/class_10';
import { TextureWrapMode } from '../../graphicutils/textureatlas/TextureWrapMode';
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

// 855 obf: bootstrap.bqk.g
type GeometryBatchGInstance = GeometryBatchGInstanceImpl;

// 855 obf: bootstrap.bqk.n
let method_4404: (
    arg0: {
        // 855 obf: bootstrap._fzb
        batchGroupId: number | undefined;
    },
    arg1: {
        // 855 obf: bootstrap._fzb
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _fzm = serializeToPacket
// Candidate method: _it = gatherDrawCommands

// 855 obf: bootstrap.bqk.c
let field_4866: number;

// 855 obf: bootstrap.bqk.e
const field_4867 = new Float32Array(3);
// 855 obf: bootstrap.bqk.k
const field_4868 = new Float32Array(4);
// 855 obf: bootstrap.bqk.m
const field_4869 = new EffectList();
// 855 obf: bootstrap.bqk.b
const field_4870 = new Float32Array(AnimationConstants.field_669 * 12);
for (field_4866 = 0; field_4866 < 12; field_4866++) {
    field_4870[field_4866] = AnimationConstants.boneMatrixBuffer[field_4866];
}
// 855 obf: bootstrap.bqk.a
const field_4871 = new Float32Array(AnimationConstants.field_670 * 4);
for (field_4866 = 0; field_4866 < 4; field_4866++) {
    field_4871[field_4866] = AnimationConstants.field_673[field_4866];
}
// 855 obf: bootstrap.bqk.h
let field_4872 = 0;
field_4872 += 12;
field_4872 += 4;
field_4872 += 4;
field_4872 += 4;
field_4872 += 8;
field_4872 += 8;
field_4872 += 4;
field_4872 += 1;
field_4872 += 2;
field_4872 += 1;
// 855 obf: bootstrap.bqk
export class GeometryBatch {
    // 855 obf: bootstrap.bqk._bnq
    faceCount: number;
    // 855 obf: bootstrap.bqk._xvm
    private field_1030: number[] | undefined;
    // 855 obf: bootstrap.bqk._xvo
    field_1003: number;
    // 855 obf: bootstrap.bqk._xvp
    private field_1031:
        | {
              field_1007: number | undefined;
              field_1008: unknown;
              field_1009: number;
              field_862: number;
              field_1010: number;
              u: number;
              textureVertexV: number;
              field_1011: number;
              field_1012: number;
              field_1013: number;
              field_1014: number;
              field_1015: number;
              field_1016: number;
              field_1017: number;
              field_1018: number;
              field_1019: number;
              field_1020: number;
              field_1021: number | undefined;
              field_1022: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 855 obf: bootstrap.bqk._fyn
    field_877: number;
    // 855 obf: bootstrap.bqk._fyo
    field_878: number[];
    // 855 obf: bootstrap.bqk._xvq
    field_1032: Int32Array | undefined;
    // 855 obf: bootstrap.bqk._xvr
    field_1004: number;
    // 855 obf: bootstrap.bqk._xvs
    field_1005: number[];
    // 855 obf: bootstrap.bqk._cut
    alphaMode!: number;
    // 855 obf: bootstrap.bqk._dbe
    field_70!: number;
    // 855 obf: bootstrap.bqk._dbc
    blendMode!: number;
    // 855 obf: bootstrap.bqk._xvu
    field_1006!: boolean;
    // 855 obf: bootstrap.bqk._dac
    field_62!: boolean;
    // 855 obf: bootstrap.bqk._dab
    field_61!: boolean;
    // 855 obf: bootstrap.bqk._bnu
    arrayBufferData: ArrayBuffer | undefined;
    // 855 obf: bootstrap.bqk._bnx
    arrayBufferId: WebGLBuffer | null | undefined;
    // 855 obf: bootstrap.bqk._bnv
    field_885!: number;
    // 855 obf: bootstrap.bqk._fyx
    indexBufferData: ArrayBuffer | undefined;
    // 855 obf: bootstrap.bqk._fzz
    indexBufferId: WebGLBuffer | null | undefined;
    // 855 obf: bootstrap.bqk._fyz
    field_886!: number;
    // 855 obf: bootstrap.bqk._bnz
    field_898!: Record<string, unknown>;
    // 855 obf: bootstrap.bqk._fyh
    field_897: { field_1023: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 855 obf: bootstrap.bqk._fyj
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 855 obf: bootstrap.bqk._fyu
    field_883!: number;
    // 855 obf: bootstrap.bqk._fyw
    field_884!: number;

    // 855 obf: bootstrap.bqk.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 855 obf: bootstrap._bnq
            faceCount: number;
            // 855 obf: bootstrap._xvo
            field_1003: number;
            // 855 obf: bootstrap._fyn
            field_877: number;
            // 855 obf: bootstrap._fyo
            field_878: number[];
            // 855 obf: bootstrap._xvr
            field_1004: number;
            // 855 obf: bootstrap._xvs
            field_1005: number[];
            // 855 obf: bootstrap._cut
            alphaMode: number;
            // 855 obf: bootstrap._dbe
            field_70: number;
            // 855 obf: bootstrap._dbc
            blendMode: number;
            // 855 obf: bootstrap._xvu
            field_1006: boolean;
            // 855 obf: bootstrap._dac
            field_62: boolean;
            // 855 obf: bootstrap._dab
            field_61: boolean;
            // 855 obf: bootstrap._bnu
            arrayBufferData: ArrayBuffer;
            // 855 obf: bootstrap._bnv
            field_885: number;
            // 855 obf: bootstrap._fyx
            indexBufferData: ArrayBuffer;
            // 855 obf: bootstrap._fyz
            field_886: number;
            // 855 obf: bootstrap._fyj
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_1030 = new Array<number>(0);
        this.field_1003 = 0;
        this.field_1031 = new Array<
            {
                field_1007: number | undefined;
                field_1008: unknown;
                field_1009: number;
                field_862: number;
                field_1010: number;
                u: number;
                textureVertexV: number;
                field_1011: number;
                field_1012: number;
                field_1013: number;
                field_1014: number;
                field_1015: number;
                field_1016: number;
                field_1017: number;
                field_1018: number;
                field_1019: number;
                field_1020: number;
                field_1021: number | undefined;
                field_1022: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_877 = 1;
        this.field_878 = new Array<number>(0);
        this.field_1032 = undefined;
        this.field_1004 = 1;
        this.field_1005 = new Array<number>(0);

        this.field_898 = {};
        this.field_897 = undefined;
        this.batchRanges = undefined;
        this.method_1(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 855 obf: bootstrap.bqk._bg
    method_1(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 855 obf: bootstrap._bnq
            faceCount: number;
            // 855 obf: bootstrap._xvo
            field_1003: number;
            // 855 obf: bootstrap._fyn
            field_877: number;
            // 855 obf: bootstrap._fyo
            field_878: number[];
            // 855 obf: bootstrap._xvr
            field_1004: number;
            // 855 obf: bootstrap._xvs
            field_1005: number[];
            // 855 obf: bootstrap._cut
            alphaMode: number;
            // 855 obf: bootstrap._dbe
            field_70: number;
            // 855 obf: bootstrap._dbc
            blendMode: number;
            // 855 obf: bootstrap._xvu
            field_1006: boolean;
            // 855 obf: bootstrap._dac
            field_62: boolean;
            // 855 obf: bootstrap._dab
            field_61: boolean;
            // 855 obf: bootstrap._bnu
            arrayBufferData: ArrayBuffer;
            // 855 obf: bootstrap._bnv
            field_885: number;
            // 855 obf: bootstrap._fyx
            indexBufferData: ArrayBuffer;
            // 855 obf: bootstrap._fyz
            field_886: number;
            // 855 obf: bootstrap._fyj
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.method_52();
            }
            this.field_70 = arg0.method_53();
            this.blendMode = arg0.method_51();
            this.field_1006 = arg0.method_44() > 0;
            this.field_62 = arg0.method_63();
            this.field_61 = arg0.method_62();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_70 = 0;
            this.blendMode = class_10.field_49;
            this.field_1006 = false;
            this.field_62 = false;
            this.field_61 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_1003 = arg4.field_1003;
            this.field_877 = arg4.field_877;
            this.field_878 = arg4.field_878;
            this.field_1004 = arg4.field_1004;
            this.field_1005 = arg4.field_1005;
            this.alphaMode = arg4.alphaMode;
            this.field_70 = arg4.field_70;
            this.blendMode = arg4.blendMode;
            this.field_1006 = arg4.field_1006;
            this.field_62 = arg4.field_62;
            this.field_61 = arg4.field_61;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_885 = arg4.field_885;
            this.indexBufferData = arg4.indexBufferData;
            this.field_886 = arg4.field_886;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.method_142();
            this.field_1003 = arg6.method_142();
            this.field_877 = arg6.method_142();
            this.field_878 = [];
            for (let var1 = 0; var1 < this.field_877 - 1; var1++) {
                this.field_878[arg6.method_142()] = arg6.method_142();
            }
            this.field_1004 = arg6.method_142();
            this.field_1005 = [];
            for (let var2 = 0; var2 < this.field_1004 - 1; var2++) {
                this.field_1005[arg6.method_142()] = arg6.method_142();
            }
            this.alphaMode = arg6.g1();
            this.field_70 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_883 = arg6.g1();
            this.field_884 = arg6.g1();
            this.field_1006 = arg6.g1() === 1;
            this.field_62 = arg6.g1() === 1;
            this.field_61 = arg6.g1() === 1;
            const var3 = arg6.method_142();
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
            arg6.method_664(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.method_664(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.method_52();
            this.field_70 = arg3.method_53();
            this.blendMode = arg3.method_51();
            this.field_1006 = arg3.method_953();
            this.field_62 = arg3.method_63();
            this.field_61 = arg3.method_62();
            this.field_897 = new Array(0);
            this.method_801(arg3, arg5);
        } else {
            throw new Error('1745 ');
        }
    }

    // 855 obf: bootstrap.bqk._jot
    method_725(): number {
        return this.faceCount;
    }

    // 855 obf: bootstrap.bqk._xvv
    method_951(arg0: number): number {
        return this.field_1030![arg0];
    }

    // 855 obf: bootstrap.bqk._xvw
    method_952(): number {
        return this.field_1003;
    }

    // 855 obf: bootstrap.bqk._ddj
    method_52(): number {
        return this.alphaMode;
    }

    // 855 obf: bootstrap.bqk._ddl
    method_53(): number {
        return this.field_70;
    }

    // 855 obf: bootstrap.bqk._ddi
    method_51(): number {
        return this.blendMode;
    }

    // 855 obf: bootstrap.bqk._xvy
    method_953(): boolean {
        return this.field_1006;
    }

    // 855 obf: bootstrap.bqk._lgh
    method_63(): boolean {
        return this.field_62;
    }

    // 855 obf: bootstrap.bqk._lgg
    method_62(): boolean {
        return this.field_61;
    }

    // 855 obf: bootstrap.bqk._fzg
    method_799(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 855 obf: bootstrap.bqk._fzh
    method_800(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 855 obf: bootstrap.bqk._fzj
    method_801(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.method_725();
        this.field_1003 += arg0.method_952();
        this.field_897!.push({
            field_1023: arg0,
            batchGroupId: arg1
        });
    }

    // 855 obf: bootstrap.bqk._bcq
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_1003: number;
        field_877: number;
        field_878: number[];
        field_1004: number;
        field_1005: number[];
        alphaMode: number;
        field_70: number;
        blendMode: number;
        field_1006: boolean;
        field_62: boolean;
        field_61: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_885: number;
        indexBufferData: ArrayBuffer | undefined;
        field_886: number;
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
            field_1003: this.field_1003,
            field_877: this.field_877,
            field_878: this.field_878,
            field_1004: this.field_1004,
            field_1005: this.field_1005,
            alphaMode: this.alphaMode,
            field_70: this.field_70,
            blendMode: this.blendMode,
            field_1006: this.field_1006,
            field_62: this.field_62,
            field_61: this.field_61,
            arrayBufferData: var1,
            field_885: this.field_885,
            indexBufferData: var2,
            field_886: this.field_886,
            batchRanges: this.batchRanges
        };
    }

    // 855 obf: bootstrap.bqk._fzm
    method_201(arg0: {
        // 855 obf: bootstrap._ghs
        method_178: (arg0: number) => void;

        // 855 obf: bootstrap._ghr
        method_179: (arg0: number) => void;

        // 855 obf: bootstrap._jdn
        method_188: (arg0: number) => void;

        // 855 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_178(this.faceCount);
        arg0.method_178(this.field_1003);
        arg0.method_178(this.field_877);
        for (let var1 = 0; var1 < this.field_878.length; var1++) {
            if (this.field_878[var1] !== undefined) {
                arg0.method_178(var1);
                arg0.method_178(this.field_878[var1]);
            }
        }
        arg0.method_178(this.field_1004);
        for (let var2 = 0; var2 < this.field_1005.length; var2++) {
            if (this.field_1005[var2] !== undefined) {
                arg0.method_178(var2);
                arg0.method_178(this.field_1005[var2]);
            }
        }
        arg0.method_179(this.alphaMode);
        arg0.method_179(this.field_70);
        arg0.method_179(this.blendMode);
        arg0.method_179(this.field_883);
        arg0.method_179(this.field_884);
        arg0.method_179(this.field_1006 ? 1 : 0);
        arg0.method_179(this.field_62 ? 1 : 0);
        arg0.method_179(this.field_61 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.method_178(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.method_188(this.batchRanges[var3].batchGroupId);
                arg0.method_188(this.batchRanges[var3].firstVertex);
                arg0.method_188(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.method_178(0);
        }
        arg0.method_188(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_188(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 855 obf: bootstrap.bqk._fzo
    method_802(): boolean {
        if (this.field_877 > 1 || this.field_1004 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: bootstrap.bqk._fzq
    method_803(): number {
        return this.field_885 + this.field_886;
    }

    // 855 obf: bootstrap.bqk._fzs
    method_804(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.method_52()) {
            return false;
        }
        if (this.blendMode !== arg0.method_51()) {
            return false;
        }
        if (this.field_1006 !== arg0.method_953()) {
            return false;
        }
        if (this.field_62 !== arg0.method_63()) {
            return false;
        }
        if (this.field_61 !== arg0.method_62()) {
            return false;
        }
        if ((this.faceCount + arg0.method_725()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_46 && this.field_70 !== arg0.method_53()) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.bqk._fzt
    method_805(): void {
        this.field_897!.sort(method_4404);
        this.arrayBufferData = new ArrayBuffer(this.field_1003 * field_4872);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_897!.length; var7++) {
            const var8 = this.field_897![var7].field_1023;
            const var9 = this.field_897![var7].batchGroupId;
            const buffer = var8.method_800();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4872;
            if (var9 !== undefined && (var7 === 0 || this.field_897![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_897!.length - 1 || this.field_897![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_799();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_877 = 1;
        this.field_878 = [];
        this.field_1004 = 1;
        this.field_1005 = [];
        this.field_897 = undefined;
    }

    // 855 obf: bootstrap.bqk._xwb
    method_954(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
        if (arg4 !== undefined && this.alphaMode !== arg4) {
            return false;
        }
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_51()) {
                return false;
            }
            if (arg4 === undefined && this.alphaMode !== arg1.method_52()) {
                return false;
            }
            if (this.field_1006 !== arg1.method_44() > 0) {
                return false;
            }
            if (this.field_62 !== arg1.method_63()) {
                return false;
            }
            if (this.field_61 !== arg1.method_62()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_46 && this.field_70 !== arg1.method_53()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_878[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_878[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_878[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_877 + var1 > AnimationConstants.field_669) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1005[arg3] === undefined && this.field_1004 + 1 > AnimationConstants.field_670) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_1030!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_878[arg2[0]] === undefined) {
                this.field_878[arg2[0]] = this.field_877++;
            }
            if (arg2[1] !== undefined && this.field_878[arg2[1]] === undefined) {
                this.field_878[arg2[1]] = this.field_877++;
            }
            if (arg2[2] !== undefined && this.field_878[arg2[2]] === undefined) {
                this.field_878[arg2[2]] = this.field_877++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1005[arg3] === undefined) {
                this.field_1005[arg3] = this.field_1004++;
            }
        }
        return true;
    }

    // 855 obf: bootstrap.bqk._xwc
    method_955(arg0: {
        // 855 obf: bootstrap._jpe
        method_748: () => unknown;

        // 855 obf: bootstrap._jpf
        method_946: (arg0: unknown) => number;
    }): void {
        if (arg0.method_748()) {
            this.field_1030!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_946(arg0_2) - arg0.method_946(arg1);
            });
        }
    }

    // 855 obf: bootstrap.bqk._xwe
    method_956(
        arg0: {
            // 855 obf: bootstrap._jpj
            method_747: (arg0: number) => number | undefined;

            // 855 obf: bootstrap._jpv
            method_741: (arg0: number) => number;

            // 855 obf: bootstrap._jpb
            method_746: (arg0: number) => boolean;

            // 855 obf: bootstrap._jpq
            method_744: (arg0: number, arg1: Material | undefined) => number;

            // 855 obf: bootstrap._jpc
            method_745: (arg0: number) => boolean;

            // 855 obf: bootstrap._jow
            method_738: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 855 obf: bootstrap._jpz
            method_739: (arg0: number, arg1: Float32Array) => void;

            // 855 obf: bootstrap._bcd
            method_749: (arg0: number) => number;

            // 855 obf: bootstrap._jou
            method_737: (arg0: number, arg1: number) => number;

            // 855 obf: bootstrap._jsx
            method_733: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_1028: Float32Array; field_1029: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_1030!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_1030!.length; var7++) {
            const var8 = this.field_1030![var7];
            const var9 = arg0.method_747(var8);
            const var10 = arg0.method_741(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.method_177(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_36();
                    var12 = var3.method_37();
                    if (arg3 !== undefined) {
                        if (var3.method_26()) {
                            if (var3.method_66() && TextureManager.method_94()) {
                                var13 = (
                                    arg3.method_769() as (
                                        { method_192: (arg0: number) => number } | { method_193: (arg0: number) => number }
                                    ) & {
                                        method_192: (arg0: number) => number;
                                    }
                                ).method_192(var10);
                                var1 = (
                                    arg3.method_769() as (
                                        { method_192: (arg0: number) => number } | { method_193: (arg0: number) => number }
                                    ) & {
                                        method_193: (arg0: number) => number;
                                    }
                                ).method_193(var10);
                                var14 = 1;
                            } else {
                                var13 = (
                                    arg3.method_768() as (
                                        { method_192: (arg0: number) => number } | { method_193: (arg0: number) => number }
                                    ) & {
                                        method_192: (arg0: number) => number;
                                    }
                                ).method_192(var10);
                                var1 = (
                                    arg3.method_768() as (
                                        { method_192: (arg0: number) => number } | { method_193: (arg0: number) => number }
                                    ) & {
                                        method_193: (arg0: number) => number;
                                    }
                                ).method_193(var10);
                            }
                        }
                        if (var3.method_27()) {
                            var15 = (
                                arg3.method_768() as (
                                    { method_192: (arg0: number) => number } | { method_193: (arg0: number) => number }
                                ) & {
                                    method_192: (arg0: number) => number;
                                }
                            ).method_192(var10);
                            if (var1 === undefined) {
                                var1 = (
                                    arg3.method_768() as (
                                        { method_192: (arg0: number) => number } | { method_193: (arg0: number) => number }
                                    ) & {
                                        method_193: (arg0: number) => number;
                                    }
                                ).method_193(var10);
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

            if (arg0.method_746(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_744(var8, var3);
            }
            const var17 = arg0.method_745(var8);
            arg1[var8] = arg0.method_738(var8);
            arg0.method_739(var8, var6);
            const var18 = arg0.method_749(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.method_54() === TextureWrapMode.field_41 || var3.method_54() === TextureWrapMode.field_44 ? 1 : 0;
                var21 = var3.method_54() === TextureWrapMode.field_42 ? 1 : 0;
                var20 = var3.method_55() === TextureWrapMode.field_41 || var3.method_55() === TextureWrapMode.field_44 ? 1 : 0;
                var22 = var3.method_55() === TextureWrapMode.field_42 ? 1 : 0;
                var23 = var3.method_44();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_737(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_1028: vec3.create(arg1[var8] as number[] | undefined),
                        field_1029: 1
                    };
                } else {
                    (vec3.add as ((arg0: Float32Array<ArrayBufferLike>, arg1: unknown) => unknown[]) & typeof vec3.add)(
                        arg2[var25].field_1028,
                        arg1[var8]
                    );
                    arg2[var25].field_1029++;
                }
                const var26 = arg0.method_733(var25);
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
                let var31 = this.field_1031![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_1031![var25] = var31 = new Array<{
                        // 855 obf: bootstrap._xwi
                        field_1007: number | undefined;
                        // 855 obf: bootstrap._xwj
                        field_1008: unknown;
                        // 855 obf: bootstrap._xwl
                        field_1009: number;
                        // 855 obf: bootstrap._bcl
                        field_862: number;
                        // 855 obf: bootstrap._xwm
                        field_1010: number;
                        // 855 obf: bootstrap.u
                        u: number;
                        // 855 obf: bootstrap._jno
                        textureVertexV: number;
                        // 855 obf: bootstrap._xwo
                        field_1011: number;
                        // 855 obf: bootstrap._xwp
                        field_1012: number;
                        // 855 obf: bootstrap._xwr
                        field_1013: number;
                        // 855 obf: bootstrap._xwt
                        field_1014: number;
                        // 855 obf: bootstrap._xwv
                        field_1015: number;
                        // 855 obf: bootstrap._xwx
                        field_1016: number;
                        // 855 obf: bootstrap._xwy
                        field_1017: number;
                        // 855 obf: bootstrap._xwz
                        field_1018: number;
                        // 855 obf: bootstrap._xxb
                        field_1019: number;
                        // 855 obf: bootstrap._xxc
                        field_1020: number;
                        // 855 obf: bootstrap._xxd
                        field_1021: number | undefined;
                        // 855 obf: bootstrap._xxf
                        field_1022: number;
                        // 855 obf: bootstrap._fdi
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_1003++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_1008 === var9 && var34.field_1009 === var10 && var34.field_1011 === var19 && var34.field_1012 === var20 && var34.field_1013 === var21 && var34.field_1014 === var22 && var34.u === var27 && var34.textureVertexV === var28 && var34.field_862 === var2 && var34.field_1010 === var18 && var34.field_1021 === var29 && var34.field_1022 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_1007;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_1003++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_1007: var30,
                        field_1008: var9,
                        field_1009: var10,
                        field_862: var2,
                        field_1010: var18,
                        u: var27,
                        textureVertexV: var28,
                        field_1011: var19,
                        field_1012: var20,
                        field_1013: var21,
                        field_1014: var22,
                        field_1015: var13,
                        field_1016: var14,
                        field_1017: var15,
                        field_1018: var1,
                        field_1019: var11,
                        field_1020: var12,
                        field_1021: var29,
                        field_1022: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 855 obf: bootstrap.bqk._fzy
    method_807(arg0: Model, arg1: { field_1028: unknown }[], arg2: unknown[], arg3: number[], arg4: number[]): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_1003 * field_4872);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_1031!.length; var7++) {
            const var8 = this.field_1031![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_1007! * field_4872;
                let var12 = var11 / 4;
                const var13 = arg0.method_730(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_731(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_732(var7);
                var3[var12++] = var15;

                if (var10.field_1021! > -1) {
                    var1 = arg2[var10.field_1021!] as number[];
                } else {
                    var1 = arg1[var7].field_1028 as number[];
                }
                this.method_957(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_862 !== undefined) {
                    var2 = var10.field_862;
                } else {
                    var2 = var10.field_1022;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.u;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_1015;
                var4[var16++] = var10.field_1018;
                let var17 = var10.field_1019 * 8192;
                var17 += 32768;
                let var18 = var10.field_1020 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_1011;
                var6[var11++] = var10.field_1012;
                var6[var11++] = var10.field_1013;
                var6[var11++] = var10.field_1014;
                var6[var11++] = var10.field_1016;
                if (arg0.method_735(var7) !== undefined) {
                    var6[var11++] = this.field_878[arg0.method_735(var7) as number];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_1010 !== undefined) {
                    var6[var11++] = this.field_1005[var10.field_1010];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_4872 !== 0) {
                    throw new Error('1746 ');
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
        this.field_1030 = undefined;
        this.field_1031 = undefined;
    }

    // 855 obf: bootstrap.bqk._xxg
    method_957(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 855 obf: bootstrap.bqk._bqg
    method_105(arg0: {
        // 855 obf: bootstrap.gl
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
        this.field_885 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_886 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 855 obf: bootstrap.bqk._jd
    method_93(arg0?: {
        // 855 obf: bootstrap._mfu
        method_788: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_788();
            if (var1 !== undefined) {
                for (const var2 in this.field_898) {
                    var1.deleteVertexArrayOES(this.field_898[var2]);
                }
                this.field_898 = {};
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

    // 855 obf: bootstrap.bqk.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = field_4872 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1003; var3++) {
            field_4867[0] = var2[var3 * var1 + 0];
            field_4867[1] = var2[var3 * var1 + 1];
            field_4867[2] = var2[var3 * var1 + 2];
            mat4.method_322(arg0, field_4867);
            var2[var3 * var1 + 0] = field_4867[0];
            var2[var3 * var1 + 1] = field_4867[1];
            var2[var3 * var1 + 2] = field_4867[2];
        }
    }

    // 855 obf: bootstrap.bqk.translate
    translate(arg0: number[]): void {
        const var1 = field_4872 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1003; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 855 obf: bootstrap.bqk.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: unknown): void {
        const var1 = field_4872 / 4;
        const var2 = field_4872 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1003; var5++) {
            field_4867[0] = var3[var5 * var1 + 0];
            field_4867[1] = var3[var5 * var1 + 1];
            field_4867[2] = var3[var5 * var1 + 2];
            quat4.method_322(arg0, field_4867);
            var3[var5 * var1 + 0] = field_4867[0];
            var3[var5 * var1 + 1] = field_4867[1];
            var3[var5 * var1 + 2] = field_4867[2];
            if (arg1) {
                field_4867[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4867[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4867[2] = 0;
                const var6 = (vec3.method_330 as ((arg0: typeof field_4867, arg1: typeof field_4867) => number) & typeof vec3.method_330)(
                    field_4867,
                    field_4867
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4867[0] *= var7;
                field_4867[1] *= var7;
                field_4867[2] = 1 - var6 / 2;
                quat4.method_322(arg0, field_4867);
                this.method_957(var4, var5 * var2 + 6, field_4867[0], field_4867[1], field_4867[2]);
            }
        }
    }

    // 855 obf: bootstrap.bqk._gaa
    zoneAngle(arg0: number, arg1: unknown): void {
        const var1 = field_4872 / 4;
        const var2 = field_4872 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_1003; var5++) {
            field_4867[0] = var3[var5 * var1 + 0];
            field_4867[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_4867[2];
                var3[var5 * var1 + 2] = -field_4867[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_4867[0];
                var3[var5 * var1 + 2] = -field_4867[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_4867[2];
                var3[var5 * var1 + 2] = field_4867[0];
            }

            if (arg1) {
                field_4867[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_4867[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_4867[2] = 0;
                const var6 = (vec3.method_330 as ((arg0: typeof field_4867, arg1: typeof field_4867) => number) & typeof vec3.method_330)(
                    field_4867,
                    field_4867
                );
                const var7 = Math.sqrt(1 - var6 / 4);
                field_4867[0] *= var7;
                field_4867[1] *= var7;
                field_4867[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_4867[2];
                    field_4867[2] = -field_4867[0];
                    field_4867[0] = var8;
                } else if (arg0 == 2) {
                    field_4867[0] = -field_4867[0];
                    field_4867[2] = -field_4867[2];
                } else if (arg0 == 3) {
                    const var9 = -field_4867[2];
                    field_4867[2] = field_4867[0];
                    field_4867[0] = var9;
                }

                this.method_957(var4, var5 * var2 + 6, field_4867[0], field_4867[1], field_4867[2]);
            }
        }
    }

    // 855 obf: bootstrap.bqk._gac
    method_808(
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
        const var1 = field_4872 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_1003; var3++) {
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

    // 855 obf: bootstrap.bqk._gad
    method_809(arg0: {
        // 855 obf: bootstrap._qjr
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 855 obf: bootstrap._qjs
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_4872 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_1003; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_4872 + 44] === 1;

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

    // 855 obf: bootstrap.bqk._it
    method_561(
        arg0: {
            // 855 obf: bootstrap._qdm
            method_947: () => number;
            // 855 obf: bootstrap._brl
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 855 obf: bootstrap.id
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
            // 855 obf: bootstrap._bkr
            method_948: () => boolean;
        },
        arg12: unknown
    ): unknown;
    method_561(
        this: GeometryBatch,
        arg0: {
            // 855 obf: bootstrap._qdm
            method_947: () => number;
            // 855 obf: bootstrap._brl
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 855 obf: bootstrap.id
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
            // 855 obf: bootstrap._bkr
            method_948: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_4869.method_380();
        arg4.method_383(field_4869);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_830;
        if ((field_4869.isEnabled(EffectType.field_641) || field_4869.isEnabled(EffectType.field_626)) && (this.alphaMode === AlphaMode.field_47 || field_4869.isEnabled(EffectType.field_632) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.method_948()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_831;
        }
        if (this.field_61 || !arg2.method_610()) {
            field_4869.disable(EffectType.field_621);
            field_4869.disable(EffectType.field_622);
            field_4869.disable(EffectType.field_623);
            field_4869.disable(EffectType.field_624);
            field_4869.disable(EffectType.field_103);
            field_4869.enable(EffectType.field_625);
        }
        if ((field_4869.isEnabled(EffectType.field_641) || field_4869.isEnabled(EffectType.field_626)) && field_4869.method_388(EffectType.field_649) && field_4869.method_388(EffectType.field_642)) {
            if (this.field_1006 === true) {
                if (field_4869.isEnabled(EffectType.field_622)) {
                    field_4869.enable(EffectType.field_623);
                } else {
                    field_4869.enable(EffectType.field_655);
                }
            }
            if (this.field_62) {
                if (arg2.method_618(EffectId.field_102)) {
                    field_4869.enable(EffectType.field_635);
                } else {
                    field_4869.enable(EffectType.field_655);
                }
            }
        }
        const var3 = this.field_70;
        if (this.alphaMode === AlphaMode.field_46) {
            field_4869.enable(EffectType.field_653);
        } else if (var1) {
            field_4869.enable(EffectType.field_654);
        }

        const var4 = ShaderManager.method_391(arg3.id, field_4869);
        const var5 = var4.method_395();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_814, method_4405);
        const var7 = EffectManager.method_753();
        const var8 = var7!.method_557(EffectId.field_741);
        const var9 = var8.method_598();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_947();
        }
        (var6 as { field_811: boolean }).field_811 = var1;
        (var6 as { field_812: number }).field_812 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_749: unknown }).field_749 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_1023: GeometryBatch }).field_1023 = this;
        (var6 as { field_889: unknown }).field_889 = var8;
        (var6 as { field_890: unknown }).field_890 = var9;
        (var6 as { field_1024: unknown }).field_1024 = var4;
        (var6 as { field_1025: boolean }).field_1025 = var1;
        (var6 as { field_129: unknown }).field_129 = arg1;
        (var6 as { priority: number }).priority = var2;
        (var6 as { viewTransforms: EffectState }).viewTransforms = arg2;
        (
            var6 as {
                field_748: {
                    // 855 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_748 = arg3;
        (var6 as { field_70: number }).field_70 = var3;
        (var6 as { field_738: unknown }).field_738 = arg5;
        (var6 as { field_891: unknown }).field_891 = arg6;
        (var6 as { field_1026: unknown }).field_1026 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_892: number[] }).field_892 = arg9;
        (var6 as { field_1027: unknown }).field_1027 = arg10;
        (
            var6 as {
                field_893: {
                    // 855 obf: bootstrap._bkr
                    method_948: () => boolean;
                };
            }
        ).field_893 = arg11;
        (var6 as { field_894: unknown }).field_894 = arg12;
        return var6;
    }

    // 855 obf: bootstrap.bqk._bro
    method_485(
        arg0: typeof RT7Core,
        arg1: EffectState,
        arg2: {
            // 855 obf: bootstrap.id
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
        field_4869.method_380();
        arg3.method_383(field_4869);
        let var1 = false;
        if ((field_4869.isEnabled(EffectType.field_641) || field_4869.isEnabled(EffectType.field_626)) && (this.alphaMode === AlphaMode.field_47 || field_4869.isEnabled(EffectType.field_632) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.method_948()))) {
            var1 = true;
        }
        if (this.field_61 || !arg1.method_610()) {
            field_4869.disable(EffectType.field_621);
            field_4869.disable(EffectType.field_622);
            field_4869.disable(EffectType.field_623);
            field_4869.disable(EffectType.field_624);
            field_4869.disable(EffectType.field_103);
            field_4869.enable(EffectType.field_625);
        }
        if ((field_4869.isEnabled(EffectType.field_641) || field_4869.isEnabled(EffectType.field_626)) && field_4869.method_388(EffectType.field_642) && field_4869.method_388(EffectType.field_649)) {
            if (this.field_1006 === true) {
                if (field_4869.isEnabled(EffectType.field_622)) {
                    field_4869.enable(EffectType.field_623);
                } else {
                    field_4869.enable(EffectType.field_655);
                }
            }
            if (this.field_62) {
                if (arg1.method_618(EffectId.field_102)) {
                    field_4869.enable(EffectType.field_635);
                } else {
                    field_4869.enable(EffectType.field_655);
                }
            }
        }
        const var2 = this.field_70;
        if (this.alphaMode === AlphaMode.field_46) {
            field_4869.enable(EffectType.field_653);
        } else if (var1) {
            field_4869.enable(EffectType.field_654);
        }

        const var3 = ShaderManager.method_391(arg2.id, field_4869);
        const var4 = var3.method_395();
        const var5 = var4.method_384(field_4869);
        (
            this.method_950 as ((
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
                typeof this.method_950
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 855 obf: bootstrap.bqk._xxk
    method_958(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_878.length; var2++) {
            if (this.field_878[var2] !== undefined) {
                var1++;
            }
        }
        this.field_1032 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_878.length; var4++) {
            if (this.field_878[var4] == undefined) {
                continue;
            }
            this.field_1032[var3++] = var4;
            this.field_1032[var3++] = this.field_878[var4];
        }
        (this.field_878 as number[] & { field_1032: Int32Array<ArrayBufferLike> }).field_1032 = this.field_1032;
    }

    // 855 obf: bootstrap.bqk._xxl
    method_959(
        arg0: {
            // 855 obf: bootstrap._usz
            method_413: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 855 obf: bootstrap._xkt
            method_558: (arg0: {
                // 855 obf: bootstrap._usz
                method_413: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 855 obf: bootstrap._xlc
            method_619: (
                arg0: number,
                arg1: {
                    // 855 obf: bootstrap._usz
                    method_413: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 855 obf: bootstrap._krv
            method_557: (arg0: number) => {
                method_531: () => Float32Array<ArrayBufferLike>;
                method_534: (arg0: { method_413: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_628)) {
        } else if (arg1.isEnabled(EffectType.field_649)) {
        } else if (arg1.isEnabled(EffectType.field_642)) {
        } else {
            if ((!arg1.isEnabled(EffectType.field_635) && arg1.isEnabled(EffectType.field_621)) || arg1.isEnabled(EffectType.field_622)) {
                arg2.method_558(arg0);
            }
            if (arg1.isEnabled(EffectType.field_624)) {
                arg2.method_619(EffectId.field_741, arg0);
            }
            if (arg1.isEnabled(EffectType.field_103)) {
                const var1 = arg2.method_557(EffectId.field_742);
                arg0.method_413(ShaderElement.field_194, var1.method_531());
                var1.method_534(arg0);
            }
            if (arg1.isEnabled(EffectType.field_632)) {
                arg2.method_619(EffectId.field_743, arg0);
            }
            if (arg1.isEnabled(EffectType.field_633)) {
                arg2.method_619(EffectId.field_746, arg0);
            }
            if (arg1.isEnabled(EffectType.field_650)) {
                arg2.method_619(EffectId.field_650, arg0);
            }
            if (arg1.isEnabled(EffectType.field_634)) {
                arg2.method_619(EffectId.field_634, arg0);
            }
            if (arg1.isEnabled(EffectType.field_635)) {
                arg2.method_619(EffectId.field_102, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_638)) {
            arg0.method_413(ShaderElement.field_243, ReflectionManager.method_899());
        }
    }

    // 855 obf: bootstrap.bqk._xxm
    method_960(
        arg0: {
            // 855 obf: bootstrap._usz
            method_413: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6?: number[],
        arg7?: unknown
    ): void {
        arg0.method_413(ShaderElement.field_173, arg3);
        if (arg1.isEnabled(EffectType.field_628) || (!arg1.isEnabled(EffectType.field_649) && !arg1.isEnabled(EffectType.field_642) && (arg1.isEnabled(EffectType.field_621) || arg1.isEnabled(EffectType.field_622) || arg1.isEnabled(EffectType.field_635)))) {
            arg0.method_413(ShaderElement.field_174, arg4);
        }
        if (arg1.isEnabled(EffectType.field_626)) {
            (
                TextureAtlasManager.method_767 as ((
                    arg0_2: { method_768: () => unknown; method_769: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.method_767
            )(arg2 as { method_768: () => unknown; method_769: () => unknown }, arg0);
            arg0.method_413(ShaderElement.field_189, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_641)) {
            if (arg6 !== undefined) {
                arg0.method_413(ShaderElement.field_258, arg6);
            } else {
                arg0.method_413(ShaderElement.field_258, field_4868);
            }
        }
    }

    // 855 obf: bootstrap.bqk._xxn
    method_961(
        arg0: {
            // 855 obf: bootstrap._usz
            method_413: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 855 obf: bootstrap._ggy
            method_791: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 855 obf: bootstrap._gha
            method_792: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_636)) {
            if (this.field_878 !== undefined && this.field_1032 === undefined) {
                this.method_958();
            }
            if (this.field_877 > 1) {
                arg2.method_791(this.field_878, -1, field_4870);
            }
            arg0.method_413(ShaderElement.field_190, field_4870);
            if (arg1.isEnabled(EffectType.field_641)) {
                if (this.field_1004 > 1) {
                    arg2.method_792(this.field_1005, field_4871);
                }
                arg0.method_413(ShaderElement.field_191, field_4871);
            }
        }
    }

    // 855 obf: bootstrap.bqk._xxp
    method_962(
        arg0: {
            // 855 obf: bootstrap._usz
            method_413: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.field_653)) {
            arg0.method_413(ShaderElement.field_247, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 855 obf: bootstrap.bqk._brp
    method_950(
        arg0: {
            // 855 obf: bootstrap._usm
            method_409: (arg0: number) => number;

            // 855 obf: bootstrap._usz
            method_413: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 855 obf: bootstrap.gl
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

            // 855 obf: bootstrap._mid
            setBlendState: (arg0: boolean) => void;

            // 855 obf: bootstrap._mfu
            method_788: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 855 obf: bootstrap._mlb
            method_419: () => void;

            // 855 obf: bootstrap._mij
            method_949: () => unknown;
            // 855 obf: bootstrap._mhf
            field_887: number;

            // 855 obf: bootstrap._mkd
            method_789: () => void;

            // 855 obf: bootstrap._mkj
            method_790: (arg0: number) => void;
        },
        arg3: {
            // 855 obf: bootstrap._xkt
            method_558: (arg0: {
                // 855 obf: bootstrap._usz
                method_413: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 855 obf: bootstrap._xlc
            method_619: (
                arg0: number,
                arg1: {
                    // 855 obf: bootstrap._usz
                    method_413: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 855 obf: bootstrap._krv
            method_557: (arg0: number) => {
                method_531: () => Float32Array<ArrayBufferLike>;
                method_534: (arg0: { method_413: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 855 obf: bootstrap._jkk
            method_810: (
                arg0: {
                    // 855 obf: bootstrap._usm
                    method_409: (arg0: number) => number;

                    // 855 obf: bootstrap._usz
                    method_413: (arg0: unknown, arg1: unknown) => void;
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
        const var2 = arg2.method_788();
        let var3 = this.field_898[String(arg5)];
        (ShaderManager.method_425 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.method_425)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_898[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.method_419();
                var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_290.id));
                if (arg5.isEnabled(EffectType.field_628)) {
                    arg2.method_419();
                    var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_291.id));
                } else if (arg5.isEnabled(EffectType.field_649)) {
                } else if (arg5.isEnabled(EffectType.field_642)) {
                } else if (arg5.isEnabled(EffectType.field_621) || arg5.isEnabled(EffectType.field_622) || arg5.isEnabled(EffectType.field_635)) {
                    arg2.method_419();
                    var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_291.id));
                    if (arg5.isEnabled(EffectType.field_623)) {
                        arg2.method_419();
                        var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_308.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_641)) {
                    arg2.method_419();
                    var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_292.id));
                }
                if (arg5.isEnabled(EffectType.field_626)) {
                    arg2.method_419();
                    arg2.method_419();
                    arg2.method_419();
                    var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_296.id));
                    var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_297.id));
                    var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_307.id));
                }
                if (arg5.isEnabled(EffectType.field_627) || arg5.isEnabled(EffectType.field_636)) {
                    arg2.method_419();
                    var1.enableVertexAttribArray(arg0.method_409(ShaderElement.field_293.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_290.id), 3, var1.FLOAT, false, field_4872, 0);
            if (arg5.isEnabled(EffectType.field_636)) {
                var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_293.id), 4, var1.UNSIGNED_BYTE, false, field_4872, 44);
            }
            if (arg5.isEnabled(EffectType.field_628)) {
                var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_291.id), 2, var1.UNSIGNED_SHORT, false, field_4872, 12);
            } else if (arg5.isEnabled(EffectType.field_649)) {
            } else if (arg5.isEnabled(EffectType.field_642)) {
            } else if (arg5.isEnabled(EffectType.field_621) || arg5.isEnabled(EffectType.field_622) || arg5.isEnabled(EffectType.field_635)) {
                var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_291.id), 2, var1.UNSIGNED_SHORT, false, field_4872, 12);
                if (arg5.isEnabled(EffectType.field_623)) {
                    var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_308.id), 1, var1.FLOAT, false, field_4872, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_641)) {
                var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_292.id), 4, var1.UNSIGNED_BYTE, true, field_4872, 20);
            }
            if (arg5.isEnabled(EffectType.field_626)) {
                var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_296.id), 2, var1.FLOAT, false, field_4872, 24);
                var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_297.id), 4, var1.UNSIGNED_SHORT, false, field_4872, 32);
                var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_307.id), 4, var1.UNSIGNED_BYTE, false, field_4872, 40);
            }
            if (arg5.isEnabled(EffectType.field_627) || arg5.isEnabled(EffectType.field_636)) {
                var1.vertexAttribPointer(arg0.method_409(ShaderElement.field_293.id), 4, var1.UNSIGNED_BYTE, false, field_4872, 44);
            }
        }
        arg7.method_810(arg0, arg5);
        this.method_959(arg0, arg5, arg3, arg2.method_949());
        this.method_960(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_961(arg0, arg5, arg13);
        this.method_962(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.field_887, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_789();
                        arg2.method_790((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.field_887, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.method_789();
                        arg2.method_790((var7.batchCount - var4) / 3);
                    } else {
                        var5++;
                    }
                }
            }
        } else {
            var1.drawElements(arg2.field_887, this.faceCount * 3, var1.UNSIGNED_SHORT, 0);
            arg2.method_789();
            arg2.method_790(this.faceCount);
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

// 855 obf: bootstrap.bqk.n
method_4404 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 855 obf: bootstrap.bqk.g
class GeometryBatchGInstanceImpl {
    // 855 obf: bootstrap.bqk.g._xwa
    field_1023:
        | {
              method_950: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_431: () => void } | undefined,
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
    // 855 obf: bootstrap.bqk.g._bql
    field_889: { method_600: (arg0: undefined) => void } | undefined;
    // 855 obf: bootstrap.bqk.g._gaf
    field_890: undefined;
    // 855 obf: bootstrap.bqk.g._bra
    field_1024: undefined;
    // 855 obf: bootstrap.bqk.g._xxi
    field_1025: undefined;
    // 855 obf: bootstrap.bqk.g._bi
    field_129: { method_431: () => void } | undefined;
    // 855 obf: bootstrap.bqk.g._gag
    viewTransforms: undefined;
    // 855 obf: bootstrap.bqk.g._dua
    field_748: undefined;
    // 855 obf: bootstrap.bqk.g._dbe
    field_70: undefined;
    // 855 obf: bootstrap.bqk.g._bqo
    field_738: undefined;
    // 855 obf: bootstrap.bqk.g._bqq
    field_891: undefined;
    // 855 obf: bootstrap.bqk.g._bqs
    field_1026: undefined;
    // 855 obf: bootstrap.bqk.g._bns
    textureAtlasesInfo: undefined;
    // 855 obf: bootstrap.bqk.g._bqu
    field_892: undefined;
    // 855 obf: bootstrap.bqk.g._wnl
    field_1027: undefined;
    // 855 obf: bootstrap.bqk.g._fry
    field_893: undefined;
    // 855 obf: bootstrap.bqk.g._gah
    field_894: undefined;
    // 855 obf: bootstrap.ij._bqi
    shaderTypeID: unknown;
    // 855 obf: bootstrap.ij._dub
    field_749: unknown;
    // 855 obf: bootstrap.ij._brl
    drawEyeDepth!: number;
    // 855 obf: bootstrap.ij._gaj
    field_811!: boolean;
    // 855 obf: bootstrap.ij._paw
    field_812!: number;
    // 855 obf: bootstrap.ij._gak
    field_813!: boolean;

    // 855 obf: bootstrap.bqk.g.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: GeometryBatchGInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1023 = undefined;
        this.field_889 = undefined;
        this.field_890 = undefined;
        this.field_1024 = undefined;
        this.field_1025 = undefined;
        this.field_129 = undefined;
        this.viewTransforms = undefined;
        this.field_748 = undefined;
        this.field_70 = undefined;
        this.field_738 = undefined;
        this.field_891 = undefined;
        this.field_1026 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_892 = undefined;
        this.field_1027 = undefined;
        this.field_893 = undefined;
        this.field_894 = undefined;
    }

    // 855 obf: bootstrap.bqk.g._bbz
    execute(): void {
        this.field_889!.method_600(this.field_890);
        this.field_1023!.method_950(
            this.field_1024,
            this.field_1025,
            this.field_129,
            this.viewTransforms,
            this.field_748,
            this.field_749,
            this.field_70,
            this.field_738,
            this.field_891,
            this.field_1026,
            this.textureAtlasesInfo,
            this.field_892,
            this.field_1027,
            this.field_893,
            this.field_894
        );
        this.field_129!.method_431();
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

// 855 obf: bootstrap.bqk.d
const method_4405 = () => {
    return new GeometryBatchGInstanceImpl();
};
