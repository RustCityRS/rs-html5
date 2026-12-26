import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';

import type { Material } from '../materials/Material';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { EffectList } from '../effects/EffectList';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { TextureWrapMode } from '../../graphicutils/textureatlas/TextureWrapMode';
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

// 858 obf: bootstrap.ht.a
type BillboardBatchAInstance = BillboardBatchAInstanceImpl;

// 858 obf: bootstrap.ht.n
let method_3090: (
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

// 858 obf: bootstrap.ht.e
let field_2939: number;

// 858 obf: bootstrap.ht.h
const field_2940 = new Float32Array(3);
// 858 obf: bootstrap.ht.m
const field_2941 = new Float32Array(4);
// 858 obf: bootstrap.ht.d
const field_2942 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_2939 = 0; field_2939 < 16; field_2939++) {
    field_2942[field_2939] = AnimationConstants.boneMatrixBuffer[field_2939];
}
// 858 obf: bootstrap.ht.b
const field_2943 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_2939 = 0; field_2939 < 4; field_2939++) {
    field_2943[field_2939] = AnimationConstants.field_272[field_2939];
}
// 858 obf: bootstrap.ht.k
const field_2944 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_273);
for (field_2939 = 0; field_2939 < AnimationConstants.field_273; field_2939++) {
    field_2944[field_2939] = AnimationConstants.field_274[field_2939];
}
// 858 obf: bootstrap.ht.i
let field_2945 = 0;
field_2945 += 16;
field_2945 += 4;
field_2945 += 16;
field_2945 += 4;
field_2945 += 1;
field_2945 += 3;
field_2945 += 4;
// 858 obf: bootstrap.ht
export class BillboardBatch {
    // 858 obf: bootstrap.ht._vh
    readonly field_542: boolean;
    // 858 obf: bootstrap.ht._fxo
    field_233!: number;
    // 858 obf: bootstrap.ht._fxp
    field_543!:
        | {
              method_98: () => { getMaterialID: () => number; method_88: () => number; method_89: () => number };
              getRGBA: () => number;
              method_492: () => number[];
              method_493: () => number;
              method_236: () => number | undefined;
              method_458: () => unknown;
              method_494: () => unknown;
          }[]
        | null;
    // 858 obf: bootstrap.ht._fxr
    field_494!: number;
    // 858 obf: bootstrap.ht._fxs
    field_495!: number[];
    // 858 obf: bootstrap.ht._fxu
    field_537!: number;
    // 858 obf: bootstrap.ht._fxv
    field_538!: number[];
    // 858 obf: bootstrap.ht._fxx
    field_539!: number;
    // 858 obf: bootstrap.ht._fxz
    field_540!: number[];
    // 858 obf: bootstrap.ht._cvo
    alphaMode!: number;
    // 858 obf: bootstrap.ht._dbu
    field_243!: number;
    // 858 obf: bootstrap.ht._dbs
    blendMode!: number;
    // 858 obf: bootstrap.ht._fya
    field_535!: number;
    // 858 obf: bootstrap.ht._fyc
    field_536!: number;
    // 858 obf: bootstrap.ht._bon
    arrayBufferData: ArrayBuffer | undefined;
    // 858 obf: bootstrap.ht._boq
    arrayBufferId: WebGLBuffer | null | undefined;
    // 858 obf: bootstrap.ht._bop
    field_499!: number;
    // 858 obf: bootstrap.ht._fye
    indexBufferData: ArrayBuffer | undefined;
    // 858 obf: bootstrap.ht._fze
    indexBufferId: WebGLBuffer | null | undefined;
    // 858 obf: bootstrap.ht._fyf
    field_500!: number;
    // 858 obf: bootstrap.ht._fxl
    field_534: { field_541: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 858 obf: bootstrap.ht._fxn
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 858 obf: bootstrap.ht._bor
    field_533!: Record<string, unknown>;

    // 858 obf: bootstrap.ht.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 858 obf: bootstrap._fxo
            field_233: number;
            // 858 obf: bootstrap._fxr
            field_494: number;
            // 858 obf: bootstrap._fxs
            field_495: number[];
            // 858 obf: bootstrap._fxu
            field_537: number;
            // 858 obf: bootstrap._fxv
            field_538: number[];
            // 858 obf: bootstrap._fxx
            field_539: number;
            // 858 obf: bootstrap._fxz
            field_540: number[];
            // 858 obf: bootstrap._cvo
            alphaMode: number;
            // 858 obf: bootstrap._dbu
            field_243: number;
            // 858 obf: bootstrap._dbs
            blendMode: number;
            // 858 obf: bootstrap._fya
            field_535: number;
            // 858 obf: bootstrap._fyc
            field_536: number;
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
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_542 = false;

        this.field_534 = undefined;
        this.batchRanges = undefined;
        this.field_533 = {};
        this.method_7(arg0, arg1, arg2, arg3, arg4);
    }

