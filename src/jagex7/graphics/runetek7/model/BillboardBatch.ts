import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';

import type { class_103 } from '../../../unidentified/class_103';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { EffectList } from '../effects/EffectList';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_98 } from '../../../unidentified/class_98';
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

// 780 obf: bootstrap.oc.a
type BillboardBatchAInstance = BillboardBatchAInstanceImpl;

// 780 obf: bootstrap.oc.m
let method_4272: (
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
// Candidate method: _ih = gatherDrawCommands

// 780 obf: bootstrap.oc.e
let field_4831: number;

// 780 obf: bootstrap.oc.g
const field_4832 = new Float32Array(3);
// 780 obf: bootstrap.oc.k
const field_4833 = new Float32Array(4);
// 780 obf: bootstrap.oc.d
const field_4834 = new Float32Array(AnimationConstants.field_478 * 12);
for (field_4831 = 0; field_4831 < 16; field_4831++) {
    field_4834[field_4831] = AnimationConstants.boneMatrixBuffer[field_4831];
}
// 780 obf: bootstrap.oc.b
const field_4835 = new Float32Array(AnimationConstants.field_479 * 4);
for (field_4831 = 0; field_4831 < 4; field_4831++) {
    field_4835[field_4831] = AnimationConstants.field_482[field_4831];
}
// 780 obf: bootstrap.oc.i
const field_4836 = new Float32Array(AnimationConstants.field_480 * AnimationConstants.field_483);
for (field_4831 = 0; field_4831 < AnimationConstants.field_483; field_4831++) {
    field_4836[field_4831] = AnimationConstants.field_484[field_4831];
}
// 780 obf: bootstrap.oc.h
let field_4837 = 0;
field_4837 += 16;
field_4837 += 4;
field_4837 += 16;
field_4837 += 4;
field_4837 += 1;
field_4837 += 3;
field_4837 += 4;
// 780 obf: bootstrap.oc
export class BillboardBatch {
    // 780 obf: bootstrap.oc._vb
    readonly field_1133: boolean;
    // 780 obf: bootstrap.oc._fuj
    field_1042!: number;
    // 780 obf: bootstrap.oc._fuk
    field_1134!:
        | {
              method_899: () => { method_199: () => number; method_891: () => number; method_892: () => number };
              getRGBA: () => number;
              method_900: () => number[];
              method_902: () => number;
              method_870: () => unknown;
              method_884: () => unknown;
              method_901: () => unknown;
          }[]
        | null;
    // 780 obf: bootstrap.oc._ful
    field_1079!: number;
    // 780 obf: bootstrap.oc._fum
    field_1080!: number[];
    // 780 obf: bootstrap.oc._fuo
    field_1128!: number;
    // 780 obf: bootstrap.oc._fuq
    field_1129!: number[];
    // 780 obf: bootstrap.oc._fus
    field_1130!: number;
    // 780 obf: bootstrap.oc._fuu
    field_1131!: number[];
    // 780 obf: bootstrap.oc._ctl
    alphaMode!: number;
    // 780 obf: bootstrap.oc._czz
    field_243!: number;
    // 780 obf: bootstrap.oc._czy
    blendMode!: number;
    // 780 obf: bootstrap.oc._fuv
    field_1122!: number;
    // 780 obf: bootstrap.oc._fuw
    field_1123!: number;
    // 780 obf: bootstrap.oc._bny
    arrayBufferData: ArrayBuffer | undefined;
    // 780 obf: bootstrap.oc._bob
    arrayBufferId: WebGLBuffer | null | undefined;
    // 780 obf: bootstrap.oc._boa
    field_1084!: number;
    // 780 obf: bootstrap.oc._fuy
    indexBufferData: ArrayBuffer | undefined;
    // 780 obf: bootstrap.oc._fwd
    indexBufferId: WebGLBuffer | null | undefined;
    // 780 obf: bootstrap.oc._fva
    field_1085!: number;
    // 780 obf: bootstrap.oc._fuh
    field_1121: { field_1132: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 780 obf: bootstrap.oc._fui
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 780 obf: bootstrap.oc._bod
    field_1120!: Record<string, unknown>;

    // 780 obf: bootstrap.oc.<init>
    constructor(
        arg0?: class_103,
        arg1?: BillboardBatch,
        arg2?: {
            // 780 obf: bootstrap._fuj
            field_1042: number;
            // 780 obf: bootstrap._ful
            field_1079: number;
            // 780 obf: bootstrap._fum
            field_1080: number[];
            // 780 obf: bootstrap._fuo
            field_1128: number;
            // 780 obf: bootstrap._fuq
            field_1129: number[];
            // 780 obf: bootstrap._fus
            field_1130: number;
            // 780 obf: bootstrap._fuu
            field_1131: number[];
            // 780 obf: bootstrap._ctl
            alphaMode: number;
            // 780 obf: bootstrap._czz
            field_243: number;
            // 780 obf: bootstrap._czy
            blendMode: number;
            // 780 obf: bootstrap._fuv
            field_1122: number;
            // 780 obf: bootstrap._fuw
            field_1123: number;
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
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_1133 = false;

        this.field_1121 = undefined;
        this.batchRanges = undefined;
        this.field_1120 = {};
        this.method_7(arg0, arg1, arg2, arg3, arg4);
    }

    // 780 obf: bootstrap.oc._bi
    method_7(
        arg0?: class_103,
        arg1?: BillboardBatch,
        arg2?: {
            // 780 obf: bootstrap._fuj
            field_1042: number;
            // 780 obf: bootstrap._ful
            field_1079: number;
            // 780 obf: bootstrap._fum
            field_1080: number[];
            // 780 obf: bootstrap._fuo
            field_1128: number;
            // 780 obf: bootstrap._fuq
            field_1129: number[];
            // 780 obf: bootstrap._fus
            field_1130: number;
            // 780 obf: bootstrap._fuu
            field_1131: number[];
            // 780 obf: bootstrap._ctl
            alphaMode: number;
            // 780 obf: bootstrap._czz
            field_243: number;
            // 780 obf: bootstrap._czy
            blendMode: number;
            // 780 obf: bootstrap._fuv
            field_1122: number;
            // 780 obf: bootstrap._fuw
            field_1123: number;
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
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_1042 = 0;
            this.field_1134 = new Array<{
                method_899: () => { method_199: () => number; method_891: () => number; method_892: () => number };
                getRGBA: () => number;
                method_900: () => number[];
                method_902: () => number;
                method_870: () => unknown;
                method_884: () => unknown;
                method_901: () => unknown;
            }>(0);
            this.field_1079 = 1;
            this.field_1080 = [];
            this.field_1128 = 1;
            this.field_1129 = [];
            this.field_1130 = 1;
            this.field_1131 = [];
            this.alphaMode = arg0.method_114();
            this.field_243 = arg0.method_115();
            this.blendMode = arg0.method_113();
            this.field_1122 = arg0.method_116();
            this.field_1123 = arg0.method_117();
        } else if (arg2 !== undefined) {
            this.field_1042 = arg2.field_1042;
            this.field_1079 = arg2.field_1079;
            this.field_1080 = arg2.field_1080;
            this.field_1128 = arg2.field_1128;
            this.field_1129 = arg2.field_1129;
            this.field_1130 = arg2.field_1130;
            this.field_1131 = arg2.field_1131;
            this.alphaMode = arg2.alphaMode;
            this.field_243 = arg2.field_243;
            this.blendMode = arg2.blendMode;
            this.field_1122 = arg2.field_1122;
            this.field_1123 = arg2.field_1123;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_1084 = arg2.field_1084;
            this.indexBufferData = arg2.indexBufferData;
            this.field_1085 = arg2.field_1085;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_1042 = arg4.method_69();
            this.field_1079 = arg4.method_69();
            this.field_1080 = [];
            for (let var1 = 0; var1 < this.field_1079 - 1; var1++) {
                this.field_1080[arg4.method_69()] = arg4.method_69();
            }
            this.field_1128 = arg4.method_69();
            this.field_1129 = [];
            for (let var2 = 0; var2 < this.field_1128 - 1; var2++) {
                this.field_1129[arg4.method_69()] = arg4.method_69();
            }
            this.field_1130 = arg4.method_69();
            this.field_1131 = [];
            for (let var3 = 0; var3 < this.field_1130 - 1; var3++) {
                this.field_1131[arg4.method_69()] = arg4.method_69();
            }
            this.alphaMode = arg4.g1();
            this.field_243 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_1122 = arg4.g1();
            this.field_1123 = arg4.g1();
            const var4 = arg4.method_69();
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
            arg4.method_318(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_318(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_1042 = 0;
            this.field_1134 = new Array<{
                method_899: () => { method_199: () => number; method_891: () => number; method_892: () => number };
                getRGBA: () => number;
                method_900: () => number[];
                method_902: () => number;
                method_870: () => unknown;
                method_884: () => unknown;
                method_901: () => unknown;
            }>(0);
            this.field_1079 = 1;
            this.field_1080 = [];
            this.field_1128 = 1;
            this.field_1129 = [];
            this.field_1130 = 1;
            this.field_1131 = [];
            this.alphaMode = arg1.method_114();
            this.field_243 = arg1.method_115();
            this.blendMode = arg1.method_113();
            this.field_1122 = arg1.method_1042();
            this.field_1123 = arg1.method_1043();
            this.field_1121 = new Array(0);
            this.method_995(arg1, arg3);
        } else {
            throw new Error('807 ');
        }
    }

    // 780 obf: bootstrap.oc._fvf
    method_885(): number {
        return this.field_1042;
    }

    // 780 obf: bootstrap.oc._ddt
    method_114(): number {
        return this.alphaMode;
    }

    // 780 obf: bootstrap.oc._ddv
    method_115(): number {
        return this.field_243;
    }

    // 780 obf: bootstrap.oc._ddr
    method_113(): number {
        return this.blendMode;
    }

    // 780 obf: bootstrap.oc._fvh
    method_1042(): number {
        return this.field_1122;
    }

    // 780 obf: bootstrap.oc._fvi
    method_1043(): number {
        return this.field_1123;
    }

    // 780 obf: bootstrap.oc._fvk
    method_993(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 780 obf: bootstrap.oc._fvl
    method_994(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 780 obf: bootstrap.oc._fvn
    method_995(arg0: BillboardBatch, arg1?: number): void {
        this.field_1042 += arg0.method_885();
        if (this.field_1121 === undefined) {
            this.field_1121 = new Array(0);
        }
        this.field_1121.push({
            field_1132: arg0,
            batchGroupId: arg1
        });
    }

    // 780 obf: bootstrap.oc._bcy
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_1042: number;
        field_1079: number;
        field_1080: number[];
        field_1128: number;
        field_1129: number[];
        field_1130: number;
        field_1131: number[];
        alphaMode: number;
        field_243: number;
        blendMode: number;
        field_1122: number;
        field_1123: number;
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
            field_1042: this.field_1042,
            field_1079: this.field_1079,
            field_1080: this.field_1080,
            field_1128: this.field_1128,
            field_1129: this.field_1129,
            field_1130: this.field_1130,
            field_1131: this.field_1131,
            alphaMode: this.alphaMode,
            field_243: this.field_243,
            blendMode: this.blendMode,
            field_1122: this.field_1122,
            field_1123: this.field_1123,
            arrayBufferData: var1,
            field_1084: this.field_1084,
            indexBufferData: var2,
            field_1085: this.field_1085,
            batchRanges: this.batchRanges
        };
    }

    // 780 obf: bootstrap.oc._fvq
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
        arg0.method_288(this.field_1042);
        arg0.method_288(this.field_1079);
        for (let var1 = 0; var1 < this.field_1080.length; var1++) {
            if (this.field_1080[var1] !== undefined) {
                arg0.method_288(var1);
                arg0.method_288(this.field_1080[var1]);
            }
        }
        arg0.method_288(this.field_1128);
        for (let var2 = 0; var2 < this.field_1129.length; var2++) {
            if (this.field_1129[var2] !== undefined) {
                arg0.method_288(var2);
                arg0.method_288(this.field_1129[var2]);
            }
        }
        arg0.method_288(this.field_1130);
        for (let var3 = 0; var3 < this.field_1131.length; var3++) {
            if (this.field_1131[var3] !== undefined) {
                arg0.method_288(var3);
                arg0.method_288(this.field_1131[var3]);
            }
        }
        arg0.method_286(this.alphaMode);
        arg0.method_286(this.field_243);
        arg0.method_286(this.blendMode);
        arg0.method_286(this.field_1122);
        arg0.method_286(this.field_1123);
        if (this.batchRanges !== undefined) {
            arg0.method_288(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.method_290(this.batchRanges[var4].batchGroupId);
                arg0.method_290(this.batchRanges[var4].firstVertex);
                arg0.method_290(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.method_288(0);
        }
        arg0.method_290(this.arrayBufferData!.byteLength);
        arg0.method_299(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_290(this.indexBufferData!.byteLength);
        arg0.method_299(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 780 obf: bootstrap.oc._fvs
    method_996(): boolean {
        if (this.field_1079 > 1 || this.field_1128 > 1 || this.field_1130 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: bootstrap.oc._fvu
    method_997(): number {
        return this.field_1084 + this.field_1085;
    }

    // 780 obf: bootstrap.oc._fvw
    method_998(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.method_114()) {
            return false;
        }
        if (this.blendMode !== arg0.method_113()) {
            return false;
        }
        if (this.field_1122 !== arg0.method_1042()) {
            return false;
        }
        if (this.field_1123 !== arg0.method_1043()) {
            return false;
        }
        if ((this.field_1042 + arg0.method_885()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_924 && this.field_243 !== arg0.method_115()) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.oc._fvx
    method_999(): void {
        this.field_1121!.sort(method_4272);
        this.field_1134 = new Array<{
            method_899: () => { method_199: () => number; method_891: () => number; method_892: () => number };
            getRGBA: () => number;
            method_900: () => number[];
            method_902: () => number;
            method_870: () => unknown;
            method_884: () => unknown;
            method_901: () => unknown;
        }>(this.field_1042);
        this.arrayBufferData = new ArrayBuffer(this.field_1042 * 4 * field_4837);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_1042 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_1121!.length; var7++) {
            const var8 = this.field_1121![var7].field_1132;
            const var9 = this.field_1121![var7].batchGroupId;
            const buffer = var8.method_994();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4837;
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
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_1079 = 1;
        this.field_1080 = [];
        this.field_1128 = 1;
        this.field_1129 = [];
        this.field_1130 = 1;
        this.field_1131 = [];
        this.field_1121 = undefined;
    }

    // 780 obf: bootstrap.oc._fwa
    method_1044(
        arg0: {
            // 780 obf: bootstrap._bcg
            method_899: () => { method_199: () => number; method_891: () => number; method_892: () => number };

            // 780 obf: bootstrap._bcn
            getRGBA: () => number;

            // 780 obf: bootstrap._bci
            method_900: () => number[];

            // 780 obf: bootstrap._bcm
            method_902: () => number;

            // 780 obf: bootstrap._bcj
            method_870: () => unknown;

            // 780 obf: bootstrap._bck
            method_884: () => unknown;

            // 780 obf: bootstrap._bcl
            method_901: () => unknown;
        },
        arg1?: class_103,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_113()) {
                return false;
            }
            if (this.alphaMode !== arg1.method_114()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_924 && this.field_243 !== arg1.method_115()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_1080[arg2] === undefined && this.field_1079 + 1 > AnimationConstants.field_478) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1129[arg3] === undefined && this.field_1128 + 1 > AnimationConstants.field_479) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_1131[arg4] === undefined && this.field_1130 + 1 > AnimationConstants.field_480) {
                return false;
            }
        }
        this.field_1134!.push(arg0);
        this.field_1042++;
        if (arg2 !== undefined) {
            if (this.field_1080[arg2] === undefined) {
                this.field_1080[arg2] = this.field_1079++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1129[arg3] === undefined) {
                this.field_1129[arg3] = this.field_1128++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_1131[arg4] === undefined) {
                this.field_1131[arg4] = this.field_1130++;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.oc._fwb
    method_1003(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_1134!.length * 4 * field_4837);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_1134!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_1122 === class_98.field_321 || this.field_1122 === class_98.field_996 ? 1 : 0;
        const var7 = this.field_1122 === class_98.field_322 ? 1 : 0;
        const var8 = this.field_1123 === class_98.field_321 || this.field_1123 === class_98.field_996 ? 1 : 0;
        const var9 = this.field_1123 === class_98.field_322 ? 1 : 0;
        for (let var10 = 0; var10 < this.field_1134!.length; var10++) {
            const var11 = this.field_1134![var10];
            const var12 = var11.method_899();
            const var13 = var11.getRGBA();
            const var14 = var12.method_199();
            const var15 = MaterialManager.method_801(var14);
            const var16 = var15.method_71();
            let var17 = 0;
            let var18 = -1;
            let var19 = -1;
            if (arg0 !== undefined && var16 !== -1) {
                if (var15.method_822() && TextureManager.method_608()) {
                    var1 = arg0.method_970() as TextureAtlas;
                    var17 = 1;
                } else {
                    var1 = arg0.method_969() as TextureAtlas;
                }
                var18 = var1.method_754(var16);
                var19 = var1.method_755(var16);
            }
            const var20 = var12.method_891();
            const var21 = var12.method_892();
            const var22 = var11.method_900();
            for (let var23 = 0; var23 < 4; var23++) {
                let var24 = (var10 * 4 + var23) * field_4837;
                let var25 = var24 / 4;
                var2[var25++] = var22[0];
                var2[var25++] = var22[1];
                var2[var25++] = var22[2];
                var2[var25++] = var11.method_902();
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
                if (var11.method_870() !== undefined) {
                    var3[var24++] = this.field_1080[var11.method_870() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_884() !== undefined) {
                    var3[var24++] = this.field_1129[var11.method_884() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_901() !== undefined) {
                    var3[var24++] = this.field_1131[var11.method_901() as number] * 2;
                } else {
                    var3[var24++] = 0;
                }
                if (var23 === 0) {
                    var3[var24++] = 160;
                    var3[var24++] = 0;
                    var3[var24++] = 0;
                } else if (var23 === 1) {
                    var3[var24++] = 224;
                    var3[var24++] = 1;
                    var3[var24++] = 0;
                } else if (var23 === 2) {
                    var3[var24++] = 32;
                    var3[var24++] = 1;
                    var3[var24++] = 1;
                } else if (var23 === 3) {
                    var3[var24++] = 96;
                    var3[var24++] = 0;
                    var3[var24++] = 1;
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
            vec3.set(var22, field_4832);
            field_4832[0] -= var26;
            field_4832[1] -= var26;
            field_4832[2] -= var26;
            if (field_4832[0] < arg1[0]) {
                arg1[0] = field_4832[0];
            }
            if (field_4832[1] < arg1[1]) {
                arg1[1] = field_4832[1];
            }
            if (field_4832[2] < arg1[2]) {
                arg1[2] = field_4832[2];
            }
            var26 *= 2;
            field_4832[0] += var26;
            field_4832[1] += var26;
            field_4832[2] += var26;
            if (field_4832[0] > arg2[0]) {
                arg2[0] = field_4832[0];
            }
            if (field_4832[1] > arg2[1]) {
                arg2[1] = field_4832[1];
            }
            if (field_4832[2] > arg2[2]) {
                arg2[2] = field_4832[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_1134 = null;
    }

    // 780 obf: bootstrap.oc._bqa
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

    // 780 obf: bootstrap.oc._iq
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

    // 780 obf: bootstrap.oc.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_1042 * 4;
        const var2 = field_4837 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4832[0] = var3[var4 * var2 + 0];
            field_4832[1] = var3[var4 * var2 + 1];
            field_4832[2] = var3[var4 * var2 + 2];
            mat4.method_38(arg0, field_4832);
            var3[var4 * var2 + 0] = field_4832[0];
            var3[var4 * var2 + 1] = field_4832[1];
            var3[var4 * var2 + 2] = field_4832[2];
        }
    }

    // 780 obf: bootstrap.oc.translate
    translate(arg0: number[]): void {
        const var1 = this.field_1042 * 4;
        const var2 = field_4837 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 780 obf: bootstrap.oc.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_1042 * 4;
        const var2 = field_4837 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4832[0] = var3[var4 * var2 + 0];
            field_4832[1] = var3[var4 * var2 + 1];
            field_4832[2] = var3[var4 * var2 + 2];
            quat4.method_38(arg0, field_4832);
            var3[var4 * var2 + 0] = field_4832[0];
            var3[var4 * var2 + 1] = field_4832[1];
            var3[var4 * var2 + 2] = field_4832[2];
        }
    }

    // 780 obf: bootstrap.oc._fwf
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
        const var1 = this.field_1042 * 4;
        const var2 = field_4837 / 4;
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

    // 780 obf: bootstrap.oc._fwg
    method_1006(arg0: {
        // 780 obf: bootstrap._pkm
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 780 obf: bootstrap._pko
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_1042 * 4;
        const var3 = field_4837 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_4837 + 40] === 1;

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

    // 780 obf: bootstrap.oc._ih
    method_707(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap.id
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
    method_707(
        this: BillboardBatch,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_825, method_4273);
        (var1 as { field_1132: BillboardBatch }).field_1132 = this;
        const var2 = EffectManager.method_889();
        const var3 = var2!.method_703(EffectId.field_384);
        const var4 = var3.method_648();
        (var1 as { field_909: unknown }).field_909 = arg1;
        (var1 as { field_911: unknown }).field_911 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_1105: unknown }).field_1105 = var3;
        (var1 as { field_1106: unknown }).field_1106 = var4;
        (var1 as { field_266: unknown }).field_266 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_792: {
                    // 780 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_792 = arg5;
        (var1 as { field_793: unknown }).field_793 = arg6;
        (var1 as { field_280: unknown }).field_280 = arg7;
        (var1 as { field_1109: unknown }).field_1109 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_1111: unknown }).field_1111 = arg10;
        (var1 as { field_1113: unknown }).field_1113 = arg11;
        (var1 as { field_1114: unknown }).field_1114 = arg12;
        return var1;
    }

    // 780 obf: bootstrap.oc._brk
    method_768(
        arg0: {
            // 780 obf: bootstrap.gl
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

            // 780 obf: bootstrap._lqq
            method_934: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 780 obf: bootstrap._lsg
            field_1068: unknown;

            // 780 obf: bootstrap._luy
            method_986: () => void;

            // 780 obf: bootstrap._lvf
            method_987: (arg0: number) => void;
        },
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
        arg8: {
            // 780 obf: bootstrap._gbn
            method_269: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 780 obf: bootstrap._gbo
            method_270: (arg0: number[], arg1: Float32Array) => unknown;

            // 780 obf: bootstrap._gbr
            method_271: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 780 obf: bootstrap.oc._brk
    method_768(
        arg0: {
            // 780 obf: bootstrap.gl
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

            // 780 obf: bootstrap._lqq
            method_934: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 780 obf: bootstrap._lsg
            field_1068: unknown;

            // 780 obf: bootstrap._luy
            method_986: () => void;

            // 780 obf: bootstrap._lvf
            method_987: (arg0: number) => void;
        },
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
        arg8: {
            // 780 obf: bootstrap._gbn
            method_269: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 780 obf: bootstrap._gbo
            method_270: (arg0: number[], arg1: Float32Array) => unknown;

            // 780 obf: bootstrap._gbr
            method_271: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.field_924) {
            arg3.enable(EffectType.field_316);
        }
        const var2 = ShaderManager.method_555(arg2.id, arg3);
        const var3 = var2.method_137();
        if (arg3.isEnabled(EffectType.field_289) && !var3.isEnabled(EffectType.field_289)) {
            return false;
        }
        const var4 = var3.method_254(arg3);
        arg3 = var3;
        const var5 = arg0.method_934();
        let var6 = this.field_1120[String(var3)];
        ShaderManager.method_564(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_1120[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.method_151(ShaderElement.field_182.id));
                var1.enableVertexAttribArray(var2.method_151(ShaderElement.field_201.id));
                var1.enableVertexAttribArray(var2.method_151(ShaderElement.field_189.id));
                var1.enableVertexAttribArray(var2.method_151(ShaderElement.field_184.id));
                var1.enableVertexAttribArray(var2.method_151(ShaderElement.field_199.id));
                if (var3.isEnabled(EffectType.field_300) || var3.isEnabled(EffectType.field_289)) {
                    var1.enableVertexAttribArray(var2.method_151(ShaderElement.field_186.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.method_151(ShaderElement.field_182.id), 4, var1.FLOAT, false, field_4837, 0);
            var1.vertexAttribPointer(var2.method_151(ShaderElement.field_189.id), 4, var1.FLOAT, false, field_4837, 16);
            var1.vertexAttribPointer(var2.method_151(ShaderElement.field_184.id), 4, var1.UNSIGNED_BYTE, true, field_4837, 32);
            var1.vertexAttribPointer(var2.method_151(ShaderElement.field_199.id), 1, var1.UNSIGNED_BYTE, false, field_4837, 36);
            if (var3.isEnabled(EffectType.field_300) || var3.isEnabled(EffectType.field_289)) {
                var1.vertexAttribPointer(var2.method_151(ShaderElement.field_186.id), 4, var1.UNSIGNED_BYTE, false, field_4837, 40);
            }
            var1.vertexAttribPointer(var2.method_151(ShaderElement.field_201.id), 4, var1.UNSIGNED_BYTE, false, field_4837, 44);
        }
        (arg4.method_988 as ((arg0: typeof var2) => void) & typeof arg4.method_988)(var2);
        var2.method_155(ShaderElement.field_65, arg5);
        (
            TextureAtlasManager.method_968 as ((
                arg0: { method_969: () => unknown; method_970: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.method_968
        )(arg6 as { method_969: () => unknown; method_970: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_300)) {
            var2.method_155(ShaderElement.field_82, arg8.method_269(this.field_1080, -1, field_4834));
            var2.method_155(ShaderElement.field_83, arg8.method_270(this.field_1129, field_4835));
            var2.method_155(ShaderElement.field_84, arg8.method_271(this.field_1131, field_4836));
        }
        if (arg7 !== undefined) {
            var2.method_155(ShaderElement.field_150, arg7);
        } else {
            var2.method_155(ShaderElement.field_150, field_4833);
        }
        if (var3.isEnabled(EffectType.field_295)) {
            arg1.method_736(EffectId.field_386, var2);
        }
        if (var3.isEnabled(EffectType.field_316)) {
            var2.method_155(ShaderElement.field_139, Math.max(0, this.field_243 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.field_1068, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_986();
                        arg0.method_987((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.field_1068, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_986();
                        arg0.method_987((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.field_1068, this.field_1042 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.method_986();
            arg0.method_987(this.field_1042 * 2);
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

// 780 obf: bootstrap.oc.m
method_4272 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 780 obf: bootstrap.oc.a
class BillboardBatchAInstanceImpl {
    // 780 obf: bootstrap.oc.a._fvo
    field_1132:
        | {
              method_768: (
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
    // 780 obf: bootstrap.oc.a._bqf
    field_1105: { method_650: (arg0: undefined) => void } | undefined;
    // 780 obf: bootstrap.oc.a._fwh
    field_1106: undefined;
    // 780 obf: bootstrap.oc.a._bk
    field_266: typeof RT7Core | undefined;
    // 780 obf: bootstrap.oc.a._fwj
    viewTransforms: undefined;
    // 780 obf: bootstrap.oc.a._duv
    field_792: undefined;
    // 780 obf: bootstrap.oc.a._bqh
    field_280: undefined;
    // 780 obf: bootstrap.oc.a._bqj
    field_1109: undefined;
    // 780 obf: bootstrap.oc.a._bnw
    textureAtlasesInfo: undefined;
    // 780 obf: bootstrap.oc.a._bqm
    field_1111: undefined;
    // 780 obf: bootstrap.oc.a._foc
    field_1113: undefined;
    // 780 obf: bootstrap.oc.a._fwk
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

    // 780 obf: bootstrap.oc.a.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: BillboardBatchAInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1132 = undefined;
        this.field_1105 = undefined;
        this.field_1106 = undefined;
        this.field_266 = undefined;
        this.viewTransforms = undefined;
        this.field_792 = undefined;
        this.field_280 = undefined;
        this.field_1109 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_1111 = undefined;
        this.field_1113 = undefined;
        this.field_1114 = undefined;
    }

    // 780 obf: bootstrap.oc.a._bce
    execute(): void {
        this.field_1105!.method_650(this.field_1106);
        const var1 = this.field_266!.method_1039();
        const var2 = this.field_266!.method_1040();
        this.field_266!.setBlendState(this.field_909);
        this.field_266!.method_1041(this.field_911);
        this.field_1132!.method_768(
            this.field_266,
            this.viewTransforms,
            this.field_792,
            this.field_793,
            this.field_280,
            this.field_1109,
            this.textureAtlasesInfo,
            this.field_1111,
            this.field_1113,
            this.field_1114
        );
        this.field_266!.method_1041(var2);
        this.field_266!.setBlendState(var1);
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

// 780 obf: bootstrap.oc.f
const method_4273 = () => {
    return new BillboardBatchAInstanceImpl();
};
