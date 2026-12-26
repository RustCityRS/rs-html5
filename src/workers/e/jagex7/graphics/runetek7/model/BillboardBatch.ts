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

// 783 obf: e.dgn.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 783 obf: e.dgn.m
let method_6105: (
    arg0: {
        // 783 obf: e._fup
        batchGroupId: number | undefined;
    },
    arg1: {
        // 783 obf: e._fup
        batchGroupId: number | undefined;
    }
) => number;

// 783 obf: e.dgn.g
let field_7947: number;

// 783 obf: e.dgn.i
const field_7948 = new Float32Array(3);
// 783 obf: e.dgn.l
const field_7949 = new Float32Array(4);
// 783 obf: e.dgn.e
const field_7950 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_7947 = 0; field_7947 < 16; field_7947++) {
    field_7950[field_7947] = AnimationConstants.boneMatrixBuffer[field_7947];
}
// 783 obf: e.dgn.c
const field_7951 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_7947 = 0; field_7947 < 4; field_7947++) {
    field_7951[field_7947] = AnimationConstants.field_7025[field_7947];
}
// 783 obf: e.dgn.k
const field_7952 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_7026);
for (field_7947 = 0; field_7947 < AnimationConstants.field_7026; field_7947++) {
    field_7952[field_7947] = AnimationConstants.field_7027[field_7947];
}
// 783 obf: e.dgn.a
let field_7953 = 0;
field_7953 += 16;
field_7953 += 4;
field_7953 += 16;
field_7953 += 4;
field_7953 += 1;
field_7953 += 3;
field_7953 += 4;
// 783 obf: e.dgn
export class BillboardBatch {
    // 783 obf: e.dgn._baf
    readonly field_7322: boolean;
    // 783 obf: e.dgn._fty
    field_7308!: number;
    // 783 obf: e.dgn._hve
    field_7323!:
        | {
              method_5601: () => { getMaterialID: () => number; method_5597: () => number; method_5598: () => number };
              getRGBA: () => number;
              method_5602: () => number[];
              method_5603: () => number;
              method_5604: () => number | undefined;
              method_5605: () => unknown;
              method_5606: () => unknown;
          }[]
        | null;
    // 783 obf: e.dgn._fua
    field_7309!: number;
    // 783 obf: e.dgn._fub
    field_7310!: number[];
    // 783 obf: e.dgn._fud
    field_7311!: number;
    // 783 obf: e.dgn._fuf
    field_7312!: number[];
    // 783 obf: e.dgn._fuh
    field_7313!: number;
    // 783 obf: e.dgn._fui
    field_7314!: number[];
    // 783 obf: e.dgn._cte
    alphaMode!: number;
    // 783 obf: e.dgn._czv
    field_7252!: number;
    // 783 obf: e.dgn._czt
    blendMode!: number;
    // 783 obf: e.dgn._fuj
    field_7315!: number;
    // 783 obf: e.dgn._ful
    field_7316!: number;
    // 783 obf: e.dgn._bnn
    arrayBufferData: ArrayBuffer | undefined;
    // 783 obf: e.dgn._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 783 obf: e.dgn._bno
    field_7297!: number;
    // 783 obf: e.dgn._fum
    indexBufferData: ArrayBuffer | undefined;
    // 783 obf: e.dgn._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 783 obf: e.dgn._fuo
    field_7317!: number;
    // 783 obf: e.dgn._hva
    field_7324: { field_7318: BillboardBatch; batchGroupId: number | undefined }[] | undefined;
    // 783 obf: e.dgn._ftx
    batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    // 783 obf: e.dgn._cai
    field_7298!: Record<string, unknown>;

