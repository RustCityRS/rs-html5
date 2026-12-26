import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { EffectState } from '../effects/EffectState';
import type { TextureAtlas } from '../materials/textures/TextureAtlas';
import type { AssetTransferBuffer } from '../../../game/runetek5/assetbuilder/AssetTransferBuffer';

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

// 780 obf: g.ewi.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 780 obf: g.ewi.m
let method_6938: (
    arg0: {
        // 780 obf: g._dsb
        field_8544: number | undefined;
    },
    arg1: {
        // 780 obf: g._dsb
        field_8544: number | undefined;
    }
) => number;

// 780 obf: g.ewi.g
let field_9275: number;

// 780 obf: g.ewi.i
const field_9276 = new Float32Array(3);
// 780 obf: g.ewi.l
const field_9277 = new Float32Array(4);
// 780 obf: g.ewi.e
const field_9278 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9275 = 0; field_9275 < 16; field_9275++) {
    field_9278[field_9275] = AnimationConstants.boneMatrixBuffer[field_9275];
}
// 780 obf: g.ewi.c
const field_9279 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9275 = 0; field_9275 < 4; field_9275++) {
    field_9279[field_9275] = AnimationConstants.field_8460[field_9275];
}
// 780 obf: g.ewi.k
const field_9280 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_8461);
for (field_9275 = 0; field_9275 < AnimationConstants.field_8461; field_9275++) {
    field_9280[field_9275] = AnimationConstants.field_8462[field_9275];
}
// 780 obf: g.ewi.a
let field_9281 = 0;
field_9281 += 16;
field_9281 += 4;
field_9281 += 16;
field_9281 += 4;
field_9281 += 1;
field_9281 += 3;
field_9281 += 4;
// 780 obf: g.ewi
export class BillboardBatch {
    // 780 obf: g.ewi._baf
    readonly field_8691: boolean;
    // 780 obf: g.ewi._fuj
    field_8618!: number;
    // 780 obf: g.ewi._hve
    field_8692!:
        | {
              method_6535: () => { getMaterialID: () => number; method_6526: () => number; method_6527: () => number };
              getRGBA: () => number;
              method_6536: () => number[];
              method_6540: () => number;
              method_6537: () => number | undefined;
              method_6538: () => unknown;
              method_6539: () => unknown;
          }[]
        | null;
    // 780 obf: g.ewi._hvf
    field_8630!: number;
    // 780 obf: g.ewi._hvh
    field_8631!: number[];
    // 780 obf: g.ewi._hvi
    field_8686!: number;
    // 780 obf: g.ewi._hvj
    field_8687!: number[];
    // 780 obf: g.ewi._hvk
    field_8688!: number;
    // 780 obf: g.ewi._hvm
    field_8689!: number[];
    // 780 obf: g.ewi._dcd
    alphaMode!: number;
    // 780 obf: g.ewi._dtm
    field_8192!: number;
    // 780 obf: g.ewi._czy
    blendMode!: number;
    // 780 obf: g.ewi._hvn
    field_8674!: number;
    // 780 obf: g.ewi._hvo
    field_8675!: number;
    // 780 obf: g.ewi._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 780 obf: g.ewi._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 780 obf: g.ewi._caf
    field_8635!: number;
    // 780 obf: g.ewi._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 780 obf: g.ewi._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 780 obf: g.ewi._hvr
    field_8636!: number;
    // 780 obf: g.ewi._hva
    field_8673: { field_8690: BillboardBatch; field_8544: number | undefined }[] | undefined;
    // 780 obf: g.ewi._hvb
    field_8637: { field_8544: number; field_8638: number; field_8639: number }[] | undefined;
    // 780 obf: g.ewi._cai
    field_8672!: Record<string, unknown>;

