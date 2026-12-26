import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import type { ViewTransforms } from '../../view/ViewTransforms';

import type { AnimationFrameRT7 } from '../animation/AnimationFrameRT7';
import type { EffectState } from '../effects/EffectState';
import type { Material } from '../materials/Material';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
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

// 858 obf: bootstrap.wu.h
type GeometryBatchHInstance = GeometryBatchHInstanceImpl;

// 858 obf: bootstrap.wu.n
let method_3088: (
    arg0: {
        // 858 obf: bootstrap._fyh
        batchGroupId: number | undefined;
    },
    arg1: {
        // 858 obf: bootstrap._fyh
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _bf = init

// 858 obf: bootstrap.wu.c
let field_2932: number;

// 858 obf: bootstrap.wu.e
const field_2933 = new Float32Array(3);
// 858 obf: bootstrap.wu.k
const field_2934 = new Float32Array(4);
// 858 obf: bootstrap.wu.m
const field_2935 = new EffectList();
// 858 obf: bootstrap.wu.b
const field_2936 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_2932 = 0; field_2932 < 12; field_2932++) {
    field_2936[field_2932] = AnimationConstants.boneMatrixBuffer[field_2932];
}
// 858 obf: bootstrap.wu.a
const field_2937 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_2932 = 0; field_2932 < 4; field_2932++) {
    field_2937[field_2932] = AnimationConstants.field_272[field_2932];
}
// 858 obf: bootstrap.wu.g
let field_2938 = 0;
field_2938 += 12;
field_2938 += 4;
field_2938 += 4;
field_2938 += 4;
field_2938 += 8;
field_2938 += 8;
field_2938 += 4;
field_2938 += 1;
field_2938 += 2;
field_2938 += 1;
// 858 obf: bootstrap.wu
export class GeometryBatch {
    // 858 obf: bootstrap.wu._boj
    faceCount: number;
    // 858 obf: bootstrap.wu._xvb
    private field_530: number[] | undefined;
    // 858 obf: bootstrap.wu._xvc
    field_493: number;
    // 858 obf: bootstrap.wu._xvd
    private field_531:
        | {
              field_501: number | undefined;
              field_502: unknown;
              field_503: number;
              field_504: number;
              field_505: number;
              u: number;
              textureVertexV: number;
              field_506: number;
              field_507: number;
              field_508: number;
              field_509: number;
              field_510: number;
              field_511: number;
              field_512: number;
              field_513: number;
              field_514: number;
              field_515: number;
              field_516: number | undefined;
              field_517: number;
              specularFactor: number;
          }[][]
        | undefined;
    // 858 obf: bootstrap.wu._fxr
    field_494: number;
    // 858 obf: bootstrap.wu._fxs
    field_495: number[];
    // 858 obf: bootstrap.wu._xve
    field_532: Int32Array | undefined;
    // 858 obf: bootstrap.wu._xvf
    field_496: number;
    // 858 obf: bootstrap.wu._xvg
    field_497: number[];
    // 858 obf: bootstrap.wu._cvo
    alphaMode!: number;
    // 858 obf: bootstrap.wu._dbu
    field_243!: number;
    // 858 obf: bootstrap.wu._dbs
    blendMode!: number;
    // 858 obf: bootstrap.wu._xvi
    field_498!: boolean;
    // 858 obf: bootstrap.wu._dav
    field_235!: boolean;
    // 858 obf: bootstrap.wu._dat
    field_234!: boolean;
    // 858 obf: bootstrap.wu._bon
    arrayBufferData: ArrayBuffer | undefined;
    // 858 obf: bootstrap.wu._boq
    arrayBufferId: WebGLBuffer | null | undefined;
    // 858 obf: bootstrap.wu._bop
    field_499!: number;
    // 858 obf: bootstrap.wu._fye
    indexBufferData: ArrayBuffer | undefined;
    // 858 obf: bootstrap.wu._fze
    indexBufferId: WebGLBuffer | null | undefined;
    // 858 obf: bootstrap.wu._fyf
    field_500!: number;
    // 858 obf: bootstrap.wu._bor
    field_533!: Record<string, unknown>;
    // 858 obf: bootstrap.wu._fxl
    field_534: { field_518: GeometryBatch; batchGroupId: number | undefined }[] | undefined;
    // 858 obf: bootstrap.wu._fxn
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 858 obf: bootstrap.wu._fya
    field_535!: number;
    // 858 obf: bootstrap.wu._fyc
    field_536!: number;