    // 783 obf: e.dgn.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 783 obf: e._fty
            field_7308: number;
            // 783 obf: e._fua
            field_7309: number;
            // 783 obf: e._fub
            field_7310: number[];
            // 783 obf: e._fud
            field_7311: number;
            // 783 obf: e._fuf
            field_7312: number[];
            // 783 obf: e._fuh
            field_7313: number;
            // 783 obf: e._fui
            field_7314: number[];
            // 783 obf: e._cte
            alphaMode: number;
            // 783 obf: e._czv
            field_7252: number;
            // 783 obf: e._czt
            blendMode: number;
            // 783 obf: e._fuj
            field_7315: number;
            // 783 obf: e._ful
            field_7316: number;
            // 783 obf: e._bnn
            arrayBufferData: ArrayBuffer;
            // 783 obf: e._bno
            field_7297: number;
            // 783 obf: e._fum
            indexBufferData: ArrayBuffer;
            // 783 obf: e._fuo
            field_7317: number;
            // 783 obf: e._ftx
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ) {
        this.field_7322 = false;

        this.field_7324 = undefined;
        this.batchRanges = undefined;
        this.field_7298 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 783 obf: e.dgn._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 783 obf: e._fty
            field_7308: number;
            // 783 obf: e._fua
            field_7309: number;
            // 783 obf: e._fub
            field_7310: number[];
            // 783 obf: e._fud
            field_7311: number;
            // 783 obf: e._fuf
            field_7312: number[];
            // 783 obf: e._fuh
            field_7313: number;
            // 783 obf: e._fui
            field_7314: number[];
            // 783 obf: e._cte
            alphaMode: number;
            // 783 obf: e._czv
            field_7252: number;
            // 783 obf: e._czt
            blendMode: number;
            // 783 obf: e._fuj
            field_7315: number;
            // 783 obf: e._ful
            field_7316: number;
            // 783 obf: e._bnn
            arrayBufferData: ArrayBuffer;
            // 783 obf: e._bno
            field_7297: number;
            // 783 obf: e._fum
            indexBufferData: ArrayBuffer;
            // 783 obf: e._fuo
            field_7317: number;
            // 783 obf: e._ftx
            batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[];
        },
        arg3?: number,
        arg4?: Packet
    ): void {
        if (arg0 !== undefined) {
            this.field_7308 = 0;
            this.field_7323 = new Array<{
                method_5601: () => { getMaterialID: () => number; method_5597: () => number; method_5598: () => number };
                getRGBA: () => number;
                method_5602: () => number[];
                method_5603: () => number;
                method_5604: () => number | undefined;
                method_5605: () => unknown;
                method_5606: () => unknown;
            }>(0);
            this.field_7309 = 1;
            this.field_7310 = [];
            this.field_7311 = 1;
            this.field_7312 = [];
            this.field_7313 = 1;
            this.field_7314 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_7252 = arg0.method_5530();
            this.blendMode = arg0.getBlendMode();
            this.field_7315 = arg0.getRepeatS();
            this.field_7316 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_7308 = arg2.field_7308;
            this.field_7309 = arg2.field_7309;
            this.field_7310 = arg2.field_7310;
            this.field_7311 = arg2.field_7311;
            this.field_7312 = arg2.field_7312;
            this.field_7313 = arg2.field_7313;
            this.field_7314 = arg2.field_7314;
            this.alphaMode = arg2.alphaMode;
            this.field_7252 = arg2.field_7252;
            this.blendMode = arg2.blendMode;
            this.field_7315 = arg2.field_7315;
            this.field_7316 = arg2.field_7316;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_7297 = arg2.field_7297;
            this.indexBufferData = arg2.indexBufferData;
            this.field_7317 = arg2.field_7317;
            this.batchRanges = arg2.batchRanges;
        } else if (arg4 !== undefined) {
            this.field_7308 = arg4.g2();
            this.field_7309 = arg4.g2();
            this.field_7310 = [];
            for (let var1 = 0; var1 < this.field_7309 - 1; var1++) {
                this.field_7310[arg4.g2()] = arg4.g2();
            }
            this.field_7311 = arg4.g2();
            this.field_7312 = [];
            for (let var2 = 0; var2 < this.field_7311 - 1; var2++) {
                this.field_7312[arg4.g2()] = arg4.g2();
            }
            this.field_7313 = arg4.g2();
            this.field_7314 = [];
            for (let var3 = 0; var3 < this.field_7313 - 1; var3++) {
                this.field_7314[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_7252 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_7315 = arg4.g1();
            this.field_7316 = arg4.g1();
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
            this.field_7308 = 0;
            this.field_7323 = new Array<{
                method_5601: () => { getMaterialID: () => number; method_5597: () => number; method_5598: () => number };
                getRGBA: () => number;
                method_5602: () => number[];
                method_5603: () => number;
                method_5604: () => number | undefined;
                method_5605: () => unknown;
                method_5606: () => unknown;
            }>(0);
            this.field_7309 = 1;
            this.field_7310 = [];
            this.field_7311 = 1;
            this.field_7312 = [];
            this.field_7313 = 1;
            this.field_7314 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_7252 = arg1.method_5530();
            this.blendMode = arg1.getBlendMode();
            this.field_7315 = arg1.method_5610();
            this.field_7316 = arg1.method_5611();
            this.field_7324 = new Array(0);
            this.method_5614(arg1, arg3);
        } else {
            throw new Error('1846 ');
        }
    }

    // 783 obf: e.dgn._gmv
    method_5600(): number {
        return this.field_7308;
    }

    // 783 obf: e.dgn._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 783 obf: e.dgn._dvu
    method_5530(): number {
        return this.field_7252;
    }

    // 783 obf: e.dgn._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: e.dgn._hvu
    method_5610(): number {
        return this.field_7315;
    }

    // 783 obf: e.dgn._hvw
    method_5611(): number {
        return this.field_7316;
    }

    // 783 obf: e.dgn._hvy
    method_5612(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 783 obf: e.dgn._hwa
    method_5613(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 783 obf: e.dgn._hwb
    method_5614(arg0: BillboardBatch, arg1?: number): void {
        this.field_7308 += arg0.method_5600();
        if (this.field_7324 === undefined) {
            this.field_7324 = new Array(0);
        }
        this.field_7324.push({
            field_7318: arg0,
            batchGroupId: arg1
        });
    }

    // 783 obf: e.dgn._rv
    serialize(
        arg0: boolean,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_7308: number;
        field_7309: number;
        field_7310: number[];
        field_7311: number;
        field_7312: number[];
        field_7313: number;
        field_7314: number[];
        alphaMode: number;
        field_7252: number;
        blendMode: number;
        field_7315: number;
        field_7316: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_7297: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7317: number;
        batchRanges: { batchGroupId: number; firstVertex: number; batchCount: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_7308: this.field_7308,
            field_7309: this.field_7309,
            field_7310: this.field_7310,
            field_7311: this.field_7311,
            field_7312: this.field_7312,
            field_7313: this.field_7313,
            field_7314: this.field_7314,
            alphaMode: this.alphaMode,
            field_7252: this.field_7252,
            blendMode: this.blendMode,
            field_7315: this.field_7315,
            field_7316: this.field_7316,
            arrayBufferData: var1,
            field_7297: this.field_7297,
            indexBufferData: var2,
            field_7317: this.field_7317,
            batchRanges: this.batchRanges
        };
    }

    // 783 obf: e.dgn._dsf
    serializeToPacket(arg0: {
        // 783 obf: e._lhi
        p2: (arg0: number) => void;

        // 783 obf: e._lhh
        p1: (arg0: number) => void;

        // 783 obf: e._loz
        p4: (arg0: number) => void;

        // 783 obf: e._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_7308);
        arg0.p2(this.field_7309);
        for (let var1 = 0; var1 < this.field_7310.length; var1++) {
            if (this.field_7310[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7310[var1]);
            }
        }
        arg0.p2(this.field_7311);
        for (let var2 = 0; var2 < this.field_7312.length; var2++) {
            if (this.field_7312[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7312[var2]);
            }
        }
        arg0.p2(this.field_7313);
        for (let var3 = 0; var3 < this.field_7314.length; var3++) {
            if (this.field_7314[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_7314[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_7252);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7315);
        arg0.p1(this.field_7316);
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

    // 783 obf: e.dgn._hwe
    method_5615(): boolean {
        if (this.field_7309 > 1 || this.field_7311 > 1 || this.field_7313 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: e.dgn._hwg
    method_5616(): number {
        return this.field_7297 + this.field_7317;
    }

    // 783 obf: e.dgn._hwi
    method_5617(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7315 !== arg0.method_5610()) {
            return false;
        }
        if (this.field_7316 !== arg0.method_5611()) {
            return false;
        }
        if ((this.field_7308 + arg0.method_5600()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_7252 !== arg0.method_5530()) {
            return false;
        }
        return true;
    }

    // 783 obf: e.dgn._hwj
    method_5618(): void {
        this.field_7324!.sort(method_6105);
        this.field_7323 = new Array<{
            method_5601: () => { getMaterialID: () => number; method_5597: () => number; method_5598: () => number };
            getRGBA: () => number;
            method_5602: () => number[];
            method_5603: () => number;
            method_5604: () => number | undefined;
            method_5605: () => unknown;
            method_5606: () => unknown;
        }>(this.field_7308);
        this.arrayBufferData = new ArrayBuffer(this.field_7308 * 4 * field_7953);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_7308 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7324!.length; var7++) {
            const var8 = this.field_7324![var7].field_7318;
            const var9 = this.field_7324![var7].batchGroupId;
            const buffer = var8.method_5613();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_7953;
            if (var9 !== undefined && (var7 === 0 || this.field_7324![var7 - 1].batchGroupId !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7324!.length - 1 || this.field_7324![var7 + 1].batchGroupId !== var9)) {
                if (this.batchRanges === undefined) {
                    this.batchRanges = new Array<{ batchGroupId: number; firstVertex: number; batchCount: number }>(0);
                }
                this.batchRanges.push({
                    batchGroupId: var9,
                    firstVertex: var5,
                    batchCount: var4
                });
            }
            const buffer2 = var8.method_5612();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_7309 = 1;
        this.field_7310 = [];
        this.field_7311 = 1;
        this.field_7312 = [];
        this.field_7313 = 1;
        this.field_7314 = [];
        this.field_7324 = undefined;
    }

    // 783 obf: e.dgn._hwl
    method_5619(
        arg0: {
            // 783 obf: e._bhw
            method_5601: () => { getMaterialID: () => number; method_5597: () => number; method_5598: () => number };

            // 783 obf: e._wq
            getRGBA: () => number;

            // 783 obf: e._bhy
            method_5602: () => number[];

            // 783 obf: e._bid
            method_5603: () => number;

            // 783 obf: e._bhz
            method_5604: () => number | undefined;

            // 783 obf: e._bib
            method_5605: () => unknown;

            // 783 obf: e._bic
            method_5606: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_7252 !== arg1.method_5530()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_7310[arg2] === undefined && this.field_7309 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7312[arg3] === undefined && this.field_7311 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7314[arg4] === undefined && this.field_7313 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_7323!.push(arg0);
        this.field_7308++;
        if (arg2 !== undefined) {
            if (this.field_7310[arg2] === undefined) {
                this.field_7310[arg2] = this.field_7309++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7312[arg3] === undefined) {
                this.field_7312[arg3] = this.field_7311++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7314[arg4] === undefined) {
                this.field_7314[arg4] = this.field_7313++;
            }
        }
        return true;
    }

    // 783 obf: e.dgn._hwm
    method_5620(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_7323!.length * 4 * field_7953);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_7323!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_7315 === TextureWrapMode.CLAMP || this.field_7315 === TextureWrapMode.field_7262 ? 1 : 0;
        const var7 = this.field_7315 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_7316 === TextureWrapMode.CLAMP || this.field_7316 === TextureWrapMode.field_7262 ? 1 : 0;
        const var9 = this.field_7316 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_7323!.length; var10++) {
            const var11 = this.field_7323![var10];
            const var12 = var11.method_5601();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_5537()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_5597();
            const var20 = var12.method_5598();
            const var21 = var11.method_5602();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_7953;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_5603();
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
                if (var11.method_5604() !== undefined) {
                    var3[var23++] = this.field_7310[var11.method_5604() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5605() !== undefined) {
                    var3[var23++] = this.field_7312[var11.method_5605() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5606() !== undefined) {
                    var3[var23++] = this.field_7314[var11.method_5606() as number] * 2;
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
            vec3.set(var21, field_7948);
            field_7948[0] -= var25;
            field_7948[1] -= var25;
            field_7948[2] -= var25;
            if (field_7948[0] < arg1[0]) {
                arg1[0] = field_7948[0];
            }
            if (field_7948[1] < arg1[1]) {
                arg1[1] = field_7948[1];
            }
            if (field_7948[2] < arg1[2]) {
                arg1[2] = field_7948[2];
            }
            var25 *= 2;
            field_7948[0] += var25;
            field_7948[1] += var25;
            field_7948[2] += var25;
            if (field_7948[0] > arg2[0]) {
                arg2[0] = field_7948[0];
            }
            if (field_7948[1] > arg2[1]) {
                arg2[1] = field_7948[1];
            }
            if (field_7948[2] > arg2[2]) {
                arg2[2] = field_7948[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_7323 = null;
    }

    // 783 obf: e.dgn._ccj
    uploadState(arg0: {
        // 783 obf: e.gl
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
        this.field_7297 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7317 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 783 obf: e.dgn._kb
    destroy(arg0?: {
        // 783 obf: e._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 783 obf: e.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7298) {
                    var1.deleteVertexArrayOES(this.field_7298[var2]);
                }
                this.field_7298 = {};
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

    // 783 obf: e.dgn.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_7308 * 4;
        const var2 = field_7953 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7948[0] = var3[var4 * var2 + 0];
            field_7948[1] = var3[var4 * var2 + 1];
            field_7948[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_7948);
            var3[var4 * var2 + 0] = field_7948[0];
            var3[var4 * var2 + 1] = field_7948[1];
            var3[var4 * var2 + 2] = field_7948[2];
        }
    }

    // 783 obf: e.dgn.translate
    translate(arg0: number[]): void {
        const var1 = this.field_7308 * 4;
        const var2 = field_7953 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 783 obf: e.dgn.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_7308 * 4;
        const var2 = field_7953 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7948[0] = var3[var4 * var2 + 0];
            field_7948[1] = var3[var4 * var2 + 1];
            field_7948[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_7948);
            var3[var4 * var2 + 0] = field_7948[0];
            var3[var4 * var2 + 1] = field_7948[1];
            var3[var4 * var2 + 2] = field_7948[2];
        }
    }

    // 783 obf: e.dgn._fvr
    zoneAngle(arg0: number): void {
        const var1 = this.field_7308 * 4;
        const var2 = field_7953 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7948[0] = var3[var4 * var2 + 0];
            field_7948[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_7948[2];
                var3[var4 * var2 + 2] = -field_7948[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_7948[0];
                var3[var4 * var2 + 2] = -field_7948[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_7948[2];
                var3[var4 * var2 + 2] = field_7948[0];
            }
        }
    }

    // 783 obf: e.dgn._hwp
    method_5621(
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
        const var1 = this.field_7308 * 4;
        const var2 = field_7953 / 4;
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

    // 783 obf: e.dgn._hwr
    method_5622(arg0: {
        // 783 obf: e._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 783 obf: e._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_7308 * 4;
        const var3 = field_7953 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_7953 + 40] === 1;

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

    // 783 obf: e.dgn._cdp
    gatherDrawCommands(
        arg0: {
            // 783 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 783 obf: e.id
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
            // 783 obf: e._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 783 obf: e.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_7106, method_6106);
        (var1 as { field_7318: BillboardBatch }).field_7318 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = (var2 as typeof var2 & { getEffect: (arg0: number) => unknown }).getEffect(EffectId.POINTLIGHT);
        const var4 = (var3 as { method_5428: () => unknown }).method_5428();
        (var1 as { field_7187: unknown }).field_7187 = arg1;
        (var1 as { field_7189: unknown }).field_7189 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7319: unknown }).field_7319 = var4;
        (var1 as { field_7069: unknown }).field_7069 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_7065: {
                    // 783 obf: e.id
                    id: number;
                };
            }
        ).field_7065 = arg5;
        (var1 as { field_7066: unknown }).field_7066 = arg6;
        (var1 as { field_7075: unknown }).field_7075 = arg7;
        (var1 as { field_7286: unknown }).field_7286 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_7288: unknown }).field_7288 = arg10;
        (var1 as { field_7320: unknown }).field_7320 = arg11;
        (var1 as { field_7321: unknown }).field_7321 = arg12;
        return var1;
    }

    // 783 obf: e.dgn._cdt
    method_5591(
        arg0: {
            // 783 obf: e.gl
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

            // 783 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 783 obf: e._szw
            polygonMode: unknown;

            // 783 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 783 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 783 obf: e.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 783 obf: e._pes
            method_5579: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 783 obf: e._rh
            method_5607: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 783 obf: e._ri
            method_5608: (arg0: number[], arg1: Float32Array) => unknown;

            // 783 obf: e._kva
            method_5609: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 783 obf: e.dgn._cdt
    method_5591(
        arg0: {
            // 783 obf: e.gl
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

            // 783 obf: e._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 783 obf: e._szw
            polygonMode: unknown;

            // 783 obf: e._dln
            incrementActiveBatchesCount: () => void;

            // 783 obf: e._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 783 obf: e.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 783 obf: e._pes
            method_5579: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 783 obf: e._rh
            method_5607: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 783 obf: e._ri
            method_5608: (arg0: number[], arg1: Float32Array) => unknown;

            // 783 obf: e._kva
            method_5609: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_5237(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_7298[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_7298[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7005.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6989.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_7003.id));
                if (var3.isEnabled(EffectType.field_6878) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6991.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_7953, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_7953, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_6989.id), 4, var1.UNSIGNED_BYTE, true, field_7953, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_7003.id), 1, var1.UNSIGNED_BYTE, false, field_7953, 36);
            if (var3.isEnabled(EffectType.field_6878) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_6991.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7953,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_7005.id), 4, var1.UNSIGNED_BYTE, false, field_7953, 44);
        }
        (arg4.method_5579 as ((arg0: typeof var2) => void) & typeof arg4.method_5579)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_6878)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_5607(this.field_7310, -1, field_7950));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_5608(this.field_7312, field_7951));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_5609(this.field_7314, field_7952));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_6958, arg7);
        } else {
            var2.setUniform(ShaderElement.field_6958, field_7949);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_5459(EffectId.field_7085, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_7252 - 0.5) / 255);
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
            var1.drawElements(arg0.polygonMode, this.field_7308 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_7308 * 2);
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

// 783 obf: e.dgn.m
method_6105 = (arg0, arg1): number => {
    if (arg0.batchGroupId === undefined) {
        return -1;
    }
    if (arg1.batchGroupId === undefined) {
        return 1;
    }
    return arg0.batchGroupId - arg1.batchGroupId;
};
// 783 obf: e.dgn.b
class BillboardBatchBInstanceImpl {
    // 783 obf: e.dgn.b._hwc
    field_7318:
        | {
              method_5591: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_5294: () => void;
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
    // 783 obf: e.dgn.b._cco
    pointLightEffect: { method_5430: (arg0: undefined) => void } | undefined;
    // 783 obf: e.dgn.b._hws
    field_7319: undefined;
    // 783 obf: e.dgn.b._bi
    field_7069:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_5294: () => void;
          }
        | undefined;
    // 783 obf: e.dgn.b._hwu
    viewTransforms: undefined;
    // 783 obf: e.dgn.b._ewv
    field_7065: undefined;
    // 783 obf: e.dgn.b._ccr
    field_7075: undefined;
    // 783 obf: e.dgn.b._cct
    field_7286: undefined;
    // 783 obf: e.dgn.b._bnm
    textureAtlasesInfo: undefined;
    // 783 obf: e.dgn.b._ccw
    field_7288: undefined;
    // 783 obf: e.dgn.b._hoh
    field_7320: undefined;
    // 783 obf: e.dgn.b._hwv
    field_7321: undefined;
    // 783 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 783 obf: e.dfu._cdr
    drawEyeDepth!: number;
    // 783 obf: e.dfu._ewx
    field_7066: unknown;
    // 783 obf: e.dfu._fem
    field_7187!: boolean;
    // 783 obf: e.dfu._fen
    field_7188!: number;
    // 783 obf: e.dfu._fep
    field_7189!: boolean;

    // 783 obf: e.dgn.b.<init>
    constructor() {
        (BrowserRuntime.method_5228 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7318 = undefined;
        this.pointLightEffect = undefined;
        this.field_7319 = undefined;
        this.field_7069 = undefined;
        this.viewTransforms = undefined;
        this.field_7065 = undefined;
        this.field_7075 = undefined;
        this.field_7286 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7288 = undefined;
        this.field_7320 = undefined;
        this.field_7321 = undefined;
    }

    // 783 obf: e.dgn.b._cdf
    execute(): void {
        this.pointLightEffect!.method_5430(this.field_7319);
        const var1 = this.field_7069!.getBlendState();
        const var2 = this.field_7069!.getDepthMask();
        this.field_7069!.setBlendState(this.field_7187);
        this.field_7069!.setDepthMask(this.field_7189);
        this.field_7318!.method_5591(
            this.field_7069,
            this.viewTransforms,
            this.field_7065,
            this.field_7066,
            this.field_7075,
            this.field_7286,
            this.textureAtlasesInfo,
            this.field_7288,
            this.field_7320,
            this.field_7321
        );
        this.field_7069!.setDepthMask(var2 as boolean);
        this.field_7069!.setBlendState(var1 as boolean);
        this.field_7069!.method_5294();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6831', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 783 obf: e.dgn.h
const method_6106 = () => {
    return new BillboardBatchBInstanceImpl();
};
