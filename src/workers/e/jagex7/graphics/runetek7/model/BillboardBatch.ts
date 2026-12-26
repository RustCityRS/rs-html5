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

// 780 obf: e.dgn.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 780 obf: e.dgn.m
let method_6078: (
    arg0: {
        // 780 obf: e._fvc
        batchGroupId: number | undefined;
    },
    arg1: {
        // 780 obf: e._fvc
        batchGroupId: number | undefined;
    }
) => number;

// 780 obf: e.dgn.g
let field_7919: number;

// 780 obf: e.dgn.i
const field_7920 = new Float32Array(3);
// 780 obf: e.dgn.l
const field_7921 = new Float32Array(4);
// 780 obf: e.dgn.e
const field_7922 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_7919 = 0; field_7919 < 16; field_7919++) {
    field_7922[field_7919] = AnimationConstants.boneMatrixBuffer[field_7919];
}
// 780 obf: e.dgn.c
const field_7923 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_7919 = 0; field_7919 < 4; field_7919++) {
    field_7923[field_7919] = AnimationConstants.field_6996[field_7919];
}
// 780 obf: e.dgn.k
const field_7924 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_6997);
for (field_7919 = 0; field_7919 < AnimationConstants.field_6997; field_7919++) {
    field_7924[field_7919] = AnimationConstants.field_6998[field_7919];
}
// 780 obf: e.dgn.a
let field_7925 = 0;
field_7925 += 16;
field_7925 += 4;
field_7925 += 16;
field_7925 += 4;
field_7925 += 1;
field_7925 += 3;
field_7925 += 4;
// 780 obf: e.dgn
export class BillboardBatch {
    // 780 obf: e.dgn._baf
    readonly field_7291: boolean;
    // 780 obf: e.dgn._fuj
    field_7277!: number;
    // 780 obf: e.dgn._hve
    field_7292!:
        | {
              method_5573: () => { getMaterialID: () => number; method_5569: () => number; method_5570: () => number };
              getRGBA: () => number;
              method_5574: () => number[];
              method_5575: () => number;
              method_5576: () => number | undefined;
              method_5577: () => unknown;
              method_5578: () => unknown;
          }[]
        | null;
    // 780 obf: e.dgn._ful
    field_7278!: number;
    // 780 obf: e.dgn._fum
    field_7279!: number[];
    // 780 obf: e.dgn._fuo
    field_7280!: number;
    // 780 obf: e.dgn._fuq
    field_7281!: number[];
    // 780 obf: e.dgn._fus
    field_7282!: number;
    // 780 obf: e.dgn._fuu
    field_7283!: number[];
    // 780 obf: e.dgn._ctl
    alphaMode!: number;
    // 780 obf: e.dgn._czz
    field_7222!: number;
    // 780 obf: e.dgn._czy
    blendMode!: number;
    // 780 obf: e.dgn._fuv
    field_7284!: number;
    // 780 obf: e.dgn._fuw
    field_7285!: number;
    // 780 obf: e.dgn._bny
    arrayBufferData: ArrayBuffer | undefined;
    // 780 obf: e.dgn._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 780 obf: e.dgn._boa
    field_7266!: number;
    // 780 obf: e.dgn._fuy
    indexBufferData: ArrayBuffer | undefined;
    // 780 obf: e.dgn._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 780 obf: e.dgn._fva
    field_7286!: number;
    // 780 obf: e.dgn._hva
    field_7293: { field_7287: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 780 obf: e.dgn._fui
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 780 obf: e.dgn._cai
    field_7267!: Record<string, unknown>;

    // 780 obf: e.dgn.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 780 obf: e._fuj
            field_7277: number;
            // 780 obf: e._ful
            field_7278: number;
            // 780 obf: e._fum
            field_7279: number[];
            // 780 obf: e._fuo
            field_7280: number;
            // 780 obf: e._fuq
            field_7281: number[];
            // 780 obf: e._fus
            field_7282: number;
            // 780 obf: e._fuu
            field_7283: number[];
            // 780 obf: e._ctl
            alphaMode: number;
            // 780 obf: e._czz
            field_7222: number;
            // 780 obf: e._czy
            blendMode: number;
            // 780 obf: e._fuv
            field_7284: number;
            // 780 obf: e._fuw
            field_7285: number;
            // 780 obf: e._bny
            arrayBufferData: ArrayBuffer;
            // 780 obf: e._boa
            field_7266: number;
            // 780 obf: e._fuy
            indexBufferData: ArrayBuffer;
            // 780 obf: e._fva
            field_7286: number;
            // 780 obf: e._fui
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_7291 = false;

        this.field_7293 = undefined;
        this.batchRanges = undefined;
        this.field_7267 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 780 obf: e.dgn._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 780 obf: e._fuj
            field_7277: number;
            // 780 obf: e._ful
            field_7278: number;
            // 780 obf: e._fum
            field_7279: number[];
            // 780 obf: e._fuo
            field_7280: number;
            // 780 obf: e._fuq
            field_7281: number[];
            // 780 obf: e._fus
            field_7282: number;
            // 780 obf: e._fuu
            field_7283: number[];
            // 780 obf: e._ctl
            alphaMode: number;
            // 780 obf: e._czz
            field_7222: number;
            // 780 obf: e._czy
            blendMode: number;
            // 780 obf: e._fuv
            field_7284: number;
            // 780 obf: e._fuw
            field_7285: number;
            // 780 obf: e._bny
            arrayBufferData: ArrayBuffer;
            // 780 obf: e._boa
            field_7266: number;
            // 780 obf: e._fuy
            indexBufferData: ArrayBuffer;
            // 780 obf: e._fva
            field_7286: number;
            // 780 obf: e._fui
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_7277 = 0;
            this.field_7292 = new Array<{
                method_5573: () => { getMaterialID: () => number; method_5569: () => number; method_5570: () => number };
                getRGBA: () => number;
                method_5574: () => number[];
                method_5575: () => number;
                method_5576: () => number | undefined;
                method_5577: () => unknown;
                method_5578: () => unknown;
            }>(0);
            this.field_7278 = 1;
            this.field_7279 = [];
            this.field_7280 = 1;
            this.field_7281 = [];
            this.field_7282 = 1;
            this.field_7283 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_7222 = arg0.method_5502();
            this.blendMode = arg0.getBlendMode();
            this.field_7284 = arg0.getRepeatS();
            this.field_7285 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_7277 = arg2.field_7277;
            this.field_7278 = arg2.field_7278;
            this.field_7279 = arg2.field_7279;
            this.field_7280 = arg2.field_7280;
            this.field_7281 = arg2.field_7281;
            this.field_7282 = arg2.field_7282;
            this.field_7283 = arg2.field_7283;
            this.alphaMode = arg2.alphaMode;
            this.field_7222 = arg2.field_7222;
            this.blendMode = arg2.blendMode;
            this.field_7284 = arg2.field_7284;
            this.field_7285 = arg2.field_7285;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_7266 = arg2.field_7266;
            this.indexBufferData = arg2.indexBufferData;
            this.field_7286 = arg2.field_7286;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_7277 = arg4.g2();
            this.field_7278 = arg4.g2();
            this.field_7279 = [];
            for (let var1 = 0; var1 < this.field_7278 - 1; var1++) {
                this.field_7279[arg4.g2()] = arg4.g2();
            }
            this.field_7280 = arg4.g2();
            this.field_7281 = [];
            for (let var2 = 0; var2 < this.field_7280 - 1; var2++) {
                this.field_7281[arg4.g2()] = arg4.g2();
            }
            this.field_7282 = arg4.g2();
            this.field_7283 = [];
            for (let var3 = 0; var3 < this.field_7282 - 1; var3++) {
                this.field_7283[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_7222 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_7284 = arg4.g1();
            this.field_7285 = arg4.g1();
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
            this.field_7277 = 0;
            this.field_7292 = new Array<{
                method_5573: () => { getMaterialID: () => number; method_5569: () => number; method_5570: () => number };
                getRGBA: () => number;
                method_5574: () => number[];
                method_5575: () => number;
                method_5576: () => number | undefined;
                method_5577: () => unknown;
                method_5578: () => unknown;
            }>(0);
            this.field_7278 = 1;
            this.field_7279 = [];
            this.field_7280 = 1;
            this.field_7281 = [];
            this.field_7282 = 1;
            this.field_7283 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_7222 = arg1.method_5502();
            this.blendMode = arg1.getBlendMode();
            this.field_7284 = arg1.method_5582();
            this.field_7285 = arg1.method_5583();
            this.field_7293 = new Array(0);
            this.method_5586(arg1, arg3);
        } else {
            throw new Error('1846 ');
        }
    }

    // 780 obf: e.dgn._gmv
    method_5572(): number {
        return this.field_7277;
    }

    // 780 obf: e.dgn._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 780 obf: e.dgn._dvu
    method_5502(): number {
        return this.field_7222;
    }

    // 780 obf: e.dgn._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: e.dgn._hvu
    method_5582(): number {
        return this.field_7284;
    }

    // 780 obf: e.dgn._hvw
    method_5583(): number {
        return this.field_7285;
    }

    // 780 obf: e.dgn._hvy
    method_5584(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 780 obf: e.dgn._hwa
    method_5585(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 780 obf: e.dgn._hwb
    method_5586(arg0: BillboardBatch, arg1?: number): void {
        this.field_7277 += arg0.method_5572();
        if (this.field_7293 === undefined) {
            this.field_7293 = new Array(0);
        }
        this.field_7293.push({
            field_7287: arg0,
            batchGroupId: arg1
        });
    }

    // 780 obf: e.dgn._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_7277: number;
        field_7278: number;
        field_7279: number[];
        field_7280: number;
        field_7281: number[];
        field_7282: number;
        field_7283: number[];
        alphaMode: number;
        field_7222: number;
        blendMode: number;
        field_7284: number;
        field_7285: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_7266: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7286: number;
        batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_7277: this.field_7277,
            field_7278: this.field_7278,
            field_7279: this.field_7279,
            field_7280: this.field_7280,
            field_7281: this.field_7281,
            field_7282: this.field_7282,
            field_7283: this.field_7283,
            alphaMode: this.alphaMode,
            field_7222: this.field_7222,
            blendMode: this.blendMode,
            field_7284: this.field_7284,
            field_7285: this.field_7285,
            arrayBufferData: var1,
            field_7266: this.field_7266,
            indexBufferData: var2,
            field_7286: this.field_7286,
            batchRanges: this.batchRanges
        };
    }

    // 780 obf: e.dgn._dsf
    serializeToPacket(arg0: {
        // 780 obf: e._lhi
        p2: (arg0: number) => void;

        // 780 obf: e._lhh
        p1: (arg0: number) => void;

        // 780 obf: e._loz
        p4: (arg0: number) => void;

        // 780 obf: e._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_7277);
        arg0.p2(this.field_7278);
        for (let var1 = 0; var1 < this.field_7279.length; var1++) {
            if (this.field_7279[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7279[var1]);
            }
        }
        arg0.p2(this.field_7280);
        for (let var2 = 0; var2 < this.field_7281.length; var2++) {
            if (this.field_7281[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7281[var2]);
            }
        }
        arg0.p2(this.field_7282);
        for (let var3 = 0; var3 < this.field_7283.length; var3++) {
            if (this.field_7283[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_7283[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7222);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7284);
        arg0.p1(this.field_7285);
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

    // 780 obf: e.dgn._hwe
    method_5587(): boolean {
        if (this.field_7278 > 1 || this.field_7280 > 1 || this.field_7282 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: e.dgn._hwg
    method_5588(): number {
        return this.field_7266 + this.field_7286;
    }

    // 780 obf: e.dgn._hwi
    method_5589(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7284 !== arg0.method_5582()) {
            return false;
        }
        if (this.field_7285 !== arg0.method_5583()) {
            return false;
        }
        if ((this.field_7277 + arg0.method_5572()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7222 !== arg0.method_5502()) {
            return false;
        }
        return true;
    }

    // 780 obf: e.dgn._hwj
    method_5590(): void {
        this.field_7293!.sort(method_6078);
        this.field_7292 = new Array<{
            method_5573: () => { getMaterialID: () => number; method_5569: () => number; method_5570: () => number };
            getRGBA: () => number;
            method_5574: () => number[];
            method_5575: () => number;
            method_5576: () => number | undefined;
            method_5577: () => unknown;
            method_5578: () => unknown;
        }>(this.field_7277);
        this.arrayBufferData = new ArrayBuffer(this.field_7277 * 4 * field_7925);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_7277 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7293!.length; var7++) {
            const var8 = this.field_7293![var7].field_7287;
            const var9 = this.field_7293![var7].batchGroupId;
            const buffer = var8.method_5585();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_7925;
            if (var9 !== undefined && (var7 === 0 || this.field_7293![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7293!.length - 1 || this.field_7293![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5584();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_7278 = 1;
        this.field_7279 = [];
        this.field_7280 = 1;
        this.field_7281 = [];
        this.field_7282 = 1;
        this.field_7283 = [];
        this.field_7293 = undefined;
    }

    // 780 obf: e.dgn._hwl
    method_5591(
        arg0: {
            // 780 obf: e._bhw
            method_5573: () => { getMaterialID: () => number; method_5569: () => number; method_5570: () => number };

            // 780 obf: e._wq
            getRGBA: () => number;

            // 780 obf: e._bhy
            method_5574: () => number[];

            // 780 obf: e._bid
            method_5575: () => number;

            // 780 obf: e._bhz
            method_5576: () => number | undefined;

            // 780 obf: e._bib
            method_5577: () => unknown;

            // 780 obf: e._bic
            method_5578: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_7222 !== arg1.method_5502()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_7279[arg2] === undefined && this.field_7278 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7281[arg3] === undefined && this.field_7280 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7283[arg4] === undefined && this.field_7282 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_7292!.push(arg0);
        this.field_7277++;
        if (arg2 !== undefined) {
            if (this.field_7279[arg2] === undefined) {
                this.field_7279[arg2] = this.field_7278++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7281[arg3] === undefined) {
                this.field_7281[arg3] = this.field_7280++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7283[arg4] === undefined) {
                this.field_7283[arg4] = this.field_7282++;
            }
        }
        return true;
    }

    // 780 obf: e.dgn._hwm
    method_5592(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_7292!.length * 4 * field_7925);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_7292!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_7284 === TextureWrapMode.CLAMP || this.field_7284 === TextureWrapMode.field_7232 ? 1 : 0;
        const var7 = this.field_7284 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_7285 === TextureWrapMode.CLAMP || this.field_7285 === TextureWrapMode.field_7232 ? 1 : 0;
        const var9 = this.field_7285 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_7292!.length; var10++) {
            const var11 = this.field_7292![var10];
            const var12 = var11.method_5573();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_5509()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_5569();
            const var20 = var12.method_5570();
            const var21 = var11.method_5574();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_7925;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_5575();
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
                if (var11.method_5576() !== undefined) {
                    var3[var23++] = this.field_7279[var11.method_5576() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5577() !== undefined) {
                    var3[var23++] = this.field_7281[var11.method_5577() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5578() !== undefined) {
                    var3[var23++] = this.field_7283[var11.method_5578() as number] * 2;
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
            vec3.set(var21, field_7920);
            field_7920[0] -= var25;
            field_7920[1] -= var25;
            field_7920[2] -= var25;
            if (field_7920[0] < arg1[0]) {
                arg1[0] = field_7920[0];
            }
            if (field_7920[1] < arg1[1]) {
                arg1[1] = field_7920[1];
            }
            if (field_7920[2] < arg1[2]) {
                arg1[2] = field_7920[2];
            }
            var25 *= 2;
            field_7920[0] += var25;
            field_7920[1] += var25;
            field_7920[2] += var25;
            if (field_7920[0] > arg2[0]) {
                arg2[0] = field_7920[0];
            }
            if (field_7920[1] > arg2[1]) {
                arg2[1] = field_7920[1];
            }
            if (field_7920[2] > arg2[2]) {
                arg2[2] = field_7920[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_7292 = null;
    }

    // 780 obf: e.dgn._ccj
    uploadState(arg0: {
        // 780 obf: e.gl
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
        this.field_7266 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7286 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 780 obf: e.dgn._kb
    destroy(arg0?: {
        // 780 obf: e._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 780 obf: e.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7267) {
                    var1.deleteVertexArrayOES(this.field_7267[var2]);
                }
                this.field_7267 = {};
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

    // 780 obf: e.dgn.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_7277 * 4;
        const var2 = field_7925 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7920[0] = var3[var4 * var2 + 0];
            field_7920[1] = var3[var4 * var2 + 1];
            field_7920[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_7920);
            var3[var4 * var2 + 0] = field_7920[0];
            var3[var4 * var2 + 1] = field_7920[1];
            var3[var4 * var2 + 2] = field_7920[2];
        }
    }

    // 780 obf: e.dgn.translate
    translate(arg0: number[]): void {
        const var1 = this.field_7277 * 4;
        const var2 = field_7925 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 780 obf: e.dgn.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_7277 * 4;
        const var2 = field_7925 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7920[0] = var3[var4 * var2 + 0];
            field_7920[1] = var3[var4 * var2 + 1];
            field_7920[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_7920);
            var3[var4 * var2 + 0] = field_7920[0];
            var3[var4 * var2 + 1] = field_7920[1];
            var3[var4 * var2 + 2] = field_7920[2];
        }
    }

    // 780 obf: e.dgn._hsz
    zoneAngle(arg0: number): void {
        const var1 = this.field_7277 * 4;
        const var2 = field_7925 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7920[0] = var3[var4 * var2 + 0];
            field_7920[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_7920[2];
                var3[var4 * var2 + 2] = -field_7920[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_7920[0];
                var3[var4 * var2 + 2] = -field_7920[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_7920[2];
                var3[var4 * var2 + 2] = field_7920[0];
            }
        }
    }

    // 780 obf: e.dgn._hwp
    method_5593(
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
        const var1 = this.field_7277 * 4;
        const var2 = field_7925 / 4;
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

    // 780 obf: e.dgn._hwr
    method_5594(arg0: {
        // 780 obf: e._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 780 obf: e._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_7277 * 4;
        const var3 = field_7925 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_7925 + 40] === 1;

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

    // 780 obf: e.dgn._cdp
    gatherDrawCommands(
        arg0: {
            // 780 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: e.id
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
            // 780 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: e.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_7077, method_6079);
        (var1 as { field_7287: BillboardBatch }).field_7287 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5399: () => unknown }).method_5399();
        (var1 as { field_7157: unknown }).field_7157 = arg1;
        (var1 as { field_7159: unknown }).field_7159 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7288: unknown }).field_7288 = var4;
        (var1 as { field_7040: unknown }).field_7040 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_7036: {
                    // 780 obf: e.id
                    id: number;
                };
            }
        ).field_7036 = arg5;
        (var1 as { field_7037: unknown }).field_7037 = arg6;
        (var1 as { field_7046: unknown }).field_7046 = arg7;
        (var1 as { field_7255: unknown }).field_7255 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_7257: unknown }).field_7257 = arg10;
        (var1 as { field_7289: unknown }).field_7289 = arg11;
        (var1 as { field_7290: unknown }).field_7290 = arg12;
        return var1;
    }

    // 780 obf: e.dgn._cdt
    method_5563(
        arg0: {
            // 780 obf: e.gl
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

            // 780 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 780 obf: e._szw
            polygonMode: unknown;

            // 780 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 780 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 780 obf: e.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 780 obf: e._pes
            method_5551: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 780 obf: e._rh
            method_5579: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 780 obf: e._ri
            method_5580: (arg0: number[], arg1: Float32Array) => unknown;

            // 780 obf: e._kva
            method_5581: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 780 obf: e.dgn._cdt
    method_5563(
        arg0: {
            // 780 obf: e.gl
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

            // 780 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 780 obf: e._szw
            polygonMode: unknown;

            // 780 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 780 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 780 obf: e.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 780 obf: e._pes
            method_5551: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 780 obf: e._rh
            method_5579: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 780 obf: e._ri
            method_5580: (arg0: number[], arg1: Float32Array) => unknown;

            // 780 obf: e._kva
            method_5581: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_5207(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_7267[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_7267[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6978.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6962.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6976.id));
                if (var3.isEnabled(EffectType.field_6851) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6964.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_7925, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_7925, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_6962.id), 4, var1.UNSIGNED_BYTE, true, field_7925, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_6976.id), 1, var1.UNSIGNED_BYTE, false, field_7925, 36);
            if (var3.isEnabled(EffectType.field_6851) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_6964.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7925,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_6978.id), 4, var1.UNSIGNED_BYTE, false, field_7925, 44);
        }
        (arg4.method_5551 as ((arg0: typeof var2) => void) & typeof arg4.method_5551)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_6851)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_5579(this.field_7279, -1, field_7922));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_5580(this.field_7281, field_7923));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_5581(this.field_7283, field_7924));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_6931, arg7);
        } else {
            var2.setUniform(ShaderElement.field_6931, field_7921);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_5430(EffectId.field_7056, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_7222 - 0.5) / 255);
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
            var1.drawElements(arg0.polygonMode, this.field_7277 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_7277 * 2);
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

// 780 obf: e.dgn.m
method_6078 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 780 obf: e.dgn.b
class BillboardBatchBInstanceImpl {
    // 780 obf: e.dgn.b._hwc
    field_7287:
        | {
              method_5563: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_5264: () => void;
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
    // 780 obf: e.dgn.b._cco
    pointLightEffect: { method_5401: (arg0: undefined) => void } | undefined;
    // 780 obf: e.dgn.b._hws
    field_7288: undefined;
    // 780 obf: e.dgn.b._bi
    field_7040:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_5264: () => void;
          }
        | undefined;
    // 780 obf: e.dgn.b._hwu
    viewTransforms: undefined;
    // 780 obf: e.dgn.b._ewv
    field_7036: undefined;
    // 780 obf: e.dgn.b._ccr
    field_7046: undefined;
    // 780 obf: e.dgn.b._cct
    field_7255: undefined;
    // 780 obf: e.dgn.b._bnw
    textureAtlasesInfo: undefined;
    // 780 obf: e.dgn.b._ccw
    field_7257: undefined;
    // 780 obf: e.dgn.b._hoh
    field_7289: undefined;
    // 780 obf: e.dgn.b._hwv
    field_7290: undefined;
    // 780 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 780 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 780 obf: e.dfu._ewx
    field_7037: unknown;
    // 780 obf: e.dfu._fem
    field_7157!: boolean;
    // 780 obf: e.dfu._fen
    field_7158!: number;
    // 780 obf: e.dfu._fep
    field_7159!: boolean;

    // 780 obf: e.dgn.b.<init>
    constructor() {
        (BrowserRuntime.method_5198 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7287 = undefined;
        this.pointLightEffect = undefined;
        this.field_7288 = undefined;
        this.field_7040 = undefined;
        this.viewTransforms = undefined;
        this.field_7036 = undefined;
        this.field_7046 = undefined;
        this.field_7255 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7257 = undefined;
        this.field_7289 = undefined;
        this.field_7290 = undefined;
    }

    // 780 obf: e.dgn.b._cdf
    execute(): void {
        this.pointLightEffect!.method_5401(this.field_7288);
        const var1 = this.field_7040!.getBlendState();
        const var2 = this.field_7040!.getDepthMask();
        this.field_7040!.setBlendState(this.field_7157);
        this.field_7040!.setDepthMask(this.field_7159);
        this.field_7287!.method_5563(
            this.field_7040,
            this.viewTransforms,
            this.field_7036,
            this.field_7037,
            this.field_7046,
            this.field_7255,
            this.textureAtlasesInfo,
            this.field_7257,
            this.field_7289,
            this.field_7290
        );
        this.field_7040!.setDepthMask(var2 as boolean);
        this.field_7040!.setBlendState(var1 as boolean);
        this.field_7040!.method_5264();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6804', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: e.dgn.h
const method_6079 = () => {
    return new BillboardBatchBInstanceImpl();
};
