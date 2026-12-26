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

// 831 obf: d.dgn.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 831 obf: d.dgn.m
let method_6321: (
    arg0: {
        // 831 obf: d._gbl
        batchGroupId: number | undefined;
    },
    arg1: {
        // 831 obf: d._gbl
        batchGroupId: number | undefined;
    }
) => number;

// 831 obf: d.dgn.g
let field_8327: number;

// 831 obf: d.dgn.i
const field_8328 = new Float32Array(3);
// 831 obf: d.dgn.l
const field_8329 = new Float32Array(4);
// 831 obf: d.dgn.e
const field_8330 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_8327 = 0; field_8327 < 16; field_8327++) {
    field_8330[field_8327] = AnimationConstants.boneMatrixBuffer[field_8327];
}
// 831 obf: d.dgn.c
const field_8331 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_8327 = 0; field_8327 < 4; field_8327++) {
    field_8331[field_8327] = AnimationConstants.field_7407[field_8327];
}
// 831 obf: d.dgn.k
const field_8332 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_7408);
for (field_8327 = 0; field_8327 < AnimationConstants.field_7408; field_8327++) {
    field_8332[field_8327] = AnimationConstants.field_7409[field_8327];
}
// 831 obf: d.dgn.a
let field_8333 = 0;
field_8333 += 16;
field_8333 += 4;
field_8333 += 16;
field_8333 += 4;
field_8333 += 1;
field_8333 += 3;
field_8333 += 4;
// 831 obf: d.dgn
export class BillboardBatch {
    // 831 obf: d.dgn._baf
    readonly field_7697: boolean;
    // 831 obf: d.dgn._gax
    field_7683!: number;
    // 831 obf: d.dgn._hve
    field_7698!:
        | {
              method_5811: () => { getMaterialID: () => number; method_5807: () => number; method_5808: () => number };
              getRGBA: () => number;
              method_5812: () => number[];
              method_5813: () => number;
              method_5814: () => number | undefined;
              method_5815: () => unknown;
              method_5816: () => unknown;
          }[]
        | null;
    // 831 obf: d.dgn._gaz
    field_7684!: number;
    // 831 obf: d.dgn._gba
    field_7685!: number[];
    // 831 obf: d.dgn._gbb
    field_7686!: number;
    // 831 obf: d.dgn._gbc
    field_7687!: number[];
    // 831 obf: d.dgn._gbd
    field_7688!: number;
    // 831 obf: d.dgn._gbf
    field_7689!: number[];
    // 831 obf: d.dgn._cvj
    alphaMode!: number;
    // 831 obf: d.dgn._dcb
    field_7627!: number;
    // 831 obf: d.dgn._dbz
    blendMode!: number;
    // 831 obf: d.dgn._gbg
    field_7690!: number;
    // 831 obf: d.dgn._gbh
    field_7691!: number;
    // 831 obf: d.dgn._bou
    arrayBufferData: ArrayBuffer | undefined;
    // 831 obf: d.dgn._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 831 obf: d.dgn._bov
    field_7672!: number;
    // 831 obf: d.dgn._gbi
    indexBufferData: ArrayBuffer | undefined;
    // 831 obf: d.dgn._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 831 obf: d.dgn._gbk
    field_7692!: number;
    // 831 obf: d.dgn._hva
    field_7699: { field_7693: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 831 obf: d.dgn._gaw
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 831 obf: d.dgn._cai
    field_7673!: Record<string, unknown>;

    // 831 obf: d.dgn.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 831 obf: d._gax
            field_7683: number;
            // 831 obf: d._gaz
            field_7684: number;
            // 831 obf: d._gba
            field_7685: number[];
            // 831 obf: d._gbb
            field_7686: number;
            // 831 obf: d._gbc
            field_7687: number[];
            // 831 obf: d._gbd
            field_7688: number;
            // 831 obf: d._gbf
            field_7689: number[];
            // 831 obf: d._cvj
            alphaMode: number;
            // 831 obf: d._dcb
            field_7627: number;
            // 831 obf: d._dbz
            blendMode: number;
            // 831 obf: d._gbg
            field_7690: number;
            // 831 obf: d._gbh
            field_7691: number;
            // 831 obf: d._bou
            arrayBufferData: ArrayBuffer;
            // 831 obf: d._bov
            field_7672: number;
            // 831 obf: d._gbi
            indexBufferData: ArrayBuffer;
            // 831 obf: d._gbk
            field_7692: number;
            // 831 obf: d._gaw
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_7697 = false;

        this.field_7699 = undefined;
        this.batchRanges = undefined;
        this.field_7673 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 831 obf: d.dgn._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 831 obf: d._gax
            field_7683: number;
            // 831 obf: d._gaz
            field_7684: number;
            // 831 obf: d._gba
            field_7685: number[];
            // 831 obf: d._gbb
            field_7686: number;
            // 831 obf: d._gbc
            field_7687: number[];
            // 831 obf: d._gbd
            field_7688: number;
            // 831 obf: d._gbf
            field_7689: number[];
            // 831 obf: d._cvj
            alphaMode: number;
            // 831 obf: d._dcb
            field_7627: number;
            // 831 obf: d._dbz
            blendMode: number;
            // 831 obf: d._gbg
            field_7690: number;
            // 831 obf: d._gbh
            field_7691: number;
            // 831 obf: d._bou
            arrayBufferData: ArrayBuffer;
            // 831 obf: d._bov
            field_7672: number;
            // 831 obf: d._gbi
            indexBufferData: ArrayBuffer;
            // 831 obf: d._gbk
            field_7692: number;
            // 831 obf: d._gaw
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_7683 = 0;
            this.field_7698 = new Array<{
                method_5811: () => { getMaterialID: () => number; method_5807: () => number; method_5808: () => number };
                getRGBA: () => number;
                method_5812: () => number[];
                method_5813: () => number;
                method_5814: () => number | undefined;
                method_5815: () => unknown;
                method_5816: () => unknown;
            }>(0);
            this.field_7684 = 1;
            this.field_7685 = [];
            this.field_7686 = 1;
            this.field_7687 = [];
            this.field_7688 = 1;
            this.field_7689 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_7627 = arg0.method_5741();
            this.blendMode = arg0.getBlendMode();
            this.field_7690 = arg0.getRepeatS();
            this.field_7691 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_7683 = arg2.field_7683;
            this.field_7684 = arg2.field_7684;
            this.field_7685 = arg2.field_7685;
            this.field_7686 = arg2.field_7686;
            this.field_7687 = arg2.field_7687;
            this.field_7688 = arg2.field_7688;
            this.field_7689 = arg2.field_7689;
            this.alphaMode = arg2.alphaMode;
            this.field_7627 = arg2.field_7627;
            this.blendMode = arg2.blendMode;
            this.field_7690 = arg2.field_7690;
            this.field_7691 = arg2.field_7691;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_7672 = arg2.field_7672;
            this.indexBufferData = arg2.indexBufferData;
            this.field_7692 = arg2.field_7692;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_7683 = arg4.g2();
            this.field_7684 = arg4.g2();
            this.field_7685 = [];
            for (let var1 = 0; var1 < this.field_7684 - 1; var1++) {
                this.field_7685[arg4.g2()] = arg4.g2();
            }
            this.field_7686 = arg4.g2();
            this.field_7687 = [];
            for (let var2 = 0; var2 < this.field_7686 - 1; var2++) {
                this.field_7687[arg4.g2()] = arg4.g2();
            }
            this.field_7688 = arg4.g2();
            this.field_7689 = [];
            for (let var3 = 0; var3 < this.field_7688 - 1; var3++) {
                this.field_7689[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_7627 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_7690 = arg4.g1();
            this.field_7691 = arg4.g1();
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
            this.field_7683 = 0;
            this.field_7698 = new Array<{
                method_5811: () => { getMaterialID: () => number; method_5807: () => number; method_5808: () => number };
                getRGBA: () => number;
                method_5812: () => number[];
                method_5813: () => number;
                method_5814: () => number | undefined;
                method_5815: () => unknown;
                method_5816: () => unknown;
            }>(0);
            this.field_7684 = 1;
            this.field_7685 = [];
            this.field_7686 = 1;
            this.field_7687 = [];
            this.field_7688 = 1;
            this.field_7689 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_7627 = arg1.method_5741();
            this.blendMode = arg1.getBlendMode();
            this.field_7690 = arg1.method_5820();
            this.field_7691 = arg1.method_5821();
            this.field_7699 = new Array(0);
            this.method_5824(arg1, arg3);
        } else {
            throw new Error('1846 ');
        }
    }

    // 831 obf: d.dgn._gmv
    method_5810(): number {
        return this.field_7683;
    }

    // 831 obf: d.dgn._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 831 obf: d.dgn._dvu
    method_5741(): number {
        return this.field_7627;
    }

    // 831 obf: d.dgn._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: d.dgn._hvu
    method_5820(): number {
        return this.field_7690;
    }

    // 831 obf: d.dgn._hvw
    method_5821(): number {
        return this.field_7691;
    }

    // 831 obf: d.dgn._hvy
    method_5822(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 831 obf: d.dgn._hwa
    method_5823(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 831 obf: d.dgn._hwb
    method_5824(arg0: BillboardBatch, arg1?: number): void {
        this.field_7683 += arg0.method_5810();
        if (this.field_7699 === undefined) {
            this.field_7699 = new Array(0);
        }
        this.field_7699.push({
            field_7693: arg0,
            batchGroupId: arg1
        });
    }

    // 831 obf: d.dgn._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_7683: number;
        field_7684: number;
        field_7685: number[];
        field_7686: number;
        field_7687: number[];
        field_7688: number;
        field_7689: number[];
        alphaMode: number;
        field_7627: number;
        blendMode: number;
        field_7690: number;
        field_7691: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_7672: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7692: number;
        batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_7683: this.field_7683,
            field_7684: this.field_7684,
            field_7685: this.field_7685,
            field_7686: this.field_7686,
            field_7687: this.field_7687,
            field_7688: this.field_7688,
            field_7689: this.field_7689,
            alphaMode: this.alphaMode,
            field_7627: this.field_7627,
            blendMode: this.blendMode,
            field_7690: this.field_7690,
            field_7691: this.field_7691,
            arrayBufferData: var1,
            field_7672: this.field_7672,
            indexBufferData: var2,
            field_7692: this.field_7692,
            batchRanges: this.batchRanges
        };
    }

    // 831 obf: d.dgn._dsf
    serializeToPacket(arg0: {
        // 831 obf: d._lhi
        p2: (arg0: number) => void;

        // 831 obf: d._lhh
        p1: (arg0: number) => void;

        // 831 obf: d._loz
        p4: (arg0: number) => void;

        // 831 obf: d._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_7683);
        arg0.p2(this.field_7684);
        for (let var1 = 0; var1 < this.field_7685.length; var1++) {
            if (this.field_7685[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7685[var1]);
            }
        }
        arg0.p2(this.field_7686);
        for (let var2 = 0; var2 < this.field_7687.length; var2++) {
            if (this.field_7687[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7687[var2]);
            }
        }
        arg0.p2(this.field_7688);
        for (let var3 = 0; var3 < this.field_7689.length; var3++) {
            if (this.field_7689[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_7689[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7627);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7690);
        arg0.p1(this.field_7691);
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

    // 831 obf: d.dgn._hwe
    method_5825(): boolean {
        if (this.field_7684 > 1 || this.field_7686 > 1 || this.field_7688 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: d.dgn._hwg
    method_5826(): number {
        return this.field_7672 + this.field_7692;
    }

    // 831 obf: d.dgn._hwi
    method_5827(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7690 !== arg0.method_5820()) {
            return false;
        }
        if (this.field_7691 !== arg0.method_5821()) {
            return false;
        }
        if ((this.field_7683 + arg0.method_5810()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7627 !== arg0.method_5741()) {
            return false;
        }
        return true;
    }

    // 831 obf: d.dgn._hwj
    method_5828(): void {
        this.field_7699!.sort(method_6321);
        this.field_7698 = new Array<{
            method_5811: () => { getMaterialID: () => number; method_5807: () => number; method_5808: () => number };
            getRGBA: () => number;
            method_5812: () => number[];
            method_5813: () => number;
            method_5814: () => number | undefined;
            method_5815: () => unknown;
            method_5816: () => unknown;
        }>(this.field_7683);
        this.arrayBufferData = new ArrayBuffer(this.field_7683 * 4 * field_8333);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_7683 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7699!.length; var7++) {
            const var8 = this.field_7699![var7].field_7693;
            const var9 = this.field_7699![var7].batchGroupId;
            const buffer = var8.method_5823();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_8333;
            if (var9 !== undefined && (var7 === 0 || this.field_7699![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7699!.length - 1 || this.field_7699![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5822();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_7684 = 1;
        this.field_7685 = [];
        this.field_7686 = 1;
        this.field_7687 = [];
        this.field_7688 = 1;
        this.field_7689 = [];
        this.field_7699 = undefined;
    }

    // 831 obf: d.dgn._hwl
    method_5829(
        arg0: {
            // 831 obf: d._bhw
            method_5811: () => { getMaterialID: () => number; method_5807: () => number; method_5808: () => number };

            // 831 obf: d._wq
            getRGBA: () => number;

            // 831 obf: d._bhy
            method_5812: () => number[];

            // 831 obf: d._bid
            method_5813: () => number;

            // 831 obf: d._bhz
            method_5814: () => number | undefined;

            // 831 obf: d._bib
            method_5815: () => unknown;

            // 831 obf: d._bic
            method_5816: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_7627 !== arg1.method_5741()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_7685[arg2] === undefined && this.field_7684 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7687[arg3] === undefined && this.field_7686 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7689[arg4] === undefined && this.field_7688 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_7698!.push(arg0);
        this.field_7683++;
        if (arg2 !== undefined) {
            if (this.field_7685[arg2] === undefined) {
                this.field_7685[arg2] = this.field_7684++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7687[arg3] === undefined) {
                this.field_7687[arg3] = this.field_7686++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7689[arg4] === undefined) {
                this.field_7689[arg4] = this.field_7688++;
            }
        }
        return true;
    }

    // 831 obf: d.dgn._hwm
    method_5830(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_7698!.length * 4 * field_8333);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_7698!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_7690 === TextureWrapMode.CLAMP || this.field_7690 === TextureWrapMode.field_7637 ? 1 : 0;
        const var7 = this.field_7690 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_7691 === TextureWrapMode.CLAMP || this.field_7691 === TextureWrapMode.field_7637 ? 1 : 0;
        const var9 = this.field_7691 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_7698!.length; var10++) {
            const var11 = this.field_7698![var10];
            const var12 = var11.method_5811();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_5748()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_5807();
            const var20 = var12.method_5808();
            const var21 = var11.method_5812();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_8333;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_5813();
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
                if (var11.method_5814() !== undefined) {
                    var3[var23++] = this.field_7685[var11.method_5814() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5815() !== undefined) {
                    var3[var23++] = this.field_7687[var11.method_5815() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5816() !== undefined) {
                    var3[var23++] = this.field_7689[var11.method_5816() as number] * 2;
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
            vec3.set(var21, field_8328);
            field_8328[0] -= var25;
            field_8328[1] -= var25;
            field_8328[2] -= var25;
            if (field_8328[0] < arg1[0]) {
                arg1[0] = field_8328[0];
            }
            if (field_8328[1] < arg1[1]) {
                arg1[1] = field_8328[1];
            }
            if (field_8328[2] < arg1[2]) {
                arg1[2] = field_8328[2];
            }
            var25 *= 2;
            field_8328[0] += var25;
            field_8328[1] += var25;
            field_8328[2] += var25;
            if (field_8328[0] > arg2[0]) {
                arg2[0] = field_8328[0];
            }
            if (field_8328[1] > arg2[1]) {
                arg2[1] = field_8328[1];
            }
            if (field_8328[2] > arg2[2]) {
                arg2[2] = field_8328[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_7698 = null;
    }

    // 831 obf: d.dgn._ccj
    uploadState(arg0: {
        // 831 obf: d.gl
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
        this.field_7672 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7692 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 831 obf: d.dgn._kb
    destroy(arg0?: {
        // 831 obf: d._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 831 obf: d.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7673) {
                    var1.deleteVertexArrayOES(this.field_7673[var2]);
                }
                this.field_7673 = {};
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

    // 831 obf: d.dgn.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_7683 * 4;
        const var2 = field_8333 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_8328[0] = var3[var4 * var2 + 0];
            field_8328[1] = var3[var4 * var2 + 1];
            field_8328[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_8328);
            var3[var4 * var2 + 0] = field_8328[0];
            var3[var4 * var2 + 1] = field_8328[1];
            var3[var4 * var2 + 2] = field_8328[2];
        }
    }

    // 831 obf: d.dgn.translate
    translate(arg0: number[]): void {
        const var1 = this.field_7683 * 4;
        const var2 = field_8333 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 831 obf: d.dgn.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_7683 * 4;
        const var2 = field_8333 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_8328[0] = var3[var4 * var2 + 0];
            field_8328[1] = var3[var4 * var2 + 1];
            field_8328[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_8328);
            var3[var4 * var2 + 0] = field_8328[0];
            var3[var4 * var2 + 1] = field_8328[1];
            var3[var4 * var2 + 2] = field_8328[2];
        }
    }

    // 831 obf: d.dgn._gci
    zoneAngle(arg0: number): void {
        const var1 = this.field_7683 * 4;
        const var2 = field_8333 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_8328[0] = var3[var4 * var2 + 0];
            field_8328[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_8328[2];
                var3[var4 * var2 + 2] = -field_8328[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_8328[0];
                var3[var4 * var2 + 2] = -field_8328[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_8328[2];
                var3[var4 * var2 + 2] = field_8328[0];
            }
        }
    }

    // 831 obf: d.dgn._hwp
    method_5831(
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
        const var1 = this.field_7683 * 4;
        const var2 = field_8333 / 4;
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

    // 831 obf: d.dgn._hwr
    method_5832(arg0: {
        // 831 obf: d._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 831 obf: d._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_7683 * 4;
        const var3 = field_8333 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_8333 + 40] === 1;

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

    // 831 obf: d.dgn._cdp
    gatherDrawCommands(
        arg0: {
            // 831 obf: d._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: d.id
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
            // 831 obf: d._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: d.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_7486, method_6322);
        (var1 as { field_7693: BillboardBatch }).field_7693 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5640: () => unknown }).method_5640();
        (var1 as { field_7567: unknown }).field_7567 = arg1;
        (var1 as { field_7569: unknown }).field_7569 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7694: unknown }).field_7694 = var4;
        (var1 as { field_7452: unknown }).field_7452 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_7448: {
                    // 831 obf: d.id
                    id: number;
                };
            }
        ).field_7448 = arg5;
        (var1 as { field_7449: unknown }).field_7449 = arg6;
        (var1 as { field_7458: unknown }).field_7458 = arg7;
        (var1 as { field_7661: unknown }).field_7661 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_7663: unknown }).field_7663 = arg10;
        (var1 as { field_7695: unknown }).field_7695 = arg11;
        (var1 as { field_7696: unknown }).field_7696 = arg12;
        return var1;
    }

    // 831 obf: d.dgn._cdt
    method_5801(
        arg0: {
            // 831 obf: d.gl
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

            // 831 obf: d._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 831 obf: d._szw
            polygonMode: unknown;

            // 831 obf: d._dln
            incrementActiveBatchesCount: () => void;

            // 831 obf: d._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 831 obf: d.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 831 obf: d._pes
            method_5790: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 831 obf: d._rh
            method_5817: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 831 obf: d._ri
            method_5818: (arg0: number[], arg1: Float32Array) => unknown;

            // 831 obf: d._kva
            method_5819: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 831 obf: d.dgn._cdt
    method_5801(
        arg0: {
            // 831 obf: d.gl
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

            // 831 obf: d._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 831 obf: d._szw
            polygonMode: unknown;

            // 831 obf: d._dln
            incrementActiveBatchesCount: () => void;

            // 831 obf: d._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 831 obf: d.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 831 obf: d._pes
            method_5790: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 831 obf: d._rh
            method_5817: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 831 obf: d._ri
            method_5818: (arg0: number[], arg1: Float32Array) => unknown;

            // 831 obf: d._kva
            method_5819: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3._internal_qhl(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_7673[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_7673[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7387.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7371.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7385.id));
                if (var3.isEnabled(EffectType.field_7260) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7373.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_8333, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_8333, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_7371.id), 4, var1.UNSIGNED_BYTE, true, field_8333, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_7385.id), 1, var1.UNSIGNED_BYTE, false, field_8333, 36);
            if (var3.isEnabled(EffectType.field_7260) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_7373.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_8333,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_7387.id), 4, var1.UNSIGNED_BYTE, false, field_8333, 44);
        }
        (arg4.method_5790 as ((arg0: typeof var2) => void) & typeof arg4.method_5790)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_7260)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_5817(this.field_7685, -1, field_8330));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_5818(this.field_7687, field_8331));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_5819(this.field_7689, field_8332));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_7340, arg7);
        } else {
            var2.setUniform(ShaderElement.field_7340, field_8329);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_5671(EffectId.field_7467, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_7627 - 0.5) / 255);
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
            var1.drawElements(arg0.polygonMode, this.field_7683 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_7683 * 2);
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

// 831 obf: d.dgn.m
method_6321 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 831 obf: d.dgn.b
class BillboardBatchBInstanceImpl {
    // 831 obf: d.dgn.b._hwc
    field_7693:
        | {
              method_5801: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_5506: () => void;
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
    // 831 obf: d.dgn.b._cco
    pointLightEffect: { method_5642: (arg0: undefined) => void } | undefined;
    // 831 obf: d.dgn.b._hws
    field_7694: undefined;
    // 831 obf: d.dgn.b._bi
    field_7452:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_5506: () => void;
          }
        | undefined;
    // 831 obf: d.dgn.b._hwu
    viewTransforms: undefined;
    // 831 obf: d.dgn.b._ewv
    field_7448: undefined;
    // 831 obf: d.dgn.b._ccr
    field_7458: undefined;
    // 831 obf: d.dgn.b._cct
    field_7661: undefined;
    // 831 obf: d.dgn.b._bot
    textureAtlasesInfo: undefined;
    // 831 obf: d.dgn.b._ccw
    field_7663: undefined;
    // 831 obf: d.dgn.b._hoh
    field_7695: undefined;
    // 831 obf: d.dgn.b._hwv
    field_7696: undefined;
    // 831 obf: d.dfu._ccl
    shaderTypeID: unknown;
    // 831 obf: d.dfu._cdr
    drawEyeDepth!: number;
    // 831 obf: d.dfu._ewx
    field_7449: unknown;
    // 831 obf: d.dfu._fem
    field_7567!: boolean;
    // 831 obf: d.dfu._fen
    field_7568!: number;
    // 831 obf: d.dfu._fep
    field_7569!: boolean;

    // 831 obf: d.dgn.b.<init>
    constructor() {
        (BrowserRuntime.method_5442 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7693 = undefined;
        this.pointLightEffect = undefined;
        this.field_7694 = undefined;
        this.field_7452 = undefined;
        this.viewTransforms = undefined;
        this.field_7448 = undefined;
        this.field_7458 = undefined;
        this.field_7661 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7663 = undefined;
        this.field_7695 = undefined;
        this.field_7696 = undefined;
    }

    // 831 obf: d.dgn.b._cdf
    execute(): void {
        this.pointLightEffect!.method_5642(this.field_7694);
        const var1 = this.field_7452!.getBlendState();
        const var2 = this.field_7452!.getDepthMask();
        this.field_7452!.setBlendState(this.field_7567);
        this.field_7452!.setDepthMask(this.field_7569);
        this.field_7693!.method_5801(
            this.field_7452,
            this.viewTransforms,
            this.field_7448,
            this.field_7449,
            this.field_7458,
            this.field_7661,
            this.textureAtlasesInfo,
            this.field_7663,
            this.field_7695,
            this.field_7696
        );
        this.field_7452!.setDepthMask(var2 as boolean);
        this.field_7452!.setBlendState(var1 as boolean);
        this.field_7452!.method_5506();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_7213', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: d.dgn.h
const method_6322 = () => {
    return new BillboardBatchBInstanceImpl();
};