    // 780 obf: g.ewi.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 780 obf: g._fuj
            field_8618: number;
            // 780 obf: g._hvf
            field_8630: number;
            // 780 obf: g._hvh
            field_8631: number[];
            // 780 obf: g._hvi
            field_8686: number;
            // 780 obf: g._hvj
            field_8687: number[];
            // 780 obf: g._hvk
            field_8688: number;
            // 780 obf: g._hvm
            field_8689: number[];
            // 780 obf: g._dcd
            alphaMode: number;
            // 780 obf: g._dtm
            field_8192: number;
            // 780 obf: g._czy
            blendMode: number;
            // 780 obf: g._hvn
            field_8674: number;
            // 780 obf: g._hvo
            field_8675: number;
            // 780 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 780 obf: g._caf
            field_8635: number;
            // 780 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 780 obf: g._hvr
            field_8636: number;
            // 780 obf: g._hvb
            field_8637: { field_8544: number; field_8638: number; field_8639: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ) {
        this.field_8691 = false;

        this.field_8673 = undefined;
        this.field_8637 = undefined;
        this.field_8672 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 780 obf: g.ewi._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 780 obf: g._fuj
            field_8618: number;
            // 780 obf: g._hvf
            field_8630: number;
            // 780 obf: g._hvh
            field_8631: number[];
            // 780 obf: g._hvi
            field_8686: number;
            // 780 obf: g._hvj
            field_8687: number[];
            // 780 obf: g._hvk
            field_8688: number;
            // 780 obf: g._hvm
            field_8689: number[];
            // 780 obf: g._dcd
            alphaMode: number;
            // 780 obf: g._dtm
            field_8192: number;
            // 780 obf: g._czy
            blendMode: number;
            // 780 obf: g._hvn
            field_8674: number;
            // 780 obf: g._hvo
            field_8675: number;
            // 780 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 780 obf: g._caf
            field_8635: number;
            // 780 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 780 obf: g._hvr
            field_8636: number;
            // 780 obf: g._hvb
            field_8637: { field_8544: number; field_8638: number; field_8639: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            this.field_8618 = 0;
            this.field_8692 = new Array<{
                method_6535: () => { getMaterialID: () => number; method_6526: () => number; method_6527: () => number };
                getRGBA: () => number;
                method_6536: () => number[];
                method_6540: () => number;
                method_6537: () => number | undefined;
                method_6538: () => unknown;
                method_6539: () => unknown;
            }>(0);
            this.field_8630 = 1;
            this.field_8631 = [];
            this.field_8686 = 1;
            this.field_8687 = [];
            this.field_8688 = 1;
            this.field_8689 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_8192 = arg0.method_6184();
            this.blendMode = arg0.getBlendMode();
            this.field_8674 = arg0.getRepeatS();
            this.field_8675 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_8618 = arg2.field_8618;
            this.field_8630 = arg2.field_8630;
            this.field_8631 = arg2.field_8631;
            this.field_8686 = arg2.field_8686;
            this.field_8687 = arg2.field_8687;
            this.field_8688 = arg2.field_8688;
            this.field_8689 = arg2.field_8689;
            this.alphaMode = arg2.alphaMode;
            this.field_8192 = arg2.field_8192;
            this.blendMode = arg2.blendMode;
            this.field_8674 = arg2.field_8674;
            this.field_8675 = arg2.field_8675;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_8635 = arg2.field_8635;
            this.indexBufferData = arg2.indexBufferData;
            this.field_8636 = arg2.field_8636;
            this.field_8637 = arg2.field_8637;
        } else if (arg4 !== undefined) {
            this.field_8618 = arg4.g2();
            this.field_8630 = arg4.g2();
            this.field_8631 = [];
            for (let var1 = 0; var1 < this.field_8630 - 1; var1++) {
                this.field_8631[arg4.g2()] = arg4.g2();
            }
            this.field_8686 = arg4.g2();
            this.field_8687 = [];
            for (let var2 = 0; var2 < this.field_8686 - 1; var2++) {
                this.field_8687[arg4.g2()] = arg4.g2();
            }
            this.field_8688 = arg4.g2();
            this.field_8689 = [];
            for (let var3 = 0; var3 < this.field_8688 - 1; var3++) {
                this.field_8689[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_8192 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_8674 = arg4.g1();
            this.field_8675 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.field_8637 = new Array<{ field_8544: number; field_8638: number; field_8639: number }>(var4);
                for (let var5 = 0; var5 < this.field_8637.length; var5++) {
                    this.field_8637[var5] = {
                        field_8544: arg4.g4(),
                        field_8638: arg4.g4(),
                        field_8639: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_8618 = 0;
            this.field_8692 = new Array<{
                method_6535: () => { getMaterialID: () => number; method_6526: () => number; method_6527: () => number };
                getRGBA: () => number;
                method_6536: () => number[];
                method_6540: () => number;
                method_6537: () => number | undefined;
                method_6538: () => unknown;
                method_6539: () => unknown;
            }>(0);
            this.field_8630 = 1;
            this.field_8631 = [];
            this.field_8686 = 1;
            this.field_8687 = [];
            this.field_8688 = 1;
            this.field_8689 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_8192 = arg1.method_6184();
            this.blendMode = arg1.getBlendMode();
            this.field_8674 = arg1.method_6602();
            this.field_8675 = arg1.method_6603();
            this.field_8673 = new Array(0);
            this.method_6567(arg1, arg3);
        } else {
            throw new Error('2570 ');
        }
    }

    // 780 obf: g.ewi._gmv
    method_6530(): number {
        return this.field_8618;
    }

    // 780 obf: g.ewi._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 780 obf: g.ewi._dvu
    method_6184(): number {
        return this.field_8192;
    }

    // 780 obf: g.ewi._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: g.ewi._hvu
    method_6602(): number {
        return this.field_8674;
    }

    // 780 obf: g.ewi._hvw
    method_6603(): number {
        return this.field_8675;
    }

    // 780 obf: g.ewi._hvy
    method_6565(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 780 obf: g.ewi._hwa
    method_6566(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 780 obf: g.ewi._hwb
    method_6567(arg0: BillboardBatch, arg1?: number): void {
        this.field_8618 += arg0.method_6530();
        if (this.field_8673 === undefined) {
            this.field_8673 = new Array(0);
        }
        this.field_8673.push({
            field_8690: arg0,
            field_8544: arg1
        });
    }

    // 780 obf: g.ewi._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_8618: number;
        field_8630: number;
        field_8631: number[];
        field_8686: number;
        field_8687: number[];
        field_8688: number;
        field_8689: number[];
        alphaMode: number;
        field_8192: number;
        blendMode: number;
        field_8674: number;
        field_8675: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_8635: number;
        indexBufferData: ArrayBuffer | undefined;
        field_8636: number;
        field_8637: { field_8544: number; field_8638: number; field_8639: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_8618: this.field_8618,
            field_8630: this.field_8630,
            field_8631: this.field_8631,
            field_8686: this.field_8686,
            field_8687: this.field_8687,
            field_8688: this.field_8688,
            field_8689: this.field_8689,
            alphaMode: this.alphaMode,
            field_8192: this.field_8192,
            blendMode: this.blendMode,
            field_8674: this.field_8674,
            field_8675: this.field_8675,
            arrayBufferData: var1,
            field_8635: this.field_8635,
            indexBufferData: var2,
            field_8636: this.field_8636,
            field_8637: this.field_8637
        };
    }

    // 780 obf: g.ewi._dsf
    serializeToPacket(arg0: {
        // 780 obf: g._lhi
        p2: (arg0: number) => void;

        // 780 obf: g._lhh
        p1: (arg0: number) => void;

        // 780 obf: g._loz
        p4: (arg0: number) => void;

        // 780 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_8618);
        arg0.p2(this.field_8630);
        for (let var1 = 0; var1 < this.field_8631.length; var1++) {
            if (this.field_8631[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8631[var1]);
            }
        }
        arg0.p2(this.field_8686);
        for (let var2 = 0; var2 < this.field_8687.length; var2++) {
            if (this.field_8687[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_8687[var2]);
            }
        }
        arg0.p2(this.field_8688);
        for (let var3 = 0; var3 < this.field_8689.length; var3++) {
            if (this.field_8689[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_8689[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8192);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_8674);
        arg0.p1(this.field_8675);
        if (this.field_8637 !== undefined) {
            arg0.p2(this.field_8637.length);
            for (let var4 = 0; var4 < this.field_8637.length; var4++) {
                arg0.p4(this.field_8637[var4].field_8544);
                arg0.p4(this.field_8637[var4].field_8638);
                arg0.p4(this.field_8637[var4].field_8639);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 780 obf: g.ewi._hwe
    method_6568(): boolean {
        if (this.field_8630 > 1 || this.field_8686 > 1 || this.field_8688 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: g.ewi._hwg
    method_6569(): number {
        return this.field_8635 + this.field_8636;
    }

    // 780 obf: g.ewi._hwi
    method_6570(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_8674 !== arg0.method_6602()) {
            return false;
        }
        if (this.field_8675 !== arg0.method_6603()) {
            return false;
        }
        if ((this.field_8618 + arg0.method_6530()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8192 !== arg0.method_6184()) {
            return false;
        }
        return true;
    }

    // 780 obf: g.ewi._hwj
    method_6571(): void {
        this.field_8673!.sort(method_6938);
        this.field_8692 = new Array<{
            method_6535: () => { getMaterialID: () => number; method_6526: () => number; method_6527: () => number };
            getRGBA: () => number;
            method_6536: () => number[];
            method_6540: () => number;
            method_6537: () => number | undefined;
            method_6538: () => unknown;
            method_6539: () => unknown;
        }>(this.field_8618);
        this.arrayBufferData = new ArrayBuffer(this.field_8618 * 4 * field_9281);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_8618 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_8673!.length; var7++) {
            const var8 = this.field_8673![var7].field_8690;
            const var9 = this.field_8673![var7].field_8544;
            const buffer = var8.method_6566();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9281;
            if (var9 !== undefined && (var7 === 0 || this.field_8673![var7 - 1].field_8544 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_8673!.length - 1 || this.field_8673![var7 + 1].field_8544 !== var9)) {
                if (this.field_8637 === undefined) {
                    this.field_8637 = new Array<{ field_8544: number; field_8638: number; field_8639: number }>(0);
                }
                this.field_8637.push({
                    field_8544: var9,
                    field_8638: var5,
                    field_8639: var4
                });
            }
            const buffer2 = var8.method_6565();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_8630 = 1;
        this.field_8631 = [];
        this.field_8686 = 1;
        this.field_8687 = [];
        this.field_8688 = 1;
        this.field_8689 = [];
        this.field_8673 = undefined;
    }

    // 780 obf: g.ewi._hwl
    method_6604(
        arg0: {
            // 780 obf: g._bhw
            method_6535: () => { getMaterialID: () => number; method_6526: () => number; method_6527: () => number };

            // 780 obf: g._wq
            getRGBA: () => number;

            // 780 obf: g._bhy
            method_6536: () => number[];

            // 780 obf: g._bid
            method_6540: () => number;

            // 780 obf: g._bhz
            method_6537: () => number | undefined;

            // 780 obf: g._bib
            method_6538: () => unknown;

            // 780 obf: g._bic
            method_6539: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_8192 !== arg1.method_6184()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_8631[arg2] === undefined && this.field_8630 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8687[arg3] === undefined && this.field_8686 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_8689[arg4] === undefined && this.field_8688 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_8692!.push(arg0);
        this.field_8618++;
        if (arg2 !== undefined) {
            if (this.field_8631[arg2] === undefined) {
                this.field_8631[arg2] = this.field_8630++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8687[arg3] === undefined) {
                this.field_8687[arg3] = this.field_8686++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_8689[arg4] === undefined) {
                this.field_8689[arg4] = this.field_8688++;
            }
        }
        return true;
    }

    // 780 obf: g.ewi._hwm
    method_6575(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_8692!.length * 4 * field_9281);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_8692!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_8674 === TextureWrapMode.CLAMP || this.field_8674 === TextureWrapMode.field_8373 ? 1 : 0;
        const var7 = this.field_8674 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_8675 === TextureWrapMode.CLAMP || this.field_8675 === TextureWrapMode.field_8373 ? 1 : 0;
        const var9 = this.field_8675 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_8692!.length; var10++) {
            const var11 = this.field_8692![var10];
            const var12 = var11.method_6535();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_6191()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_6526();
            const var20 = var12.method_6527();
            const var21 = var11.method_6536();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_9281;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_6540();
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
                if (var11.method_6537() !== undefined) {
                    var3[var23++] = this.field_8631[var11.method_6537() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6538() !== undefined) {
                    var3[var23++] = this.field_8687[var11.method_6538() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6539() !== undefined) {
                    var3[var23++] = this.field_8689[var11.method_6539() as number] * 2;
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
            vec3.set(var21, field_9276);
            field_9276[0] -= var25;
            field_9276[1] -= var25;
            field_9276[2] -= var25;
            if (field_9276[0] < arg1[0]) {
                arg1[0] = field_9276[0];
            }
            if (field_9276[1] < arg1[1]) {
                arg1[1] = field_9276[1];
            }
            if (field_9276[2] < arg1[2]) {
                arg1[2] = field_9276[2];
            }
            var25 *= 2;
            field_9276[0] += var25;
            field_9276[1] += var25;
            field_9276[2] += var25;
            if (field_9276[0] > arg2[0]) {
                arg2[0] = field_9276[0];
            }
            if (field_9276[1] > arg2[1]) {
                arg2[1] = field_9276[1];
            }
            if (field_9276[2] > arg2[2]) {
                arg2[2] = field_9276[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_8692 = null;
    }

    // 780 obf: g.ewi._ccj
    uploadState(arg0: {
        // 780 obf: g.gl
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
        this.field_8635 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_8636 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 780 obf: g.ewi._kb
    destroy(arg0?: {
        // 780 obf: g._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 780 obf: g.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_8672) {
                    var1.deleteVertexArrayOES(this.field_8672[var2]);
                }
                this.field_8672 = {};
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

    // 780 obf: g.ewi.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_8618 * 4;
        const var2 = field_9281 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9276[0] = var3[var4 * var2 + 0];
            field_9276[1] = var3[var4 * var2 + 1];
            field_9276[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_9276);
            var3[var4 * var2 + 0] = field_9276[0];
            var3[var4 * var2 + 1] = field_9276[1];
            var3[var4 * var2 + 2] = field_9276[2];
        }
    }

    // 780 obf: g.ewi.translate
    translate(arg0: number[]): void {
        const var1 = this.field_8618 * 4;
        const var2 = field_9281 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 780 obf: g.ewi.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_8618 * 4;
        const var2 = field_9281 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9276[0] = var3[var4 * var2 + 0];
            field_9276[1] = var3[var4 * var2 + 1];
            field_9276[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_9276);
            var3[var4 * var2 + 0] = field_9276[0];
            var3[var4 * var2 + 1] = field_9276[1];
            var3[var4 * var2 + 2] = field_9276[2];
        }
    }

    // 780 obf: g.ewi._dsg
    zoneAngle(arg0: number): void {
        const var1 = this.field_8618 * 4;
        const var2 = field_9281 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9276[0] = var3[var4 * var2 + 0];
            field_9276[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_9276[2];
                var3[var4 * var2 + 2] = -field_9276[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_9276[0];
                var3[var4 * var2 + 2] = -field_9276[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_9276[2];
                var3[var4 * var2 + 2] = field_9276[0];
            }
        }
    }

    // 780 obf: g.ewi._hwp
    method_6577(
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
        const var1 = this.field_8618 * 4;
        const var2 = field_9281 / 4;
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

    // 780 obf: g.ewi._hwr
    method_6578(arg0: {
        // 780 obf: g._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 780 obf: g._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_8618 * 4;
        const var3 = field_9281 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_9281 + 40] === 1;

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

    // 780 obf: g.ewi._cdp
    gatherDrawCommands(
        arg0: {
            // 780 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: g.id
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
            // 780 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 780 obf: g.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_8375, method_6939);
        (var1 as { field_8690: BillboardBatch }).field_8690 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_6385();
        (var1 as { field_8336: unknown }).field_8336 = arg1;
        (var1 as { field_8338: unknown }).field_8338 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_8659: unknown }).field_8659 = var4;
        (var1 as { field_8362: unknown }).field_8362 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_8500: {
                    // 780 obf: g.id
                    id: number;
                };
            }
        ).field_8500 = arg5;
        (var1 as { field_8335: unknown }).field_8335 = arg6;
        (var1 as { field_8455: unknown }).field_8455 = arg7;
        (var1 as { field_8662: unknown }).field_8662 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_8664: unknown }).field_8664 = arg10;
        (var1 as { field_8666: unknown }).field_8666 = arg11;
        (var1 as { field_8667: unknown }).field_8667 = arg12;
        return var1;
    }

    // 780 obf: g.ewi._cdt
    method_6579(
        arg0: {
            // 780 obf: g.gl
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

            // 780 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 780 obf: g._szw
            polygonMode: unknown;

            // 780 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 780 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 780 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 780 obf: g._pes
            method_6558: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 780 obf: g._rh
            method_6559: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 780 obf: g._ri
            method_6560: (arg0: number[], arg1: Float32Array) => unknown;

            // 780 obf: g._kva
            method_6601: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 780 obf: g.ewi._cdt
    method_6579(
        arg0: {
            // 780 obf: g.gl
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

            // 780 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 780 obf: g._szw
            polygonMode: unknown;

            // 780 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 780 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 780 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 780 obf: g._pes
            method_6558: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 780 obf: g._rh
            method_6559: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 780 obf: g._ri
            method_6560: (arg0: number[], arg1: Float32Array) => unknown;

            // 780 obf: g._kva
            method_6601: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_6210(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_8672[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_8672[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8308.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8292.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8306.id));
                if (var3.isEnabled(EffectType.field_8316) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8294.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_9281, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_9281, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8292.id), 4, var1.UNSIGNED_BYTE, true, field_9281, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8306.id), 1, var1.UNSIGNED_BYTE, false, field_9281, 36);
            if (var3.isEnabled(EffectType.field_8316) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_8294.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9281,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8308.id), 4, var1.UNSIGNED_BYTE, false, field_9281, 44);
        }
        (arg4.method_6558 as ((arg0: typeof var2) => void) & typeof arg4.method_6558)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_8316)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_6559(this.field_8631, -1, field_9278));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_6560(this.field_8687, field_9279));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_6601(this.field_8689, field_9280));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_8261, arg7);
        } else {
            var2.setUniform(ShaderElement.field_8261, field_9277);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_6418(EffectId.field_8379, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_8192 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.field_8637 !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.field_8637.length; var9++) {
                const var10 = this.field_8637[var9];
                const var11 = arg9[var10.field_8544] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.field_8638 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_8638 - var7) / 3);
                    }
                    var7 = var10.field_8639;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.field_8637.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.field_8639 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_8639 - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_8618 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_8618 * 2);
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

// 780 obf: g.ewi.m
method_6938 = (arg0, arg1): number => {
    if (arg0.field_8544 === undefined) {
        return -1;
    }
    if (arg1.field_8544 === undefined) {
        return 1;
    }
    return arg0.field_8544 - arg1.field_8544;
};
// 780 obf: g.ewi.b
class BillboardBatchBInstanceImpl {
    // 780 obf: g.ewi.b._hwc
    field_8690:
        | {
              method_6579: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_6309: () => void;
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
    // 780 obf: g.ewi.b._cco
    pointLightEffect: { method_6387: (arg0: undefined) => void } | undefined;
    // 780 obf: g.ewi.b._hws
    field_8659: undefined;
    // 780 obf: g.ewi.b._bi
    field_8362:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_6309: () => void;
          }
        | undefined;
    // 780 obf: g.ewi.b._hwu
    viewTransforms: undefined;
    // 780 obf: g.ewi.b._ewv
    field_8500: undefined;
    // 780 obf: g.ewi.b._ccr
    field_8455: undefined;
    // 780 obf: g.ewi.b._cct
    field_8662: undefined;
    // 780 obf: g.ewi.b._cac
    textureAtlasesInfo: undefined;
    // 780 obf: g.ewi.b._ccw
    field_8664: undefined;
    // 780 obf: g.ewi.b._hoh
    field_8666: undefined;
    // 780 obf: g.ewi.b._hwv
    field_8667: undefined;
    // 780 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 780 obf: g.enc._cdr
    drawEyeDepth!: number;
    // 780 obf: g.enc._ewx
    field_8335: unknown;
    // 780 obf: g.enc._fem
    field_8336!: boolean;
    // 780 obf: g.enc._fen
    field_8337!: number;
    // 780 obf: g.enc._fep
    field_8338!: boolean;

    // 780 obf: g.ewi.b.<init>
    constructor() {
        (BrowserRuntime.method_6151 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_8690 = undefined;
        this.pointLightEffect = undefined;
        this.field_8659 = undefined;
        this.field_8362 = undefined;
        this.viewTransforms = undefined;
        this.field_8500 = undefined;
        this.field_8455 = undefined;
        this.field_8662 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_8664 = undefined;
        this.field_8666 = undefined;
        this.field_8667 = undefined;
    }

    // 780 obf: g.ewi.b._cdf
    execute(): void {
        this.pointLightEffect!.method_6387(this.field_8659);
        const var1 = this.field_8362!.getBlendState();
        const var2 = this.field_8362!.getDepthMask();
        this.field_8362!.setBlendState(this.field_8336);
        this.field_8362!.setDepthMask(this.field_8338);
        this.field_8690!.method_6579(
            this.field_8362,
            this.viewTransforms,
            this.field_8500,
            this.field_8335,
            this.field_8455,
            this.field_8662,
            this.textureAtlasesInfo,
            this.field_8664,
            this.field_8666,
            this.field_8667
        );
        this.field_8362!.setDepthMask(var2 as boolean);
        this.field_8362!.setBlendState(var1 as boolean);
        this.field_8362!.method_6309();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8141', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: g.ewi.h
const method_6939 = () => {
    return new BillboardBatchBInstanceImpl();
};
