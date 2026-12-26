import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';

import type { class_114 } from '../../../unidentified/class_114';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { EffectList } from '../effects/EffectList';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { class_120 } from '../../../unidentified/class_120';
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

// 783 obf: bootstrap.bal.a
type BillboardBatchAInstance = BillboardBatchAInstanceImpl;

// 783 obf: bootstrap.bal.m
let method_4281: (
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

// 783 obf: bootstrap.bal.e
let field_4826: number;

// 783 obf: bootstrap.bal.g
const field_4827 = new Float32Array(3);
// 783 obf: bootstrap.bal.k
const field_4828 = new Float32Array(4);
// 783 obf: bootstrap.bal.d
const field_4829 = new Float32Array(AnimationConstants.field_854 * 12);
for (field_4826 = 0; field_4826 < 16; field_4826++) {
    field_4829[field_4826] = AnimationConstants.boneMatrixBuffer[field_4826];
}
// 783 obf: bootstrap.bal.b
const field_4830 = new Float32Array(AnimationConstants.field_855 * 4);
for (field_4826 = 0; field_4826 < 4; field_4826++) {
    field_4830[field_4826] = AnimationConstants.field_858[field_4826];
}
// 783 obf: bootstrap.bal.i
const field_4831 = new Float32Array(AnimationConstants.field_856 * AnimationConstants.field_859);
for (field_4826 = 0; field_4826 < AnimationConstants.field_859; field_4826++) {
    field_4831[field_4826] = AnimationConstants.field_860[field_4826];
}
// 783 obf: bootstrap.bal.h
let field_4832 = 0;
field_4832 += 16;
field_4832 += 4;
field_4832 += 16;
field_4832 += 4;
field_4832 += 1;
field_4832 += 3;
field_4832 += 4;
// 783 obf: bootstrap.bal
export class BillboardBatch {
    // 783 obf: bootstrap.bal._uy
    readonly field_1365: boolean;
    // 783 obf: bootstrap.bal._fty
    field_1275!: number;
    // 783 obf: bootstrap.bal._ftz
    field_1366!:
        | {
              method_1157: () => { method_300: () => number; method_301: () => number; method_302: () => number };
              getRGBA: () => number;
              method_1221: () => number[];
              method_1222: () => number;
              method_1092: () => unknown;
              method_1086: () => unknown;
              method_1223: () => unknown;
          }[]
        | null;
    // 783 obf: bootstrap.bal._fua
    field_1216!: number;
    // 783 obf: bootstrap.bal._fub
    field_1217!: number[];
    // 783 obf: bootstrap.bal._fud
    field_1360!: number;
    // 783 obf: bootstrap.bal._fuf
    field_1361!: number[];
    // 783 obf: bootstrap.bal._fuh
    field_1362!: number;
    // 783 obf: bootstrap.bal._fui
    field_1363!: number[];
    // 783 obf: bootstrap.bal._cte
    alphaMode!: number;
    // 783 obf: bootstrap.bal._czv
    field_1082!: number;
    // 783 obf: bootstrap.bal._czt
    blendMode!: number;
    // 783 obf: bootstrap.bal._fuj
    field_1261!: number;
    // 783 obf: bootstrap.bal._ful
    field_1262!: number;
    // 783 obf: bootstrap.bal._bnn
    arrayBufferData: ArrayBuffer | undefined;
    // 783 obf: bootstrap.bal._bnq
    arrayBufferId: WebGLBuffer | null | undefined;
    // 783 obf: bootstrap.bal._bno
    field_1221!: number;
    // 783 obf: bootstrap.bal._fum
    indexBufferData: ArrayBuffer | undefined;
    // 783 obf: bootstrap.bal._fvp
    indexBufferId: WebGLBuffer | null | undefined;
    // 783 obf: bootstrap.bal._fuo
    field_1222!: number;
    // 783 obf: bootstrap.bal._ftw
    field_1260: { field_1364: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 783 obf: bootstrap.bal._ftx
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 783 obf: bootstrap.bal._bns
    field_1259!: Record<string, unknown>;

    // 783 obf: bootstrap.bal.<init>
    constructor(
        arg0?: class_114,
        arg1?: BillboardBatch,
        arg2?: {
            // 783 obf: bootstrap._fty
            field_1275: number;
            // 783 obf: bootstrap._fua
            field_1216: number;
            // 783 obf: bootstrap._fub
            field_1217: number[];
            // 783 obf: bootstrap._fud
            field_1360: number;
            // 783 obf: bootstrap._fuf
            field_1361: number[];
            // 783 obf: bootstrap._fuh
            field_1362: number;
            // 783 obf: bootstrap._fui
            field_1363: number[];
            // 783 obf: bootstrap._cte
            alphaMode: number;
            // 783 obf: bootstrap._czv
            field_1082: number;
            // 783 obf: bootstrap._czt
            blendMode: number;
            // 783 obf: bootstrap._fuj
            field_1261: number;
            // 783 obf: bootstrap._ful
            field_1262: number;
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
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_1365 = false;

        this.field_1260 = undefined;
        this.batchRanges = undefined;
        this.field_1259 = {};
        this.method_1(arg0, arg1, arg2, arg3, arg4);
    }

    // 783 obf: bootstrap.bal._bg
    method_1(
        arg0?: class_114,
        arg1?: BillboardBatch,
        arg2?: {
            // 783 obf: bootstrap._fty
            field_1275: number;
            // 783 obf: bootstrap._fua
            field_1216: number;
            // 783 obf: bootstrap._fub
            field_1217: number[];
            // 783 obf: bootstrap._fud
            field_1360: number;
            // 783 obf: bootstrap._fuf
            field_1361: number[];
            // 783 obf: bootstrap._fuh
            field_1362: number;
            // 783 obf: bootstrap._fui
            field_1363: number[];
            // 783 obf: bootstrap._cte
            alphaMode: number;
            // 783 obf: bootstrap._czv
            field_1082: number;
            // 783 obf: bootstrap._czt
            blendMode: number;
            // 783 obf: bootstrap._fuj
            field_1261: number;
            // 783 obf: bootstrap._ful
            field_1262: number;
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
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_1275 = 0;
            this.field_1366 = new Array<{
                method_1157: () => { method_300: () => number; method_301: () => number; method_302: () => number };
                getRGBA: () => number;
                method_1221: () => number[];
                method_1222: () => number;
                method_1092: () => unknown;
                method_1086: () => unknown;
                method_1223: () => unknown;
            }>(0);
            this.field_1216 = 1;
            this.field_1217 = [];
            this.field_1360 = 1;
            this.field_1361 = [];
            this.field_1362 = 1;
            this.field_1363 = [];
            this.alphaMode = arg0.method_864();
            this.field_1082 = arg0.method_865();
            this.blendMode = arg0.method_303();
            this.field_1261 = arg0.method_866();
            this.field_1262 = arg0.method_867();
        } else if (arg2 !== undefined) {
            this.field_1275 = arg2.field_1275;
            this.field_1216 = arg2.field_1216;
            this.field_1217 = arg2.field_1217;
            this.field_1360 = arg2.field_1360;
            this.field_1361 = arg2.field_1361;
            this.field_1362 = arg2.field_1362;
            this.field_1363 = arg2.field_1363;
            this.alphaMode = arg2.alphaMode;
            this.field_1082 = arg2.field_1082;
            this.blendMode = arg2.blendMode;
            this.field_1261 = arg2.field_1261;
            this.field_1262 = arg2.field_1262;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_1221 = arg2.field_1221;
            this.indexBufferData = arg2.indexBufferData;
            this.field_1222 = arg2.field_1222;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_1275 = arg4.method_171();
            this.field_1216 = arg4.method_171();
            this.field_1217 = [];
            for (let var1 = 0; var1 < this.field_1216 - 1; var1++) {
                this.field_1217[arg4.method_171()] = arg4.method_171();
            }
            this.field_1360 = arg4.method_171();
            this.field_1361 = [];
            for (let var2 = 0; var2 < this.field_1360 - 1; var2++) {
                this.field_1361[arg4.method_171()] = arg4.method_171();
            }
            this.field_1362 = arg4.method_171();
            this.field_1363 = [];
            for (let var3 = 0; var3 < this.field_1362 - 1; var3++) {
                this.field_1363[arg4.method_171()] = arg4.method_171();
            }
            this.alphaMode = arg4.g1();
            this.field_1082 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_1261 = arg4.g1();
            this.field_1262 = arg4.g1();
            const var4 = arg4.method_171();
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
            arg4.method_485(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_485(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_1275 = 0;
            this.field_1366 = new Array<{
                method_1157: () => { method_300: () => number; method_301: () => number; method_302: () => number };
                getRGBA: () => number;
                method_1221: () => number[];
                method_1222: () => number;
                method_1092: () => unknown;
                method_1086: () => unknown;
                method_1223: () => unknown;
            }>(0);
            this.field_1216 = 1;
            this.field_1217 = [];
            this.field_1360 = 1;
            this.field_1361 = [];
            this.field_1362 = 1;
            this.field_1363 = [];
            this.alphaMode = arg1.method_864();
            this.field_1082 = arg1.method_865();
            this.blendMode = arg1.method_303();
            this.field_1261 = arg1.method_1228();
            this.field_1262 = arg1.method_1229();
            this.field_1260 = new Array(0);
            this.method_1108(arg1, arg3);
        } else {
            throw new Error('1083 ');
        }
    }

    // 783 obf: bootstrap.bal._fuu
    method_311(): number {
        return this.field_1275;
    }

    // 783 obf: bootstrap.bal._ddq
    method_864(): number {
        return this.alphaMode;
    }

    // 783 obf: bootstrap.bal._ddr
    method_865(): number {
        return this.field_1082;
    }

    // 783 obf: bootstrap.bal._ddo
    method_303(): number {
        return this.blendMode;
    }

    // 783 obf: bootstrap.bal._fuv
    method_1228(): number {
        return this.field_1261;
    }

    // 783 obf: bootstrap.bal._fuw
    method_1229(): number {
        return this.field_1262;
    }

    // 783 obf: bootstrap.bal._fux
    method_1106(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 783 obf: bootstrap.bal._fuz
    method_1107(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 783 obf: bootstrap.bal._fva
    method_1108(arg0: BillboardBatch, arg1?: number): void {
        this.field_1275 += arg0.method_311();
        if (this.field_1260 === undefined) {
            this.field_1260 = new Array(0);
        }
        this.field_1260.push({
            field_1364: arg0,
            batchGroupId: arg1
        });
    }

    // 783 obf: bootstrap.bal._bcp
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_1275: number;
        field_1216: number;
        field_1217: number[];
        field_1360: number;
        field_1361: number[];
        field_1362: number;
        field_1363: number[];
        alphaMode: number;
        field_1082: number;
        blendMode: number;
        field_1261: number;
        field_1262: number;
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
            field_1275: this.field_1275,
            field_1216: this.field_1216,
            field_1217: this.field_1217,
            field_1360: this.field_1360,
            field_1361: this.field_1361,
            field_1362: this.field_1362,
            field_1363: this.field_1363,
            alphaMode: this.alphaMode,
            field_1082: this.field_1082,
            blendMode: this.blendMode,
            field_1261: this.field_1261,
            field_1262: this.field_1262,
            arrayBufferData: var1,
            field_1221: this.field_1221,
            indexBufferData: var2,
            field_1222: this.field_1222,
            batchRanges: this.batchRanges
        };
    }

    // 783 obf: bootstrap.bal._fve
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
        arg0.method_456(this.field_1275);
        arg0.method_456(this.field_1216);
        for (let var1 = 0; var1 < this.field_1217.length; var1++) {
            if (this.field_1217[var1] !== undefined) {
                arg0.method_456(var1);
                arg0.method_456(this.field_1217[var1]);
            }
        }
        arg0.method_456(this.field_1360);
        for (let var2 = 0; var2 < this.field_1361.length; var2++) {
            if (this.field_1361[var2] !== undefined) {
                arg0.method_456(var2);
                arg0.method_456(this.field_1361[var2]);
            }
        }
        arg0.method_456(this.field_1362);
        for (let var3 = 0; var3 < this.field_1363.length; var3++) {
            if (this.field_1363[var3] !== undefined) {
                arg0.method_456(var3);
                arg0.method_456(this.field_1363[var3]);
            }
        }
        arg0.method_454(this.alphaMode);
        arg0.method_454(this.field_1082);
        arg0.method_454(this.blendMode);
        arg0.method_454(this.field_1261);
        arg0.method_454(this.field_1262);
        if (this.batchRanges !== undefined) {
            arg0.method_456(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.method_458(this.batchRanges[var4].batchGroupId);
                arg0.method_458(this.batchRanges[var4].firstVertex);
                arg0.method_458(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.method_456(0);
        }
        arg0.method_458(this.arrayBufferData!.byteLength);
        arg0.method_467(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_458(this.indexBufferData!.byteLength);
        arg0.method_467(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 783 obf: bootstrap.bal._fvg
    method_1109(): boolean {
        if (this.field_1216 > 1 || this.field_1360 > 1 || this.field_1362 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: bootstrap.bal._fvh
    method_1110(): number {
        return this.field_1221 + this.field_1222;
    }

    // 783 obf: bootstrap.bal._fvj
    method_1111(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.method_864()) {
            return false;
        }
        if (this.blendMode !== arg0.method_303()) {
            return false;
        }
        if (this.field_1261 !== arg0.method_1228()) {
            return false;
        }
        if (this.field_1262 !== arg0.method_1229()) {
            return false;
        }
        if ((this.field_1275 + arg0.method_311()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_936 && this.field_1082 !== arg0.method_865()) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bal._fvk
    method_1112(): void {
        this.field_1260!.sort(method_4281);
        this.field_1366 = new Array<{
            method_1157: () => { method_300: () => number; method_301: () => number; method_302: () => number };
            getRGBA: () => number;
            method_1221: () => number[];
            method_1222: () => number;
            method_1092: () => unknown;
            method_1086: () => unknown;
            method_1223: () => unknown;
        }>(this.field_1275);
        this.arrayBufferData = new ArrayBuffer(this.field_1275 * 4 * field_4832);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_1275 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_1260!.length; var7++) {
            const var8 = this.field_1260![var7].field_1364;
            const var9 = this.field_1260![var7].batchGroupId;
            const buffer = var8.method_1107();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4832;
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
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_1216 = 1;
        this.field_1217 = [];
        this.field_1360 = 1;
        this.field_1361 = [];
        this.field_1362 = 1;
        this.field_1363 = [];
        this.field_1260 = undefined;
    }

    // 783 obf: bootstrap.bal._fvm
    method_1230(
        arg0: {
            // 783 obf: bootstrap._bbs
            method_1157: () => { method_300: () => number; method_301: () => number; method_302: () => number };

            // 783 obf: bootstrap._bcc
            getRGBA: () => number;

            // 783 obf: bootstrap._bbu
            method_1221: () => number[];

            // 783 obf: bootstrap._bca
            method_1222: () => number;

            // 783 obf: bootstrap._bbv
            method_1092: () => unknown;

            // 783 obf: bootstrap._bbx
            method_1086: () => unknown;

            // 783 obf: bootstrap._bby
            method_1223: () => unknown;
        },
        arg1?: class_114,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_303()) {
                return false;
            }
            if (this.alphaMode !== arg1.method_864()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_936 && this.field_1082 !== arg1.method_865()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_1217[arg2] === undefined && this.field_1216 + 1 > AnimationConstants.field_854) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1361[arg3] === undefined && this.field_1360 + 1 > AnimationConstants.field_855) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_1363[arg4] === undefined && this.field_1362 + 1 > AnimationConstants.field_856) {
                return false;
            }
        }
        this.field_1366!.push(arg0);
        this.field_1275++;
        if (arg2 !== undefined) {
            if (this.field_1217[arg2] === undefined) {
                this.field_1217[arg2] = this.field_1216++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_1361[arg3] === undefined) {
                this.field_1361[arg3] = this.field_1360++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_1363[arg4] === undefined) {
                this.field_1363[arg4] = this.field_1362++;
            }
        }
        return true;
    }

    // 783 obf: bootstrap.bal._fvo
    method_1116(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_1366!.length * 4 * field_4832);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_1366!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_1261 === class_120.field_846 || this.field_1261 === class_120.field_1036 ? 1 : 0;
        const var7 = this.field_1261 === class_120.field_847 ? 1 : 0;
        const var8 = this.field_1262 === class_120.field_846 || this.field_1262 === class_120.field_1036 ? 1 : 0;
        const var9 = this.field_1262 === class_120.field_847 ? 1 : 0;
        for (let var10 = 0; var10 < this.field_1366!.length; var10++) {
            const var11 = this.field_1366![var10];
            const var12 = var11.method_1157();
            const var13 = var11.getRGBA();
            const var14 = var12.method_300();
            const var15 = MaterialManager.method_901(var14);
            const var16 = var15.method_822();
            let var17 = 0;
            let var18 = -1;
            let var19 = -1;
            if (arg0 !== undefined && var16 !== -1) {
                if (var15.method_879() && TextureManager.method_173()) {
                    var1 = arg0.method_1064() as TextureAtlas;
                    var17 = 1;
                } else {
                    var1 = arg0.method_1063() as TextureAtlas;
                }
                var18 = var1.method_813(var16);
                var19 = var1.method_814(var16);
            }
            const var20 = var12.method_301();
            const var21 = var12.method_302();
            const var22 = var11.method_1221();
            for (let var23 = 0; var23 < 4; var23++) {
                let var24 = (var10 * 4 + var23) * field_4832;
                let var25 = var24 / 4;
                var2[var25++] = var22[0];
                var2[var25++] = var22[1];
                var2[var25++] = var22[2];
                var2[var25++] = var11.method_1222();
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
                if (var11.method_1092() !== undefined) {
                    var3[var24++] = this.field_1217[var11.method_1092() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_1086() !== undefined) {
                    var3[var24++] = this.field_1361[var11.method_1086() as number];
                } else {
                    var3[var24++] = 0;
                }
                if (var11.method_1223() !== undefined) {
                    var3[var24++] = this.field_1363[var11.method_1223() as number] * 2;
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
            vec3.set(var22, field_4827);
            field_4827[0] -= var26;
            field_4827[1] -= var26;
            field_4827[2] -= var26;
            if (field_4827[0] < arg1[0]) {
                arg1[0] = field_4827[0];
            }
            if (field_4827[1] < arg1[1]) {
                arg1[1] = field_4827[1];
            }
            if (field_4827[2] < arg1[2]) {
                arg1[2] = field_4827[2];
            }
            var26 *= 2;
            field_4827[0] += var26;
            field_4827[1] += var26;
            field_4827[2] += var26;
            if (field_4827[0] > arg2[0]) {
                arg2[0] = field_4827[0];
            }
            if (field_4827[1] > arg2[1]) {
                arg2[1] = field_4827[1];
            }
            if (field_4827[2] > arg2[2]) {
                arg2[2] = field_4827[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_1366 = null;
    }

    // 783 obf: bootstrap.bal._bpy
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

    // 783 obf: bootstrap.bal._it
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

    // 783 obf: bootstrap.bal.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_1275 * 4;
        const var2 = field_4832 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4827[0] = var3[var4 * var2 + 0];
            field_4827[1] = var3[var4 * var2 + 1];
            field_4827[2] = var3[var4 * var2 + 2];
            mat4.method_594(arg0, field_4827);
            var3[var4 * var2 + 0] = field_4827[0];
            var3[var4 * var2 + 1] = field_4827[1];
            var3[var4 * var2 + 2] = field_4827[2];
        }
    }

    // 783 obf: bootstrap.bal.translate
    translate(arg0: number[]): void {
        const var1 = this.field_1275 * 4;
        const var2 = field_4832 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 783 obf: bootstrap.bal.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_1275 * 4;
        const var2 = field_4832 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4827[0] = var3[var4 * var2 + 0];
            field_4827[1] = var3[var4 * var2 + 1];
            field_4827[2] = var3[var4 * var2 + 2];
            quat4.method_594(arg0, field_4827);
            var3[var4 * var2 + 0] = field_4827[0];
            var3[var4 * var2 + 1] = field_4827[1];
            var3[var4 * var2 + 2] = field_4827[2];
        }
    }

    // 783 obf: bootstrap.bal._fvr
    zoneAngle(arg0: number): void {
        const var1 = this.field_1275 * 4;
        const var2 = field_4832 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4827[0] = var3[var4 * var2 + 0];
            field_4827[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_4827[2];
                var3[var4 * var2 + 2] = -field_4827[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_4827[0];
                var3[var4 * var2 + 2] = -field_4827[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_4827[2];
                var3[var4 * var2 + 2] = field_4827[0];
            }
        }
    }

    // 783 obf: bootstrap.bal._fvs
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
        const var1 = this.field_1275 * 4;
        const var2 = field_4832 / 4;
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

    // 783 obf: bootstrap.bal._fvu
    method_1119(arg0: {
        // 783 obf: bootstrap._pkm
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 783 obf: bootstrap._pko
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_1275 * 4;
        const var3 = field_4832 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_4832 + 40] === 1;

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

    // 783 obf: bootstrap.bal._il
    method_1009(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap.id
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
    method_1009(
        this: BillboardBatch,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_1192, method_4282);
        (var1 as { field_1364: BillboardBatch }).field_1364 = this;
        const var2 = EffectManager.method_1055();
        const var3 = var2!.method_642(EffectId.field_368);
        const var4 = var3.method_1034();
        (var1 as { field_1197: unknown }).field_1197 = arg1;
        (var1 as { field_1199: unknown }).field_1199 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_1244: unknown }).field_1244 = var3;
        (var1 as { field_1245: unknown }).field_1245 = var4;
        (var1 as { field_159: unknown }).field_159 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_911: {
                    // 783 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_911 = arg5;
        (var1 as { field_912: unknown }).field_912 = arg6;
        (var1 as { field_842: unknown }).field_842 = arg7;
        (var1 as { field_1248: unknown }).field_1248 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_1250: unknown }).field_1250 = arg10;
        (var1 as { field_1252: unknown }).field_1252 = arg11;
        (var1 as { field_1253: unknown }).field_1253 = arg12;
        return var1;
    }

    // 783 obf: bootstrap.bal._bre
    method_1120(
        arg0: {
            // 783 obf: bootstrap.gl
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

            // 783 obf: bootstrap._lqb
            method_925: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 783 obf: bootstrap._lro
            field_1178: unknown;

            // 783 obf: bootstrap._lum
            method_1096: () => void;

            // 783 obf: bootstrap._luq
            method_1097: (arg0: number) => void;
        },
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
        arg8: {
            // 783 obf: bootstrap._gbh
            method_1099: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 783 obf: bootstrap._gbj
            method_1100: (arg0: number[], arg1: Float32Array) => unknown;

            // 783 obf: bootstrap._gbm
            method_1224: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 783 obf: bootstrap.bal._bre
    method_1120(
        arg0: {
            // 783 obf: bootstrap.gl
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

            // 783 obf: bootstrap._lqb
            method_925: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 783 obf: bootstrap._lro
            field_1178: unknown;

            // 783 obf: bootstrap._lum
            method_1096: () => void;

            // 783 obf: bootstrap._luq
            method_1097: (arg0: number) => void;
        },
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
        arg8: {
            // 783 obf: bootstrap._gbh
            method_1099: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 783 obf: bootstrap._gbj
            method_1100: (arg0: number[], arg1: Float32Array) => unknown;

            // 783 obf: bootstrap._gbm
            method_1224: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.field_936) {
            arg3.enable(EffectType.field_423);
        }
        const var2 = ShaderManager.method_682(arg2.id, arg3);
        const var3 = var2.method_646();
        if (arg3.isEnabled(EffectType.field_401) && !var3.isEnabled(EffectType.field_401)) {
            return false;
        }
        const var4 = var3.method_675(arg3);
        arg3 = var3;
        const var5 = arg0.method_925();
        let var6 = this.field_1259[String(var3)];
        ShaderManager.method_695(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_1259[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.method_660(ShaderElement.field_348.id));
                var1.enableVertexAttribArray(var2.method_660(ShaderElement.field_367.id));
                var1.enableVertexAttribArray(var2.method_660(ShaderElement.field_355.id));
                var1.enableVertexAttribArray(var2.method_660(ShaderElement.field_350.id));
                var1.enableVertexAttribArray(var2.method_660(ShaderElement.field_365.id));
                if (var3.isEnabled(EffectType.field_409) || var3.isEnabled(EffectType.field_401)) {
                    var1.enableVertexAttribArray(var2.method_660(ShaderElement.field_352.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.method_660(ShaderElement.field_348.id), 4, var1.FLOAT, false, field_4832, 0);
            var1.vertexAttribPointer(var2.method_660(ShaderElement.field_355.id), 4, var1.FLOAT, false, field_4832, 16);
            var1.vertexAttribPointer(var2.method_660(ShaderElement.field_350.id), 4, var1.UNSIGNED_BYTE, true, field_4832, 32);
            var1.vertexAttribPointer(var2.method_660(ShaderElement.field_365.id), 1, var1.UNSIGNED_BYTE, false, field_4832, 36);
            if (var3.isEnabled(EffectType.field_409) || var3.isEnabled(EffectType.field_401)) {
                var1.vertexAttribPointer(var2.method_660(ShaderElement.field_352.id), 4, var1.UNSIGNED_BYTE, false, field_4832, 40);
            }
            var1.vertexAttribPointer(var2.method_660(ShaderElement.field_367.id), 4, var1.UNSIGNED_BYTE, false, field_4832, 44);
        }
        (arg4.method_1098 as ((arg0: typeof var2) => void) & typeof arg4.method_1098)(var2);
        var2.method_664(ShaderElement.field_231, arg5);
        (
            TextureAtlasManager.method_1062 as ((
                arg0: { method_1063: () => unknown; method_1064: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.method_1062
        )(arg6 as { method_1063: () => unknown; method_1064: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_409)) {
            var2.method_664(ShaderElement.field_248, arg8.method_1099(this.field_1217, -1, field_4829));
            var2.method_664(ShaderElement.field_249, arg8.method_1100(this.field_1361, field_4830));
            var2.method_664(ShaderElement.field_250, arg8.method_1224(this.field_1363, field_4831));
        }
        if (arg7 !== undefined) {
            var2.method_664(ShaderElement.field_316, arg7);
        } else {
            var2.method_664(ShaderElement.field_316, field_4828);
        }
        if (var3.isEnabled(EffectType.field_405)) {
            arg1.method_1052(EffectId.field_371, var2);
        }
        if (var3.isEnabled(EffectType.field_423)) {
            var2.method_664(ShaderElement.field_305, Math.max(0, this.field_1082 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.field_1178, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_1096();
                        arg0.method_1097((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.field_1178, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_1096();
                        arg0.method_1097((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.field_1178, this.field_1275 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.method_1096();
            arg0.method_1097(this.field_1275 * 2);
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

// 783 obf: bootstrap.bal.m
method_4281 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 783 obf: bootstrap.bal.a
class BillboardBatchAInstanceImpl {
    // 783 obf: bootstrap.bal.a._fvc
    field_1364:
        | {
              method_1120: (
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
    // 783 obf: bootstrap.bal.a._bqb
    field_1244: { method_1036: (arg0: undefined) => void } | undefined;
    // 783 obf: bootstrap.bal.a._fvw
    field_1245: undefined;
    // 783 obf: bootstrap.bal.a._bh
    field_159: typeof RT7Core | undefined;
    // 783 obf: bootstrap.bal.a._fvx
    viewTransforms: undefined;
    // 783 obf: bootstrap.bal.a._dub
    field_911: undefined;
    // 783 obf: bootstrap.bal.a._bqd
    field_842: undefined;
    // 783 obf: bootstrap.bal.a._bqf
    field_1248: undefined;
    // 783 obf: bootstrap.bal.a._bnm
    textureAtlasesInfo: undefined;
    // 783 obf: bootstrap.bal.a._bqj
    field_1250: undefined;
    // 783 obf: bootstrap.bal.a._foa
    field_1252: undefined;
    // 783 obf: bootstrap.bal.a._fvz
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

    // 783 obf: bootstrap.bal.a.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: BillboardBatchAInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_1364 = undefined;
        this.field_1244 = undefined;
        this.field_1245 = undefined;
        this.field_159 = undefined;
        this.viewTransforms = undefined;
        this.field_911 = undefined;
        this.field_842 = undefined;
        this.field_1248 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_1250 = undefined;
        this.field_1252 = undefined;
        this.field_1253 = undefined;
    }

    // 783 obf: bootstrap.bal.a._bbq
    execute(): void {
        this.field_1244!.method_1036(this.field_1245);
        const var1 = this.field_159!.method_1225();
        const var2 = this.field_159!.method_1226();
        this.field_159!.setBlendState(this.field_1197);
        this.field_159!.method_1227(this.field_1199);
        this.field_1364!.method_1120(
            this.field_159,
            this.viewTransforms,
            this.field_911,
            this.field_912,
            this.field_842,
            this.field_1248,
            this.textureAtlasesInfo,
            this.field_1250,
            this.field_1252,
            this.field_1253
        );
        this.field_159!.method_1227(var2);
        this.field_159!.setBlendState(var1);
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

// 783 obf: bootstrap.bal.f
const method_4282 = () => {
    return new BillboardBatchAInstanceImpl();
};
