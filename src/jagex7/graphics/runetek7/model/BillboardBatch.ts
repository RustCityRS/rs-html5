import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';

import type { class_145 } from '../../../unidentified/class_145';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { EffectList } from '../effects/EffectList';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_88 } from '../../../unidentified/class_88';
import { AnimationConstants } from '../animation/AnimationConstants';
import { AlphaMode } from '../constants/AlphaMode';
import { EffectId } from '../effects/EffectId';
import { EffectManager } from '../effects/EffectManager';
import { EffectType } from '../effects/EffectType';
import { MaterialManager } from '../materials/MaterialManager';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { ShaderManager } from '../materials/shaders/ShaderManager';
import { TextureAtlasManager } from '../materials/textures/TextureAtlasManager';
import { TextureManager } from '../materials/textures/TextureManager';
import { DrawCommand } from '../renderer/DrawCommand';
import { DrawCommandPool } from '../renderer/DrawCommandPool';
import { DrawCommandType } from '../renderer/DrawCommandType';

// 789 obf: bootstrap.dc.a
type BillboardBatchAInstance = BillboardBatchAInstanceImpl;

// 789 obf: bootstrap.dc.m
let method_4285: (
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

// 789 obf: bootstrap.dc.e
let field_4706: number;

// 789 obf: bootstrap.dc.g
const field_4707 = new Float32Array(3);
// 789 obf: bootstrap.dc.i
const field_4708 = new Float32Array(4);
// 789 obf: bootstrap.dc.d
const field_4709 = new Float32Array(AnimationConstants.field_637 * 12);
for (field_4706 = 0; field_4706 < 16; field_4706++) {
    field_4709[field_4706] = AnimationConstants.boneMatrixBuffer[field_4706];
}
// 789 obf: bootstrap.dc.b
const field_4710 = new Float32Array(AnimationConstants.field_638 * 4);
for (field_4706 = 0; field_4706 < 4; field_4706++) {
    field_4710[field_4706] = AnimationConstants.field_641[field_4706];
}
// 789 obf: bootstrap.dc.h
const field_4711 = new Float32Array(AnimationConstants.field_639 * AnimationConstants.field_642);
for (field_4706 = 0; field_4706 < AnimationConstants.field_642; field_4706++) {
    field_4711[field_4706] = AnimationConstants.field_643[field_4706];
}
// 789 obf: bootstrap.dc.k
let field_4712 = 0;
field_4712 += 16;
field_4712 += 4;
field_4712 += 16;
field_4712 += 4;
field_4712 += 1;
field_4712 += 3;
field_4712 += 4;
// 789 obf: bootstrap.dc
export class BillboardBatch {
    // 789 obf: bootstrap.dc._ut
    readonly field_892: boolean;
    // 789 obf: bootstrap.dc._fwz
    field_874!: number;
    // 789 obf: bootstrap.dc._fxb
    field_893!:
        | {
              method_861: () => { method_735: () => number; method_736: () => number; method_737: () => number };
              getRGBA: () => number;
              method_862: () => number[];
              method_863: () => number;
              method_394: () => unknown;
              method_408: () => unknown;
              method_864: () => unknown;
          }[]
        | null;
    // 789 obf: bootstrap.dc._fxc
    field_875!: number;
    // 789 obf: bootstrap.dc._fxd
    field_876!: number[];
    // 789 obf: bootstrap.dc._fxf
    field_877!: number;
    // 789 obf: bootstrap.dc._fxg
    field_878!: number[];
    // 789 obf: bootstrap.dc._fxi
    field_879!: number;
    // 789 obf: bootstrap.dc._fxj
    field_880!: number[];
    // 789 obf: bootstrap.dc._cua
    alphaMode!: number;
    // 789 obf: bootstrap.dc._dbg
    field_163!: number;
    // 789 obf: bootstrap.dc._dbf
    blendMode!: number;
    // 789 obf: bootstrap.dc._fxl
    field_881!: number;
    // 789 obf: bootstrap.dc._fxn
    field_882!: number;
    // 789 obf: bootstrap.dc._bno
    arrayBufferData: ArrayBuffer | undefined;
    // 789 obf: bootstrap.dc._bnr
    arrayBufferId: WebGLBuffer | null | undefined;
    // 789 obf: bootstrap.dc._bnq
    field_883!: number;
    // 789 obf: bootstrap.dc._fxo
    indexBufferData: ArrayBuffer | undefined;
    // 789 obf: bootstrap.dc._fys
    indexBufferId: WebGLBuffer | null | undefined;
    // 789 obf: bootstrap.dc._fxq
    field_884!: number;
    // 789 obf: bootstrap.dc._fww
    field_894: { field_885: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 789 obf: bootstrap.dc._fwx
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 789 obf: bootstrap.dc._bns
    field_895!: Record<string, unknown>;

    // 789 obf: bootstrap.dc.<init>
    constructor(
        arg0?: class_145,
        arg1?: BillboardBatch,
        arg2?: {
            // 789 obf: bootstrap._fwz
            field_874: number;
            // 789 obf: bootstrap._fxc
            field_875: number;
            // 789 obf: bootstrap._fxd
            field_876: number[];
            // 789 obf: bootstrap._fxf
            field_877: number;
            // 789 obf: bootstrap._fxg
            field_878: number[];
            // 789 obf: bootstrap._fxi
            field_879: number;
            // 789 obf: bootstrap._fxj
            field_880: number[];
            // 789 obf: bootstrap._cua
            alphaMode: number;
            // 789 obf: bootstrap._dbg
            field_163: number;
            // 789 obf: bootstrap._dbf
            blendMode: number;
            // 789 obf: bootstrap._fxl
            field_881: number;
            // 789 obf: bootstrap._fxn
            field_882: number;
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
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_892 = false;

        this.field_894 = undefined;
        this.batchRanges = undefined;
        this.field_895 = {};
        this.method_27(arg0, arg1, arg2, arg3, arg4);
    }

    // 789 obf: bootstrap.dc._bi
    method_27(
        arg0?: class_145,
        arg1?: BillboardBatch,
        arg2?: {
            // 789 obf: bootstrap._fwz
            field_874: number;
            // 789 obf: bootstrap._fxc
            field_875: number;
            // 789 obf: bootstrap._fxd
            field_876: number[];
            // 789 obf: bootstrap._fxf
            field_877: number;
            // 789 obf: bootstrap._fxg
            field_878: number[];
            // 789 obf: bootstrap._fxi
            field_879: number;
            // 789 obf: bootstrap._fxj
            field_880: number[];
            // 789 obf: bootstrap._cua
            alphaMode: number;
            // 789 obf: bootstrap._dbg
            field_163: number;
            // 789 obf: bootstrap._dbf
            blendMode: number;
            // 789 obf: bootstrap._fxl
            field_881: number;
            // 789 obf: bootstrap._fxn
            field_882: number;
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
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_874 = 0;
            this.field_893 = new Array<{
                method_861: () => { method_735: () => number; method_736: () => number; method_737: () => number };
                getRGBA: () => number;
                method_862: () => number[];
                method_863: () => number;
                method_394: () => unknown;
                method_408: () => unknown;
                method_864: () => unknown;
            }>(0);
            this.field_875 = 1;
            this.field_876 = [];
            this.field_877 = 1;
            this.field_878 = [];
            this.field_879 = 1;
            this.field_880 = [];
            this.alphaMode = arg0.method_92();
            this.field_163 = arg0.method_93();
            this.blendMode = arg0.method_91();
            this.field_881 = arg0.method_94();
            this.field_882 = arg0.method_95();
        } else if (arg2 !== undefined) {
            this.field_874 = arg2.field_874;
            this.field_875 = arg2.field_875;
            this.field_876 = arg2.field_876;
            this.field_877 = arg2.field_877;
            this.field_878 = arg2.field_878;
            this.field_879 = arg2.field_879;
            this.field_880 = arg2.field_880;
            this.alphaMode = arg2.alphaMode;
            this.field_163 = arg2.field_163;
            this.blendMode = arg2.blendMode;
            this.field_881 = arg2.field_881;
            this.field_882 = arg2.field_882;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_883 = arg2.field_883;
            this.indexBufferData = arg2.indexBufferData;
            this.field_884 = arg2.field_884;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_874 = arg4.method_46();
            this.field_875 = arg4.method_46();
            this.field_876 = [];
            for (let var1 = 0; var1 < this.field_875 - 1; var1++) {
                this.field_876[arg4.method_46()] = arg4.method_46();
            }
            this.field_877 = arg4.method_46();
            this.field_878 = [];
            for (let var2 = 0; var2 < this.field_877 - 1; var2++) {
                this.field_878[arg4.method_46()] = arg4.method_46();
            }
            this.field_879 = arg4.method_46();
            this.field_880 = [];
            for (let var3 = 0; var3 < this.field_879 - 1; var3++) {
                this.field_880[arg4.method_46()] = arg4.method_46();
            }
            this.alphaMode = arg4.g1();
            this.field_163 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_881 = arg4.g1();
            this.field_882 = arg4.g1();
            const var4 = arg4.method_46();
            if (var4 > 0) {
                this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(
                    var4 as number | undefined as number
                );
                for (let var5 = 0; var5 < this.batchRanges.length; var5++) {
                    this.batchRanges[var5] = {
                        batchGroupId: arg4.g4(),
                        firstVertex: arg4.g4(),
                        batchCount: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_308(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_308(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_874 = 0;
            this.field_893 = new Array<{
                method_861: () => { method_735: () => number; method_736: () => number; method_737: () => number };
                getRGBA: () => number;
                method_862: () => number[];
                method_863: () => number;
                method_394: () => unknown;
                method_408: () => unknown;
                method_864: () => unknown;
            }>(0);
            this.field_875 = 1;
            this.field_876 = [];
            this.field_877 = 1;
            this.field_878 = [];
            this.field_879 = 1;
            this.field_880 = [];
            this.alphaMode = arg1.method_92();
            this.field_163 = arg1.method_93();
            this.blendMode = arg1.method_91();
            this.field_881 = arg1.method_874();
            this.field_882 = arg1.method_875();
            this.field_894 = new Array(0);
            this.method_878(arg1, arg3);
        } else {
            throw new Error('621 ');
        }
    }

    // 789 obf: bootstrap.dc._fxt
    method_409(): number {
        return this.field_874;
    }

    // 789 obf: bootstrap.dc._dfb
    method_92(): number {
        return this.alphaMode;
    }

    // 789 obf: bootstrap.dc._dfc
    method_93(): number {
        return this.field_163;
    }

    // 789 obf: bootstrap.dc._dfa
    method_91(): number {
        return this.blendMode;
    }

    // 789 obf: bootstrap.dc._fxv
    method_874(): number {
        return this.field_881;
    }

    // 789 obf: bootstrap.dc._fxx
    method_875(): number {
        return this.field_882;
    }

    // 789 obf: bootstrap.dc._fxy
    method_876(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 789 obf: bootstrap.dc._fxz
    method_877(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 789 obf: bootstrap.dc._fyb
    method_878(arg0: BillboardBatch, arg1?: number): void {
        this.field_874 += arg0.method_409();
        if (this.field_894 === undefined) {
            this.field_894 = new Array(0);
        }
        this.field_894.push({
            field_885: arg0,
            batchGroupId: arg1
        });
    }

    // 789 obf: bootstrap.dc._bch
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_874: number;
        field_875: number;
        field_876: number[];
        field_877: number;
        field_878: number[];
        field_879: number;
        field_880: number[];
        alphaMode: number;
        field_163: number;
        blendMode: number;
        field_881: number;
        field_882: number;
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
            field_874: this.field_874,
            field_875: this.field_875,
            field_876: this.field_876,
            field_877: this.field_877,
            field_878: this.field_878,
            field_879: this.field_879,
            field_880: this.field_880,
            alphaMode: this.alphaMode,
            field_163: this.field_163,
            blendMode: this.blendMode,
            field_881: this.field_881,
            field_882: this.field_882,
            arrayBufferData: var1,
            field_883: this.field_883,
            indexBufferData: var2,
            field_884: this.field_884,
            batchRanges: this.batchRanges
        };
    }

    // 789 obf: bootstrap.dc._fyf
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
        arg0.method_186(this.field_874);
        arg0.method_186(this.field_875);
        for (let var1 = 0; var1 < this.field_876.length; var1++) {
            if (this.field_876[var1] !== undefined) {
                arg0.method_186(var1);
                arg0.method_186(this.field_876[var1]);
            }
        }
        arg0.method_186(this.field_877);
        for (let var2 = 0; var2 < this.field_878.length; var2++) {
            if (this.field_878[var2] !== undefined) {
                arg0.method_186(var2);
                arg0.method_186(this.field_878[var2]);
            }
        }
        arg0.method_186(this.field_879);
        for (let var3 = 0; var3 < this.field_880.length; var3++) {
            if (this.field_880[var3] !== undefined) {
                arg0.method_186(var3);
                arg0.method_186(this.field_880[var3]);
            }
        }
        arg0.method_187(this.alphaMode);
        arg0.method_187(this.field_163);
        arg0.method_187(this.blendMode);
        arg0.method_187(this.field_881);
        arg0.method_187(this.field_882);
        if (this.batchRanges !== undefined) {
            arg0.method_186(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.method_196(this.batchRanges[var4].batchGroupId);
                arg0.method_196(this.batchRanges[var4].firstVertex);
                arg0.method_196(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.method_186(0);
        }
        arg0.method_196(this.arrayBufferData!.byteLength);
        arg0.method_289(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_196(this.indexBufferData!.byteLength);
        arg0.method_289(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 789 obf: bootstrap.dc._fyg
    method_879(): boolean {
        if (this.field_875 > 1 || this.field_877 > 1 || this.field_879 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: bootstrap.dc._fyi
    method_880(): number {
        return this.field_883 + this.field_884;
    }

    // 789 obf: bootstrap.dc._fyj
    method_881(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.method_92()) {
            return false;
        }
        if (this.blendMode !== arg0.method_91()) {
            return false;
        }
        if (this.field_881 !== arg0.method_874()) {
            return false;
        }
        if (this.field_882 !== arg0.method_875()) {
            return false;
        }
        if ((this.field_874 + arg0.method_409()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_195 && this.field_163 !== arg0.method_93()) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.dc._fyk
    method_882(): void {
        this.field_894!.sort(method_4285);
        this.field_893 = new Array<{
            method_861: () => { method_735: () => number; method_736: () => number; method_737: () => number };
            getRGBA: () => number;
            method_862: () => number[];
            method_863: () => number;
            method_394: () => unknown;
            method_408: () => unknown;
            method_864: () => unknown;
        }>(this.field_874);
        this.arrayBufferData = new ArrayBuffer(this.field_874 * 4 * field_4712);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_874 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_894!.length; var7++) {
            const var8 = this.field_894![var7].field_885;
            const var9 = this.field_894![var7].batchGroupId;
            const buffer = var8.method_877();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4712;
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
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_875 = 1;
        this.field_876 = [];
        this.field_877 = 1;
        this.field_878 = [];
        this.field_879 = 1;
        this.field_880 = [];
        this.field_894 = undefined;
    }

    // 789 obf: bootstrap.dc._fyo
    method_883(
        arg0: {
            // 789 obf: bootstrap._bbp
            method_861: () => { method_735: () => number; method_736: () => number; method_737: () => number };

            // 789 obf: bootstrap._bbx
            getRGBA: () => number;

            // 789 obf: bootstrap._bbr
            method_862: () => number[];

            // 789 obf: bootstrap._bbw
            method_863: () => number;

            // 789 obf: bootstrap._bbt
            method_394: () => unknown;

            // 789 obf: bootstrap._bbu
            method_408: () => unknown;

            // 789 obf: bootstrap._bbv
            method_864: () => unknown;
        },
        arg1?: class_145,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_91()) {
                return false;
            }
            if (this.alphaMode !== arg1.method_92()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_195 && this.field_163 !== arg1.method_93()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_876[arg2] === undefined && this.field_875 + 1 > AnimationConstants.field_637) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_878[arg3] === undefined && this.field_877 + 1 > AnimationConstants.field_638) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_880[arg4] === undefined && this.field_879 + 1 > AnimationConstants.field_639) {
                return false;
            }
        }
        this.field_893!.push(arg0);
        this.field_874++;
        if (arg2 !== undefined) {
            if (this.field_876[arg2] === undefined) {
                this.field_876[arg2] = this.field_875++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_878[arg3] === undefined) {
                this.field_878[arg3] = this.field_877++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_880[arg4] === undefined) {
                this.field_880[arg4] = this.field_879++;
            }
        }
        return true;
    }

    // 789 obf: bootstrap.dc._fyq
    method_884(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_893!.length * 4 * field_4712);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_893!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_881 === class_88.field_184 || this.field_881 === class_88.field_187 ? 1 : 0;
        const var7 = this.field_881 === class_88.field_185 ? 1 : 0;
        const var8 = this.field_882 === class_88.field_184 || this.field_882 === class_88.field_187 ? 1 : 0;
        const var9 = this.field_882 === class_88.field_185 ? 1 : 0;
        for (let var10 = 0; var10 < this.field_893!.length; var10++) {
            const var11 = this.field_893![var10];
            const var12 = var11.method_861();
            const var13 = var11.getRGBA();
            const var14 = var12.method_735();
            const var15 = MaterialManager.method_141(var14);
            const var16 = var15.method_49();
            let var17 = 0;
            let var18 = -1;
            let var19 = -1;
            if (arg0 !== undefined && var16 !== -1) {
                if (var15.method_120() && TextureManager.method_171()) {
                    var1 = arg0.method_554() as TextureAtlas;
                    var17 = 1;
                } else {
                    var1 = arg0.method_553() as TextureAtlas;
                }
                var18 = var1.method_200(var16);
                var19 = var1.method_201(var16);
            }
            const var20 = var12.method_736();
            const var21 = var12.method_737();
            const var22 = var11.method_862();
            for (let var23 = 0; var23 < 4; var23++) {
                let var24 = (var10 * 4 + var23) * field_4712;
                let var25 = var24 / 4;
                var2[var25++] = var22[0];
                var2[var25++] = var22[1];
                var2[var25++] = var22[2];
                var2[var25++] = var11.method_863();
                var2[var25++] = var20;
                var2[var25++] = var21;
                var2[var25++] = var18;
                var2[var25++] = var19;
                var24 += 32;
                var3[var24++] = (var13 >> 24) & 255;
                var3[var24++] = (var13 >> 16) & 255;
                var3[var24++] = (var13 >> 8) & 255;
                var3[var24++] = var13 & 255;
                var3[var24++] = var6;
                var3[var24++] = var8;
                var3[var24++] = var7;
                var3[var24++] = var9;
                var3[var24++] = var17;
                if (var11.method_394() !== undefined) {
                    var3[var24++] = this.field_876[var11.method_394() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_408() !== undefined) {
                    var3[var24++] = this.field_878[var11.method_408() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_864() !== undefined) {
                    var3[var24++] = this.field_880[var11.method_864() as number] * 2;
                } else {
                    var3[var24++] = 0;
                }
                if (var23 === 0) {
                    var3[var24++] = 160;
                    var3[var24++] = 0;
                    var3[var24++] = 1;
                } else if (var23 === 1) {
                    var3[var24++] = 224;
                    var3[var24++] = 1;
                    var3[var24++] = 1;
                } else if (var23 === 2) {
                    var3[var24++] = 32;
                    var3[var24++] = 1;
                    var3[var24++] = 0;
                } else if (var23 === 3) {
                    var3[var24++] = 96;
                    var3[var24++] = 0;
                    var3[var24++] = 0;
                }

                var3[var24] = 0;
            }
            var5[var10 * 6 + 0] = var10 * 4 + 0;
            var5[var10 * 6 + 1] = var10 * 4 + 1;
            var5[var10 * 6 + 2] = var10 * 4 + 2;
            var5[var10 * 6 + 3] = var10 * 4 + 0;
            var5[var10 * 6 + 4] = var10 * 4 + 2;
            var5[var10 * 6 + 5] = var10 * 4 + 3;
            let var26 = Math.max(Math.abs(var20), Math.abs(var21));
            vec3.set(var22, field_4707);
            field_4707[0] -= var26;
            field_4707[1] -= var26;
            field_4707[2] -= var26;
            if (field_4707[0] < arg1[0]) {
                arg1[0] = field_4707[0];
            }
            if (field_4707[1] < arg1[1]) {
                arg1[1] = field_4707[1];
            }
            if (field_4707[2] < arg1[2]) {
                arg1[2] = field_4707[2];
            }
            var26 *= 2;
            field_4707[0] += var26;
            field_4707[1] += var26;
            field_4707[2] += var26;
            if (field_4707[0] > arg2[0]) {
                arg2[0] = field_4707[0];
            }
            if (field_4707[1] > arg2[1]) {
                arg2[1] = field_4707[1];
            }
            if (field_4707[2] > arg2[2]) {
                arg2[2] = field_4707[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_893 = null;
    }

    // 789 obf: bootstrap.dc._bqg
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

    // 789 obf: bootstrap.dc._jc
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

    // 789 obf: bootstrap.dc.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_874 * 4;
        const var2 = field_4712 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4707[0] = var3[var4 * var2 + 0];
            field_4707[1] = var3[var4 * var2 + 1];
            field_4707[2] = var3[var4 * var2 + 2];
            mat4.method_414(arg0, field_4707);
            var3[var4 * var2 + 0] = field_4707[0];
            var3[var4 * var2 + 1] = field_4707[1];
            var3[var4 * var2 + 2] = field_4707[2];
        }
    }

    // 789 obf: bootstrap.dc.translate
    translate(arg0: number[]): void {
        const var1 = this.field_874 * 4;
        const var2 = field_4712 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 789 obf: bootstrap.dc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_874 * 4;
        const var2 = field_4712 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4707[0] = var3[var4 * var2 + 0];
            field_4707[1] = var3[var4 * var2 + 1];
            field_4707[2] = var3[var4 * var2 + 2];
            quat4.method_414(arg0, field_4707);
            var3[var4 * var2 + 0] = field_4707[0];
            var3[var4 * var2 + 1] = field_4707[1];
            var3[var4 * var2 + 2] = field_4707[2];
        }
    }

    // 789 obf: bootstrap.dc._fyt
    zoneAngle(arg0: number): void {
        const var1 = this.field_874 * 4;
        const var2 = field_4712 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4707[0] = var3[var4 * var2 + 0];
            field_4707[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_4707[2];
                var3[var4 * var2 + 2] = -field_4707[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_4707[0];
                var3[var4 * var2 + 2] = -field_4707[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_4707[2];
                var3[var4 * var2 + 2] = field_4707[0];
            }
        }
    }

    // 789 obf: bootstrap.dc._fyv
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
        const var1 = this.field_874 * 4;
        const var2 = field_4712 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 1] = arg6(
                arg0,
                arg1,
                arg2,
                arg3,
                arg4,
                arg5,
                var3[var4 * var2 + 0],
                var3[var4 * var2 + 1],
                var3[var4 * var2 + 2]
            ) as number;
        }
    }

    // 789 obf: bootstrap.dc._fyx
    method_886(arg0: {
        // 789 obf: bootstrap._psf
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 789 obf: bootstrap._psh
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_874 * 4;
        const var3 = field_4712 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_4712 + 40] === 1;

            if (var7 === 0) {
                var1 = 0;
            } else if (!var8) {
                var1 = arg0.primaryTextureInfoSlotIDs[var7];
            } else {
                var1 = arg0.secondaryTextureInfoSlotIDs[var7];
            }

            var5[var6 * var3 + 6] = var1;
        }
    }

    // 789 obf: bootstrap.dc._ir
    method_647(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown
    ): unknown;
    method_647(
        this: BillboardBatch,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown
    ): unknown {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_723, method_4286);
        (var1 as { field_885: BillboardBatch }).field_885 = this;
        const var2 = EffectManager.method_715();
        const var3 = var2!.method_643(EffectId.field_540);
        const var4 = var3.method_629();
        (var1 as { field_737: unknown }).field_737 = arg1;
        (var1 as { field_739: unknown }).field_739 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_886: unknown }).field_886 = var3;
        (var1 as { field_887: unknown }).field_887 = var4;
        (var1 as { field_259: unknown }).field_259 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_702: {
                    // 789 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_702 = arg5;
        (var1 as { field_703: unknown }).field_703 = arg6;
        (var1 as { field_699: unknown }).field_699 = arg7;
        (var1 as { field_888: unknown }).field_888 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_889: unknown }).field_889 = arg10;
        (var1 as { field_890: unknown }).field_890 = arg11;
        (var1 as { field_891: unknown }).field_891 = arg12;
        return var1;
    }

    // 789 obf: bootstrap.dc._brn
    method_870(
        arg0: {
            // 789 obf: bootstrap.gl
            gl: {
                enableVertexAttribArray: (arg0: unknown) => void;
                bindBuffer: (arg0: unknown, arg1: WebGLBuffer | null | undefined) => void;
                ARRAY_BUFFER: unknown;
                ELEMENT_ARRAY_BUFFER: unknown;
                vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
                FLOAT: unknown;
                UNSIGNED_BYTE: unknown;
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                UNSIGNED_SHORT: unknown;
            };

            // 789 obf: bootstrap._lva
            method_787: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 789 obf: bootstrap._lwq
            field_854: unknown;

            // 789 obf: bootstrap._lze
            method_865: () => void;

            // 789 obf: bootstrap._lzk
            method_866: (arg0: number) => void;
        },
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
        arg8: {
            // 789 obf: bootstrap._gen
            method_867: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 789 obf: bootstrap._geo
            method_868: (arg0: number[], arg1: Float32Array) => unknown;

            // 789 obf: bootstrap._ger
            method_869: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 789 obf: bootstrap.dc._brn
    method_870(
        arg0: {
            // 789 obf: bootstrap.gl
            gl: {
                enableVertexAttribArray: (arg0: unknown) => void;
                bindBuffer: (arg0: unknown, arg1: WebGLBuffer | null | undefined) => void;
                ARRAY_BUFFER: unknown;
                ELEMENT_ARRAY_BUFFER: unknown;
                vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
                FLOAT: unknown;
                UNSIGNED_BYTE: unknown;
                drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
                UNSIGNED_SHORT: unknown;
            };

            // 789 obf: bootstrap._lva
            method_787: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 789 obf: bootstrap._lwq
            field_854: unknown;

            // 789 obf: bootstrap._lze
            method_865: () => void;

            // 789 obf: bootstrap._lzk
            method_866: (arg0: number) => void;
        },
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
        arg8: {
            // 789 obf: bootstrap._gen
            method_867: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 789 obf: bootstrap._geo
            method_868: (arg0: number[], arg1: Float32Array) => unknown;

            // 789 obf: bootstrap._ger
            method_869: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.field_195) {
            arg3.enable(EffectType.field_620);
        }
        const var2 = ShaderManager.getShader(arg2.id, arg3);
        const var3 = var2.method_476();
        if (arg3.isEnabled(EffectType.field_598) && !var3.isEnabled(EffectType.field_598)) {
            return false;
        }
        const var4 = var3.method_446(arg3);
        arg3 = var3;
        const var5 = arg0.method_787();
        let var6 = this.field_895[String(var3)];
        ShaderManager.method_507(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_895[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.method_490(ShaderElement.field_459.id));
                var1.enableVertexAttribArray(var2.method_490(ShaderElement.field_478.id));
                var1.enableVertexAttribArray(var2.method_490(ShaderElement.field_466.id));
                var1.enableVertexAttribArray(var2.method_490(ShaderElement.field_461.id));
                var1.enableVertexAttribArray(var2.method_490(ShaderElement.field_476.id));
                if (var3.isEnabled(EffectType.field_606) || var3.isEnabled(EffectType.field_598)) {
                    var1.enableVertexAttribArray(var2.method_490(ShaderElement.field_463.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.method_490(ShaderElement.field_459.id), 4, var1.FLOAT, false, field_4712, 0);
            var1.vertexAttribPointer(var2.method_490(ShaderElement.field_466.id), 4, var1.FLOAT, false, field_4712, 16);
            var1.vertexAttribPointer(var2.method_490(ShaderElement.field_461.id), 4, var1.UNSIGNED_BYTE, true, field_4712, 32);
            var1.vertexAttribPointer(var2.method_490(ShaderElement.field_476.id), 1, var1.UNSIGNED_BYTE, false, field_4712, 36);
            if (var3.isEnabled(EffectType.field_606) || var3.isEnabled(EffectType.field_598)) {
                var1.vertexAttribPointer(var2.method_490(ShaderElement.field_463.id), 4, var1.UNSIGNED_BYTE, false, field_4712, 40);
            }
            var1.vertexAttribPointer(var2.method_490(ShaderElement.field_478.id), 4, var1.UNSIGNED_BYTE, false, field_4712, 44);
        }
        (arg4.method_887 as ((arg0: typeof var2) => void) & typeof arg4.method_887)(var2);
        var2.method_494(ShaderElement.field_342, arg5);
        (
            TextureAtlasManager.method_552 as ((
                arg0: { method_553: () => unknown; method_554: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.method_552
        )(arg6 as { method_553: () => unknown; method_554: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_606)) {
            var2.method_494(ShaderElement.field_359, arg8.method_867(this.field_876, -1, field_4709));
            var2.method_494(ShaderElement.field_360, arg8.method_868(this.field_878, field_4710));
            var2.method_494(ShaderElement.field_361, arg8.method_869(this.field_880, field_4711));
        }
        if (arg7 !== undefined) {
            var2.method_494(ShaderElement.field_427, arg7);
        } else {
            var2.method_494(ShaderElement.field_427, field_4708);
        }
        if (var3.isEnabled(EffectType.field_602)) {
            arg1.method_712(EffectId.field_543, var2);
        }
        if (var3.isEnabled(EffectType.field_620)) {
            var2.method_494(ShaderElement.field_416, Math.max(0, this.field_163 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.field_854, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_865();
                        arg0.method_866((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.field_854, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_865();
                        arg0.method_866((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.field_854, this.field_874 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.method_865();
            arg0.method_866(this.field_874 * 2);
        }
        if (var5 !== undefined) {
            var5.bindVertexArrayOES(null);
        }
        return var4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.dc.m
method_4285 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 789 obf: bootstrap.dc.a
class BillboardBatchAInstanceImpl {
    // 789 obf: bootstrap.dc.a._fyd
    field_885:
        | {
              method_870: (
                  arg0: typeof RT7Core | undefined,
                  arg1: undefined,
                  arg2: undefined,
                  arg3: unknown,
                  arg4: undefined,
                  arg5: undefined,
                  arg6: undefined,
                  arg7: undefined,
                  arg8: undefined,
                  arg9: undefined
              ) => void;
          }
        | undefined;
    // 789 obf: bootstrap.dc.a._bql
    field_886: { method_631: (arg0: undefined) => void } | undefined;
    // 789 obf: bootstrap.dc.a._fyz
    field_887: undefined;
    // 789 obf: bootstrap.dc.a._bj
    field_259: typeof RT7Core | undefined;
    // 789 obf: bootstrap.dc.a._fzb
    viewTransforms: undefined;
    // 789 obf: bootstrap.dc.a._dvi
    field_702: undefined;
    // 789 obf: bootstrap.dc.a._bqo
    field_699: undefined;
    // 789 obf: bootstrap.dc.a._bqp
    field_888: undefined;
    // 789 obf: bootstrap.dc.a._bnm
    textureAtlasesInfo: undefined;
    // 789 obf: bootstrap.dc.a._bqr
    field_889: undefined;
    // 789 obf: bootstrap.dc.a._fqn
    field_890: undefined;
    // 789 obf: bootstrap.dc.a._fzc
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

    // 789 obf: bootstrap.dc.a.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: BillboardBatchAInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_885 = undefined;
        this.field_886 = undefined;
        this.field_887 = undefined;
        this.field_259 = undefined;
        this.viewTransforms = undefined;
        this.field_702 = undefined;
        this.field_699 = undefined;
        this.field_888 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_889 = undefined;
        this.field_890 = undefined;
        this.field_891 = undefined;
    }

    // 789 obf: bootstrap.dc.a._bbn
    execute(): void {
        this.field_886!.method_631(this.field_887);
        const var1 = this.field_259!.method_871();
        const var2 = this.field_259!.method_872();
        this.field_259!.setBlendState(this.field_737);
        this.field_259!.method_873(this.field_739);
        this.field_885!.method_870(
            this.field_259,
            this.viewTransforms,
            this.field_702,
            this.field_703,
            this.field_699,
            this.field_888,
            this.textureAtlasesInfo,
            this.field_889,
            this.field_890,
            this.field_891
        );
        this.field_259!.method_873(var2);
        this.field_259!.setBlendState(var1);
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

// 789 obf: bootstrap.dc.f
const method_4286 = () => {
    return new BillboardBatchAInstanceImpl();
};
