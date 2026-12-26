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

// 854 obf: bootstrap.ck.a
type BillboardBatchAInstance = BillboardBatchAInstanceImpl;

// 854 obf: bootstrap.ck.n
let method_4312: (
    arg0: {
        // 854 obf: bootstrap._fyy
        batchGroupId: number | undefined;
    },
    arg1: {
        // 854 obf: bootstrap._fyy
        batchGroupId: number | undefined;
    }
) => number;

// Candidate method: _fzm = serializeToPacket
// Candidate method: _jf = gatherDrawCommands

// 854 obf: bootstrap.ck.e
let field_4787: number;

// 854 obf: bootstrap.ck.h
const field_4788 = new Float32Array(3);
// 854 obf: bootstrap.ck.k
const field_4789 = new Float32Array(4);
// 854 obf: bootstrap.ck.d
const field_4790 = new Float32Array(AnimationConstants.field_346 * 12);
for (field_4787 = 0; field_4787 < 16; field_4787++) {
    field_4790[field_4787] = AnimationConstants.boneMatrixBuffer[field_4787];
}
// 854 obf: bootstrap.ck.b
const field_4791 = new Float32Array(AnimationConstants.field_347 * 4);
for (field_4787 = 0; field_4787 < 4; field_4787++) {
    field_4791[field_4787] = AnimationConstants.field_350[field_4787];
}
// 854 obf: bootstrap.ck.i
const field_4792 = new Float32Array(AnimationConstants.field_348 * AnimationConstants.field_351);
for (field_4787 = 0; field_4787 < AnimationConstants.field_351; field_4787++) {
    field_4792[field_4787] = AnimationConstants.field_352[field_4787];
}
// 854 obf: bootstrap.ck.m
let field_4793 = 0;
field_4793 += 16;
field_4793 += 4;
field_4793 += 16;
field_4793 += 4;
field_4793 += 1;
field_4793 += 3;
field_4793 += 4;
// 854 obf: bootstrap.ck
export class BillboardBatch {
    // 854 obf: bootstrap.ck._vh
    readonly field_905: boolean;
    // 854 obf: bootstrap.ck._fyf
    field_899!: number;
    // 854 obf: bootstrap.ck._fyh
    field_906!:
        | {
              method_884: () => { method_810: () => number; method_876: () => number; method_877: () => number };
              getRGBA: () => number;
              method_885: () => number[];
              method_886: () => number;
              method_727: () => number | undefined;
              method_721: () => unknown;
              method_887: () => unknown;
          }[]
        | null;
    // 854 obf: bootstrap.ck._fyj
    field_740!: number;
    // 854 obf: bootstrap.ck._fyl
    field_741!: number[];
    // 854 obf: bootstrap.ck._fyn
    field_900!: number;
    // 854 obf: bootstrap.ck._fyo
    field_901!: number[];
    // 854 obf: bootstrap.ck._fyp
    field_902!: number;
    // 854 obf: bootstrap.ck._fyq
    field_903!: number[];
    // 854 obf: bootstrap.ck._cvg
    alphaMode!: number;
    // 854 obf: bootstrap.ck._dbg
    field_479!: number;
    // 854 obf: bootstrap.ck._dbe
    blendMode!: number;
    // 854 obf: bootstrap.ck._fys
    field_782!: number;
    // 854 obf: bootstrap.ck._fyt
    field_783!: number;
    // 854 obf: bootstrap.ck._boc
    arrayBufferData: ArrayBuffer | undefined;
    // 854 obf: bootstrap.ck._bof
    arrayBufferId: WebGLBuffer | null | undefined;
    // 854 obf: bootstrap.ck._boe
    field_745!: number;
    // 854 obf: bootstrap.ck._fyv
    indexBufferData: ArrayBuffer | undefined;
    // 854 obf: bootstrap.ck._fzx
    indexBufferId: WebGLBuffer | null | undefined;
    // 854 obf: bootstrap.ck._fyx
    field_746!: number;
    // 854 obf: bootstrap.ck._fyb
    field_781: { field_904: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 854 obf: bootstrap.ck._fyd
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 854 obf: bootstrap.ck._bog
    field_780!: Record<string, unknown>;

    // 854 obf: bootstrap.ck.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 854 obf: bootstrap._fyf
            field_899: number;
            // 854 obf: bootstrap._fyj
            field_740: number;
            // 854 obf: bootstrap._fyl
            field_741: number[];
            // 854 obf: bootstrap._fyn
            field_900: number;
            // 854 obf: bootstrap._fyo
            field_901: number[];
            // 854 obf: bootstrap._fyp
            field_902: number;
            // 854 obf: bootstrap._fyq
            field_903: number[];
            // 854 obf: bootstrap._cvg
            alphaMode: number;
            // 854 obf: bootstrap._dbg
            field_479: number;
            // 854 obf: bootstrap._dbe
            blendMode: number;
            // 854 obf: bootstrap._fys
            field_782: number;
            // 854 obf: bootstrap._fyt
            field_783: number;
            // 854 obf: bootstrap._boc
            arrayBufferData: ArrayBuffer;
            // 854 obf: bootstrap._boe
            field_745: number;
            // 854 obf: bootstrap._fyv
            indexBufferData: ArrayBuffer;
            // 854 obf: bootstrap._fyx
            field_746: number;
            // 854 obf: bootstrap._fyd
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_905 = false;

        this.field_781 = undefined;
        this.batchRanges = undefined;
        this.field_780 = {};
        this.method_1(arg0, arg1, arg2, arg3, arg4);
    }