    // 858 obf: bootstrap.wu.<init>
    constructor(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 858 obf: bootstrap._boj
            faceCount: number;
            // 858 obf: bootstrap._xvc
            field_493: number;
            // 858 obf: bootstrap._fxr
            field_494: number;
            // 858 obf: bootstrap._fxs
            field_495: number[];
            // 858 obf: bootstrap._xvf
            field_496: number;
            // 858 obf: bootstrap._xvg
            field_497: number[];
            // 858 obf: bootstrap._cvo
            alphaMode: number;
            // 858 obf: bootstrap._dbu
            field_243: number;
            // 858 obf: bootstrap._dbs
            blendMode: number;
            // 858 obf: bootstrap._xvi
            field_498: boolean;
            // 858 obf: bootstrap._dav
            field_235: boolean;
            // 858 obf: bootstrap._dat
            field_234: boolean;
            // 858 obf: bootstrap._bon
            arrayBufferData: ArrayBuffer;
            // 858 obf: bootstrap._bop
            field_499: number;
            // 858 obf: bootstrap._fye
            indexBufferData: ArrayBuffer;
            // 858 obf: bootstrap._fyf
            field_500: number;
            // 858 obf: bootstrap._fxn
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ) {
        this.faceCount = 0;
        this.field_530 = new Array<number>(0);
        this.field_493 = 0;
        this.field_531 = new Array<
            {
                field_501: number | undefined;
                field_502: unknown;
                field_503: number;
                field_504: number;
                field_505: number;
                u: number;
                textureVertexV: number;
                field_506: number;
                field_507: number;
                field_508: number;
                field_509: number;
                field_510: number;
                field_511: number;
                field_512: number;
                field_513: number;
                field_514: number;
                field_515: number;
                field_516: number | undefined;
                field_517: number;
                specularFactor: number;
            }[]
        >(0);
        this.field_494 = 1;
        this.field_495 = new Array<number>(0);
        this.field_532 = undefined;
        this.field_496 = 1;
        this.field_497 = new Array<number>(0);

        this.field_533 = {};
        this.field_534 = undefined;
        this.batchRanges = undefined;
        this.method_7(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
    }

    // 858 obf: bootstrap.wu._bf
    method_7(
        arg0?: Material,
        arg1?: boolean,
        arg2?: number,
        arg3?: GeometryBatch,
        arg4?: {
            // 858 obf: bootstrap._boj
            faceCount: number;
            // 858 obf: bootstrap._xvc
            field_493: number;
            // 858 obf: bootstrap._fxr
            field_494: number;
            // 858 obf: bootstrap._fxs
            field_495: number[];
            // 858 obf: bootstrap._xvf
            field_496: number;
            // 858 obf: bootstrap._xvg
            field_497: number[];
            // 858 obf: bootstrap._cvo
            alphaMode: number;
            // 858 obf: bootstrap._dbu
            field_243: number;
            // 858 obf: bootstrap._dbs
            blendMode: number;
            // 858 obf: bootstrap._xvi
            field_498: boolean;
            // 858 obf: bootstrap._dav
            field_235: boolean;
            // 858 obf: bootstrap._dat
            field_234: boolean;
            // 858 obf: bootstrap._bon
            arrayBufferData: ArrayBuffer;
            // 858 obf: bootstrap._bop
            field_499: number;
            // 858 obf: bootstrap._fye
            indexBufferData: ArrayBuffer;
            // 858 obf: bootstrap._fyf
            field_500: number;
            // 858 obf: bootstrap._fxn
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg5?: number,
        arg6?: Packet
    ): void {
        if (arg0 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            } else {
                this.alphaMode = arg0.getAlphaMode();
            }
            this.field_243 = arg0.method_118();
            this.blendMode = arg0.getBlendMode();
            this.field_498 = arg0.method_112() > 0;
            this.field_235 = arg0.method_247();
            this.field_234 = arg0.method_246();
        } else if (arg1 !== undefined) {
            if (arg2 !== undefined) {
                this.alphaMode = arg2;
            }
            this.field_243 = 0;
            this.blendMode = BlendMode.NORMAL;
            this.field_498 = false;
            this.field_235 = false;
            this.field_234 = false;
        } else if (arg4 !== undefined) {
            this.faceCount = arg4.faceCount;
            this.field_493 = arg4.field_493;
            this.field_494 = arg4.field_494;
            this.field_495 = arg4.field_495;
            this.field_496 = arg4.field_496;
            this.field_497 = arg4.field_497;
            this.alphaMode = arg4.alphaMode;
            this.field_243 = arg4.field_243;
            this.blendMode = arg4.blendMode;
            this.field_498 = arg4.field_498;
            this.field_235 = arg4.field_235;
            this.field_234 = arg4.field_234;
            this.arrayBufferData = arg4.arrayBufferData;
            this.field_499 = arg4.field_499;
            this.indexBufferData = arg4.indexBufferData;
            this.field_500 = arg4.field_500;
            this.batchRanges = arg4.batchRanges;
        } else if (arg6 !== undefined) {
            this.faceCount = arg6.g2();
            this.field_493 = arg6.g2();
            this.field_494 = arg6.g2();
            this.field_495 = [];
            for (let var1 = 0; var1 < this.field_494 - 1; var1++) {
                this.field_495[arg6.g2()] = arg6.g2();
            }
            this.field_496 = arg6.g2();
            this.field_497 = [];
            for (let var2 = 0; var2 < this.field_496 - 1; var2++) {
                this.field_497[arg6.g2()] = arg6.g2();
            }
            this.alphaMode = arg6.g1();
            this.field_243 = arg6.g1();
            this.blendMode = arg6.g1();
            this.field_535 = arg6.g1();
            this.field_536 = arg6.g1();
            this.field_498 = arg6.g1() === 1;
            this.field_235 = arg6.g1() === 1;
            this.field_234 = arg6.g1() === 1;
            const var3 = arg6.g2();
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
            arg6.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg6.g4());
            arg6.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg3 !== undefined) {
            this.alphaMode = arg3.getAlphaMode();
            this.field_243 = arg3.method_118();
            this.blendMode = arg3.getBlendMode();
            this.field_498 = arg3.method_471();
            this.field_235 = arg3.method_247();
            this.field_234 = arg3.method_246();
            this.field_534 = new Array(0);
            this.method_474(arg3, arg5);
        } else {
            throw new Error('1820 ');
        }
    }

    // 858 obf: bootstrap.wu._jpc
    getFaceCount(): number {
        return this.faceCount;
    }

    // 858 obf: bootstrap.wu._xvk
    method_469(arg0: number): number {
        return this.field_530![arg0];
    }

    // 858 obf: bootstrap.wu._xvm
    method_470(): number {
        return this.field_493;
    }

    // 858 obf: bootstrap.wu._ddu
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: bootstrap.wu._ddv
    method_118(): number {
        return this.field_243;
    }

    // 858 obf: bootstrap.wu._ddt
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: bootstrap.wu._xvn
    method_471(): boolean {
        return this.field_498;
    }

    // 858 obf: bootstrap.wu._lfw
    method_247(): boolean {
        return this.field_235;
    }

    // 858 obf: bootstrap.wu._lfu
    method_246(): boolean {
        return this.field_234;
    }

    // 858 obf: bootstrap.wu._fyn
    method_472(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 858 obf: bootstrap.wu._fyo
    method_473(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 858 obf: bootstrap.wu._fyp
    method_474(arg0: GeometryBatch, arg1?: number): void {
        this.faceCount += arg0.getFaceCount();
        this.field_493 += arg0.method_470();
        this.field_534!.push({
            field_518: arg0,
            batchGroupId: arg1
        });
    }

    // 858 obf: bootstrap.wu._bdb
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        faceCount: number;
        field_493: number;
        field_494: number;
        field_495: number[];
        field_496: number;
        field_497: number[];
        alphaMode: number;
        field_243: number;
        blendMode: number;
        field_498: boolean;
        field_235: boolean;
        field_234: boolean;
        arrayBufferData: ArrayBuffer | undefined;
        field_499: number;
        indexBufferData: ArrayBuffer | undefined;
        field_500: number;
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
            field_493: this.field_493,
            field_494: this.field_494,
            field_495: this.field_495,
            field_496: this.field_496,
            field_497: this.field_497,
            alphaMode: this.alphaMode,
            field_243: this.field_243,
            blendMode: this.blendMode,
            field_498: this.field_498,
            field_235: this.field_235,
            field_234: this.field_234,
            arrayBufferData: var1,
            field_499: this.field_499,
            indexBufferData: var2,
            field_500: this.field_500,
            batchRanges: this.batchRanges
        };
    }

