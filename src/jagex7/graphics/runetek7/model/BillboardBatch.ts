import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';

import type { class_55 } from '../../../unidentified/class_55';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { EffectList } from '../effects/EffectList';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_130 } from '../../../unidentified/class_130';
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

// 831 obf: bootstrap.fw.a
type BillboardBatchAInstance = BillboardBatchAInstanceImpl;

// 831 obf: bootstrap.fw.n
let method_4388: (
    arg0: {
        // 831 obf: bootstrap._gbl
        batchGroupId: number | undefined;
    },
    arg1: {
        // 831 obf: bootstrap._gbl
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _gbx = serializeToPacket
// Candidate method: _it = gatherDrawCommands

// 831 obf: bootstrap.fw.g
let field_4896: number;

// 831 obf: bootstrap.fw.i
const field_4897 = new Float32Array(3);
// 831 obf: bootstrap.fw.m
const field_4898 = new Float32Array(4);
// 831 obf: bootstrap.fw.d
const field_4899 = new Float32Array(AnimationConstants.field_946 * 12);
for (field_4896 = 0; field_4896 < 16; field_4896++) {
    field_4899[field_4896] = AnimationConstants.boneMatrixBuffer[field_4896];
}
// 831 obf: bootstrap.fw.b
const field_4900 = new Float32Array(AnimationConstants.field_947 * 4);
for (field_4896 = 0; field_4896 < 4; field_4896++) {
    field_4900[field_4896] = AnimationConstants.field_950[field_4896];
}
// 831 obf: bootstrap.fw.k
const field_4901 = new Float32Array(AnimationConstants.field_948 * AnimationConstants.field_951);
for (field_4896 = 0; field_4896 < AnimationConstants.field_951; field_4896++) {
    field_4901[field_4896] = AnimationConstants.field_952[field_4896];
}
// 831 obf: bootstrap.fw.e
let field_4902 = 0;
field_4902 += 16;
field_4902 += 4;
field_4902 += 16;
field_4902 += 4;
field_4902 += 1;
field_4902 += 3;
field_4902 += 4;
// 831 obf: bootstrap.fw
export class BillboardBatch {
    // 831 obf: bootstrap.fw._vp
    readonly field_1356: boolean;
    // 831 obf: bootstrap.fw._gax
    field_1168!: number;
    // 831 obf: bootstrap.fw._gay
    field_1357!:
        | {
              method_675: () => { method_659: () => number; method_660: () => number; method_661: () => number };
              getRGBA: () => number;
              method_837: () => number[];
              method_838: () => number;
              method_315: () => number | undefined;
              method_329: () => unknown;
              method_839: () => unknown;
          }[]
        | null;
    // 831 obf: bootstrap.fw._gaz
    field_1338!: number;
    // 831 obf: bootstrap.fw._gba
    field_1339!: number[];
    // 831 obf: bootstrap.fw._gbb
    field_1340!: number;
    // 831 obf: bootstrap.fw._gbc
    field_1341!: number[];
    // 831 obf: bootstrap.fw._gbd
    field_1342!: number;
    // 831 obf: bootstrap.fw._gbf
    field_1343!: number[];
    // 831 obf: bootstrap.fw._cvj
    alphaMode!: number;
    // 831 obf: bootstrap.fw._dcb
    field_1212!: number;
    // 831 obf: bootstrap.fw._dbz
    blendMode!: number;
    // 831 obf: bootstrap.fw._gbg
    field_1344!: number;
    // 831 obf: bootstrap.fw._gbh
    field_1345!: number;
    // 831 obf: bootstrap.fw._bou
    arrayBufferData: ArrayBuffer | undefined;
    // 831 obf: bootstrap.fw._box
    arrayBufferId: WebGLBuffer | null | undefined;
    // 831 obf: bootstrap.fw._bov
    field_1346!: number;
    // 831 obf: bootstrap.fw._gbi
    indexBufferData: ArrayBuffer | undefined;
    // 831 obf: bootstrap.fw._gch
    indexBufferId: WebGLBuffer | null | undefined;
    // 831 obf: bootstrap.fw._gbk
    field_1347!: number;
    // 831 obf: bootstrap.fw._gav
    field_1358: { field_1349: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 831 obf: bootstrap.fw._gaw
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 831 obf: bootstrap.fw._boy
    field_1359!: Record<string, unknown>;

    // 831 obf: bootstrap.fw.<init>
    constructor(
        arg0?: class_55,
        arg1?: BillboardBatch,
        arg2?: {
            // 831 obf: bootstrap._gax
            field_1168: number;
            // 831 obf: bootstrap._gaz
            field_1338: number;
            // 831 obf: bootstrap._gba
            field_1339: number[];
            // 831 obf: bootstrap._gbb
            field_1340: number;
            // 831 obf: bootstrap._gbc
            field_1341: number[];
            // 831 obf: bootstrap._gbd
            field_1342: number;
            // 831 obf: bootstrap._gbf
            field_1343: number[];
            // 831 obf: bootstrap._cvj
            alphaMode: number;
            // 831 obf: bootstrap._dcb
            field_1212: number;
            // 831 obf: bootstrap._dbz
            blendMode: number;
            // 831 obf: bootstrap._gbg
            field_1344: number;
            // 831 obf: bootstrap._gbh
            field_1345: number;
            // 831 obf: bootstrap._bou
            arrayBufferData: ArrayBuffer;
            // 831 obf: bootstrap._bov
            field_1346: number;
            // 831 obf: bootstrap._gbi
            indexBufferData: ArrayBuffer;
            // 831 obf: bootstrap._gbk
            field_1347: number;
            // 831 obf: bootstrap._gaw
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_1356 = false;

        this.field_1358 = undefined;
        this.batchRanges = undefined;
        this.field_1359 = {};
        this.method_21(arg0, arg1, arg2, arg3, arg4);
    }

    // 831 obf: bootstrap.fw._bg
    method_21(
        arg0?: class_55,
        arg1?: BillboardBatch,
        arg2?: {
            // 831 obf: bootstrap._gax
            field_1168: number;
            // 831 obf: bootstrap._gaz
            field_1338: number;
            // 831 obf: bootstrap._gba
            field_1339: number[];
            // 831 obf: bootstrap._gbb
            field_1340: number;
            // 831 obf: bootstrap._gbc
            field_1341: number[];
            // 831 obf: bootstrap._gbd
            field_1342: number;
            // 831 obf: bootstrap._gbf
            field_1343: number[];
            // 831 obf: bootstrap._cvj
            alphaMode: number;
            // 831 obf: bootstrap._dcb
            field_1212: number;
            // 831 obf: bootstrap._dbz
            blendMode: number;
            // 831 obf: bootstrap._gbg
            field_1344: number;
            // 831 obf: bootstrap._gbh
            field_1345: number;
            // 831 obf: bootstrap._bou
            arrayBufferData: ArrayBuffer;
            // 831 obf: bootstrap._bov
            field_1346: number;
            // 831 obf: bootstrap._gbi
            indexBufferData: ArrayBuffer;
            // 831 obf: bootstrap._gbk
            field_1347: number;
            // 831 obf: bootstrap._gaw
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_1168 = 0;
            this.field_1357 = new Array<{
                method_675: () => { method_659: () => number; method_660: () => number; method_661: () => number };
                getRGBA: () => number;
                method_837: () => number[];
                method_838: () => number;
                method_315: () => number | undefined;
                method_329: () => unknown;
                method_839: () => unknown;
            }>(0);
            this.field_1338 = 1;
            this.field_1339 = [];
            this.field_1340 = 1;
            this.field_1341 = [];
            this.field_1342 = 1;
            this.field_1343 = [];
            this.alphaMode = arg0.method_717();
            this.field_1212 = arg0.method_718();
            this.blendMode = arg0.method_662();
            this.field_1344 = arg0.method_719();
            this.field_1345 = arg0.method_720();
        } else if (arg2 !== undefined) {
            this.field_1168 = arg2.field_1168;
            this.field_1338 = arg2.field_1338;
            this.field_1339 = arg2.field_1339;
            this.field_1340 = arg2.field_1340;
            this.field_1341 = arg2.field_1341;
            this.field_1342 = arg2.field_1342;
            this.field_1343 = arg2.field_1343;
            this.alphaMode = arg2.alphaMode;
            this.field_1212 = arg2.field_1212;
            this.blendMode = arg2.blendMode;
            this.field_1344 = arg2.field_1344;
            this.field_1345 = arg2.field_1345;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_1346 = arg2.field_1346;
            this.indexBufferData = arg2.indexBufferData;
            this.field_1347 = arg2.field_1347;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_1168 = arg4.method_226();
            this.field_1338 = arg4.method_226();
            this.field_1339 = [];
            for (let var1 = 0; var1 < this.field_1338 - 1; var1++) {
                this.field_1339[arg4.method_226()] = arg4.method_226();
            }
            this.field_1340 = arg4.method_226();
            this.field_1341 = [];
            for (let var2 = 0; var2 < this.field_1340 - 1; var2++) {
                this.field_1341[arg4.method_226()] = arg4.method_226();
            }
            this.field_1342 = arg4.method_226();
            this.field_1343 = [];
            for (let var3 = 0; var3 < this.field_1342 - 1; var3++) {
                this.field_1343[arg4.method_226()] = arg4.method_226();
            }
            this.alphaMode = arg4.g1();
            this.field_1212 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_1344 = arg4.g1();
            this.field_1345 = arg4.g1();
            const var4 = arg4.method_226();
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
            arg4.method_244(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_244(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_1168 = 0;
            this.field_1357 = new Array<{
                method_675: () => { method_659: () => number; method_660: () => number; method_661: () => number };
                getRGBA: () => number;
                method_837: () => number[];
                method_838: () => number;
                method_315: () => number | undefined;
                method_329: () => unknown;
                method_839: () => unknown;
            }>(0);
            this.field_1338 = 1;
            this.field_1339 = [];
            this.field_1340 = 1;
            this.field_1341 = [];
            this.field_1342 = 1;
            this.field_1343 = [];
            this.alphaMode = arg1.method_717();
            this.field_1212 = arg1.method_718();
            this.blendMode = arg1.method_662();
            this.field_1344 = arg1.method_848();
            this.field_1345 = arg1.method_849();
            this.field_1358 = new Array(0);
            this.method_852(arg1, arg3);
        } else {
            throw new Error('189 ');
        }
    }

    // 831 obf: bootstrap.fw._gbo
    method_330(): number {
        return this.field_1168;
    }

    // 831 obf: bootstrap.fw._dga
    method_717(): number {
        return this.alphaMode;
    }

    // 831 obf: bootstrap.fw._dgc
    method_718(): number {
        return this.field_1212;
    }

    // 831 obf: bootstrap.fw._dfz
    method_662(): number {
        return this.blendMode;
    }

    // 831 obf: bootstrap.fw._gbp
    method_848(): number {
        return this.field_1344;
    }

    // 831 obf: bootstrap.fw._gbq
    method_849(): number {
        return this.field_1345;
    }

    // 831 obf: bootstrap.fw._gbr
    method_850(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 831 obf: bootstrap.fw._gbt
    method_851(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 831 obf: bootstrap.fw._gbu
    method_852(arg0: BillboardBatch, arg1?: number): void {
        this.field_1168 += arg0.method_330();
        if (this.field_1358 === undefined) {
            this.field_1358 = new Array(0);
        }
        this.field_1358.push({
            field_1349: arg0,
            batchGroupId: arg1
        });
    }

    // 831 obf: bootstrap.fw._bdo
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_1168: number;
        field_1338: number;
        field_1339: number[];
        field_1340: number;
        field_1341: number[];
        field_1342: number;
        field_1343: number[];
        alphaMode: number;
        field_1212: number;
        blendMode: number;
        field_1344: number;
        field_1345: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_1346: number;
        indexBufferData: ArrayBuffer | undefined;
        field_1347: number;
        batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_1168: this.field_1168,
            field_1338: this.field_1338,
            field_1339: this.field_1339,
            field_1340: this.field_1340,
            field_1341: this.field_1341,
            field_1342: this.field_1342,
            field_1343: this.field_1343,
            alphaMode: this.alphaMode,
            field_1212: this.field_1212,
            blendMode: this.blendMode,
            field_1344: this.field_1344,
            field_1345: this.field_1345,
            arrayBufferData: var1,
            field_1346: this.field_1346,
            indexBufferData: var2,
            field_1347: this.field_1347,
            batchRanges: this.batchRanges
        };
    }

    // 831 obf: bootstrap.fw._gbx
    method_780(arg0: {
        // 831 obf: bootstrap._gjz
        method_212: (arg0: number) => void;

        // 831 obf: bootstrap._gjx
        method_210: (arg0: number) => void;

        // 831 obf: bootstrap._jfw
        method_214: (arg0: number) => void;

        // 831 obf: bootstrap._jgj
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_212(this.field_1168);
        arg0.method_212(this.field_1338);
        for (let var1 = 0; var1 < this.field_1339.length; var1++) {
            if (this.field_1339[var1] !== undefined) {
                arg0.method_212(var1);
                arg0.method_212(this.field_1339[var1]);
            }
        }
        arg0.method_212(this.field_1340);
        for (let var2 = 0; var2 < this.field_1341.length; var2++) {
            if (this.field_1341[var2] !== undefined) {
                arg0.method_212(var2);
                arg0.method_212(this.field_1341[var2]);
            }
        }
        arg0.method_212(this.field_1342);
        for (let var3 = 0; var3 < this.field_1343.length; var3++) {
            if (this.field_1343[var3] !== undefined) {
                arg0.method_212(var3);
                arg0.method_212(this.field_1343[var3]);
            }
        }
        arg0.method_210(this.alphaMode);
        arg0.method_210(this.field_1212);
        arg0.method_210(this.blendMode);
        arg0.method_210(this.field_1344);
        arg0.method_210(this.field_1345);
        if (this.batchRanges !== undefined) {
            arg0.method_212(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.method_214(this.batchRanges[var4].batchGroupId);
                arg0.method_214(this.batchRanges[var4].firstVertex);
                arg0.method_214(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.method_212(0);
        }
        arg0.method_214(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_214(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 831 obf: bootstrap.fw._gbz
    method_853(): boolean {
        if (this.field_1338 > 1 || this.field_1340 > 1 || this.field_1342 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: bootstrap.fw._gca
    method_854(): number {
        return this.field_1346 + this.field_1347;
    }

    // 831 obf: bootstrap.fw._gcb
    method_855(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.method_717()) {
            return false;
        }
        if (this.blendMode !== arg0.method_662()) {
            return false;
        }
        if (this.field_1344 !== arg0.method_848()) {
            return false;
        }
        if (this.field_1345 !== arg0.method_849()) {
            return false;
        }
        if ((this.field_1168 + arg0.method_330()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_1160 && this.field_1212 !== arg0.method_718()) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.fw._gcc
    method_856(): void {
        this.field_1358!.sort(method_4388);
        this.field_1357 = new Array<{
            method_675: () => { method_659: () => number; method_660: () => number; method_661: () => number };
            getRGBA: () => number;
            method_837: () => number[];
            method_838: () => number;
            method_315: () => number | undefined;
            method_329: () => unknown;
            method_839: () => unknown;
        }>(this.field_1168);
        this.arrayBufferData = new ArrayBuffer(this.field_1168 * 4 * field_4902);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_1168 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_1358!.length; var7++) {
            const var8 = this.field_1358![var7].field_1349;
            const var9 = this.field_1358![var7].batchGroupId;
            const buffer = var8.method_851();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4902;
            if (var9 !== undefined && (var7 === 0 || this.field_1358![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_1358!.length - 1 || this.field_1358![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_850();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_1338 = 1;
        this.field_1339 = [];
        this.field_1340 = 1;
        this.field_1341 = [];
        this.field_1342 = 1;
        this.field_1343 = [];
        this.field_1358 = undefined;
    }

    // 831 obf: bootstrap.fw._gcf
    method_857(
        arg0: {
            // 831 obf: bootstrap._bcs
            method_675: () => { method_659: () => number; method_660: () => number; method_661: () => number };

            // 831 obf: bootstrap._bdb
            getRGBA: () => number;

            // 831 obf: bootstrap._bcu
            method_837: () => number[];

            // 831 obf: bootstrap._bcz
            method_838: () => number;

            // 831 obf: bootstrap._bcv
            method_315: () => number | undefined;

            // 831 obf: bootstrap._bcx
            method_329: () => unknown;

            // 831 obf: bootstrap._bcy
            method_839: () => unknown;
        },
        arg1?: class_55,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_662()) {
                return false;
            }
            if (this.alphaMode !== arg1.method_717()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_1160 && this.field_1212 !== arg1.method_718()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_1339[arg2] === undefined && this.field_1338 + 1 > AnimationConstants.field_946) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1341[arg3] === undefined && this.field_1340 + 1 > AnimationConstants.field_947) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_1343[arg4] === undefined && this.field_1342 + 1 > AnimationConstants.field_948) {
                return false;
            }
        }
        this.field_1357!.push(arg0);
        this.field_1168++;
        if (arg2 !== undefined) {
            if (this.field_1339[arg2] === undefined) {
                this.field_1339[arg2] = this.field_1338++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1341[arg3] === undefined) {
                this.field_1341[arg3] = this.field_1340++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_1343[arg4] === undefined) {
                this.field_1343[arg4] = this.field_1342++;
            }
        }
        return true;
    }

    // 831 obf: bootstrap.fw._gcg
    method_858(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_1357!.length * 4 * field_4902);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_1357!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_1344 === class_130.field_929 || this.field_1344 === class_130.field_1158 ? 1 : 0;
        const var7 = this.field_1344 === class_130.field_930 ? 1 : 0;
        const var8 = this.field_1345 === class_130.field_929 || this.field_1345 === class_130.field_1158 ? 1 : 0;
        const var9 = this.field_1345 === class_130.field_930 ? 1 : 0;
        for (let var10 = 0; var10 < this.field_1357!.length; var10++) {
            const var11 = this.field_1357![var10];
            const var12 = var11.method_675();
            const var13 = var11.getRGBA();
            const var14 = var12.method_659();
            const var15 = MaterialManager.method_756(var14);
            const var16 = var15.method_678();
            let var17 = 0;
            let var18 = -1;
            let var19 = -1;
            if (arg0 !== undefined && var16 !== -1) {
                if (var15.method_744() && TextureManager.method_435()) {
                    var1 = arg0.method_825() as TextureAtlas;
                    var17 = 1;
                } else {
                    var1 = arg0.method_824() as TextureAtlas;
                }
                var18 = var1.method_771(var16);
                var19 = var1.method_772(var16);
            }
            const var20 = var12.method_660();
            const var21 = var12.method_661();
            const var22 = var11.method_837();
            for (let var23 = 0; var23 < 4; var23++) {
                let var24 = (var10 * 4 + var23) * field_4902;
                let var25 = var24 / 4;
                var2[var25++] = var22[0];
                var2[var25++] = var22[1];
                var2[var25++] = var22[2];
                var2[var25++] = var11.method_838();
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
                if (var11.method_315() !== undefined) {
                    var3[var24++] = this.field_1339[var11.method_315() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_329() !== undefined) {
                    var3[var24++] = this.field_1341[var11.method_329() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_839() !== undefined) {
                    var3[var24++] = this.field_1343[var11.method_839() as number] * 2;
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
            vec3.set(var22, field_4897);
            field_4897[0] -= var26;
            field_4897[1] -= var26;
            field_4897[2] -= var26;
            if (field_4897[0] < arg1[0]) {
                arg1[0] = field_4897[0];
            }
            if (field_4897[1] < arg1[1]) {
                arg1[1] = field_4897[1];
            }
            if (field_4897[2] < arg1[2]) {
                arg1[2] = field_4897[2];
            }
            var26 *= 2;
            field_4897[0] += var26;
            field_4897[1] += var26;
            field_4897[2] += var26;
            if (field_4897[0] > arg2[0]) {
                arg2[0] = field_4897[0];
            }
            if (field_4897[1] > arg2[1]) {
                arg2[1] = field_4897[1];
            }
            if (field_4897[2] > arg2[2]) {
                arg2[2] = field_4897[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_1357 = null;
    }

    // 831 obf: bootstrap.fw._bre
    method_446(arg0: {
        // 831 obf: bootstrap.gl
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
        this.field_1346 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_1347 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 831 obf: bootstrap.fw._je
    method_420(arg0?: {
        // 831 obf: bootstrap._mgr
        method_840: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_840();
            if (var1 !== undefined) {
                for (const var2 in this.field_1359) {
                    var1.deleteVertexArrayOES(this.field_1359[var2]);
                }
                this.field_1359 = {};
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

    // 831 obf: bootstrap.fw.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_1168 * 4;
        const var2 = field_4902 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4897[0] = var3[var4 * var2 + 0];
            field_4897[1] = var3[var4 * var2 + 1];
            field_4897[2] = var3[var4 * var2 + 2];
            mat4.method_368(arg0, field_4897);
            var3[var4 * var2 + 0] = field_4897[0];
            var3[var4 * var2 + 1] = field_4897[1];
            var3[var4 * var2 + 2] = field_4897[2];
        }
    }

    // 831 obf: bootstrap.fw.translate
    translate(arg0: number[]): void {
        const var1 = this.field_1168 * 4;
        const var2 = field_4902 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 831 obf: bootstrap.fw.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_1168 * 4;
        const var2 = field_4902 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4897[0] = var3[var4 * var2 + 0];
            field_4897[1] = var3[var4 * var2 + 1];
            field_4897[2] = var3[var4 * var2 + 2];
            quat4.method_368(arg0, field_4897);
            var3[var4 * var2 + 0] = field_4897[0];
            var3[var4 * var2 + 1] = field_4897[1];
            var3[var4 * var2 + 2] = field_4897[2];
        }
    }

    // 831 obf: bootstrap.fw._gci
    zoneAngle(arg0: number): void {
        const var1 = this.field_1168 * 4;
        const var2 = field_4902 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4897[0] = var3[var4 * var2 + 0];
            field_4897[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_4897[2];
                var3[var4 * var2 + 2] = -field_4897[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_4897[0];
                var3[var4 * var2 + 2] = -field_4897[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_4897[2];
                var3[var4 * var2 + 2] = field_4897[0];
            }
        }
    }

    // 831 obf: bootstrap.fw._gcj
    method_859(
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
        const var1 = this.field_1168 * 4;
        const var2 = field_4902 / 4;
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

    // 831 obf: bootstrap.fw._gck
    method_860(arg0: {
        // 831 obf: bootstrap._qhv
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 831 obf: bootstrap._qhx
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_1168 * 4;
        const var3 = field_4902 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_4902 + 40] === 1;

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

    // 831 obf: bootstrap.fw._it
    method_569(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap.id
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
    method_569(
        this: BillboardBatch,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_1053, method_4389);
        (var1 as { field_1349: BillboardBatch }).field_1349 = this;
        const var2 = EffectManager.method_758();
        const var3 = var2!.method_144(EffectId.field_643);
        const var4 = var3.method_503();
        (var1 as { field_1105: unknown }).field_1105 = arg1;
        (var1 as { field_1107: unknown }).field_1107 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_1350: unknown }).field_1350 = var3;
        (var1 as { field_1351: unknown }).field_1351 = var4;
        (var1 as { field_936: unknown }).field_936 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_1022: {
                    // 831 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_1022 = arg5;
        (var1 as { field_1023: unknown }).field_1023 = arg6;
        (var1 as { field_1015: unknown }).field_1015 = arg7;
        (var1 as { field_1352: unknown }).field_1352 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_1353: unknown }).field_1353 = arg10;
        (var1 as { field_1354: unknown }).field_1354 = arg11;
        (var1 as { field_1355: unknown }).field_1355 = arg12;
        return var1;
    }

    // 831 obf: bootstrap.fw._bsm
    method_844(
        arg0: {
            // 831 obf: bootstrap.gl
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

            // 831 obf: bootstrap._mgr
            method_840: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 831 obf: bootstrap._mid
            field_1348: unknown;

            // 831 obf: bootstrap._mld
            method_841: () => void;

            // 831 obf: bootstrap._mli
            method_842: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 831 obf: bootstrap._gjf
            method_627: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 831 obf: bootstrap._gjh
            method_649: (arg0: number[], arg1: Float32Array) => unknown;

            // 831 obf: bootstrap._gjk
            method_843: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 831 obf: bootstrap.fw._bsm
    method_844(
        arg0: {
            // 831 obf: bootstrap.gl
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

            // 831 obf: bootstrap._mgr
            method_840: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 831 obf: bootstrap._mid
            field_1348: unknown;

            // 831 obf: bootstrap._mld
            method_841: () => void;

            // 831 obf: bootstrap._mli
            method_842: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 831 obf: bootstrap._gjf
            method_627: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 831 obf: bootstrap._gjh
            method_649: (arg0: number[], arg1: Float32Array) => unknown;

            // 831 obf: bootstrap._gjk
            method_843: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.field_1160) {
            arg3.enable(EffectType.field_690);
        }
        const var2 = ShaderManager.method_394(arg2.id, arg3);
        const var3 = var2.method_398();
        if (arg3.isEnabled(EffectType.field_667) && !var3.isEnabled(EffectType.field_667)) {
            return false;
        }
        const var4 = var3.method_388(arg3);
        arg3 = var3;
        const var5 = arg0.method_840();
        let var6 = this.field_1359[String(var3)];
        ShaderManager.method_431(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_1359[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.method_412(ShaderElement.field_827.id));
                var1.enableVertexAttribArray(var2.method_412(ShaderElement.field_846.id));
                var1.enableVertexAttribArray(var2.method_412(ShaderElement.field_834.id));
                var1.enableVertexAttribArray(var2.method_412(ShaderElement.field_829.id));
                var1.enableVertexAttribArray(var2.method_412(ShaderElement.field_844.id));
                if (var3.isEnabled(EffectType.field_676) || var3.isEnabled(EffectType.field_667)) {
                    var1.enableVertexAttribArray(var2.method_412(ShaderElement.field_831.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.method_412(ShaderElement.field_827.id), 4, var1.FLOAT, false, field_4902, 0);
            var1.vertexAttribPointer(var2.method_412(ShaderElement.field_834.id), 4, var1.FLOAT, false, field_4902, 16);
            var1.vertexAttribPointer(var2.method_412(ShaderElement.field_829.id), 4, var1.UNSIGNED_BYTE, true, field_4902, 32);
            var1.vertexAttribPointer(var2.method_412(ShaderElement.field_844.id), 1, var1.UNSIGNED_BYTE, false, field_4902, 36);
            if (var3.isEnabled(EffectType.field_676) || var3.isEnabled(EffectType.field_667)) {
                var1.vertexAttribPointer(var2.method_412(ShaderElement.field_831.id), 4, var1.UNSIGNED_BYTE, false, field_4902, 40);
            }
            var1.vertexAttribPointer(var2.method_412(ShaderElement.field_846.id), 4, var1.UNSIGNED_BYTE, false, field_4902, 44);
        }
        (arg4.method_861 as ((arg0: typeof var2) => void) & typeof arg4.method_861)(var2);
        var2.method_364(ShaderElement.field_710, arg5);
        (
            TextureAtlasManager.method_823 as ((
                arg0: { method_824: () => unknown; method_825: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.method_823
        )(arg6 as { method_824: () => unknown; method_825: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_676)) {
            var2.method_364(ShaderElement.field_727, arg8.method_627(this.field_1339, -1, field_4899));
            var2.method_364(ShaderElement.field_728, arg8.method_649(this.field_1341, field_4900));
            var2.method_364(ShaderElement.field_729, arg8.method_843(this.field_1343, field_4901));
        }
        if (arg7 !== undefined) {
            var2.method_364(ShaderElement.field_795, arg7);
        } else {
            var2.method_364(ShaderElement.field_795, field_4898);
        }
        if (var3.isEnabled(EffectType.field_672)) {
            arg1.method_603(EffectId.field_646, var2);
        }
        if (var3.isEnabled(EffectType.field_690)) {
            var2.method_364(ShaderElement.field_784, Math.max(0, this.field_1212 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.field_1348, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_841();
                        arg0.method_842((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.field_1348, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_841();
                        arg0.method_842((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.field_1348, this.field_1168 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.method_841();
            arg0.method_842(this.field_1168 * 2);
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

// 831 obf: bootstrap.fw.n
method_4388 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 831 obf: bootstrap.fw.a
class BillboardBatchAInstanceImpl {
    // 831 obf: bootstrap.fw.a._gbv
    field_1349:
        | {
              method_844: (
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
    // 831 obf: bootstrap.fw.a._brj
    field_1350: { method_505: (arg0: undefined) => void } | undefined;
    // 831 obf: bootstrap.fw.a._gcl
    field_1351: undefined;
    // 831 obf: bootstrap.fw.a._bh
    field_936: typeof RT7Core | undefined;
    // 831 obf: bootstrap.fw.a._gcn
    viewTransforms: undefined;
    // 831 obf: bootstrap.fw.a._dxk
    field_1022: undefined;
    // 831 obf: bootstrap.fw.a._brm
    field_1015: undefined;
    // 831 obf: bootstrap.fw.a._brn
    field_1352: undefined;
    // 831 obf: bootstrap.fw.a._bot
    textureAtlasesInfo: undefined;
    // 831 obf: bootstrap.fw.a._brp
    field_1353: undefined;
    // 831 obf: bootstrap.fw.a._fus
    field_1354: undefined;
    // 831 obf: bootstrap.fw.a._gcp
    field_1355: undefined;
    // 831 obf: bootstrap.bor._brf
    shaderTypeID: unknown;
    // 831 obf: bootstrap.bor._dxl
    field_1023: unknown;
    // 831 obf: bootstrap.bor._bsk
    drawEyeDepth!: number;
    // 831 obf: bootstrap.bor._gcr
    field_1105!: boolean;
    // 831 obf: bootstrap.bor._pah
    field_1106!: number;
    // 831 obf: bootstrap.bor._gct
    field_1107!: boolean;

    // 831 obf: bootstrap.fw.a.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: BillboardBatchAInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1349 = undefined;
        this.field_1350 = undefined;
        this.field_1351 = undefined;
        this.field_936 = undefined;
        this.viewTransforms = undefined;
        this.field_1022 = undefined;
        this.field_1015 = undefined;
        this.field_1352 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_1353 = undefined;
        this.field_1354 = undefined;
        this.field_1355 = undefined;
    }

    // 831 obf: bootstrap.fw.a._bcq
    execute(): void {
        this.field_1350!.method_505(this.field_1351);
        const var1 = this.field_936!.method_845();
        const var2 = this.field_936!.method_846();
        this.field_936!.setBlendState(this.field_1105);
        this.field_936!.method_847(this.field_1107);
        this.field_1349!.method_844(
            this.field_936,
            this.viewTransforms,
            this.field_1022,
            this.field_1023,
            this.field_1015,
            this.field_1352,
            this.textureAtlasesInfo,
            this.field_1353,
            this.field_1354,
            this.field_1355
        );
        this.field_936!.method_847(var2);
        this.field_936!.setBlendState(var1);
        this.field_936!.method_484();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: bootstrap.fw.h
const method_4389 = () => {
    return new BillboardBatchAInstanceImpl();
};