    // 854 obf: bootstrap.ck._bg
    method_1(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 854 obf: bootstrap._fyf
            field_899: number;
            // 854 obf: bootstrap._fyj
            field_740: number;
            // 854 obf: bootstrap._fyl
            field_741: number[];
            // 854 obf: bootstrap._fyn
            field_900: number;
            // 854 obf: bootstrap._fyo
            field_901: number[];
            // 854 obf: bootstrap._fyp
            field_902: number;
            // 854 obf: bootstrap._fyq
            field_903: number[];
            // 854 obf: bootstrap._cvg
            alphaMode: number;
            // 854 obf: bootstrap._dbg
            field_479: number;
            // 854 obf: bootstrap._dbe
            blendMode: number;
            // 854 obf: bootstrap._fys
            field_782: number;
            // 854 obf: bootstrap._fyt
            field_783: number;
            // 854 obf: bootstrap._boc
            arrayBufferData: ArrayBuffer;
            // 854 obf: bootstrap._boe
            field_745: number;
            // 854 obf: bootstrap._fyv
            indexBufferData: ArrayBuffer;
            // 854 obf: bootstrap._fyx
            field_746: number;
            // 854 obf: bootstrap._fyd
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_899 = 0;
            this.field_906 = new Array<{
                method_884: () => { method_810: () => number; method_876: () => number; method_877: () => number };
                getRGBA: () => number;
                method_885: () => number[];
                method_886: () => number;
                method_727: () => number | undefined;
                method_721: () => unknown;
                method_887: () => unknown;
            }>(0);
            this.field_740 = 1;
            this.field_741 = [];
            this.field_900 = 1;
            this.field_901 = [];
            this.field_902 = 1;
            this.field_903 = [];
            this.alphaMode = arg0.method_379();
            this.field_479 = arg0.method_380();
            this.blendMode = arg0.method_378();
            this.field_782 = arg0.method_381();
            this.field_783 = arg0.method_382();
        } else if (arg2 !== undefined) {
            this.field_899 = arg2.field_899;
            this.field_740 = arg2.field_740;
            this.field_741 = arg2.field_741;
            this.field_900 = arg2.field_900;
            this.field_901 = arg2.field_901;
            this.field_902 = arg2.field_902;
            this.field_903 = arg2.field_903;
            this.alphaMode = arg2.alphaMode;
            this.field_479 = arg2.field_479;
            this.blendMode = arg2.blendMode;
            this.field_782 = arg2.field_782;
            this.field_783 = arg2.field_783;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_745 = arg2.field_745;
            this.indexBufferData = arg2.indexBufferData;
            this.field_746 = arg2.field_746;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_899 = arg4.method_112();
            this.field_740 = arg4.method_112();
            this.field_741 = [];
            for (let var1 = 0; var1 < this.field_740 - 1; var1++) {
                this.field_741[arg4.method_112()] = arg4.method_112();
            }
            this.field_900 = arg4.method_112();
            this.field_901 = [];
            for (let var2 = 0; var2 < this.field_900 - 1; var2++) {
                this.field_901[arg4.method_112()] = arg4.method_112();
            }
            this.field_902 = arg4.method_112();
            this.field_903 = [];
            for (let var3 = 0; var3 < this.field_902 - 1; var3++) {
                this.field_903[arg4.method_112()] = arg4.method_112();
            }
            this.alphaMode = arg4.g1();
            this.field_479 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_782 = arg4.g1();
            this.field_783 = arg4.g1();
            const var4 = arg4.method_112();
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
            arg4.method_177(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_177(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_899 = 0;
            this.field_906 = new Array<{
                method_884: () => { method_810: () => number; method_876: () => number; method_877: () => number };
                getRGBA: () => number;
                method_885: () => number[];
                method_886: () => number;
                method_727: () => number | undefined;
                method_721: () => unknown;
                method_887: () => unknown;
            }>(0);
            this.field_740 = 1;
            this.field_741 = [];
            this.field_900 = 1;
            this.field_901 = [];
            this.field_902 = 1;
            this.field_903 = [];
            this.alphaMode = arg1.method_379();
            this.field_479 = arg1.method_380();
            this.blendMode = arg1.method_378();
            this.field_782 = arg1.method_892();
            this.field_783 = arg1.method_893();
            this.field_781 = new Array(0);
            this.method_743(arg1, arg3);
        } else {
            throw new Error('1189 ');
        }
    }

    // 854 obf: bootstrap.ck._fza
    method_871(): number {
        return this.field_899;
    }

    // 854 obf: bootstrap.ck._ddn
    method_379(): number {
        return this.alphaMode;
    }

    // 854 obf: bootstrap.ck._ddp
    method_380(): number {
        return this.field_479;
    }

    // 854 obf: bootstrap.ck._ddm
    method_378(): number {
        return this.blendMode;
    }

    // 854 obf: bootstrap.ck._fzb
    method_892(): number {
        return this.field_782;
    }

    // 854 obf: bootstrap.ck._fzd
    method_893(): number {
        return this.field_783;
    }

    // 854 obf: bootstrap.ck._fzf
    method_741(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 854 obf: bootstrap.ck._fzh
    method_742(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 854 obf: bootstrap.ck._fzj
    method_743(arg0: BillboardBatch, arg1?: number): void {
        this.field_899 += arg0.method_871();
        if (this.field_781 === undefined) {
            this.field_781 = new Array(0);
        }
        this.field_781.push({
            field_904: arg0,
            batchGroupId: arg1
        });
    }

    // 854 obf: bootstrap.ck._bcw
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_899: number;
        field_740: number;
        field_741: number[];
        field_900: number;
        field_901: number[];
        field_902: number;
        field_903: number[];
        alphaMode: number;
        field_479: number;
        blendMode: number;
        field_782: number;
        field_783: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_745: number;
        indexBufferData: ArrayBuffer | undefined;
        field_746: number;
        batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_899: this.field_899,
            field_740: this.field_740,
            field_741: this.field_741,
            field_900: this.field_900,
            field_901: this.field_901,
            field_902: this.field_902,
            field_903: this.field_903,
            alphaMode: this.alphaMode,
            field_479: this.field_479,
            blendMode: this.blendMode,
            field_782: this.field_782,
            field_783: this.field_783,
            arrayBufferData: var1,
            field_745: this.field_745,
            indexBufferData: var2,
            field_746: this.field_746,
            batchRanges: this.batchRanges
        };
    }

    // 854 obf: bootstrap.ck._fzm
    method_63(arg0: {
        // 854 obf: bootstrap._gib
        method_151: (arg0: number) => void;

        // 854 obf: bootstrap._ghz
        method_149: (arg0: number) => void;

        // 854 obf: bootstrap._jdn
        method_153: (arg0: number) => void;

        // 854 obf: bootstrap._jeb
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.method_151(this.field_899);
        arg0.method_151(this.field_740);
        for (let var1 = 0; var1 < this.field_741.length; var1++) {
            if (this.field_741[var1] !== undefined) {
                arg0.method_151(var1);
                arg0.method_151(this.field_741[var1]);
            }
        }
        arg0.method_151(this.field_900);
        for (let var2 = 0; var2 < this.field_901.length; var2++) {
            if (this.field_901[var2] !== undefined) {
                arg0.method_151(var2);
                arg0.method_151(this.field_901[var2]);
            }
        }
        arg0.method_151(this.field_902);
        for (let var3 = 0; var3 < this.field_903.length; var3++) {
            if (this.field_903[var3] !== undefined) {
                arg0.method_151(var3);
                arg0.method_151(this.field_903[var3]);
            }
        }
        arg0.method_149(this.alphaMode);
        arg0.method_149(this.field_479);
        arg0.method_149(this.blendMode);
        arg0.method_149(this.field_782);
        arg0.method_149(this.field_783);
        if (this.batchRanges !== undefined) {
            arg0.method_151(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.method_153(this.batchRanges[var4].batchGroupId);
                arg0.method_153(this.batchRanges[var4].firstVertex);
                arg0.method_153(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.method_151(0);
        }
        arg0.method_153(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_153(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 854 obf: bootstrap.ck._fzo
    method_744(): boolean {
        if (this.field_740 > 1 || this.field_900 > 1 || this.field_902 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: bootstrap.ck._fzq
    method_745(): number {
        return this.field_745 + this.field_746;
    }

    // 854 obf: bootstrap.ck._fzr
    method_746(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.method_379()) {
            return false;
        }
        if (this.blendMode !== arg0.method_378()) {
            return false;
        }
        if (this.field_782 !== arg0.method_892()) {
            return false;
        }
        if (this.field_783 !== arg0.method_893()) {
            return false;
        }
        if ((this.field_899 + arg0.method_871()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_496 && this.field_479 !== arg0.method_380()) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.ck._fzt
    method_747(): void {
        this.field_781!.sort(method_4312);
        this.field_906 = new Array<{
            method_884: () => { method_810: () => number; method_876: () => number; method_877: () => number };
            getRGBA: () => number;
            method_885: () => number[];
            method_886: () => number;
            method_727: () => number | undefined;
            method_721: () => unknown;
            method_887: () => unknown;
        }>(this.field_899);
        this.arrayBufferData = new ArrayBuffer(this.field_899 * 4 * field_4793);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_899 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_781!.length; var7++) {
            const var8 = this.field_781![var7].field_904;
            const var9 = this.field_781![var7].batchGroupId;
            const buffer = var8.method_742();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4793;
            if (var9 !== undefined && (var7 === 0 || this.field_781![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_781!.length - 1 || this.field_781![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_741();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_740 = 1;
        this.field_741 = [];
        this.field_900 = 1;
        this.field_901 = [];
        this.field_902 = 1;
        this.field_903 = [];
        this.field_781 = undefined;
    }

    // 854 obf: bootstrap.ck._fzv
    method_894(
        arg0: {
            // 854 obf: bootstrap._bcd
            method_884: () => { method_810: () => number; method_876: () => number; method_877: () => number };

            // 854 obf: bootstrap._bcl
            getRGBA: () => number;

            // 854 obf: bootstrap._bce
            method_885: () => number[];

            // 854 obf: bootstrap._bck
            method_886: () => number;

            // 854 obf: bootstrap._bcg
            method_727: () => number | undefined;

            // 854 obf: bootstrap._bci
            method_721: () => unknown;

            // 854 obf: bootstrap._bcj
            method_887: () => unknown;
        },
        arg1?: Material,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_378()) {
                return false;
            }
            if (this.alphaMode !== arg1.method_379()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_496 && this.field_479 !== arg1.method_380()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_741[arg2] === undefined && this.field_740 + 1 > AnimationConstants.field_346) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_901[arg3] === undefined && this.field_900 + 1 > AnimationConstants.field_347) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_903[arg4] === undefined && this.field_902 + 1 > AnimationConstants.field_348) {
                return false;
            }
        }
        this.field_906!.push(arg0);
        this.field_899++;
        if (arg2 !== undefined) {
            if (this.field_741[arg2] === undefined) {
                this.field_741[arg2] = this.field_740++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_901[arg3] === undefined) {
                this.field_901[arg3] = this.field_900++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_903[arg4] === undefined) {
                this.field_903[arg4] = this.field_902++;
            }
        }
        return true;
    }

    // 854 obf: bootstrap.ck._fzw
    method_751(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_906!.length * 4 * field_4793);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_906!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_782 === TextureWrapMode.field_338 || this.field_782 === TextureWrapMode.field_499 ? 1 : 0;
        const var7 = this.field_782 === TextureWrapMode.field_339 ? 1 : 0;
        const var8 = this.field_783 === TextureWrapMode.field_338 || this.field_783 === TextureWrapMode.field_499 ? 1 : 0;
        const var9 = this.field_783 === TextureWrapMode.field_339 ? 1 : 0;
        for (let var10 = 0; var10 < this.field_906!.length; var10++) {
            const var11 = this.field_906![var10];
            const var12 = var11.method_884();
            const var13 = var11.getRGBA();
            const var14 = var12.method_810();
            const var15 = MaterialManager.method_449(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_395()) {
                if (var15.method_416() && TextureManager.method_305()) {
                    var1 = arg0.method_459() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.method_458() as TextureAtlas;
                }
                var17 = var1.method_438(var14);
                var18 = var1.method_439(var14);
            }
            const var19 = var12.method_876();
            const var20 = var12.method_877();
            const var21 = var11.method_885();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_4793;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_886();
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
                if (var11.method_727() !== undefined) {
                    var3[var23++] = this.field_741[var11.method_727() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_721() !== undefined) {
                    var3[var23++] = this.field_901[var11.method_721() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_887() !== undefined) {
                    var3[var23++] = this.field_903[var11.method_887() as number] * 2;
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
            vec3.set(var21, field_4788);
            field_4788[0] -= var25;
            field_4788[1] -= var25;
            field_4788[2] -= var25;
            if (field_4788[0] < arg1[0]) {
                arg1[0] = field_4788[0];
            }
            if (field_4788[1] < arg1[1]) {
                arg1[1] = field_4788[1];
            }
            if (field_4788[2] < arg1[2]) {
                arg1[2] = field_4788[2];
            }
            var25 *= 2;
            field_4788[0] += var25;
            field_4788[1] += var25;
            field_4788[2] += var25;
            if (field_4788[0] > arg2[0]) {
                arg2[0] = field_4788[0];
            }
            if (field_4788[1] > arg2[1]) {
                arg2[1] = field_4788[1];
            }
            if (field_4788[2] > arg2[2]) {
                arg2[2] = field_4788[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_906 = null;
    }

    // 854 obf: bootstrap.ck._bqo
    method_315(arg0: {
        // 854 obf: bootstrap.gl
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
        this.field_745 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_746 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 854 obf: bootstrap.ck._jl
    method_302(arg0?: {
        // 854 obf: bootstrap._mfm
        method_321: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.method_321();
            if (var1 !== undefined) {
                for (const var2 in this.field_780) {
                    var1.deleteVertexArrayOES(this.field_780[var2]);
                }
                this.field_780 = {};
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

    // 854 obf: bootstrap.ck.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_899 * 4;
        const var2 = field_4793 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4788[0] = var3[var4 * var2 + 0];
            field_4788[1] = var3[var4 * var2 + 1];
            field_4788[2] = var3[var4 * var2 + 2];
            mat4.method_40(arg0, field_4788);
            var3[var4 * var2 + 0] = field_4788[0];
            var3[var4 * var2 + 1] = field_4788[1];
            var3[var4 * var2 + 2] = field_4788[2];
        }
    }

    // 854 obf: bootstrap.ck.translate
    translate(arg0: number[]): void {
        const var1 = this.field_899 * 4;
        const var2 = field_4793 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 854 obf: bootstrap.ck.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_899 * 4;
        const var2 = field_4793 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4788[0] = var3[var4 * var2 + 0];
            field_4788[1] = var3[var4 * var2 + 1];
            field_4788[2] = var3[var4 * var2 + 2];
            quat4.method_40(arg0, field_4788);
            var3[var4 * var2 + 0] = field_4788[0];
            var3[var4 * var2 + 1] = field_4788[1];
            var3[var4 * var2 + 2] = field_4788[2];
        }
    }

    // 854 obf: bootstrap.ck._fzz
    zoneAngle(arg0: number): void {
        const var1 = this.field_899 * 4;
        const var2 = field_4793 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4788[0] = var3[var4 * var2 + 0];
            field_4788[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_4788[2];
                var3[var4 * var2 + 2] = -field_4788[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_4788[0];
                var3[var4 * var2 + 2] = -field_4788[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_4788[2];
                var3[var4 * var2 + 2] = field_4788[0];
            }
        }
    }

    // 854 obf: bootstrap.ck._gab
    method_753(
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
        const var1 = this.field_899 * 4;
        const var2 = field_4793 / 4;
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

    // 854 obf: bootstrap.ck._gac
    method_754(arg0: {
        // 854 obf: bootstrap._qjm
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 854 obf: bootstrap._qjo
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_899 * 4;
        const var3 = field_4793 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_4793 + 40] === 1;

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

    // 854 obf: bootstrap.ck._jf
    method_612(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap.id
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
    method_612(
        this: BillboardBatch,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_715, method_4313);
        (var1 as { field_904: BillboardBatch }).field_904 = this;
        const var2 = EffectManager.method_703();
        const var3 = var2!.method_608(EffectId.field_85);
        const var4 = var3.method_595();
        (var1 as { field_711: unknown }).field_711 = arg1;
        (var1 as { field_713: unknown }).field_713 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_765: unknown }).field_765 = var3;
        (var1 as { field_766: unknown }).field_766 = var4;
        (var1 as { field_261: unknown }).field_261 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_398: {
                    // 854 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_398 = arg5;
        (var1 as { field_399: unknown }).field_399 = arg6;
        (var1 as { field_413: unknown }).field_413 = arg7;
        (var1 as { field_769: unknown }).field_769 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_771: unknown }).field_771 = arg10;
        (var1 as { field_773: unknown }).field_773 = arg11;
        (var1 as { field_774: unknown }).field_774 = arg12;
        return var1;
    }

    // 854 obf: bootstrap.ck._bry
    method_755(
        arg0: {
            // 854 obf: bootstrap.gl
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

            // 854 obf: bootstrap._mfm
            method_321: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 854 obf: bootstrap._mgx
            field_443: unknown;

            // 854 obf: bootstrap._mjx
            method_731: () => void;

            // 854 obf: bootstrap._mkd
            method_732: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 854 obf: bootstrap._ghi
            method_734: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 854 obf: bootstrap._ghj
            method_735: (arg0: number[], arg1: Float32Array) => unknown;

            // 854 obf: bootstrap._ghm
            method_888: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 854 obf: bootstrap.ck._bry
    method_755(
        arg0: {
            // 854 obf: bootstrap.gl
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

            // 854 obf: bootstrap._mfm
            method_321: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 854 obf: bootstrap._mgx
            field_443: unknown;

            // 854 obf: bootstrap._mjx
            method_731: () => void;

            // 854 obf: bootstrap._mkd
            method_732: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg3: EffectList,
        arg4: ViewTransforms,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 854 obf: bootstrap._ghi
            method_734: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 854 obf: bootstrap._ghj
            method_735: (arg0: number[], arg1: Float32Array) => unknown;

            // 854 obf: bootstrap._ghm
            method_888: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.field_496) {
            arg3.enable(EffectType.field_332);
        }
        const var2 = ShaderManager.method_259(arg2.id, arg3);
        const var3 = var2.method_262();
        if (arg3.isEnabled(EffectType.field_310) && !var3.isEnabled(EffectType.field_310)) {
            return false;
        }
        const var4 = var3.method_246(arg3);
        arg3 = var3;
        const var5 = arg0.method_321();
        let var6 = this.field_780[String(var3)];
        ShaderManager.method_288(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_780[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.method_276(ShaderElement.field_220.id));
                var1.enableVertexAttribArray(var2.method_276(ShaderElement.field_239.id));
                var1.enableVertexAttribArray(var2.method_276(ShaderElement.field_227.id));
                var1.enableVertexAttribArray(var2.method_276(ShaderElement.field_222.id));
                var1.enableVertexAttribArray(var2.method_276(ShaderElement.field_237.id));
                if (var3.isEnabled(EffectType.field_318) || var3.isEnabled(EffectType.field_310)) {
                    var1.enableVertexAttribArray(var2.method_276(ShaderElement.field_224.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.method_276(ShaderElement.field_220.id), 4, var1.FLOAT, false, field_4793, 0);
            var1.vertexAttribPointer(var2.method_276(ShaderElement.field_227.id), 4, var1.FLOAT, false, field_4793, 16);
            var1.vertexAttribPointer(var2.method_276(ShaderElement.field_222.id), 4, var1.UNSIGNED_BYTE, true, field_4793, 32);
            var1.vertexAttribPointer(var2.method_276(ShaderElement.field_237.id), 1, var1.UNSIGNED_BYTE, false, field_4793, 36);
            if (var3.isEnabled(EffectType.field_318) || var3.isEnabled(EffectType.field_310)) {
                var1.vertexAttribPointer(var2.method_276(ShaderElement.field_224.id), 4, var1.UNSIGNED_BYTE, false, field_4793, 40);
            }
            var1.vertexAttribPointer(var2.method_276(ShaderElement.field_239.id), 4, var1.UNSIGNED_BYTE, false, field_4793, 44);
        }
        (arg4.method_733 as ((arg0: typeof var2) => void) & typeof arg4.method_733)(var2);
        var2.method_133(ShaderElement.field_103, arg5);
        (
            TextureAtlasManager.method_457 as ((
                arg0: { method_458: () => unknown; method_459: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.method_457
        )(arg6 as { method_458: () => unknown; method_459: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_318)) {
            var2.method_133(ShaderElement.field_120, arg8.method_734(this.field_741, -1, field_4790));
            var2.method_133(ShaderElement.field_121, arg8.method_735(this.field_901, field_4791));
            var2.method_133(ShaderElement.field_122, arg8.method_888(this.field_903, field_4792));
        }
        if (arg7 !== undefined) {
            var2.method_133(ShaderElement.field_188, arg7);
        } else {
            var2.method_133(ShaderElement.field_188, field_4789);
        }
        if (var3.isEnabled(EffectType.field_314)) {
            arg1.method_700(EffectId.field_88, var2);
        }
        if (var3.isEnabled(EffectType.field_332)) {
            var2.method_133(ShaderElement.field_177, Math.max(0, this.field_479 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.field_443, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_731();
                        arg0.method_732((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.field_443, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_731();
                        arg0.method_732((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.field_443, this.field_899 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.method_731();
            arg0.method_732(this.field_899 * 2);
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

// 854 obf: bootstrap.ck.n
method_4312 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 854 obf: bootstrap.ck.a
class BillboardBatchAInstanceImpl {
    // 854 obf: bootstrap.ck.a._fzl
    field_904:
        | {
              method_755: (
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
    // 854 obf: bootstrap.ck.a._bqt
    field_765: { method_597: (arg0: undefined) => void } | undefined;
    // 854 obf: bootstrap.ck.a._gad
    field_766: undefined;
    // 854 obf: bootstrap.ck.a._bi
    field_261: typeof RT7Core | undefined;
    // 854 obf: bootstrap.ck.a._gaf
    viewTransforms: undefined;
    // 854 obf: bootstrap.ck.a._dut
    field_398: undefined;
    // 854 obf: bootstrap.ck.a._bqw
    field_413: undefined;
    // 854 obf: bootstrap.ck.a._bqy
    field_769: undefined;
    // 854 obf: bootstrap.ck.a._boa
    textureAtlasesInfo: undefined;
    // 854 obf: bootstrap.ck.a._brb
    field_771: undefined;
    // 854 obf: bootstrap.ck.a._fsh
    field_773: undefined;
    // 854 obf: bootstrap.ck.a._gah
    field_774: undefined;
    // 854 obf: bootstrap.yl._bqp
    shaderTypeID: unknown;
    // 854 obf: bootstrap.yl._duv
    field_399: unknown;
    // 854 obf: bootstrap.yl._brv
    drawEyeDepth!: number;
    // 854 obf: bootstrap.yl._gaj
    field_711!: boolean;
    // 854 obf: bootstrap.yl._ozw
    field_712!: number;
    // 854 obf: bootstrap.yl._gak
    field_713!: boolean;

    // 854 obf: bootstrap.ck.a.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: BillboardBatchAInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_904 = undefined;
        this.field_765 = undefined;
        this.field_766 = undefined;
        this.field_261 = undefined;
        this.viewTransforms = undefined;
        this.field_398 = undefined;
        this.field_413 = undefined;
        this.field_769 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_771 = undefined;
        this.field_773 = undefined;
        this.field_774 = undefined;
    }

    // 854 obf: bootstrap.ck.a._bcb
    execute(): void {
        this.field_765!.method_597(this.field_766);
        const var1 = this.field_261!.method_889();
        const var2 = this.field_261!.method_890();
        this.field_261!.setBlendState(this.field_711);
        this.field_261!.method_891(this.field_713);
        this.field_904!.method_755(
            this.field_261,
            this.viewTransforms,
            this.field_398,
            this.field_399,
            this.field_413,
            this.field_769,
            this.textureAtlasesInfo,
            this.field_771,
            this.field_773,
            this.field_774
        );
        this.field_261!.method_891(var2);
        this.field_261!.setBlendState(var1);
        this.field_261!.method_326();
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

// 854 obf: bootstrap.ck.g
const method_4313 = () => {
    return new BillboardBatchAInstanceImpl();
};
