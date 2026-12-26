import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { Packet } from '../../../bytepacking/Packet';

import type { EffectList } from '../effects/EffectList';
import type { Material } from '../materials/Material';
import type { TextureAtlasesInfo } from '../materials/textures/TextureAtlasesInfo';
import { mat4_ } from '../../../glMatrix/mat4';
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

// 855 obf: f.dgn.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 855 obf: f.dgn.m
let method_6333: (
    arg0: {
        // 855 obf: f._fzb
        batchGroupId: number | undefined;
    },
    arg1: {
        // 855 obf: f._fzb
        batchGroupId: number | undefined;
    }
) => number;

// 855 obf: f.dgn.g
let field_8255: number;

// 855 obf: f.dgn.i
const field_8256 = new Float32Array(3);
// 855 obf: f.dgn.l
const field_8257 = new Float32Array(4);
// 855 obf: f.dgn.e
const field_8258 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_8255 = 0; field_8255 < 16; field_8255++) {
    field_8258[field_8255] = AnimationConstants.boneMatrixBuffer[field_8255];
}
// 855 obf: f.dgn.c
const field_8259 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_8255 = 0; field_8255 < 4; field_8255++) {
    field_8259[field_8255] = AnimationConstants.field_7330[field_8255];
}
// 855 obf: f.dgn.k
const field_8260 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_7331);
for (field_8255 = 0; field_8255 < AnimationConstants.field_7331; field_8255++) {
    field_8260[field_8255] = AnimationConstants.field_7332[field_8255];
}
// 855 obf: f.dgn.a
let field_8261 = 0;
field_8261 += 16;
field_8261 += 4;
field_8261 += 16;
field_8261 += 4;
field_8261 += 1;
field_8261 += 3;
field_8261 += 4;
// 855 obf: f.dgn
export class BillboardBatch {
    // 855 obf: f.dgn._baf
    readonly field_7626: boolean;
    // 855 obf: f.dgn._fyk
    field_7612!: number;
    // 855 obf: f.dgn._hve
    field_7627!:
        | {
              method_5833: () => { getMaterialID: () => number; method_5829: () => number; method_5830: () => number };
              getRGBA: () => number;
              method_5834: () => number[];
              method_5835: () => number;
              method_5836: () => number | undefined;
              method_5837: () => unknown;
              method_5838: () => unknown;
          }[]
        | null;
    // 855 obf: f.dgn._fyn
    field_7613!: number;
    // 855 obf: f.dgn._fyo
    field_7614!: number[];
    // 855 obf: f.dgn._fyp
    field_7615!: number;
    // 855 obf: f.dgn._fyq
    field_7616!: number[];
    // 855 obf: f.dgn._fyr
    field_7617!: number;
    // 855 obf: f.dgn._fyt
    field_7618!: number[];
    // 855 obf: f.dgn._cut
    alphaMode!: number;
    // 855 obf: f.dgn._dbe
    field_7556!: number;
    // 855 obf: f.dgn._dbc
    blendMode!: number;
    // 855 obf: f.dgn._fyu
    field_7619!: number;
    // 855 obf: f.dgn._fyw
    field_7620!: number;
    // 855 obf: f.dgn._bnu
    arrayBufferData: ArrayBuffer | undefined;
    // 855 obf: f.dgn._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 855 obf: f.dgn._bnv
    field_7601!: number;
    // 855 obf: f.dgn._fyx
    indexBufferData: ArrayBuffer | undefined;
    // 855 obf: f.dgn._internal_hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 855 obf: f.dgn._fyz
    field_7621!: number;
    // 855 obf: f.dgn._hva
    field_7628: { field_7622: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 855 obf: f.dgn._fyj
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 855 obf: f.dgn._cai
    field_7602!: Record<string, unknown>;

    // 855 obf: f.dgn.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 855 obf: f._fyk
            field_7612: number;
            // 855 obf: f._fyn
            field_7613: number;
            // 855 obf: f._fyo
            field_7614: number[];
            // 855 obf: f._fyp
            field_7615: number;
            // 855 obf: f._fyq
            field_7616: number[];
            // 855 obf: f._fyr
            field_7617: number;
            // 855 obf: f._fyt
            field_7618: number[];
            // 855 obf: f._cut
            alphaMode: number;
            // 855 obf: f._dbe
            field_7556: number;
            // 855 obf: f._dbc
            blendMode: number;
            // 855 obf: f._fyu
            field_7619: number;
            // 855 obf: f._fyw
            field_7620: number;
            // 855 obf: f._bnu
            arrayBufferData: ArrayBuffer;
            // 855 obf: f._bnv
            field_7601: number;
            // 855 obf: f._fyx
            indexBufferData: ArrayBuffer;
            // 855 obf: f._fyz
            field_7621: number;
            // 855 obf: f._fyj
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_7626 = false;

        this.field_7628 = undefined;
        this.batchRanges = undefined;
        this.field_7602 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 855 obf: f.dgn._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 855 obf: f._fyk
            field_7612: number;
            // 855 obf: f._fyn
            field_7613: number;
            // 855 obf: f._fyo
            field_7614: number[];
            // 855 obf: f._fyp
            field_7615: number;
            // 855 obf: f._fyq
            field_7616: number[];
            // 855 obf: f._fyr
            field_7617: number;
            // 855 obf: f._fyt
            field_7618: number[];
            // 855 obf: f._cut
            alphaMode: number;
            // 855 obf: f._dbe
            field_7556: number;
            // 855 obf: f._dbc
            blendMode: number;
            // 855 obf: f._fyu
            field_7619: number;
            // 855 obf: f._fyw
            field_7620: number;
            // 855 obf: f._bnu
            arrayBufferData: ArrayBuffer;
            // 855 obf: f._bnv
            field_7601: number;
            // 855 obf: f._fyx
            indexBufferData: ArrayBuffer;
            // 855 obf: f._fyz
            field_7621: number;
            // 855 obf: f._fyj
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_7612 = 0;
            this.field_7627 = new Array<{
                method_5833: () => { getMaterialID: () => number; method_5829: () => number; method_5830: () => number };
                getRGBA: () => number;
                method_5834: () => number[];
                method_5835: () => number;
                method_5836: () => number | undefined;
                method_5837: () => unknown;
                method_5838: () => unknown;
            }>(0);
            this.field_7613 = 1;
            this.field_7614 = [];
            this.field_7615 = 1;
            this.field_7616 = [];
            this.field_7617 = 1;
            this.field_7618 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_7556 = arg0.method_5762();
            this.blendMode = arg0.getBlendMode();
            this.field_7619 = arg0.getRepeatS();
            this.field_7620 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_7612 = arg2.field_7612;
            this.field_7613 = arg2.field_7613;
            this.field_7614 = arg2.field_7614;
            this.field_7615 = arg2.field_7615;
            this.field_7616 = arg2.field_7616;
            this.field_7617 = arg2.field_7617;
            this.field_7618 = arg2.field_7618;
            this.alphaMode = arg2.alphaMode;
            this.field_7556 = arg2.field_7556;
            this.blendMode = arg2.blendMode;
            this.field_7619 = arg2.field_7619;
            this.field_7620 = arg2.field_7620;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_7601 = arg2.field_7601;
            this.indexBufferData = arg2.indexBufferData;
            this.field_7621 = arg2.field_7621;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_7612 = arg4.g2();
            this.field_7613 = arg4.g2();
            this.field_7614 = [];
            for (let var1 = 0; var1 < this.field_7613 - 1; var1++) {
                this.field_7614[arg4.g2()] = arg4.g2();
            }
            this.field_7615 = arg4.g2();
            this.field_7616 = [];
            for (let var2 = 0; var2 < this.field_7615 - 1; var2++) {
                this.field_7616[arg4.g2()] = arg4.g2();
            }
            this.field_7617 = arg4.g2();
            this.field_7618 = [];
            for (let var3 = 0; var3 < this.field_7617 - 1; var3++) {
                this.field_7618[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_7556 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_7619 = arg4.g1();
            this.field_7620 = arg4.g1();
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
            this.field_7612 = 0;
            this.field_7627 = new Array<{
                method_5833: () => { getMaterialID: () => number; method_5829: () => number; method_5830: () => number };
                getRGBA: () => number;
                method_5834: () => number[];
                method_5835: () => number;
                method_5836: () => number | undefined;
                method_5837: () => unknown;
                method_5838: () => unknown;
            }>(0);
            this.field_7613 = 1;
            this.field_7614 = [];
            this.field_7615 = 1;
            this.field_7616 = [];
            this.field_7617 = 1;
            this.field_7618 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_7556 = arg1.method_5762();
            this.blendMode = arg1.getBlendMode();
            this.field_7619 = arg1.method_5842();
            this.field_7620 = arg1.method_5843();
            this.field_7628 = new Array(0);
            this.method_5846(arg1, arg3);
        } else {
            throw new Error('1846 ');
        }
    }

    // 855 obf: f.dgn._gmv
    method_5832(): number {
        return this.field_7612;
    }

    // 855 obf: f.dgn._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 855 obf: f.dgn._dvu
    method_5762(): number {
        return this.field_7556;
    }

    // 855 obf: f.dgn._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: f.dgn._hvu
    method_5842(): number {
        return this.field_7619;
    }

    // 855 obf: f.dgn._hvw
    method_5843(): number {
        return this.field_7620;
    }

    // 855 obf: f.dgn._hvy
    method_5844(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 855 obf: f.dgn._hwa
    method_5845(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 855 obf: f.dgn._hwb
    method_5846(arg0: BillboardBatch, arg1?: number): void {
        this.field_7612 += arg0.method_5832();
        if (this.field_7628 === undefined) {
            this.field_7628 = new Array(0);
        }
        this.field_7628.push({
            field_7622: arg0,
            batchGroupId: arg1
        });
    }

    // 855 obf: f.dgn._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_7612: number;
        field_7613: number;
        field_7614: number[];
        field_7615: number;
        field_7616: number[];
        field_7617: number;
        field_7618: number[];
        alphaMode: number;
        field_7556: number;
        blendMode: number;
        field_7619: number;
        field_7620: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_7601: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7621: number;
        batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_7612: this.field_7612,
            field_7613: this.field_7613,
            field_7614: this.field_7614,
            field_7615: this.field_7615,
            field_7616: this.field_7616,
            field_7617: this.field_7617,
            field_7618: this.field_7618,
            alphaMode: this.alphaMode,
            field_7556: this.field_7556,
            blendMode: this.blendMode,
            field_7619: this.field_7619,
            field_7620: this.field_7620,
            arrayBufferData: var1,
            field_7601: this.field_7601,
            indexBufferData: var2,
            field_7621: this.field_7621,
            batchRanges: this.batchRanges
        };
    }

    // 855 obf: f.dgn._dsf
    serializeToPacket(arg0: {
        // 855 obf: f._lhi
        p2: (arg0: number) => void;

        // 855 obf: f._lhh
        p1: (arg0: number) => void;

        // 855 obf: f._loz
        p4: (arg0: number) => void;

        // 855 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_7612);
        arg0.p2(this.field_7613);
        for (let var1 = 0; var1 < this.field_7614.length; var1++) {
            if (this.field_7614[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7614[var1]);
            }
        }
        arg0.p2(this.field_7615);
        for (let var2 = 0; var2 < this.field_7616.length; var2++) {
            if (this.field_7616[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7616[var2]);
            }
        }
        arg0.p2(this.field_7617);
        for (let var3 = 0; var3 < this.field_7618.length; var3++) {
            if (this.field_7618[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_7618[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7556);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7619);
        arg0.p1(this.field_7620);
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

    // 855 obf: f.dgn._hwe
    method_5847(): boolean {
        if (this.field_7613 > 1 || this.field_7615 > 1 || this.field_7617 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: f.dgn._internal_hwg
    _internal_hwg(): number {
        return this.field_7601 + this.field_7621;
    }

    // 855 obf: f.dgn._hwi
    method_5848(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7619 !== arg0.method_5842()) {
            return false;
        }
        if (this.field_7620 !== arg0.method_5843()) {
            return false;
        }
        if ((this.field_7612 + arg0.method_5832()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7556 !== arg0.method_5762()) {
            return false;
        }
        return true;
    }

    // 855 obf: f.dgn._hwj
    method_5849(): void {
        this.field_7628!.sort(method_6333);
        this.field_7627 = new Array<{
            method_5833: () => { getMaterialID: () => number; method_5829: () => number; method_5830: () => number };
            getRGBA: () => number;
            method_5834: () => number[];
            method_5835: () => number;
            method_5836: () => number | undefined;
            method_5837: () => unknown;
            method_5838: () => unknown;
        }>(this.field_7612);
        this.arrayBufferData = new ArrayBuffer(this.field_7612 * 4 * field_8261);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_7612 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7628!.length; var7++) {
            const var8 = this.field_7628![var7].field_7622;
            const var9 = this.field_7628![var7].batchGroupId;
            const buffer = var8.method_5845();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_8261;
            if (var9 !== undefined && (var7 === 0 || this.field_7628![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7628!.length - 1 || this.field_7628![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5844();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_7613 = 1;
        this.field_7614 = [];
        this.field_7615 = 1;
        this.field_7616 = [];
        this.field_7617 = 1;
        this.field_7618 = [];
        this.field_7628 = undefined;
    }

    // 855 obf: f.dgn._hwl
    method_5850(
        arg0: {
            // 855 obf: f._bhw
            method_5833: () => { getMaterialID: () => number; method_5829: () => number; method_5830: () => number };

            // 855 obf: f._wq
            getRGBA: () => number;

            // 855 obf: f._bhy
            method_5834: () => number[];

            // 855 obf: f._bid
            method_5835: () => number;

            // 855 obf: f._bhz
            method_5836: () => number | undefined;

            // 855 obf: f._bib
            method_5837: () => unknown;

            // 855 obf: f._bic
            method_5838: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_7556 !== arg1.method_5762()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_7614[arg2] === undefined && this.field_7613 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7616[arg3] === undefined && this.field_7615 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7618[arg4] === undefined && this.field_7617 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_7627!.push(arg0);
        this.field_7612++;
        if (arg2 !== undefined) {
            if (this.field_7614[arg2] === undefined) {
                this.field_7614[arg2] = this.field_7613++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7616[arg3] === undefined) {
                this.field_7616[arg3] = this.field_7615++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7618[arg4] === undefined) {
                this.field_7618[arg4] = this.field_7617++;
            }
        }
        return true;
    }

    // 855 obf: f.dgn._internal_hwm
    _internal_hwm(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_7627!.length * 4 * field_8261);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_7627!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_7619 === TextureWrapMode.CLAMP || this.field_7619 === TextureWrapMode.field_7566 ? 1 : 0;
        const var7 = this.field_7619 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_7620 === TextureWrapMode.CLAMP || this.field_7620 === TextureWrapMode.field_7566 ? 1 : 0;
        const var9 = this.field_7620 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_7627!.length; var10++) {
            const var11 = this.field_7627![var10];
            const var12 = var11.method_5833();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_5769()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_5829();
            const var20 = var12.method_5830();
            const var21 = var11.method_5834();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_8261;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_5835();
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
                if (var11.method_5836() !== undefined) {
                    var3[var23++] = this.field_7614[var11.method_5836() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5837() !== undefined) {
                    var3[var23++] = this.field_7616[var11.method_5837() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5838() !== undefined) {
                    var3[var23++] = this.field_7618[var11.method_5838() as number] * 2;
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
            vec3.set(var21, field_8256);
            field_8256[0] -= var25;
            field_8256[1] -= var25;
            field_8256[2] -= var25;
            if (field_8256[0] < arg1[0]) {
                arg1[0] = field_8256[0];
            }
            if (field_8256[1] < arg1[1]) {
                arg1[1] = field_8256[1];
            }
            if (field_8256[2] < arg1[2]) {
                arg1[2] = field_8256[2];
            }
            var25 *= 2;
            field_8256[0] += var25;
            field_8256[1] += var25;
            field_8256[2] += var25;
            if (field_8256[0] > arg2[0]) {
                arg2[0] = field_8256[0];
            }
            if (field_8256[1] > arg2[1]) {
                arg2[1] = field_8256[1];
            }
            if (field_8256[2] > arg2[2]) {
                arg2[2] = field_8256[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_7627 = null;
    }

    // 855 obf: f.dgn._ccj
    uploadState(arg0: {
        // 855 obf: f.gl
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
        this.field_7601 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7621 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 855 obf: f.dgn._kb
    destroy(arg0?: {
        // 855 obf: f._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 855 obf: f.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7602) {
                    var1.deleteVertexArrayOES(this.field_7602[var2]);
                }
                this.field_7602 = {};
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

    // 855 obf: f.dgn.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_7612 * 4;
        const var2 = field_8261 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_8256[0] = var3[var4 * var2 + 0];
            field_8256[1] = var3[var4 * var2 + 1];
            field_8256[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_8256);
            var3[var4 * var2 + 0] = field_8256[0];
            var3[var4 * var2 + 1] = field_8256[1];
            var3[var4 * var2 + 2] = field_8256[2];
        }
    }

    // 855 obf: f.dgn.translate
    translate(arg0: number[]): void {
        const var1 = this.field_7612 * 4;
        const var2 = field_8261 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 855 obf: f.dgn.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_7612 * 4;
        const var2 = field_8261 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_8256[0] = var3[var4 * var2 + 0];
            field_8256[1] = var3[var4 * var2 + 1];
            field_8256[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_8256);
            var3[var4 * var2 + 0] = field_8256[0];
            var3[var4 * var2 + 1] = field_8256[1];
            var3[var4 * var2 + 2] = field_8256[2];
        }
    }

    // 855 obf: f.dgn._gaa
    zoneAngle(arg0: number): void {
        const var1 = this.field_7612 * 4;
        const var2 = field_8261 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_8256[0] = var3[var4 * var2 + 0];
            field_8256[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_8256[2];
                var3[var4 * var2 + 2] = -field_8256[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_8256[0];
                var3[var4 * var2 + 2] = -field_8256[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_8256[2];
                var3[var4 * var2 + 2] = field_8256[0];
            }
        }
    }

    // 855 obf: f.dgn._internal_hwp
    _internal_hwp(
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
        const var1 = this.field_7612 * 4;
        const var2 = field_8261 / 4;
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

    // 855 obf: f.dgn._hwr
    method_5851(arg0: {
        // 855 obf: f._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 855 obf: f._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_7612 * 4;
        const var3 = field_8261 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_8261 + 40] === 1;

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

    // 855 obf: f.dgn._cdp
    gatherDrawCommands(
        arg0: {
            // 855 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: f.id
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
        arg0: {
            // 855 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: f.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_7411, method_6334);
        (var1 as { field_7622: BillboardBatch }).field_7622 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5658: () => unknown }).method_5658();
        (var1 as { field_7492: unknown }).field_7492 = arg1;
        (var1 as { field_7494: unknown }).field_7494 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7623: unknown }).field_7623 = var4;
        (var1 as { field_7374: unknown }).field_7374 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_7370: {
                    // 855 obf: f.id
                    id: number;
                };
            }
        ).field_7370 = arg5;
        (var1 as { field_7371: unknown }).field_7371 = arg6;
        (var1 as { field_7380: unknown }).field_7380 = arg7;
        (var1 as { field_7590: unknown }).field_7590 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_7592: unknown }).field_7592 = arg10;
        (var1 as { field_7624: unknown }).field_7624 = arg11;
        (var1 as { field_7625: unknown }).field_7625 = arg12;
        return var1;
    }

    // 855 obf: f.dgn._cdt
    method_5823(
        arg0: {
            // 855 obf: f.gl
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

            // 855 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 855 obf: f._szw
            polygonMode: unknown;

            // 855 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 855 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 855 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 855 obf: f._pes
            method_5811: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 855 obf: f._rh
            method_5839: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 855 obf: f._ri
            method_5840: (arg0: number[], arg1: Float32Array) => unknown;

            // 855 obf: f._kva
            method_5841: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 855 obf: f.dgn._cdt
    method_5823(
        arg0: {
            // 855 obf: f.gl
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

            // 855 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 855 obf: f._szw
            polygonMode: unknown;

            // 855 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 855 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 855 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 855 obf: f._pes
            method_5811: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 855 obf: f._rh
            method_5839: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 855 obf: f._ri
            method_5840: (arg0: number[], arg1: Float32Array) => unknown;

            // 855 obf: f._kva
            method_5841: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_5468(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_7602[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_7602[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7310.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7294.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7308.id));
                if (var3.isEnabled(EffectType.field_7185) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7296.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_8261, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_8261, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_7294.id), 4, var1.UNSIGNED_BYTE, true, field_8261, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_7308.id), 1, var1.UNSIGNED_BYTE, false, field_8261, 36);
            if (var3.isEnabled(EffectType.field_7185) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_7296.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8261,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_7310.id), 4, var1.UNSIGNED_BYTE, false, field_8261, 44);
        }
        (arg4.method_5811 as ((arg0: typeof var2) => void) & typeof arg4.method_5811)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_7185)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_5839(this.field_7614, -1, field_8258));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_5840(this.field_7616, field_8259));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_5841(this.field_7618, field_8260));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_7263, arg7);
        } else {
            var2.setUniform(ShaderElement.field_7263, field_8257);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_5689(EffectId.field_7390, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_7556 - 0.5) / 255);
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
            var1.drawElements(arg0.polygonMode, this.field_7612 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_7612 * 2);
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

// 855 obf: f.dgn.m
method_6333 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 855 obf: f.dgn.b
class BillboardBatchBInstanceImpl {
    // 855 obf: f.dgn.b._hwc
    field_7622:
        | {
              method_5823: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_5525: () => void;
                        }
                      | undefined,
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
    // 855 obf: f.dgn.b._cco
    pointLightEffect: { method_5660: (arg0: undefined) => void } | undefined;
    // 855 obf: f.dgn.b._hws
    field_7623: undefined;
    // 855 obf: f.dgn.b._bi
    field_7374:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_5525: () => void;
          }
        | undefined;
    // 855 obf: f.dgn.b._hwu
    viewTransforms: undefined;
    // 855 obf: f.dgn.b._ewv
    field_7370: undefined;
    // 855 obf: f.dgn.b._ccr
    field_7380: undefined;
    // 855 obf: f.dgn.b._cct
    field_7590: undefined;
    // 855 obf: f.dgn.b._bns
    textureAtlasesInfo: undefined;
    // 855 obf: f.dgn.b._ccw
    field_7592: undefined;
    // 855 obf: f.dgn.b._hoh
    field_7624: undefined;
    // 855 obf: f.dgn.b._hwv
    field_7625: undefined;
    // 855 obf: f.dfu._ccl
    shaderTypeID: unknown;
    // 855 obf: f.dfu._cdr
    drawEyeDepth!: number;
    // 855 obf: f.dfu._ewx
    field_7371: unknown;
    // 855 obf: f.dfu._fem
    field_7492!: boolean;
    // 855 obf: f.dfu._fen
    field_7493!: number;
    // 855 obf: f.dfu._fep
    field_7494!: boolean;

    // 855 obf: f.dgn.b.<init>
    constructor() {
        (BrowserRuntime.method_5459 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7622 = undefined;
        this.pointLightEffect = undefined;
        this.field_7623 = undefined;
        this.field_7374 = undefined;
        this.viewTransforms = undefined;
        this.field_7370 = undefined;
        this.field_7380 = undefined;
        this.field_7590 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7592 = undefined;
        this.field_7624 = undefined;
        this.field_7625 = undefined;
    }

    // 855 obf: f.dgn.b._cdf
    execute(): void {
        this.pointLightEffect!.method_5660(this.field_7623);
        const var1 = this.field_7374!.getBlendState();
        const var2 = this.field_7374!.getDepthMask();
        this.field_7374!.setBlendState(this.field_7492);
        this.field_7374!.setDepthMask(this.field_7494);
        this.field_7622!.method_5823(
            this.field_7374,
            this.viewTransforms,
            this.field_7370,
            this.field_7371,
            this.field_7380,
            this.field_7590,
            this.textureAtlasesInfo,
            this.field_7592,
            this.field_7624,
            this.field_7625
        );
        this.field_7374!.setDepthMask(var2 as boolean);
        this.field_7374!.setBlendState(var1 as boolean);
        this.field_7374!.method_5525();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7140', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 855 obf: f.dgn.h
const method_6334 = () => {
    return new BillboardBatchBInstanceImpl();
};