    // 858 obf: bootstrap.ht._bf
    method_7(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 858 obf: bootstrap._fxo
            field_233: number;
            // 858 obf: bootstrap._fxr
            field_494: number;
            // 858 obf: bootstrap._fxs
            field_495: number[];
            // 858 obf: bootstrap._fxu
            field_537: number;
            // 858 obf: bootstrap._fxv
            field_538: number[];
            // 858 obf: bootstrap._fxx
            field_539: number;
            // 858 obf: bootstrap._fxz
            field_540: number[];
            // 858 obf: bootstrap._cvo
            alphaMode: number;
            // 858 obf: bootstrap._dbu
            field_243: number;
            // 858 obf: bootstrap._dbs
            blendMode: number;
            // 858 obf: bootstrap._fya
            field_535: number;
            // 858 obf: bootstrap._fyc
            field_536: number;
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
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_233 = 0;
            this.field_543 = new Array<{
                method_98: () => { getMaterialID: () => number; method_88: () => number; method_89: () => number };
                getRGBA: () => number;
                method_492: () => number[];
                method_493: () => number;
                method_236: () => number | undefined;
                method_458: () => unknown;
                method_494: () => unknown;
            }>(0);
            this.field_494 = 1;
            this.field_495 = [];
            this.field_537 = 1;
            this.field_538 = [];
            this.field_539 = 1;
            this.field_540 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_243 = arg0.method_118();
            this.blendMode = arg0.getBlendMode();
            this.field_535 = arg0.getRepeatS();
            this.field_536 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_233 = arg2.field_233;
            this.field_494 = arg2.field_494;
            this.field_495 = arg2.field_495;
            this.field_537 = arg2.field_537;
            this.field_538 = arg2.field_538;
            this.field_539 = arg2.field_539;
            this.field_540 = arg2.field_540;
            this.alphaMode = arg2.alphaMode;
            this.field_243 = arg2.field_243;
            this.blendMode = arg2.blendMode;
            this.field_535 = arg2.field_535;
            this.field_536 = arg2.field_536;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_499 = arg2.field_499;
            this.indexBufferData = arg2.indexBufferData;
            this.field_500 = arg2.field_500;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_233 = arg4.g2();
            this.field_494 = arg4.g2();
            this.field_495 = [];
            for (let var1 = 0; var1 < this.field_494 - 1; var1++) {
                this.field_495[arg4.g2()] = arg4.g2();
            }
            this.field_537 = arg4.g2();
            this.field_538 = [];
            for (let var2 = 0; var2 < this.field_537 - 1; var2++) {
                this.field_538[arg4.g2()] = arg4.g2();
            }
            this.field_539 = arg4.g2();
            this.field_540 = [];
            for (let var3 = 0; var3 < this.field_539 - 1; var3++) {
                this.field_540[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_243 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_535 = arg4.g1();
            this.field_536 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(var4);
                for (let var5 = 0; var5 < this.batchRanges.length; var5++) {
                    this.batchRanges[var5] = {
                        batchGroupId: arg4.g4(),
                        firstVertex: arg4.g4(),
                        batchCount: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_233 = 0;
            this.field_543 = new Array<{
                method_98: () => { getMaterialID: () => number; method_88: () => number; method_89: () => number };
                getRGBA: () => number;
                method_492: () => number[];
                method_493: () => number;
                method_236: () => number | undefined;
                method_458: () => unknown;
                method_494: () => unknown;
            }>(0);
            this.field_494 = 1;
            this.field_495 = [];
            this.field_537 = 1;
            this.field_538 = [];
            this.field_539 = 1;
            this.field_540 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_243 = arg1.method_118();
            this.blendMode = arg1.getBlendMode();
            this.field_535 = arg1.method_496();
            this.field_536 = arg1.method_497();
            this.field_534 = new Array(0);
            this.method_474(arg1, arg3);
        } else {
            throw new Error('1053 ');
        }
    }

    // 858 obf: bootstrap.ht._fyj
    method_93(): number {
        return this.field_233;
    }

    // 858 obf: bootstrap.ht._ddu
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: bootstrap.ht._ddv
    method_118(): number {
        return this.field_243;
    }

    // 858 obf: bootstrap.ht._ddt
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: bootstrap.ht._fyl
    method_496(): number {
        return this.field_535;
    }

    // 858 obf: bootstrap.ht._fym
    method_497(): number {
        return this.field_536;
    }

    // 858 obf: bootstrap.ht._fyn
    method_472(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 858 obf: bootstrap.ht._fyo
    method_473(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 858 obf: bootstrap.ht._fyp
    method_474(arg0: BillboardBatch, arg1?: number): void {
        this.field_233 += arg0.method_93();
        if (this.field_534 === undefined) {
            this.field_534 = new Array(0);
        }
        this.field_534.push({
            field_541: arg0,
            batchGroupId: arg1
        });
    }

    // 858 obf: bootstrap.ht._bdb
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_233: number;
        field_494: number;
        field_495: number[];
        field_537: number;
        field_538: number[];
        field_539: number;
        field_540: number[];
        alphaMode: number;
        field_243: number;
        blendMode: number;
        field_535: number;
        field_536: number;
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
            field_233: this.field_233,
            field_494: this.field_494,
            field_495: this.field_495,
            field_537: this.field_537,
            field_538: this.field_538,
            field_539: this.field_539,
            field_540: this.field_540,
            alphaMode: this.alphaMode,
            field_243: this.field_243,
            blendMode: this.blendMode,
            field_535: this.field_535,
            field_536: this.field_536,
            arrayBufferData: var1,
            field_499: this.field_499,
            indexBufferData: var2,
            field_500: this.field_500,
            batchRanges: this.batchRanges
        };
    }

    // 858 obf: bootstrap.ht._fyr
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
        arg0.p2(this.field_233);
        arg0.p2(this.field_494);
        for (let var1 = 0; var1 < this.field_495.length; var1++) {
            if (this.field_495[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_495[var1]);
            }
        }
        arg0.p2(this.field_537);
        for (let var2 = 0; var2 < this.field_538.length; var2++) {
            if (this.field_538[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_538[var2]);
            }
        }
        arg0.p2(this.field_539);
        for (let var3 = 0; var3 < this.field_540.length; var3++) {
            if (this.field_540[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_540[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_243);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_535);
        arg0.p1(this.field_536);
        if (this.batchRanges !== undefined) {
            arg0.p2(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.p4(this.batchRanges[var4].batchGroupId);
                arg0.p4(this.batchRanges[var4].firstVertex);
                arg0.p4(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 858 obf: bootstrap.ht._fyt
    method_475(): boolean {
        if (this.field_494 > 1 || this.field_537 > 1 || this.field_539 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: bootstrap.ht._fyv
    method_476(): number {
        return this.field_499 + this.field_500;
    }

    // 858 obf: bootstrap.ht._fyx
    method_477(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_535 !== arg0.method_496()) {
            return false;
        }
        if (this.field_536 !== arg0.method_497()) {
            return false;
        }
        if ((this.field_233 + arg0.method_93()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_243 !== arg0.method_118()) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.ht._fyz
    method_478(): void {
        this.field_534!.sort(method_3090);
        this.field_543 = new Array<{
            method_98: () => { getMaterialID: () => number; method_88: () => number; method_89: () => number };
            getRGBA: () => number;
            method_492: () => number[];
            method_493: () => number;
            method_236: () => number | undefined;
            method_458: () => unknown;
            method_494: () => unknown;
        }>(this.field_233);
        this.arrayBufferData = new ArrayBuffer(this.field_233 * 4 * field_2945);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_233 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_534!.length; var7++) {
            const var8 = this.field_534![var7].field_541;
            const var9 = this.field_534![var7].batchGroupId;
            const buffer = var8.method_473();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_2945;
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
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_494 = 1;
        this.field_495 = [];
        this.field_537 = 1;
        this.field_538 = [];
        this.field_539 = 1;
        this.field_540 = [];
        this.field_534 = undefined;
    }

    // 858 obf: bootstrap.ht._fzb
    method_498(
        arg0: {
            // 858 obf: bootstrap._bce
            method_98: () => { getMaterialID: () => number; method_88: () => number; method_89: () => number };

            // 858 obf: bootstrap._bco
            getRGBA: () => number;

            // 858 obf: bootstrap._bcg
            method_492: () => number[];

            // 858 obf: bootstrap._bcn
            method_493: () => number;

            // 858 obf: bootstrap._bci
            method_236: () => number | undefined;

            // 858 obf: bootstrap._bck
            method_458: () => unknown;

            // 858 obf: bootstrap._bcl
            method_494: () => unknown;
        },
        arg1?: Material,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.getBlendMode()) {
                return false;
            }
            if (this.alphaMode !== arg1.getAlphaMode()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.TESTED && this.field_243 !== arg1.method_118()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_495[arg2] === undefined && this.field_494 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_538[arg3] === undefined && this.field_537 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_540[arg4] === undefined && this.field_539 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_543!.push(arg0);
        this.field_233++;
        if (arg2 !== undefined) {
            if (this.field_495[arg2] === undefined) {
                this.field_495[arg2] = this.field_494++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_538[arg3] === undefined) {
                this.field_538[arg3] = this.field_537++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_540[arg4] === undefined) {
                this.field_540[arg4] = this.field_539++;
            }
        }
        return true;
    }

    // 858 obf: bootstrap.ht._fzc
    method_482(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_543!.length * 4 * field_2945);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_543!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_535 === TextureWrapMode.CLAMP || this.field_535 === TextureWrapMode.field_380 ? 1 : 0;
        const var7 = this.field_535 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_536 === TextureWrapMode.CLAMP || this.field_536 === TextureWrapMode.field_380 ? 1 : 0;
        const var9 = this.field_536 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_543!.length; var10++) {
            const var11 = this.field_543![var10];
            const var12 = var11.method_98();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_125()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_88();
            const var20 = var12.method_89();
            const var21 = var11.method_492();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_2945;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_493();
                var2[var24++] = var19;
                var2[var24++] = var20;
                var2[var24++] = var17;
                var2[var24++] = var18;
                var23 += 32;
                var3[var23++] = (var13 >> 24) & 255;
                var3[var23++] = (var13 >> 16) & 255;
                var3[var23++] = (var13 >> 8) & 255;
                var3[var23++] = var13 & 255;
                var3[var23++] = var6;
                var3[var23++] = var8;
                var3[var23++] = var7;
                var3[var23++] = var9;
                var3[var23++] = var16;
                if (var11.method_236() !== undefined) {
                    var3[var23++] = this.field_495[var11.method_236() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_458() !== undefined) {
                    var3[var23++] = this.field_538[var11.method_458() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_494() !== undefined) {
                    var3[var23++] = this.field_540[var11.method_494() as number] * 2;
                } else {
                    var3[var23++] = 0;
                }
                if (var22 === 0) {
                    var3[var23++] = 160;
                    var3[var23++] = 0;
                    var3[var23++] = 1;
                } else if (var22 === 1) {
                    var3[var23++] = 224;
                    var3[var23++] = 1;
                    var3[var23++] = 1;
                } else if (var22 === 2) {
                    var3[var23++] = 32;
                    var3[var23++] = 1;
                    var3[var23++] = 0;
                } else if (var22 === 3) {
                    var3[var23++] = 96;
                    var3[var23++] = 0;
                    var3[var23++] = 0;
                }

                var3[var23] = 0;
            }
            var5[var10 * 6 + 0] = var10 * 4 + 0;
            var5[var10 * 6 + 1] = var10 * 4 + 1;
            var5[var10 * 6 + 2] = var10 * 4 + 2;
            var5[var10 * 6 + 3] = var10 * 4 + 0;
            var5[var10 * 6 + 4] = var10 * 4 + 2;
            var5[var10 * 6 + 5] = var10 * 4 + 3;
            let var25 = Math.max(Math.abs(var19), Math.abs(var20));
            vec3.set(var21, field_2940);
            field_2940[0] -= var25;
            field_2940[1] -= var25;
            field_2940[2] -= var25;
            if (field_2940[0] < arg1[0]) {
                arg1[0] = field_2940[0];
            }
            if (field_2940[1] < arg1[1]) {
                arg1[1] = field_2940[1];
            }
            if (field_2940[2] < arg1[2]) {
                arg1[2] = field_2940[2];
            }
            var25 *= 2;
            field_2940[0] += var25;
            field_2940[1] += var25;
            field_2940[2] += var25;
            if (field_2940[0] > arg2[0]) {
                arg2[0] = field_2940[0];
            }
            if (field_2940[1] > arg2[1]) {
                arg2[1] = field_2940[1];
            }
            if (field_2940[2] > arg2[2]) {
                arg2[2] = field_2940[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_543 = null;
    }

    // 858 obf: bootstrap.ht._bra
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

    // 858 obf: bootstrap.ht._iv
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

    // 858 obf: bootstrap.ht.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_233 * 4;
        const var2 = field_2945 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_2940[0] = var3[var4 * var2 + 0];
            field_2940[1] = var3[var4 * var2 + 1];
            field_2940[2] = var3[var4 * var2 + 2];
            mat4.multiplyVec3(arg0, field_2940);
            var3[var4 * var2 + 0] = field_2940[0];
            var3[var4 * var2 + 1] = field_2940[1];
            var3[var4 * var2 + 2] = field_2940[2];
        }
    }

    // 858 obf: bootstrap.ht.translate
    translate(arg0: number[]): void {
        const var1 = this.field_233 * 4;
        const var2 = field_2945 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 858 obf: bootstrap.ht.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_233 * 4;
        const var2 = field_2945 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_2940[0] = var3[var4 * var2 + 0];
            field_2940[1] = var3[var4 * var2 + 1];
            field_2940[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_2940);
            var3[var4 * var2 + 0] = field_2940[0];
            var3[var4 * var2 + 1] = field_2940[1];
            var3[var4 * var2 + 2] = field_2940[2];
        }
    }

    // 858 obf: bootstrap.ht._fzg
    zoneAngle(arg0: number): void {
        const var1 = this.field_233 * 4;
        const var2 = field_2945 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_2940[0] = var3[var4 * var2 + 0];
            field_2940[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_2940[2];
                var3[var4 * var2 + 2] = -field_2940[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_2940[0];
                var3[var4 * var2 + 2] = -field_2940[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_2940[2];
                var3[var4 * var2 + 2] = field_2940[0];
            }
        }
    }

    // 858 obf: bootstrap.ht._fzi
    method_484(
        arg0: number,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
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
        const var1 = this.field_233 * 4;
        const var2 = field_2945 / 4;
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

    // 858 obf: bootstrap.ht._fzj
    method_485(arg0: {
        // 858 obf: bootstrap._qir
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 858 obf: bootstrap._qis
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_233 * 4;
        const var3 = field_2945 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_2945 + 40] === 1;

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

    // 858 obf: bootstrap.ht._ij
    gatherDrawCommands(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: bootstrap.id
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
    gatherDrawCommands(
        this: BillboardBatch,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: bootstrap.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_468, method_3091);
        (var1 as { field_541: BillboardBatch }).field_541 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_369();
        (var1 as { field_412: unknown }).field_412 = arg1;
        (var1 as { field_414: unknown }).field_414 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_519: unknown }).field_519 = var3;
        (var1 as { field_520: unknown }).field_520 = var4;
        (var1 as { field_33: unknown }).field_33 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_311: {
                    // 858 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_311 = arg5;
        (var1 as { field_312: unknown }).field_312 = arg6;
        (var1 as { field_336: unknown }).field_336 = arg7;
        (var1 as { field_523: unknown }).field_523 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_525: unknown }).field_525 = arg10;
        (var1 as { field_527: unknown }).field_527 = arg11;
        (var1 as { field_528: unknown }).field_528 = arg12;
        return var1;
    }

    // 858 obf: bootstrap.ht._bsi
    method_486(
        arg0: {
            // 858 obf: bootstrap.gl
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

            // 858 obf: bootstrap._mfk
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 858 obf: bootstrap._mgt
            polygonMode: unknown;

            // 858 obf: bootstrap._mju
            incrementActiveBatchesCount: () => void;

            // 858 obf: bootstrap._mkb
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 858 obf: bootstrap._gfy
            method_466: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 858 obf: bootstrap._gga
            method_467: (arg0: number[], arg1: Float32Array) => unknown;

            // 858 obf: bootstrap._gge
            method_495: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 858 obf: bootstrap.ht._bsi
    method_486(
        arg0: {
            // 858 obf: bootstrap.gl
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

            // 858 obf: bootstrap._mfk
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 858 obf: bootstrap._mgt
            polygonMode: unknown;

            // 858 obf: bootstrap._mju
            incrementActiveBatchesCount: () => void;

            // 858 obf: bootstrap._mkb
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 858 obf: bootstrap._gfy
            method_466: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 858 obf: bootstrap._gga
            method_467: (arg0: number[], arg1: Float32Array) => unknown;

            // 858 obf: bootstrap._gge
            method_495: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.TESTED) {
            arg3.enable(EffectType.ALPHA_ENABLED);
        }
        const var2 = ShaderManager.getShader(arg2.id, arg3);
        const var3 = var2.getEffectList();
        if (arg3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) && !var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            return false;
        }
        const var4 = var3.method_151(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_533[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_533[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_205.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_189.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_203.id));
                if (var3.isEnabled(EffectType.field_213) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_191.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_2945, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_2945, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_189.id), 4, var1.UNSIGNED_BYTE, true, field_2945, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_203.id), 1, var1.UNSIGNED_BYTE, false, field_2945, 36);
            if (var3.isEnabled(EffectType.field_213) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_191.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_2945,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_205.id), 4, var1.UNSIGNED_BYTE, false, field_2945, 44);
        }
        (arg4.method_465 as ((arg0: typeof var2) => void) & typeof arg4.method_465)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_213)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_466(this.field_495, -1, field_2942));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_467(this.field_538, field_2943));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_495(this.field_540, field_2944));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_158, arg7);
        } else {
            var2.setUniform(ShaderElement.field_158, field_2941);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_446(EffectId.field_344, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_243 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_233 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_233 * 2);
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

// 858 obf: bootstrap.ht.n
method_3090 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 858 obf: bootstrap.ht.a
class BillboardBatchAInstanceImpl {
    // 858 obf: bootstrap.ht.a._fyq
    field_541:
        | {
              method_486: (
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
    // 858 obf: bootstrap.ht.a._bre
    field_519: { method_371: (arg0: undefined) => void } | undefined;
    // 858 obf: bootstrap.ht.a._fzk
    field_520: undefined;
    // 858 obf: bootstrap.ht.a._bg
    field_33: typeof RT7Core | undefined;
    // 858 obf: bootstrap.ht.a._fzl
    viewTransforms: undefined;
    // 858 obf: bootstrap.ht.a._dut
    field_311: undefined;
    // 858 obf: bootstrap.ht.a._brh
    field_336: undefined;
    // 858 obf: bootstrap.ht.a._bri
    field_523: undefined;
    // 858 obf: bootstrap.ht.a._bol
    textureAtlasesInfo: undefined;
    // 858 obf: bootstrap.ht.a._brl
    field_525: undefined;
    // 858 obf: bootstrap.ht.a._frq
    field_527: undefined;
    // 858 obf: bootstrap.ht.a._fzn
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

    // 858 obf: bootstrap.ht.a.<init>
    constructor() {
        (BrowserRuntime.method_15 as (arg0: BillboardBatchAInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_541 = undefined;
        this.field_519 = undefined;
        this.field_520 = undefined;
        this.field_33 = undefined;
        this.viewTransforms = undefined;
        this.field_311 = undefined;
        this.field_336 = undefined;
        this.field_523 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_525 = undefined;
        this.field_527 = undefined;
        this.field_528 = undefined;
    }

    // 858 obf: bootstrap.ht.a._bcc
    execute(): void {
        this.field_519!.method_371(this.field_520);
        const var1 = this.field_33!.getBlendState();
        const var2 = this.field_33!.getDepthMask();
        this.field_33!.setBlendState(this.field_412);
        this.field_33!.setDepthMask(this.field_414);
        this.field_541!.method_486(
            this.field_33,
            this.viewTransforms,
            this.field_311,
            this.field_312,
            this.field_336,
            this.field_523,
            this.textureAtlasesInfo,
            this.field_525,
            this.field_527,
            this.field_528
        );
        this.field_33!.setDepthMask(var2);
        this.field_33!.setBlendState(var1);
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

// 858 obf: bootstrap.ht.g
const method_3091 = () => {
    return new BillboardBatchAInstanceImpl();
};
