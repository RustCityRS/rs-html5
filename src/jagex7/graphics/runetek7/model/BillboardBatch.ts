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

// 855 obf: bootstrap.boi.a
type BillboardBatchAInstance = BillboardBatchAInstanceImpl;

// 855 obf: bootstrap.boi.n
let method_4380: (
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

// 855 obf: bootstrap.boi.e
let field_4767: number;

// 855 obf: bootstrap.boi.h
const field_4768 = new Float32Array(3);
// 855 obf: bootstrap.boi.m
const field_4769 = new Float32Array(4);
// 855 obf: bootstrap.boi.d
const field_4770 = new Float32Array(AnimationConstants.field_669 * 12);
for (field_4767 = 0; field_4767 < 16; field_4767++) {
    field_4770[field_4767] = AnimationConstants.boneMatrixBuffer[field_4767];
}
// 855 obf: bootstrap.boi.b
const field_4771 = new Float32Array(AnimationConstants.field_670 * 4);
for (field_4767 = 0; field_4767 < 4; field_4767++) {
    field_4771[field_4767] = AnimationConstants.field_673[field_4767];
}
// 855 obf: bootstrap.boi.k
const field_4772 = new Float32Array(AnimationConstants.field_671 * AnimationConstants.field_674);
for (field_4767 = 0; field_4767 < AnimationConstants.field_674; field_4767++) {
    field_4772[field_4767] = AnimationConstants.field_675[field_4767];
}
// 855 obf: bootstrap.boi.i
let field_4773 = 0;
field_4773 += 16;
field_4773 += 4;
field_4773 += 16;
field_4773 += 4;
field_4773 += 1;
field_4773 += 3;
field_4773 += 4;
// 855 obf: bootstrap.boi
export class BillboardBatch {
    // 855 obf: bootstrap.boi._ve
    readonly field_895: boolean;
    // 855 obf: bootstrap.boi._fyk
    field_860!: number;
    // 855 obf: bootstrap.boi._fym
    field_896!:
        | {
              method_757: () => { method_359: () => number; method_360: () => number; method_361: () => number };
              getRGBA: () => number;
              method_758: () => number[];
              method_760: () => number;
              method_735: () => number | undefined;
              method_749: () => unknown;
              method_759: () => unknown;
          }[]
        | null;
    // 855 obf: bootstrap.boi._fyn
    field_877!: number;
    // 855 obf: bootstrap.boi._fyo
    field_878!: number[];
    // 855 obf: bootstrap.boi._fyp
    field_879!: number;
    // 855 obf: bootstrap.boi._fyq
    field_880!: number[];
    // 855 obf: bootstrap.boi._fyr
    field_881!: number;
    // 855 obf: bootstrap.boi._fyt
    field_882!: number[];
    // 855 obf: bootstrap.boi._cut
    alphaMode!: number;
    // 855 obf: bootstrap.boi._dbe
    field_70!: number;
    // 855 obf: bootstrap.boi._dbc
    blendMode!: number;
    // 855 obf: bootstrap.boi._fyu
    field_883!: number;
    // 855 obf: bootstrap.boi._fyw
    field_884!: number;
    // 855 obf: bootstrap.boi._bnu
    arrayBufferData: ArrayBuffer | undefined;
    // 855 obf: bootstrap.boi._bnx
    arrayBufferId: WebGLBuffer | null | undefined;
    // 855 obf: bootstrap.boi._bnv
    field_885!: number;
    // 855 obf: bootstrap.boi._fyx
    indexBufferData: ArrayBuffer | undefined;
    // 855 obf: bootstrap.boi._fzz
    indexBufferId: WebGLBuffer | null | undefined;
    // 855 obf: bootstrap.boi._fyz
    field_886!: number;
    // 855 obf: bootstrap.boi._fyh
    field_897: { field_888: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 855 obf: bootstrap.boi._fyj
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 855 obf: bootstrap.boi._bnz
    field_898!: Record<string, unknown>;

    // 855 obf: bootstrap.boi.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 855 obf: bootstrap._fyk
            field_860: number;
            // 855 obf: bootstrap._fyn
            field_877: number;
            // 855 obf: bootstrap._fyo
            field_878: number[];
            // 855 obf: bootstrap._fyp
            field_879: number;
            // 855 obf: bootstrap._fyq
            field_880: number[];
            // 855 obf: bootstrap._fyr
            field_881: number;
            // 855 obf: bootstrap._fyt
            field_882: number[];
            // 855 obf: bootstrap._cut
            alphaMode: number;
            // 855 obf: bootstrap._dbe
            field_70: number;
            // 855 obf: bootstrap._dbc
            blendMode: number;
            // 855 obf: bootstrap._fyu
            field_883: number;
            // 855 obf: bootstrap._fyw
            field_884: number;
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
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_895 = false;

        this.field_897 = undefined;
        this.batchRanges = undefined;
        this.field_898 = {};
        this.method_1(arg0, arg1, arg2, arg3, arg4);
    }

    // 855 obf: bootstrap.boi._bg
    method_1(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 855 obf: bootstrap._fyk
            field_860: number;
            // 855 obf: bootstrap._fyn
            field_877: number;
            // 855 obf: bootstrap._fyo
            field_878: number[];
            // 855 obf: bootstrap._fyp
            field_879: number;
            // 855 obf: bootstrap._fyq
            field_880: number[];
            // 855 obf: bootstrap._fyr
            field_881: number;
            // 855 obf: bootstrap._fyt
            field_882: number[];
            // 855 obf: bootstrap._cut
            alphaMode: number;
            // 855 obf: bootstrap._dbe
            field_70: number;
            // 855 obf: bootstrap._dbc
            blendMode: number;
            // 855 obf: bootstrap._fyu
            field_883: number;
            // 855 obf: bootstrap._fyw
            field_884: number;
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
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_860 = 0;
            this.field_896 = new Array<{
                method_757: () => { method_359: () => number; method_360: () => number; method_361: () => number };
                getRGBA: () => number;
                method_758: () => number[];
                method_760: () => number;
                method_735: () => number | undefined;
                method_749: () => unknown;
                method_759: () => unknown;
            }>(0);
            this.field_877 = 1;
            this.field_878 = [];
            this.field_879 = 1;
            this.field_880 = [];
            this.field_881 = 1;
            this.field_882 = [];
            this.alphaMode = arg0.method_52();
            this.field_70 = arg0.method_53();
            this.blendMode = arg0.method_51();
            this.field_883 = arg0.method_54();
            this.field_884 = arg0.method_55();
        } else if (arg2 !== undefined) {
            this.field_860 = arg2.field_860;
            this.field_877 = arg2.field_877;
            this.field_878 = arg2.field_878;
            this.field_879 = arg2.field_879;
            this.field_880 = arg2.field_880;
            this.field_881 = arg2.field_881;
            this.field_882 = arg2.field_882;
            this.alphaMode = arg2.alphaMode;
            this.field_70 = arg2.field_70;
            this.blendMode = arg2.blendMode;
            this.field_883 = arg2.field_883;
            this.field_884 = arg2.field_884;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_885 = arg2.field_885;
            this.indexBufferData = arg2.indexBufferData;
            this.field_886 = arg2.field_886;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_860 = arg4.method_142();
            this.field_877 = arg4.method_142();
            this.field_878 = [];
            for (let var1 = 0; var1 < this.field_877 - 1; var1++) {
                this.field_878[arg4.method_142()] = arg4.method_142();
            }
            this.field_879 = arg4.method_142();
            this.field_880 = [];
            for (let var2 = 0; var2 < this.field_879 - 1; var2++) {
                this.field_880[arg4.method_142()] = arg4.method_142();
            }
            this.field_881 = arg4.method_142();
            this.field_882 = [];
            for (let var3 = 0; var3 < this.field_881 - 1; var3++) {
                this.field_882[arg4.method_142()] = arg4.method_142();
            }
            this.alphaMode = arg4.g1();
            this.field_70 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_883 = arg4.g1();
            this.field_884 = arg4.g1();
            const var4 = arg4.method_142();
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
            arg4.method_664(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.method_664(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_860 = 0;
            this.field_896 = new Array<{
                method_757: () => { method_359: () => number; method_360: () => number; method_361: () => number };
                getRGBA: () => number;
                method_758: () => number[];
                method_760: () => number;
                method_735: () => number | undefined;
                method_749: () => unknown;
                method_759: () => unknown;
            }>(0);
            this.field_877 = 1;
            this.field_878 = [];
            this.field_879 = 1;
            this.field_880 = [];
            this.field_881 = 1;
            this.field_882 = [];
            this.alphaMode = arg1.method_52();
            this.field_70 = arg1.method_53();
            this.blendMode = arg1.method_51();
            this.field_883 = arg1.method_797();
            this.field_884 = arg1.method_798();
            this.field_897 = new Array(0);
            this.method_801(arg1, arg3);
        } else {
            throw new Error('980 ');
        }
    }

    // 855 obf: bootstrap.boi._fzd
    method_494(): number {
        return this.field_860;
    }

    // 855 obf: bootstrap.boi._ddj
    method_52(): number {
        return this.alphaMode;
    }

    // 855 obf: bootstrap.boi._ddl
    method_53(): number {
        return this.field_70;
    }

    // 855 obf: bootstrap.boi._ddi
    method_51(): number {
        return this.blendMode;
    }

    // 855 obf: bootstrap.boi._fze
    method_797(): number {
        return this.field_883;
    }

    // 855 obf: bootstrap.boi._fzf
    method_798(): number {
        return this.field_884;
    }

    // 855 obf: bootstrap.boi._fzg
    method_799(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 855 obf: bootstrap.boi._fzh
    method_800(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 855 obf: bootstrap.boi._fzj
    method_801(arg0: BillboardBatch, arg1?: number): void {
        this.field_860 += arg0.method_494();
        if (this.field_897 === undefined) {
            this.field_897 = new Array(0);
        }
        this.field_897.push({
            field_888: arg0,
            batchGroupId: arg1
        });
    }

    // 855 obf: bootstrap.boi._bcq
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_860: number;
        field_877: number;
        field_878: number[];
        field_879: number;
        field_880: number[];
        field_881: number;
        field_882: number[];
        alphaMode: number;
        field_70: number;
        blendMode: number;
        field_883: number;
        field_884: number;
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
            field_860: this.field_860,
            field_877: this.field_877,
            field_878: this.field_878,
            field_879: this.field_879,
            field_880: this.field_880,
            field_881: this.field_881,
            field_882: this.field_882,
            alphaMode: this.alphaMode,
            field_70: this.field_70,
            blendMode: this.blendMode,
            field_883: this.field_883,
            field_884: this.field_884,
            arrayBufferData: var1,
            field_885: this.field_885,
            indexBufferData: var2,
            field_886: this.field_886,
            batchRanges: this.batchRanges
        };
    }

    // 855 obf: bootstrap.boi._fzm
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
        arg0.method_178(this.field_860);
        arg0.method_178(this.field_877);
        for (let var1 = 0; var1 < this.field_878.length; var1++) {
            if (this.field_878[var1] !== undefined) {
                arg0.method_178(var1);
                arg0.method_178(this.field_878[var1]);
            }
        }
        arg0.method_178(this.field_879);
        for (let var2 = 0; var2 < this.field_880.length; var2++) {
            if (this.field_880[var2] !== undefined) {
                arg0.method_178(var2);
                arg0.method_178(this.field_880[var2]);
            }
        }
        arg0.method_178(this.field_881);
        for (let var3 = 0; var3 < this.field_882.length; var3++) {
            if (this.field_882[var3] !== undefined) {
                arg0.method_178(var3);
                arg0.method_178(this.field_882[var3]);
            }
        }
        arg0.method_179(this.alphaMode);
        arg0.method_179(this.field_70);
        arg0.method_179(this.blendMode);
        arg0.method_179(this.field_883);
        arg0.method_179(this.field_884);
        if (this.batchRanges !== undefined) {
            arg0.method_178(this.batchRanges.length);
            for (let var4 = 0; var4 < this.batchRanges.length; var4++) {
                arg0.method_188(this.batchRanges[var4].batchGroupId);
                arg0.method_188(this.batchRanges[var4].firstVertex);
                arg0.method_188(this.batchRanges[var4].batchCount);
            }
        } else {
            arg0.method_178(0);
        }
        arg0.method_188(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.method_188(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 855 obf: bootstrap.boi._fzo
    method_802(): boolean {
        if (this.field_877 > 1 || this.field_879 > 1 || this.field_881 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: bootstrap.boi._fzq
    method_803(): number {
        return this.field_885 + this.field_886;
    }

    // 855 obf: bootstrap.boi._fzs
    method_804(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.method_52()) {
            return false;
        }
        if (this.blendMode !== arg0.method_51()) {
            return false;
        }
        if (this.field_883 !== arg0.method_797()) {
            return false;
        }
        if (this.field_884 !== arg0.method_798()) {
            return false;
        }
        if ((this.field_860 + arg0.method_494()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.field_46 && this.field_70 !== arg0.method_53()) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.boi._fzt
    method_805(): void {
        this.field_897!.sort(method_4380);
        this.field_896 = new Array<{
            method_757: () => { method_359: () => number; method_360: () => number; method_361: () => number };
            getRGBA: () => number;
            method_758: () => number[];
            method_760: () => number;
            method_735: () => number | undefined;
            method_749: () => unknown;
            method_759: () => unknown;
        }>(this.field_860);
        this.arrayBufferData = new ArrayBuffer(this.field_860 * 4 * field_4773);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_860 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_897!.length; var7++) {
            const var8 = this.field_897![var7].field_888;
            const var9 = this.field_897![var7].batchGroupId;
            const buffer = var8.method_800();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_4773;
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
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_877 = 1;
        this.field_878 = [];
        this.field_879 = 1;
        this.field_880 = [];
        this.field_881 = 1;
        this.field_882 = [];
        this.field_897 = undefined;
    }

    // 855 obf: bootstrap.boi._fzw
    method_806(
        arg0: {
            // 855 obf: bootstrap._bca
            method_757: () => { method_359: () => number; method_360: () => number; method_361: () => number };

            // 855 obf: bootstrap._bch
            getRGBA: () => number;

            // 855 obf: bootstrap._bcb
            method_758: () => number[];

            // 855 obf: bootstrap._bcg
            method_760: () => number;

            // 855 obf: bootstrap._bcc
            method_735: () => number | undefined;

            // 855 obf: bootstrap._bcd
            method_749: () => unknown;

            // 855 obf: bootstrap._bce
            method_759: () => unknown;
        },
        arg1?: Material,
        arg2?: number,
        arg3?: number,
        arg4?: number
    ): boolean {
        if (arg1 !== undefined) {
            if (this.blendMode !== arg1.method_51()) {
                return false;
            }
            if (this.alphaMode !== arg1.method_52()) {
                return false;
            }
            if (this.alphaMode === AlphaMode.field_46 && this.field_70 !== arg1.method_53()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_878[arg2] === undefined && this.field_877 + 1 > AnimationConstants.field_669) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_880[arg3] === undefined && this.field_879 + 1 > AnimationConstants.field_670) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_882[arg4] === undefined && this.field_881 + 1 > AnimationConstants.field_671) {
                return false;
            }
        }
        this.field_896!.push(arg0);
        this.field_860++;
        if (arg2 !== undefined) {
            if (this.field_878[arg2] === undefined) {
                this.field_878[arg2] = this.field_877++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_880[arg3] === undefined) {
                this.field_880[arg3] = this.field_879++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_882[arg4] === undefined) {
                this.field_882[arg4] = this.field_881++;
            }
        }
        return true;
    }

    // 855 obf: bootstrap.boi._fzy
    method_807(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_896!.length * 4 * field_4773);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_896!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_883 === TextureWrapMode.field_41 || this.field_883 === TextureWrapMode.field_44 ? 1 : 0;
        const var7 = this.field_883 === TextureWrapMode.field_42 ? 1 : 0;
        const var8 = this.field_884 === TextureWrapMode.field_41 || this.field_884 === TextureWrapMode.field_44 ? 1 : 0;
        const var9 = this.field_884 === TextureWrapMode.field_42 ? 1 : 0;
        for (let var10 = 0; var10 < this.field_896!.length; var10++) {
            const var11 = this.field_896![var10];
            const var12 = var11.method_757();
            const var13 = var11.getRGBA();
            const var14 = var12.method_359();
            const var15 = MaterialManager.method_177(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_26()) {
                if (var15.method_66() && TextureManager.method_94()) {
                    var1 = arg0.method_769() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.method_768() as TextureAtlas;
                }
                var17 = var1.method_192(var14);
                var18 = var1.method_193(var14);
            }
            const var19 = var12.method_360();
            const var20 = var12.method_361();
            const var21 = var11.method_758();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_4773;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_760();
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
                if (var11.method_735() !== undefined) {
                    var3[var23++] = this.field_878[var11.method_735() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_749() !== undefined) {
                    var3[var23++] = this.field_880[var11.method_749() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_759() !== undefined) {
                    var3[var23++] = this.field_882[var11.method_759() as number] * 2;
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
            vec3.set(var21, field_4768);
            field_4768[0] -= var25;
            field_4768[1] -= var25;
            field_4768[2] -= var25;
            if (field_4768[0] < arg1[0]) {
                arg1[0] = field_4768[0];
            }
            if (field_4768[1] < arg1[1]) {
                arg1[1] = field_4768[1];
            }
            if (field_4768[2] < arg1[2]) {
                arg1[2] = field_4768[2];
            }
            var25 *= 2;
            field_4768[0] += var25;
            field_4768[1] += var25;
            field_4768[2] += var25;
            if (field_4768[0] > arg2[0]) {
                arg2[0] = field_4768[0];
            }
            if (field_4768[1] > arg2[1]) {
                arg2[1] = field_4768[1];
            }
            if (field_4768[2] > arg2[2]) {
                arg2[2] = field_4768[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_896 = null;
    }

    // 855 obf: bootstrap.boi._bqg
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

    // 855 obf: bootstrap.boi._jd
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

    // 855 obf: bootstrap.boi.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_860 * 4;
        const var2 = field_4773 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4768[0] = var3[var4 * var2 + 0];
            field_4768[1] = var3[var4 * var2 + 1];
            field_4768[2] = var3[var4 * var2 + 2];
            mat4.method_322(arg0, field_4768);
            var3[var4 * var2 + 0] = field_4768[0];
            var3[var4 * var2 + 1] = field_4768[1];
            var3[var4 * var2 + 2] = field_4768[2];
        }
    }

    // 855 obf: bootstrap.boi.translate
    translate(arg0: number[]): void {
        const var1 = this.field_860 * 4;
        const var2 = field_4773 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 855 obf: bootstrap.boi.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_860 * 4;
        const var2 = field_4773 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4768[0] = var3[var4 * var2 + 0];
            field_4768[1] = var3[var4 * var2 + 1];
            field_4768[2] = var3[var4 * var2 + 2];
            quat4.method_322(arg0, field_4768);
            var3[var4 * var2 + 0] = field_4768[0];
            var3[var4 * var2 + 1] = field_4768[1];
            var3[var4 * var2 + 2] = field_4768[2];
        }
    }

    // 855 obf: bootstrap.boi._gaa
    zoneAngle(arg0: number): void {
        const var1 = this.field_860 * 4;
        const var2 = field_4773 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_4768[0] = var3[var4 * var2 + 0];
            field_4768[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_4768[2];
                var3[var4 * var2 + 2] = -field_4768[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_4768[0];
                var3[var4 * var2 + 2] = -field_4768[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_4768[2];
                var3[var4 * var2 + 2] = field_4768[0];
            }
        }
    }

    // 855 obf: bootstrap.boi._gac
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
        const var1 = this.field_860 * 4;
        const var2 = field_4773 / 4;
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

    // 855 obf: bootstrap.boi._gad
    method_809(arg0: {
        // 855 obf: bootstrap._qjr
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 855 obf: bootstrap._qjs
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_860 * 4;
        const var3 = field_4773 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_4773 + 40] === 1;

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

    // 855 obf: bootstrap.boi._it
    method_561(
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap.id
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
    method_561(
        this: BillboardBatch,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_815, method_4381);
        (var1 as { field_888: BillboardBatch }).field_888 = this;
        const var2 = EffectManager.method_753();
        const var3 = var2!.method_557(EffectId.field_741);
        const var4 = var3.method_598();
        (var1 as { field_811: unknown }).field_811 = arg1;
        (var1 as { field_813: unknown }).field_813 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_889: unknown }).field_889 = var3;
        (var1 as { field_890: unknown }).field_890 = var4;
        (var1 as { field_129: unknown }).field_129 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_748: {
                    // 855 obf: bootstrap.id
                    id: number;
                };
            }
        ).field_748 = arg5;
        (var1 as { field_749: unknown }).field_749 = arg6;
        (var1 as { field_738: unknown }).field_738 = arg7;
        (var1 as { field_891: unknown }).field_891 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_892: unknown }).field_892 = arg10;
        (var1 as { field_893: unknown }).field_893 = arg11;
        (var1 as { field_894: unknown }).field_894 = arg12;
        return var1;
    }

    // 855 obf: bootstrap.boi._bro
    method_485(
        arg0: {
            // 855 obf: bootstrap.gl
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

            // 855 obf: bootstrap._mfu
            method_788: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 855 obf: bootstrap._mhf
            field_887: unknown;

            // 855 obf: bootstrap._mkd
            method_789: () => void;

            // 855 obf: bootstrap._mkj
            method_790: (arg0: number) => void;
        },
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
        arg8: {
            // 855 obf: bootstrap._ggy
            method_791: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 855 obf: bootstrap._gha
            method_792: (arg0: number[], arg1: Float32Array) => unknown;

            // 855 obf: bootstrap._ghe
            method_793: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 855 obf: bootstrap.boi._bro
    method_485(
        arg0: {
            // 855 obf: bootstrap.gl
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

            // 855 obf: bootstrap._mfu
            method_788: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 855 obf: bootstrap._mhf
            field_887: unknown;

            // 855 obf: bootstrap._mkd
            method_789: () => void;

            // 855 obf: bootstrap._mkj
            method_790: (arg0: number) => void;
        },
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
        arg8: {
            // 855 obf: bootstrap._ggy
            method_791: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 855 obf: bootstrap._gha
            method_792: (arg0: number[], arg1: Float32Array) => unknown;

            // 855 obf: bootstrap._ghe
            method_793: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean {
        const var1 = arg0.gl;
        if (this.alphaMode === AlphaMode.field_46) {
            arg3.enable(EffectType.field_653);
        }
        const var2 = ShaderManager.method_391(arg2.id, arg3);
        const var3 = var2.method_395();
        if (arg3.isEnabled(EffectType.field_627) && !var3.isEnabled(EffectType.field_627)) {
            return false;
        }
        const var4 = var3.method_384(arg3);
        arg3 = var3;
        const var5 = arg0.method_788();
        let var6 = this.field_898[String(var3)];
        ShaderManager.method_425(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_898[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.method_409(ShaderElement.field_290.id));
                var1.enableVertexAttribArray(var2.method_409(ShaderElement.field_309.id));
                var1.enableVertexAttribArray(var2.method_409(ShaderElement.field_297.id));
                var1.enableVertexAttribArray(var2.method_409(ShaderElement.field_292.id));
                var1.enableVertexAttribArray(var2.method_409(ShaderElement.field_307.id));
                if (var3.isEnabled(EffectType.field_637) || var3.isEnabled(EffectType.field_627)) {
                    var1.enableVertexAttribArray(var2.method_409(ShaderElement.field_294.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.method_409(ShaderElement.field_290.id), 4, var1.FLOAT, false, field_4773, 0);
            var1.vertexAttribPointer(var2.method_409(ShaderElement.field_297.id), 4, var1.FLOAT, false, field_4773, 16);
            var1.vertexAttribPointer(var2.method_409(ShaderElement.field_292.id), 4, var1.UNSIGNED_BYTE, true, field_4773, 32);
            var1.vertexAttribPointer(var2.method_409(ShaderElement.field_307.id), 1, var1.UNSIGNED_BYTE, false, field_4773, 36);
            if (var3.isEnabled(EffectType.field_637) || var3.isEnabled(EffectType.field_627)) {
                var1.vertexAttribPointer(var2.method_409(ShaderElement.field_294.id), 4, var1.UNSIGNED_BYTE, false, field_4773, 40);
            }
            var1.vertexAttribPointer(var2.method_409(ShaderElement.field_309.id), 4, var1.UNSIGNED_BYTE, false, field_4773, 44);
        }
        (arg4.method_810 as ((arg0: typeof var2) => void) & typeof arg4.method_810)(var2);
        var2.method_413(ShaderElement.field_173, arg5);
        (
            TextureAtlasManager.method_767 as ((
                arg0: { method_768: () => unknown; method_769: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.method_767
        )(arg6 as { method_768: () => unknown; method_769: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_637)) {
            var2.method_413(ShaderElement.field_190, arg8.method_791(this.field_878, -1, field_4770));
            var2.method_413(ShaderElement.field_191, arg8.method_792(this.field_880, field_4771));
            var2.method_413(ShaderElement.field_192, arg8.method_793(this.field_882, field_4772));
        }
        if (arg7 !== undefined) {
            var2.method_413(ShaderElement.field_258, arg7);
        } else {
            var2.method_413(ShaderElement.field_258, field_4769);
        }
        if (var3.isEnabled(EffectType.field_632)) {
            arg1.method_619(EffectId.field_743, var2);
        }
        if (var3.isEnabled(EffectType.field_653)) {
            var2.method_413(ShaderElement.field_247, Math.max(0, this.field_70 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.batchRanges !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.batchRanges.length; var9++) {
                const var10 = this.batchRanges[var9];
                const var11 = arg9[var10.batchGroupId] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.field_887, var10.firstVertex - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_789();
                        arg0.method_790((var10.firstVertex - var7) / 3);
                    }
                    var7 = var10.batchCount;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.batchRanges.length - 1) {
                        var1.drawElements(arg0.field_887, var10.batchCount - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.method_789();
                        arg0.method_790((var10.batchCount - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.field_887, this.field_860 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.method_789();
            arg0.method_790(this.field_860 * 2);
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

// 855 obf: bootstrap.boi.n
method_4380 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 855 obf: bootstrap.boi.a
class BillboardBatchAInstanceImpl {
    // 855 obf: bootstrap.boi.a._fzk
    field_888:
        | {
              method_485: (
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
    // 855 obf: bootstrap.boi.a._bql
    field_889: { method_600: (arg0: undefined) => void } | undefined;
    // 855 obf: bootstrap.boi.a._gaf
    field_890: undefined;
    // 855 obf: bootstrap.boi.a._bi
    field_129: typeof RT7Core | undefined;
    // 855 obf: bootstrap.boi.a._gag
    viewTransforms: undefined;
    // 855 obf: bootstrap.boi.a._dua
    field_748: undefined;
    // 855 obf: bootstrap.boi.a._bqo
    field_738: undefined;
    // 855 obf: bootstrap.boi.a._bqq
    field_891: undefined;
    // 855 obf: bootstrap.boi.a._bns
    textureAtlasesInfo: undefined;
    // 855 obf: bootstrap.boi.a._bqu
    field_892: undefined;
    // 855 obf: bootstrap.boi.a._fry
    field_893: undefined;
    // 855 obf: bootstrap.boi.a._gah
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

    // 855 obf: bootstrap.boi.a.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: BillboardBatchAInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_888 = undefined;
        this.field_889 = undefined;
        this.field_890 = undefined;
        this.field_129 = undefined;
        this.viewTransforms = undefined;
        this.field_748 = undefined;
        this.field_738 = undefined;
        this.field_891 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_892 = undefined;
        this.field_893 = undefined;
        this.field_894 = undefined;
    }

    // 855 obf: bootstrap.boi.a._bbz
    execute(): void {
        this.field_889!.method_600(this.field_890);
        const var1 = this.field_129!.method_794();
        const var2 = this.field_129!.method_795();
        this.field_129!.setBlendState(this.field_811);
        this.field_129!.method_796(this.field_813);
        this.field_888!.method_485(
            this.field_129,
            this.viewTransforms,
            this.field_748,
            this.field_749,
            this.field_738,
            this.field_891,
            this.textureAtlasesInfo,
            this.field_892,
            this.field_893,
            this.field_894
        );
        this.field_129!.method_796(var2);
        this.field_129!.setBlendState(var1);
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

// 855 obf: bootstrap.boi.g
const method_4381 = () => {
    return new BillboardBatchAInstanceImpl();
};