    // 858 obf: bootstrap.wu._fyr
    serializeToPacket(arg0: {
        // 858 obf: bootstrap._ggs
        p2: (arg0: number) => void;

        // 858 obf: bootstrap._ggr
        p1: (arg0: number) => void;

        // 858 obf: bootstrap._jdn
        p4: (arg0: number) => void;

        // 858 obf: bootstrap._jea
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.faceCount);
        arg0.p2(this.field_493);
        arg0.p2(this.field_494);
        for (let var1 = 0; var1 < this.field_495.length; var1++) {
            if (this.field_495[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_495[var1]);
            }
        }
        arg0.p2(this.field_496);
        for (let var2 = 0; var2 < this.field_497.length; var2++) {
            if (this.field_497[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_497[var2]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_243);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_535);
        arg0.p1(this.field_536);
        arg0.p1(this.field_498 ? 1 : 0);
        arg0.p1(this.field_235 ? 1 : 0);
        arg0.p1(this.field_234 ? 1 : 0);
        if (this.batchRanges !== undefined) {
            arg0.p2(this.batchRanges.length);
            for (let var3 = 0; var3 < this.batchRanges.length; var3++) {
                arg0.p4(this.batchRanges[var3].batchGroupId);
                arg0.p4(this.batchRanges[var3].firstVertex);
                arg0.p4(this.batchRanges[var3].batchCount);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 858 obf: bootstrap.wu._fyt
    method_475(): boolean {
        if (this.field_494 > 1 || this.field_496 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: bootstrap.wu._fyv
    method_476(): number {
        return this.field_499 + this.field_500;
    }

    // 858 obf: bootstrap.wu._fyx
    method_477(arg0: GeometryBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_498 !== arg0.method_471()) {
            return false;
        }
        if (this.field_235 !== arg0.method_247()) {
            return false;
        }
        if (this.field_234 !== arg0.method_246()) {
            return false;
        }
        if ((this.faceCount + arg0.getFaceCount()) * 3 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_243 !== arg0.method_118()) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.wu._fyz
    method_478(): void {
        this.field_534!.sort(method_3088);
        this.arrayBufferData = new ArrayBuffer(this.field_493 * field_2938);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.faceCount * 3 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_534!.length; var7++) {
            const var8 = this.field_534![var7].field_518;
            const var9 = this.field_534![var7].batchGroupId;
            const buffer = var8.method_473();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_2938;
            if (var9 !== undefined && (var7 === 0 || this.field_534![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_534!.length - 1 || this.field_534![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_472();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            var1.set(var13, var2);
            var2 += var13.length;
        }
        this.field_494 = 1;
        this.field_495 = [];
        this.field_496 = 1;
        this.field_497 = [];
        this.field_534 = undefined;
    }

    // 858 obf: bootstrap.wu._xvq
    method_479(arg0: number, arg1?: Material, arg2?: number[], arg3?: number, arg4?: number): boolean {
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
            if (this.field_498 !== arg1.method_112() > 0) {
                return false;
            }
            if (this.field_235 !== arg1.method_247()) {
                return false;
            }
            if (this.field_234 !== arg1.method_246()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_243 !== arg1.method_118()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            let var1 = 0;
            if (arg2[0] !== undefined && this.field_495[arg2[0]] === undefined) {
                var1++;
            }
            if (arg2[1] !== undefined && this.field_495[arg2[1]] === undefined) {
                var1++;
            }
            if (arg2[2] !== undefined && this.field_495[arg2[2]] === undefined) {
                var1++;
            }
            if (this.field_494 + var1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_497[arg3] === undefined && this.field_496 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if ((this.faceCount + 1) * 3 > 65535) {
            return false;
        }
        this.field_530!.push(arg0);
        this.faceCount++;
        if (arg2 !== undefined) {
            if (arg2[0] !== undefined && this.field_495[arg2[0]] === undefined) {
                this.field_495[arg2[0]] = this.field_494++;
            }
            if (arg2[1] !== undefined && this.field_495[arg2[1]] === undefined) {
                this.field_495[arg2[1]] = this.field_494++;
            }
            if (arg2[2] !== undefined && this.field_495[arg2[2]] === undefined) {
                this.field_495[arg2[2]] = this.field_494++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_497[arg3] === undefined) {
                this.field_497[arg3] = this.field_496++;
            }
        }
        return true;
    }

    // 858 obf: bootstrap.wu._xvs
    method_480(arg0: {
        // 858 obf: bootstrap._jpp
        method_450: () => unknown;

        // 858 obf: bootstrap._jpq
        method_451: (arg0: unknown) => number;
    }): void {
        if (arg0.method_450()) {
            this.field_530!.sort((arg0_2: unknown, arg1: unknown): number => {
                return arg0.method_451(arg0_2) - arg0.method_451(arg1);
            });
        }
    }

    // 858 obf: bootstrap.wu._xvu
    method_481(
        arg0: {
            // 858 obf: bootstrap._jpw
            method_452: (arg0: number) => number | undefined;

            // 858 obf: bootstrap._jqf
            getFaceMaterial: (arg0: number) => number;

            // 858 obf: bootstrap._jpl
            method_453: (arg0: number) => boolean;

            // 858 obf: bootstrap._jqb
            method_454: (arg0: number, arg1: Material | undefined) => number;

            // 858 obf: bootstrap._jpn
            method_455: (arg0: number) => boolean;

            // 858 obf: bootstrap._jpg
            method_456: (arg0: number) => Float32Array<ArrayBufferLike>;

            // 858 obf: bootstrap._jqh
            method_457: (arg0: number, arg1: Float32Array) => void;

            // 858 obf: bootstrap._bck
            method_458: (arg0: number) => number;

            // 858 obf: bootstrap._jpe
            method_459: (arg0: number, arg1: number) => number;

            // 858 obf: bootstrap._jte
            method_460: (arg0: number) => number;
        },
        arg1: unknown[],
        arg2: { field_529: Float32Array; count: number }[],
        arg3?: TextureAtlasesInfo
    ): void {
        let var1: number | undefined;
        let var2: number;

        let var3: Material | undefined = undefined;

        const var4 = this.field_530!.length * 3;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        const var5 = new Uint16Array(this.indexBufferData);
        const var6 = new Float32Array(6);
        for (let var7 = 0; var7 < this.field_530!.length; var7++) {
            const var8 = this.field_530![var7];
            const var9 = arg0.method_452(var8);
            const var10 = arg0.getFaceMaterial(var8);

            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = 0;
            if (var10 !== undefined) {
                var3 = MaterialManager.getMaterial(var10);
                if (var3 !== undefined) {
                    var11 = var3.method_105();
                    var12 = var3.method_106();
                    if (arg3 !== undefined) {
                        if (var3.method_125()) {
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
                        if (var3.method_126()) {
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

            if (arg0.method_453(var8)) {
                var2 = 0;
            } else {
                var2 = arg0.method_454(var8, var3);
            }
            const var17 = arg0.method_455(var8);
            arg1[var8] = arg0.method_456(var8);
            arg0.method_457(var8, var6);
            const var18 = arg0.method_458(var8);
            let var19 = 0;
            let var20 = 0;
            let var21 = 0;
            let var22 = 0;
            let var23 = 0;
            if (var3 !== undefined) {
                var19 = var3.getRepeatS() === TextureWrapMode.CLAMP || var3.getRepeatS() === TextureWrapMode.field_380 ? 1 : 0;
                var21 = var3.getRepeatS() === TextureWrapMode.REPEAT ? 1 : 0;
                var20 = var3.getRepeatT() === TextureWrapMode.CLAMP || var3.getRepeatT() === TextureWrapMode.field_380 ? 1 : 0;
                var22 = var3.getRepeatT() === TextureWrapMode.REPEAT ? 1 : 0;
                var23 = var3.method_112();
            }
            for (let var24 = 0; var24 < 3; var24++) {
                const var25 = arg0.method_459(var8, var24);
                if (arg2[var25] === undefined) {
                    arg2[var25] = {
                        field_529: vec3.create(arg1[var8] as number[] | Float32Array<ArrayBufferLike> | undefined),
                        count: 1
                    };
                } else {
                    vec3.add(arg2[var25].field_529, arg1[var8] as number[] | Float32Array<ArrayBufferLike>);
                    arg2[var25].count++;
                }
                const var26 = arg0.method_460(var25);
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
                let var31 = this.field_531![var25];
                let var32 = false;
                if (var31 === undefined) {
                    this.field_531![var25] = var31 = new Array<{
                        // 858 obf: bootstrap._xvw
                        field_501: number | undefined;
                        // 858 obf: bootstrap._xvy
                        field_502: unknown;
                        // 858 obf: bootstrap._xvz
                        field_503: number;
                        // 858 obf: bootstrap._bcs
                        field_504: number;
                        // 858 obf: bootstrap._xwa
                        field_505: number;
                        // 858 obf: bootstrap.u
                        u: number;
                        // 858 obf: bootstrap._jnt
                        textureVertexV: number;
                        // 858 obf: bootstrap._xwb
                        field_506: number;
                        // 858 obf: bootstrap._xwd
                        field_507: number;
                        // 858 obf: bootstrap._xwf
                        field_508: number;
                        // 858 obf: bootstrap._xwh
                        field_509: number;
                        // 858 obf: bootstrap._xwi
                        field_510: number;
                        // 858 obf: bootstrap._xwk
                        field_511: number;
                        // 858 obf: bootstrap._xwm
                        field_512: number;
                        // 858 obf: bootstrap._xwo
                        field_513: number;
                        // 858 obf: bootstrap._xwp
                        field_514: number;
                        // 858 obf: bootstrap._xwr
                        field_515: number;
                        // 858 obf: bootstrap._xws
                        field_516: number | undefined;
                        // 858 obf: bootstrap._xwt
                        field_517: number;
                        // 858 obf: bootstrap._fdb
                        specularFactor: number;
                    }>(0);
                    var30 = this.field_493++;
                } else {
                    for (let var33 = 0; var33 < var31.length; var33++) {
                        const var34 = var31[var33];
                        if (var34.field_502 === var9 && var34.field_503 === var10 && var34.field_506 === var19 && var34.field_507 === var20 && var34.field_508 === var21 && var34.field_509 === var22 && var34.u === var27 && var34.textureVertexV === var28 && var34.field_504 === var2 && var34.field_505 === var18 && var34.field_516 === var29 && var34.field_517 === var26 && var34.specularFactor === var23) {
                            var30 = var34.field_501;
                            var32 = true;
                            break;
                        }
                    }
                    if (!var32) {
                        var30 = this.field_493++;
                    }
                }
                if (!var32) {
                    var31.push({
                        field_501: var30,
                        field_502: var9,
                        field_503: var10,
                        field_504: var2,
                        field_505: var18,
                        u: var27,
                        textureVertexV: var28,
                        field_506: var19,
                        field_507: var20,
                        field_508: var21,
                        field_509: var22,
                        field_510: var13,
                        field_511: var14,
                        field_512: var15,
                        field_513: var1,
                        field_514: var11,
                        field_515: var12,
                        field_516: var29,
                        field_517: var26,
                        specularFactor: var23
                    });
                }
                var5[var7 * 3 + var24] = var30!;
            }
        }
    }

    // 858 obf: bootstrap.wu._fzc
    method_482(
        arg0: {
            // 858 obf: bootstrap._jos
            method_461: (arg0: number) => number;

            // 858 obf: bootstrap._jou
            method_462: (arg0: number) => number;

            // 858 obf: bootstrap._jow
            method_463: (arg0: number) => number;

            // 858 obf: bootstrap._bci
            method_236: (arg0: number) => number;
        },
        arg1: { field_529: unknown }[],
        arg2: unknown[],
        arg3: number[],
        arg4: number[]
    ): void;
    method_482(
        this: GeometryBatch,
        arg0: {
            // 858 obf: bootstrap._jos
            method_461: (arg0: number) => number;

            // 858 obf: bootstrap._jou
            method_462: (arg0: number) => number;

            // 858 obf: bootstrap._jow
            method_463: (arg0: number) => number;

            // 858 obf: bootstrap._bci
            method_236: (arg0: number) => number;
        },
        arg1: { field_529: number[] }[],
        arg2: number[][],
        arg3: number[],
        arg4: number[]
    ): void {
        let var1: number[];
        let var2: number;

        this.arrayBufferData = new ArrayBuffer(this.field_493 * field_2938);
        let var3: Float32Array<ArrayBuffer> | undefined = new Float32Array(this.arrayBufferData);
        let var4: Uint16Array<ArrayBuffer> | undefined = new Uint16Array(this.arrayBufferData);
        let var5: Int16Array<ArrayBuffer> | undefined = new Int16Array(this.arrayBufferData);
        let var6: Uint8Array<ArrayBuffer> | undefined = new Uint8Array(this.arrayBufferData);
        for (let var7 = 0; var7 < this.field_531!.length; var7++) {
            const var8 = this.field_531![var7];
            if (var8 === undefined) {
                continue;
            }
            for (let var9 = 0; var9 < var8.length; var9++) {
                const var10 = var8[var9];
                let var11 = var10.field_501! * field_2938;
                let var12 = var11 / 4;
                const var13 = arg0.method_461(var7);
                var3[var12++] = var13;
                const var14 = arg0.method_462(var7);
                var3[var12++] = var14;
                const var15 = arg0.method_463(var7);
                var3[var12++] = var15;

                if (var10.field_516! > -1) {
                    var1 = arg2[var10.field_516!];
                } else {
                    var1 = arg1[var7].field_529;
                }
                this.method_483(var4, 2 * var12++, var1[0], var1[1], var1[2]);
                var3[var12++] = var10.specularFactor;
                var11 = 4 * var12++;

                if (var10.field_504 !== undefined) {
                    var2 = var10.field_504;
                } else {
                    var2 = var10.field_517;
                }
                var6[var11++] = (var2 >> 24) & 255;
                var6[var11++] = (var2 >> 16) & 255;
                var6[var11++] = (var2 >> 8) & 255;
                var6[var11++] = var2 & 255;
                var3[var12++] = var10.u;
                var3[var12++] = var10.textureVertexV;
                let var16 = var12 * 2;
                var4[var16++] = var10.field_510;
                var4[var16++] = var10.field_513;
                let var17 = var10.field_514 * 8192;
                var17 += 32768;
                let var18 = var10.field_515 * 8192;
                var18 += 32768;
                var4[var16++] = var17;
                var4[var16++] = var18;
                var11 = var16 * 2;
                var6[var11++] = var10.field_506;
                var6[var11++] = var10.field_507;
                var6[var11++] = var10.field_508;
                var6[var11++] = var10.field_509;
                var6[var11++] = var10.field_511;
                if (arg0.method_236(var7) !== undefined) {
                    var6[var11++] = this.field_495[arg0.method_236(var7)];
                } else {
                    var6[var11++] = 0;
                }
                if (var10.field_505 !== undefined) {
                    var6[var11++] = this.field_497[var10.field_505];
                } else {
                    var6[var11++] = 0;
                }
                var11++;
                if (var11 % field_2938 !== 0) {
                    throw new Error('1821 ');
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
        this.field_530 = undefined;
        this.field_531 = undefined;
    }

    // 858 obf: bootstrap.wu._xwu
    method_483(arg0: Uint16Array | undefined, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = Math.sqrt(arg2 * arg2 + arg3 * arg3 + arg4 * arg4);
        const var2 = Math.sqrt((arg4 * 8) / var1 + 8);
        const var3 = arg2 / (var1 * var2) + 0.5;
        const var4 = arg3 / (var1 * var2) + 0.5;
        arg0![arg1++] = var3 * 65535;
        arg0![arg1++] = var4 * 65535;
    }

    // 858 obf: bootstrap.wu._bra
    uploadState(arg0: {
        // 858 obf: bootstrap.gl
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
        this.field_499 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_500 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 858 obf: bootstrap.wu._iv
    destroy(arg0?: {
        // 858 obf: bootstrap._mfk
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_533) {
                    var1.deleteVertexArrayOES(this.field_533[var2]);
                }
                this.field_533 = {};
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

    // 858 obf: bootstrap.wu.transform
    transform(arg0: number[] | Float32Array | undefined): void {
        const var1 = field_2938 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_493; var3++) {
            field_2933[0] = var2[var3 * var1 + 0];
            field_2933[1] = var2[var3 * var1 + 1];
            field_2933[2] = var2[var3 * var1 + 2];
            mat4.multiplyVec3(arg0 as number[] | Float32Array<ArrayBufferLike>, field_2933);
            var2[var3 * var1 + 0] = field_2933[0];
            var2[var3 * var1 + 1] = field_2933[1];
            var2[var3 * var1 + 2] = field_2933[2];
        }
    }

    // 858 obf: bootstrap.wu.translate
    translate(arg0: number[]): void {
        const var1 = field_2938 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_493; var3++) {
            var2[var3 * var1 + 0] += arg0[0];
            var2[var3 * var1 + 1] += arg0[1];
            var2[var3 * var1 + 2] += arg0[2];
        }
    }

    // 858 obf: bootstrap.wu.rotate
    rotate(arg0: number[] | Float32Array, arg1: boolean): void {
        const var1 = field_2938 / 4;
        const var2 = field_2938 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_493; var5++) {
            field_2933[0] = var3[var5 * var1 + 0];
            field_2933[1] = var3[var5 * var1 + 1];
            field_2933[2] = var3[var5 * var1 + 2];
            quat4.multiplyVec3(arg0, field_2933);
            var3[var5 * var1 + 0] = field_2933[0];
            var3[var5 * var1 + 1] = field_2933[1];
            var3[var5 * var1 + 2] = field_2933[2];
            if (arg1) {
                field_2933[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_2933[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_2933[2] = 0;
                const var6 = vec3.dot(field_2933, field_2933);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_2933[0] *= var7;
                field_2933[1] *= var7;
                field_2933[2] = 1 - var6 / 2;
                quat4.multiplyVec3(arg0, field_2933);
                this.method_483(var4, var5 * var2 + 6, field_2933[0], field_2933[1], field_2933[2]);
            }
        }
    }

    // 858 obf: bootstrap.wu._fzg
    zoneAngle(arg0: number, arg1: boolean): void {
        const var1 = field_2938 / 4;
        const var2 = field_2938 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        let var4: Uint16Array | undefined;
        if (arg1) {
            const buffer = this.arrayBufferData;
            var4 = buffer ? new Uint16Array(buffer) : new Uint16Array();
        }
        for (let var5 = 0; var5 < this.field_493; var5++) {
            field_2933[0] = var3[var5 * var1 + 0];
            field_2933[2] = var3[var5 * var1 + 2];
            if (arg0 == 1) {
                var3[var5 * var1 + 0] = field_2933[2];
                var3[var5 * var1 + 2] = -field_2933[0];
            } else if (arg0 == 2) {
                var3[var5 * var1 + 0] = -field_2933[0];
                var3[var5 * var1 + 2] = -field_2933[2];
            } else if (arg0 == 3) {
                var3[var5 * var1 + 0] = -field_2933[2];
                var3[var5 * var1 + 2] = field_2933[0];
            }

            if (arg1) {
                field_2933[0] = var4![var5 * var2 + 6] / 16384 - 2;
                field_2933[1] = var4![var5 * var2 + 7] / 16384 - 2;
                field_2933[2] = 0;
                const var6 = vec3.dot(field_2933, field_2933);
                const var7 = Math.sqrt(1 - var6 / 4);
                field_2933[0] *= var7;
                field_2933[1] *= var7;
                field_2933[2] = 1 - var6 / 2;
                if (arg0 == 1) {
                    const var8 = field_2933[2];
                    field_2933[2] = -field_2933[0];
                    field_2933[0] = var8;
                } else if (arg0 == 2) {
                    field_2933[0] = -field_2933[0];
                    field_2933[2] = -field_2933[2];
                } else if (arg0 == 3) {
                    const var9 = -field_2933[2];
                    field_2933[2] = field_2933[0];
                    field_2933[0] = var9;
                }

                this.method_483(var4, var5 * var2 + 6, field_2933[0], field_2933[1], field_2933[2]);
            }
        }
    }

    // 858 obf: bootstrap.wu._fzi
    method_484(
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
    method_484(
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
        const var1 = field_2938 / 4;
        const buffer = this.arrayBufferData;
        const var2 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var3 = 0; var3 < this.field_493; var3++) {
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

    // 858 obf: bootstrap.wu._fzj
    method_485(arg0: {
        // 858 obf: bootstrap._qir
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 858 obf: bootstrap._qis
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = field_2938 / 2;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var4 = buffer2 ? new Uint16Array(buffer2) : new Uint16Array();
        for (let var5 = 0; var5 < this.field_493; var5++) {
            const var6 = var4[var5 * var2 + 16];
            const var7 = var3[var5 * field_2938 + 44] === 1;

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

    // 858 obf: bootstrap.wu._ij
    gatherDrawCommands(
        arg0: {
            // 858 obf: bootstrap._qci
            method_464: () => number;
            // 858 obf: bootstrap._bsf
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 858 obf: bootstrap.id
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
            // 858 obf: bootstrap._blr
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown;
    gatherDrawCommands(
        this: GeometryBatch,
        arg0: {
            // 858 obf: bootstrap._qci
            method_464: () => number;
            // 858 obf: bootstrap._bsf
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: EffectState,
        arg3: {
            // 858 obf: bootstrap.id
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
            // 858 obf: bootstrap._blr
            isModifiesAlpha: () => boolean;
        },
        arg12: unknown
    ): unknown {
        field_2935.reset();
        arg4.copyState(field_2935);
        let var1 = false;
        let var2: number = DrawCommandPriority.field_485;
        if ((field_2935.isEnabled(EffectType.field_217) || field_2935.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_2935.isEnabled(EffectType.DISTANCE_FOG) || (arg9 !== undefined && arg9[3] < 0) || (arg11 !== undefined && arg11.isModifiesAlpha()))) {
            var1 = true;
            var2 = DrawCommandPriority.field_486;
        }
        if (this.field_234 || !arg2.method_443()) {
            field_2935.disable(EffectType.field_206);
            field_2935.disable(EffectType.field_207);
            field_2935.disable(EffectType.SPECULAR_LIGHTING);
            field_2935.disable(EffectType.POINT_LIGHTING);
            field_2935.disable(EffectType.SHADOW_MAP);
            field_2935.enable(EffectType.field_208);
        }
        if ((field_2935.isEnabled(EffectType.field_217) || field_2935.isEnabled(EffectType.TEXTURE_ATLAS)) && field_2935.isDisabled(EffectType.field_223) && field_2935.isDisabled(EffectType.field_218)) {
            if (this.field_498 === true) {
                if (field_2935.isEnabled(EffectType.field_207)) {
                    field_2935.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_2935.enable(EffectType.field_227);
                }
            }
            if (this.field_235) {
                if (arg2.isEffectEnabled(EffectId.field_324)) {
                    field_2935.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_2935.enable(EffectType.field_227);
                }
            }
        }
        const var3 = this.field_243;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_2935.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_2935.enable(EffectType.field_226);
        }

        const var4 = ShaderManager.getShader(arg3.id, field_2935);
        const var5 = var4.getEffectList();
        const var6 = DrawCommandPool.allocate(DrawCommandType.field_467, method_3089);
        const var7 = EffectManager.getEffectState();
        const var8 = var7!.getEffect(EffectId.POINTLIGHT);
        const var9 = var8.method_369();
        let var10 = -1;
        if (var1) {
            var10 = arg0.method_464();
        }
        (var6 as { field_412: boolean }).field_412 = var1;
        (var6 as { field_413: number }).field_413 = var10;
        (var6 as { shaderTypeID: unknown }).shaderTypeID = var4.getID();
        (var6 as { field_312: unknown }).field_312 = var5;
        (var6 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var6 as { field_518: GeometryBatch }).field_518 = this;
        (var6 as { field_519: unknown }).field_519 = var8;
        (var6 as { field_520: unknown }).field_520 = var9;
        (var6 as { field_521: unknown }).field_521 = var4;
        (var6 as { field_522: boolean }).field_522 = var1;
        (var6 as { field_33: unknown }).field_33 = arg1;
        (var6 as { priority: number }).priority = var2;
        (var6 as { viewTransforms: EffectState }).viewTransforms = arg2;
        (
            var6 as {
                field_311: {
                    // 858 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_311 = arg3;
        (var6 as { field_243: number }).field_243 = var3;
        (var6 as { field_336: unknown }).field_336 = arg5;
        (var6 as { field_523: unknown }).field_523 = arg6;
        (var6 as { field_524: unknown }).field_524 = arg7;
        (var6 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg8;
        (var6 as { field_525: number[] }).field_525 = arg9;
        (var6 as { field_526: unknown }).field_526 = arg10;
        (
            var6 as {
                field_527: {
                    // 858 obf: bootstrap._blr
                    isModifiesAlpha: () => boolean;
                };
            }
        ).field_527 = arg11;
        (var6 as { field_528: unknown }).field_528 = arg12;
        return var6;
    }

    // 858 obf: bootstrap.wu._bsi
    method_486(
        arg0: typeof RT7Core,
        arg1: EffectState,
        arg2: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: TextureAtlasesInfo | undefined,
        arg8: number[],
        arg9: number,
        arg10: AnimationFrameRT7,
        arg11: number[]
    ): boolean {
        field_2935.reset();
        arg3.copyState(field_2935);
        let var1 = false;
        if ((field_2935.isEnabled(EffectType.field_217) || field_2935.isEnabled(EffectType.TEXTURE_ATLAS)) && (this.alphaMode === AlphaMode.BLENDED || field_2935.isEnabled(EffectType.DISTANCE_FOG) || (arg8 !== undefined && arg8[3] < 0) || (arg10 !== undefined && arg10.isModifiesAlpha()))) {
            var1 = true;
        }
        if (this.field_234 || !arg1.method_443()) {
            field_2935.disable(EffectType.field_206);
            field_2935.disable(EffectType.field_207);
            field_2935.disable(EffectType.SPECULAR_LIGHTING);
            field_2935.disable(EffectType.POINT_LIGHTING);
            field_2935.disable(EffectType.SHADOW_MAP);
            field_2935.enable(EffectType.field_208);
        }
        if ((field_2935.isEnabled(EffectType.field_217) || field_2935.isEnabled(EffectType.TEXTURE_ATLAS)) && field_2935.isDisabled(EffectType.field_218) && field_2935.isDisabled(EffectType.field_223)) {
            if (this.field_498 === true) {
                if (field_2935.isEnabled(EffectType.field_207)) {
                    field_2935.enable(EffectType.SPECULAR_LIGHTING);
                } else {
                    field_2935.enable(EffectType.field_227);
                }
            }
            if (this.field_235) {
                if (arg1.isEffectEnabled(EffectId.field_324)) {
                    field_2935.enable(EffectType.ENVIRONMENT_CUBE);
                } else {
                    field_2935.enable(EffectType.field_227);
                }
            }
        }
        const var2 = this.field_243;
        if (this.alphaMode === AlphaMode.TESTED) {
            field_2935.enable(EffectType.ALPHA_ENABLED);
        } else if (var1) {
            field_2935.enable(EffectType.field_226);
        }

        const var3 = ShaderManager.getShader(arg2.id, field_2935);
        const var4 = var3.getEffectList();
        const var5 = var4.method_151(field_2935);
        (
            this.method_468 as ((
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
                typeof this.method_468
        )(var3, var1, arg0, arg1, arg2, var4, var2, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return var5;
    }

    // 858 obf: bootstrap.wu._xwx
    method_487(): void {
        let var1 = 0;
        for (let var2 = 0; var2 < this.field_495.length; var2++) {
            if (this.field_495[var2] !== undefined) {
                var1++;
            }
        }
        this.field_532 = new Int32Array(var1 * 2);
        let var3 = 0;
        for (let var4 = 0; var4 < this.field_495.length; var4++) {
            if (this.field_495[var4] == undefined) {
                continue;
            }
            this.field_532[var3++] = var4;
            this.field_532[var3++] = this.field_495[var4];
        }
        (this.field_495 as number[] & { field_532: Int32Array<ArrayBufferLike> }).field_532 = this.field_532;
    }

    // 858 obf: bootstrap.wu._xwy
    method_488(
        arg0: {
            // 858 obf: bootstrap._urm
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: EffectList,
        arg2: {
            // 858 obf: bootstrap._xjt
            method_432: (arg0: {
                // 858 obf: bootstrap._urm
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 858 obf: bootstrap._xkg
            method_446: (
                arg0: number,
                arg1: {
                    // 858 obf: bootstrap._urm
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 858 obf: bootstrap._krk
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_225: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg3?: unknown
    ): void {
        if (arg1.isEnabled(EffectType.field_209)) {
        } else if (arg1.isEnabled(EffectType.field_223)) {
        } else if (arg1.isEnabled(EffectType.field_218)) {
        } else {
            if ((!arg1.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg1.isEnabled(EffectType.field_206)) || arg1.isEnabled(EffectType.field_207)) {
                arg2.method_432(arg0);
            }
            if (arg1.isEnabled(EffectType.POINT_LIGHTING)) {
                arg2.method_446(EffectId.POINTLIGHT, arg0);
            }
            if (arg1.isEnabled(EffectType.SHADOW_MAP)) {
                const var1 = arg2.getEffect(EffectId.SUNLIGHT_SHADOWS);
                arg0.setUniform(ShaderElement.uSunlightViewMatrix, var1.geSuntLightViewMatrix());
                var1.method_225(arg0);
            }
            if (arg1.isEnabled(EffectType.DISTANCE_FOG)) {
                arg2.method_446(EffectId.field_344, arg0);
            }
            if (arg1.isEnabled(EffectType.field_210)) {
                arg2.method_446(EffectId.field_347, arg0);
            }
            if (arg1.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg2.method_446(EffectId.LIGHT_SCATTERING, arg0);
            }
            if (arg1.isEnabled(EffectType.field_211)) {
                arg2.method_446(EffectId.field_211, arg0);
            }
            if (arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                arg2.method_446(EffectId.field_324, arg0);
            }
        }

        if (arg1.isEnabled(EffectType.field_214)) {
            arg0.setUniform(ShaderElement.field_146, ReflectionManager.method_262());
        }
    }

    // 858 obf: bootstrap.wu._xxa
    method_489(
        arg0: {
            // 858 obf: bootstrap._urm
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
        if (arg1.isEnabled(EffectType.field_209) || (!arg1.isEnabled(EffectType.field_223) && !arg1.isEnabled(EffectType.field_218) && (arg1.isEnabled(EffectType.field_206) || arg1.isEnabled(EffectType.field_207) || arg1.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            arg0.setUniform(ShaderElement.field_100, arg4);
        }
        if (arg1.isEnabled(EffectType.TEXTURE_ATLAS)) {
            (
                TextureAtlasManager.bindTextureAtlases as ((
                    arg0_2: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                    arg1: typeof arg0
                ) => void) &
                    typeof TextureAtlasManager.bindTextureAtlases
            )(arg2 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, arg0);
            arg0.setUniform(ShaderElement.field_110, arg5 / 50);
        }
        if (arg1.isEnabled(EffectType.field_217)) {
            if (arg6 !== undefined) {
                arg0.setUniform(ShaderElement.field_158, arg6);
            } else {
                arg0.setUniform(ShaderElement.field_158, field_2934);
            }
        }
    }

    // 858 obf: bootstrap.wu._xxc
    method_490(
        arg0: {
            // 858 obf: bootstrap._urm
            setUniform: (arg0: unknown, arg1: Float32Array) => void;
        },
        arg1: EffectList,
        arg2: {
            // 858 obf: bootstrap._gfy
            method_466: (arg0: number[], arg1: number, arg2: Float32Array) => void;

            // 858 obf: bootstrap._gga
            method_467: (arg0: number[], arg1: Float32Array) => void;
        }
    ): void {
        if (arg1.isEnabled(EffectType.field_212)) {
            if (this.field_495 !== undefined && this.field_532 === undefined) {
                this.method_487();
            }
            if (this.field_494 > 1) {
                arg2.method_466(this.field_495, -1, field_2936);
            }
            arg0.setUniform(ShaderElement.uBoneTransforms, field_2936);
            if (arg1.isEnabled(EffectType.field_217)) {
                if (this.field_496 > 1) {
                    arg2.method_467(this.field_497, field_2937);
                }
                arg0.setUniform(ShaderElement.uLabelDeltas, field_2937);
            }
        }
    }

    // 858 obf: bootstrap.wu._xxe
    method_491(
        arg0: {
            // 858 obf: bootstrap._urm
            setUniform: (arg0: unknown, arg1: number) => void;
        },
        arg1: EffectList,
        arg2: number
    ): void {
        if (arg1.isEnabled(EffectType.ALPHA_ENABLED)) {
            arg0.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, arg2 - 0.5) / 255);
        }
    }

    // 858 obf: bootstrap.wu._bsj
    method_468(
        arg0: {
            // 858 obf: bootstrap._uqy
            getAttributeLocation: (arg0: number) => number;

            // 858 obf: bootstrap._urm
            setUniform: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: boolean,
        arg2: {
            // 858 obf: bootstrap.gl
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

            // 858 obf: bootstrap._mht
            setBlendState: (arg0: boolean) => void;

            // 858 obf: bootstrap._mfk
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };

            // 858 obf: bootstrap._mkr
            incrementEnabledVAttAttrCount: () => void;

            // 858 obf: bootstrap._mib
            getViewportSize: () => unknown;
            // 858 obf: bootstrap._mgt
            polygonMode: number;

            // 858 obf: bootstrap._mju
            incrementActiveBatchesCount: () => void;

            // 858 obf: bootstrap._mkb
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg3: {
            // 858 obf: bootstrap._xjt
            method_432: (arg0: {
                // 858 obf: bootstrap._urm
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;

            // 858 obf: bootstrap._xkg
            method_446: (
                arg0: number,
                arg1: {
                    // 858 obf: bootstrap._urm
                    setUniform: (arg0: unknown, arg1: unknown) => void;
                }
            ) => void;

            // 858 obf: bootstrap._krk
            getEffect: (arg0: number) => {
                geSuntLightViewMatrix: () => Float32Array<ArrayBufferLike>;
                method_225: (arg0: { setUniform: (arg0: unknown, arg1: unknown) => unknown }) => void;
            };
        },
        arg4: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg5: EffectList,
        arg6: number,
        arg7: {
            // 858 obf: bootstrap._jkt
            method_465: (
                arg0: {
                    // 858 obf: bootstrap._uqy
                    getAttributeLocation: (arg0: number) => number;

                    // 858 obf: bootstrap._urm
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
        arg13: AnimationFrameRT7,
        arg14?: number[]
    ): void {
        const var1 = arg2.gl;
        arg2.setBlendState(arg1);
        const var2 = arg2.getOESVaoExt();
        let var3 = this.field_533[String(arg5)];
        (ShaderManager.bindShader as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof ShaderManager.bindShader)(
            arg0,
            var2 === undefined || var3 === undefined
        );
        if (var3 !== undefined) {
            var2.bindVertexArrayOES(var3);
        } else {
            if (var2 !== undefined) {
                var3 = this.field_533[String(arg5)] = var2.createVertexArrayOES();
                var2.bindVertexArrayOES(var3);
                arg2.incrementEnabledVAttAttrCount();
                var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id));
                if (arg5.isEnabled(EffectType.field_209)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_188.id));
                } else if (arg5.isEnabled(EffectType.field_223)) {
                } else if (arg5.isEnabled(EffectType.field_218)) {
                } else if (arg5.isEnabled(EffectType.field_206) || arg5.isEnabled(EffectType.field_207) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_188.id));
                    if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                        arg2.incrementEnabledVAttAttrCount();
                        var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_204.id));
                    }
                }

                if (arg5.isEnabled(EffectType.field_217)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_189.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_193.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_203.id));
                }
                if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_212)) {
                    arg2.incrementEnabledVAttAttrCount();
                    var1.enableVertexAttribArray(arg0.getAttributeLocation(ShaderElement.field_190.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 3, var1.FLOAT, false, field_2938, 0);
            if (arg5.isEnabled(EffectType.field_212)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_190.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_2938,
                    44
                );
            }
            if (arg5.isEnabled(EffectType.field_209)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_188.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_2938,
                    12
                );
            } else if (arg5.isEnabled(EffectType.field_223)) {
            } else if (arg5.isEnabled(EffectType.field_218)) {
            } else if (arg5.isEnabled(EffectType.field_206) || arg5.isEnabled(EffectType.field_207) || arg5.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_188.id),
                    2,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_2938,
                    12
                );
                if (arg5.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_204.id), 1, var1.FLOAT, false, field_2938, 16);
                }
            }

            if (arg5.isEnabled(EffectType.field_217)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_189.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    true,
                    field_2938,
                    20
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.field_193.id), 2, var1.FLOAT, false, field_2938, 24);
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id),
                    4,
                    var1.UNSIGNED_SHORT,
                    false,
                    field_2938,
                    32
                );
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_203.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_2938,
                    40
                );
            }
            if (arg5.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg5.isEnabled(EffectType.field_212)) {
                var1.vertexAttribPointer(
                    arg0.getAttributeLocation(ShaderElement.field_190.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_2938,
                    44
                );
            }
        }
        arg7.method_465(arg0, arg5);
        this.method_488(arg0, arg5, arg3, arg2.getViewportSize());
        this.method_489(arg0, arg5, arg10, arg8, arg9, arg12, arg11);
        this.method_490(arg0, arg5, arg13);
        this.method_491(arg0, arg5, arg6);
        if (arg14 !== undefined && this.batchRanges !== undefined) {
            let var4 = 0;
            let var5 = 0;
            for (let var6 = 0; var6 < this.batchRanges.length; var6++) {
                const var7 = this.batchRanges[var6];
                const var8 = arg14[var7.batchGroupId] === 0;
                if (!var8) {
                    if (var5 > 0) {
                        var1.drawElements(arg2.polygonMode, var7.firstVertex - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.firstVertex - var4) / 3);
                    }
                    var4 = var7.batchCount;
                    var5 = 0;
                } else if (var8) {
                    if (var6 === this.batchRanges.length - 1) {
                        var1.drawElements(arg2.polygonMode, var7.batchCount - var4, var1.UNSIGNED_SHORT, var4 * 2);
                        arg2.incrementActiveBatchesCount();
                        arg2.incrementTrianglesCount((var7.batchCount - var4) / 3);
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

// 858 obf: bootstrap.wu.n
method_3088 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 858 obf: bootstrap.wu.h
class GeometryBatchHInstanceImpl {
    // 858 obf: bootstrap.wu.h._xvp
    field_518:
        | {
              method_468: (
                  arg0: undefined,
                  arg1: undefined,
                  arg2: { method_194: () => void } | undefined,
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
    // 858 obf: bootstrap.wu.h._bre
    field_519: { method_371: (arg0: undefined) => void } | undefined;
    // 858 obf: bootstrap.wu.h._fzk
    field_520: undefined;
    // 858 obf: bootstrap.wu.h._brr
    field_521: undefined;
    // 858 obf: bootstrap.wu.h._xwv
    field_522: undefined;
    // 858 obf: bootstrap.wu.h._bg
    field_33: { method_194: () => void } | undefined;
    // 858 obf: bootstrap.wu.h._fzl
    viewTransforms: undefined;
    // 858 obf: bootstrap.wu.h._dut
    field_311: undefined;
    // 858 obf: bootstrap.wu.h._dbu
    field_243: undefined;
    // 858 obf: bootstrap.wu.h._brh
    field_336: undefined;
    // 858 obf: bootstrap.wu.h._bri
    field_523: undefined;
    // 858 obf: bootstrap.wu.h._brk
    field_524: undefined;
    // 858 obf: bootstrap.wu.h._bol
    textureAtlasesInfo: undefined;
    // 858 obf: bootstrap.wu.h._brl
    field_525: undefined;
    // 858 obf: bootstrap.wu.h._wmz
    field_526: undefined;
    // 858 obf: bootstrap.wu.h._frq
    field_527: undefined;
    // 858 obf: bootstrap.wu.h._fzn
    field_528: undefined;
    // 858 obf: bootstrap.mp._brb
    shaderTypeID: unknown;
    // 858 obf: bootstrap.mp._duv
    field_312: unknown;
    // 858 obf: bootstrap.mp._bsf
    drawEyeDepth!: number;
    // 858 obf: bootstrap.mp._fzp
    field_412!: boolean;
    // 858 obf: bootstrap.mp._ozu
    field_413!: number;
    // 858 obf: bootstrap.mp._fzr
    field_414!: boolean;

    // 858 obf: bootstrap.wu.h.<init>
    constructor() {
        (BrowserRuntime.method_15 as (arg0: GeometryBatchHInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_518 = undefined;
        this.field_519 = undefined;
        this.field_520 = undefined;
        this.field_521 = undefined;
        this.field_522 = undefined;
        this.field_33 = undefined;
        this.viewTransforms = undefined;
        this.field_311 = undefined;
        this.field_243 = undefined;
        this.field_336 = undefined;
        this.field_523 = undefined;
        this.field_524 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_525 = undefined;
        this.field_526 = undefined;
        this.field_527 = undefined;
        this.field_528 = undefined;
    }

    // 858 obf: bootstrap.wu.h._bcc
    execute(): void {
        this.field_519!.method_371(this.field_520);
        this.field_518!.method_468(
            this.field_521,
            this.field_522,
            this.field_33,
            this.viewTransforms,
            this.field_311,
            this.field_312,
            this.field_243,
            this.field_336,
            this.field_523,
            this.field_524,
            this.textureAtlasesInfo,
            this.field_525,
            this.field_526,
            this.field_527,
            this.field_528
        );
        this.field_33!.method_194();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: bootstrap.wu.d
const method_3089 = () => {
    return new GeometryBatchHInstanceImpl();
};
