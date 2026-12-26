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

// 858 obf: g.ewi.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 858 obf: g.ewi.m
let method_6005: (
    arg0: {
        // 858 obf: g._dsb
        field_7164: number | undefined;
    },
    arg1: {
        // 858 obf: g._dsb
        field_7164: number | undefined;
    }
) => number;

// 858 obf: g.ewi.g
let field_7901: number;

// 858 obf: g.ewi.i
const field_7902 = new Float32Array(3);
// 858 obf: g.ewi.l
const field_7903 = new Float32Array(4);
// 858 obf: g.ewi.e
const field_7904 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_7901 = 0; field_7901 < 16; field_7901++) {
    field_7904[field_7901] = AnimationConstants.boneMatrixBuffer[field_7901];
}
// 858 obf: g.ewi.c
const field_7905 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_7901 = 0; field_7901 < 4; field_7901++) {
    field_7905[field_7901] = AnimationConstants.field_7080[field_7901];
}
// 858 obf: g.ewi.k
const field_7906 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_7081);
for (field_7901 = 0; field_7901 < AnimationConstants.field_7081; field_7901++) {
    field_7906[field_7901] = AnimationConstants.field_7082[field_7901];
}
// 858 obf: g.ewi.a
let field_7907 = 0;
field_7907 += 16;
field_7907 += 4;
field_7907 += 16;
field_7907 += 4;
field_7907 += 1;
field_7907 += 3;
field_7907 += 4;
// 858 obf: g.ewi
export class BillboardBatch {
    // 858 obf: g.ewi._baf
    readonly field_7312: boolean;
    // 858 obf: g.ewi._hvd
    field_7239!: number;
    // 858 obf: g.ewi._hve
    field_7313!:
        | {
              method_5602: () => { getMaterialID: () => number; method_5593: () => number; method_5594: () => number };
              getRGBA: () => number;
              method_5603: () => number[];
              method_5607: () => number;
              method_5604: () => number | undefined;
              method_5605: () => unknown;
              method_5606: () => unknown;
          }[]
        | null;
    // 858 obf: g.ewi._hvf
    field_7251!: number;
    // 858 obf: g.ewi._hvh
    field_7252!: number[];
    // 858 obf: g.ewi._hvi
    field_7307!: number;
    // 858 obf: g.ewi._hvj
    field_7308!: number[];
    // 858 obf: g.ewi._hvk
    field_7309!: number;
    // 858 obf: g.ewi._hvm
    field_7310!: number[];
    // 858 obf: g.ewi._dcd
    alphaMode!: number;
    // 858 obf: g.ewi._dtm
    field_6812!: number;
    // 858 obf: g.ewi._cyc
    blendMode!: number;
    // 858 obf: g.ewi._hvn
    field_7295!: number;
    // 858 obf: g.ewi._hvo
    field_7296!: number;
    // 858 obf: g.ewi._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 858 obf: g.ewi._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 858 obf: g.ewi._caf
    field_7256!: number;
    // 858 obf: g.ewi._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 858 obf: g.ewi._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 858 obf: g.ewi._hvr
    field_7257!: number;
    // 858 obf: g.ewi._hva
    field_7294: { field_7311: BillboardBatch; field_7164: number | undefined }[] | undefined;
    // 858 obf: g.ewi._hvb
    field_7258: { field_7164: number; field_7259: number; field_7260: number }[] | undefined;
    // 858 obf: g.ewi._cai
    field_7293!: Record<string, unknown>;

    // 858 obf: g.ewi.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 858 obf: g._hvd
            field_7239: number;
            // 858 obf: g._hvf
            field_7251: number;
            // 858 obf: g._hvh
            field_7252: number[];
            // 858 obf: g._hvi
            field_7307: number;
            // 858 obf: g._hvj
            field_7308: number[];
            // 858 obf: g._hvk
            field_7309: number;
            // 858 obf: g._hvm
            field_7310: number[];
            // 858 obf: g._dcd
            alphaMode: number;
            // 858 obf: g._dtm
            field_6812: number;
            // 858 obf: g._cyc
            blendMode: number;
            // 858 obf: g._hvn
            field_7295: number;
            // 858 obf: g._hvo
            field_7296: number;
            // 858 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 858 obf: g._caf
            field_7256: number;
            // 858 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 858 obf: g._hvr
            field_7257: number;
            // 858 obf: g._hvb
            field_7258: { field_7164: number; field_7259: number; field_7260: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ) {
        this.field_7312 = false;

        this.field_7294 = undefined;
        this.field_7258 = undefined;
        this.field_7293 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 858 obf: g.ewi._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 858 obf: g._hvd
            field_7239: number;
            // 858 obf: g._hvf
            field_7251: number;
            // 858 obf: g._hvh
            field_7252: number[];
            // 858 obf: g._hvi
            field_7307: number;
            // 858 obf: g._hvj
            field_7308: number[];
            // 858 obf: g._hvk
            field_7309: number;
            // 858 obf: g._hvm
            field_7310: number[];
            // 858 obf: g._dcd
            alphaMode: number;
            // 858 obf: g._dtm
            field_6812: number;
            // 858 obf: g._cyc
            blendMode: number;
            // 858 obf: g._hvn
            field_7295: number;
            // 858 obf: g._hvo
            field_7296: number;
            // 858 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 858 obf: g._caf
            field_7256: number;
            // 858 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 858 obf: g._hvr
            field_7257: number;
            // 858 obf: g._hvb
            field_7258: { field_7164: number; field_7259: number; field_7260: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            this.field_7239 = 0;
            this.field_7313 = new Array<{
                method_5602: () => { getMaterialID: () => number; method_5593: () => number; method_5594: () => number };
                getRGBA: () => number;
                method_5603: () => number[];
                method_5607: () => number;
                method_5604: () => number | undefined;
                method_5605: () => unknown;
                method_5606: () => unknown;
            }>(0);
            this.field_7251 = 1;
            this.field_7252 = [];
            this.field_7307 = 1;
            this.field_7308 = [];
            this.field_7309 = 1;
            this.field_7310 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_6812 = arg0.method_5251();
            this.blendMode = arg0.getBlendMode();
            this.field_7295 = arg0.getRepeatS();
            this.field_7296 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_7239 = arg2.field_7239;
            this.field_7251 = arg2.field_7251;
            this.field_7252 = arg2.field_7252;
            this.field_7307 = arg2.field_7307;
            this.field_7308 = arg2.field_7308;
            this.field_7309 = arg2.field_7309;
            this.field_7310 = arg2.field_7310;
            this.alphaMode = arg2.alphaMode;
            this.field_6812 = arg2.field_6812;
            this.blendMode = arg2.blendMode;
            this.field_7295 = arg2.field_7295;
            this.field_7296 = arg2.field_7296;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_7256 = arg2.field_7256;
            this.indexBufferData = arg2.indexBufferData;
            this.field_7257 = arg2.field_7257;
            this.field_7258 = arg2.field_7258;
        } else if (arg4 !== undefined) {
            this.field_7239 = arg4.g2();
            this.field_7251 = arg4.g2();
            this.field_7252 = [];
            for (let var1 = 0; var1 < this.field_7251 - 1; var1++) {
                this.field_7252[arg4.g2()] = arg4.g2();
            }
            this.field_7307 = arg4.g2();
            this.field_7308 = [];
            for (let var2 = 0; var2 < this.field_7307 - 1; var2++) {
                this.field_7308[arg4.g2()] = arg4.g2();
            }
            this.field_7309 = arg4.g2();
            this.field_7310 = [];
            for (let var3 = 0; var3 < this.field_7309 - 1; var3++) {
                this.field_7310[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_6812 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_7295 = arg4.g1();
            this.field_7296 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.field_7258 = new Array<{ field_7164: number; field_7259: number; field_7260: number }>(var4);
                for (let var5 = 0; var5 < this.field_7258.length; var5++) {
                    this.field_7258[var5] = {
                        field_7164: arg4.g4(),
                        field_7259: arg4.g4(),
                        field_7260: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_7239 = 0;
            this.field_7313 = new Array<{
                method_5602: () => { getMaterialID: () => number; method_5593: () => number; method_5594: () => number };
                getRGBA: () => number;
                method_5603: () => number[];
                method_5607: () => number;
                method_5604: () => number | undefined;
                method_5605: () => unknown;
                method_5606: () => unknown;
            }>(0);
            this.field_7251 = 1;
            this.field_7252 = [];
            this.field_7307 = 1;
            this.field_7308 = [];
            this.field_7309 = 1;
            this.field_7310 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_6812 = arg1.method_5251();
            this.blendMode = arg1.getBlendMode();
            this.field_7295 = arg1.method_5669();
            this.field_7296 = arg1.method_5670();
            this.field_7294 = new Array(0);
            this.method_5634(arg1, arg3);
        } else {
            throw new Error('2570 ');
        }
    }

    // 858 obf: g.ewi._gmv
    method_5597(): number {
        return this.field_7239;
    }

    // 858 obf: g.ewi._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 858 obf: g.ewi._dvu
    method_5251(): number {
        return this.field_6812;
    }

    // 858 obf: g.ewi._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: g.ewi._hvu
    method_5669(): number {
        return this.field_7295;
    }

    // 858 obf: g.ewi._hvw
    method_5670(): number {
        return this.field_7296;
    }

    // 858 obf: g.ewi._hvy
    method_5632(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 858 obf: g.ewi._hwa
    method_5633(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 858 obf: g.ewi._hwb
    method_5634(arg0: BillboardBatch, arg1?: number): void {
        this.field_7239 += arg0.method_5597();
        if (this.field_7294 === undefined) {
            this.field_7294 = new Array(0);
        }
        this.field_7294.push({
            field_7311: arg0,
            field_7164: arg1
        });
    }

    // 858 obf: g.ewi._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_7239: number;
        field_7251: number;
        field_7252: number[];
        field_7307: number;
        field_7308: number[];
        field_7309: number;
        field_7310: number[];
        alphaMode: number;
        field_6812: number;
        blendMode: number;
        field_7295: number;
        field_7296: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_7256: number;
        indexBufferData: ArrayBuffer | undefined;
        field_7257: number;
        field_7258: { field_7164: number; field_7259: number; field_7260: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_7239: this.field_7239,
            field_7251: this.field_7251,
            field_7252: this.field_7252,
            field_7307: this.field_7307,
            field_7308: this.field_7308,
            field_7309: this.field_7309,
            field_7310: this.field_7310,
            alphaMode: this.alphaMode,
            field_6812: this.field_6812,
            blendMode: this.blendMode,
            field_7295: this.field_7295,
            field_7296: this.field_7296,
            arrayBufferData: var1,
            field_7256: this.field_7256,
            indexBufferData: var2,
            field_7257: this.field_7257,
            field_7258: this.field_7258
        };
    }

    // 858 obf: g.ewi._dsf
    serializeToPacket(arg0: {
        // 858 obf: g._lhi
        p2: (arg0: number) => void;

        // 858 obf: g._lhh
        p1: (arg0: number) => void;

        // 858 obf: g._loz
        p4: (arg0: number) => void;

        // 858 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_7239);
        arg0.p2(this.field_7251);
        for (let var1 = 0; var1 < this.field_7252.length; var1++) {
            if (this.field_7252[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_7252[var1]);
            }
        }
        arg0.p2(this.field_7307);
        for (let var2 = 0; var2 < this.field_7308.length; var2++) {
            if (this.field_7308[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_7308[var2]);
            }
        }
        arg0.p2(this.field_7309);
        for (let var3 = 0; var3 < this.field_7310.length; var3++) {
            if (this.field_7310[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_7310[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_6812);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_7295);
        arg0.p1(this.field_7296);
        if (this.field_7258 !== undefined) {
            arg0.p2(this.field_7258.length);
            for (let var4 = 0; var4 < this.field_7258.length; var4++) {
                arg0.p4(this.field_7258[var4].field_7164);
                arg0.p4(this.field_7258[var4].field_7259);
                arg0.p4(this.field_7258[var4].field_7260);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 858 obf: g.ewi._hwe
    method_5635(): boolean {
        if (this.field_7251 > 1 || this.field_7307 > 1 || this.field_7309 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: g.ewi._hwg
    method_5636(): number {
        return this.field_7256 + this.field_7257;
    }

    // 858 obf: g.ewi._hwi
    method_5637(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_7295 !== arg0.method_5669()) {
            return false;
        }
        if (this.field_7296 !== arg0.method_5670()) {
            return false;
        }
        if ((this.field_7239 + arg0.method_5597()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_6812 !== arg0.method_5251()) {
            return false;
        }
        return true;
    }

    // 858 obf: g.ewi._hwj
    method_5638(): void {
        this.field_7294!.sort(method_6005);
        this.field_7313 = new Array<{
            method_5602: () => { getMaterialID: () => number; method_5593: () => number; method_5594: () => number };
            getRGBA: () => number;
            method_5603: () => number[];
            method_5607: () => number;
            method_5604: () => number | undefined;
            method_5605: () => unknown;
            method_5606: () => unknown;
        }>(this.field_7239);
        this.arrayBufferData = new ArrayBuffer(this.field_7239 * 4 * field_7907);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_7239 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_7294!.length; var7++) {
            const var8 = this.field_7294![var7].field_7311;
            const var9 = this.field_7294![var7].field_7164;
            const buffer = var8.method_5633();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_7907;
            if (var9 !== undefined && (var7 === 0 || this.field_7294![var7 - 1].field_7164 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_7294!.length - 1 || this.field_7294![var7 + 1].field_7164 !== var9)) {
                if (this.field_7258 === undefined) {
                    this.field_7258 = new Array<{ field_7164: number; field_7259: number; field_7260: number }>(0);
                }
                this.field_7258.push({
                    field_7164: var9,
                    field_7259: var5,
                    field_7260: var4
                });
            }
            const buffer2 = var8.method_5632();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_7251 = 1;
        this.field_7252 = [];
        this.field_7307 = 1;
        this.field_7308 = [];
        this.field_7309 = 1;
        this.field_7310 = [];
        this.field_7294 = undefined;
    }

    // 858 obf: g.ewi._hwl
    method_5671(
        arg0: {
            // 858 obf: g._bhw
            method_5602: () => { getMaterialID: () => number; method_5593: () => number; method_5594: () => number };

            // 858 obf: g._wq
            getRGBA: () => number;

            // 858 obf: g._bhy
            method_5603: () => number[];

            // 858 obf: g._bid
            method_5607: () => number;

            // 858 obf: g._bhz
            method_5604: () => number | undefined;

            // 858 obf: g._bib
            method_5605: () => unknown;

            // 858 obf: g._bic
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_6812 !== arg1.method_5251()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_7252[arg2] === undefined && this.field_7251 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7308[arg3] === undefined && this.field_7307 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7310[arg4] === undefined && this.field_7309 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_7313!.push(arg0);
        this.field_7239++;
        if (arg2 !== undefined) {
            if (this.field_7252[arg2] === undefined) {
                this.field_7252[arg2] = this.field_7251++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_7308[arg3] === undefined) {
                this.field_7308[arg3] = this.field_7307++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_7310[arg4] === undefined) {
                this.field_7310[arg4] = this.field_7309++;
            }
        }
        return true;
    }

    // 858 obf: g.ewi._hwm
    method_5642(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_7313!.length * 4 * field_7907);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_7313!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_7295 === TextureWrapMode.CLAMP || this.field_7295 === TextureWrapMode.field_6993 ? 1 : 0;
        const var7 = this.field_7295 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_7296 === TextureWrapMode.CLAMP || this.field_7296 === TextureWrapMode.field_6993 ? 1 : 0;
        const var9 = this.field_7296 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_7313!.length; var10++) {
            const var11 = this.field_7313![var10];
            const var12 = var11.method_5602();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_5258()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_5593();
            const var20 = var12.method_5594();
            const var21 = var11.method_5603();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_7907;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_5607();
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
                    var3[var23++] = this.field_7252[var11.method_5604() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5605() !== undefined) {
                    var3[var23++] = this.field_7308[var11.method_5605() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_5606() !== undefined) {
                    var3[var23++] = this.field_7310[var11.method_5606() as number] * 2;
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
            vec3.set(var21, field_7902);
            field_7902[0] -= var25;
            field_7902[1] -= var25;
            field_7902[2] -= var25;
            if (field_7902[0] < arg1[0]) {
                arg1[0] = field_7902[0];
            }
            if (field_7902[1] < arg1[1]) {
                arg1[1] = field_7902[1];
            }
            if (field_7902[2] < arg1[2]) {
                arg1[2] = field_7902[2];
            }
            var25 *= 2;
            field_7902[0] += var25;
            field_7902[1] += var25;
            field_7902[2] += var25;
            if (field_7902[0] > arg2[0]) {
                arg2[0] = field_7902[0];
            }
            if (field_7902[1] > arg2[1]) {
                arg2[1] = field_7902[1];
            }
            if (field_7902[2] > arg2[2]) {
                arg2[2] = field_7902[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_7313 = null;
    }

    // 858 obf: g.ewi._ccj
    uploadState(arg0: {
        // 858 obf: g.gl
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
        this.field_7256 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_7257 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 858 obf: g.ewi._kb
    destroy(arg0?: {
        // 858 obf: g._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 858 obf: g.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_7293) {
                    var1.deleteVertexArrayOES(this.field_7293[var2]);
                }
                this.field_7293 = {};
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

    // 858 obf: g.ewi.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_7239 * 4;
        const var2 = field_7907 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7902[0] = var3[var4 * var2 + 0];
            field_7902[1] = var3[var4 * var2 + 1];
            field_7902[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_7902);
            var3[var4 * var2 + 0] = field_7902[0];
            var3[var4 * var2 + 1] = field_7902[1];
            var3[var4 * var2 + 2] = field_7902[2];
        }
    }

    // 858 obf: g.ewi.translate
    translate(arg0: number[]): void {
        const var1 = this.field_7239 * 4;
        const var2 = field_7907 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 858 obf: g.ewi.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_7239 * 4;
        const var2 = field_7907 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7902[0] = var3[var4 * var2 + 0];
            field_7902[1] = var3[var4 * var2 + 1];
            field_7902[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_7902);
            var3[var4 * var2 + 0] = field_7902[0];
            var3[var4 * var2 + 1] = field_7902[1];
            var3[var4 * var2 + 2] = field_7902[2];
        }
    }

    // 858 obf: g.ewi._dsg
    zoneAngle(arg0: number): void {
        const var1 = this.field_7239 * 4;
        const var2 = field_7907 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_7902[0] = var3[var4 * var2 + 0];
            field_7902[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_7902[2];
                var3[var4 * var2 + 2] = -field_7902[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_7902[0];
                var3[var4 * var2 + 2] = -field_7902[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_7902[2];
                var3[var4 * var2 + 2] = field_7902[0];
            }
        }
    }

    // 858 obf: g.ewi._hwp
    method_5644(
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
        const var1 = this.field_7239 * 4;
        const var2 = field_7907 / 4;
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

    // 858 obf: g.ewi._hwr
    method_5645(arg0: {
        // 858 obf: g._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 858 obf: g._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_7239 * 4;
        const var3 = field_7907 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_7907 + 40] === 1;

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

    // 858 obf: g.ewi._cdp
    gatherDrawCommands(
        arg0: {
            // 858 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: g.id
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
            // 858 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 858 obf: g.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_6995, method_6006);
        (var1 as { field_7311: BillboardBatch }).field_7311 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_5452();
        (var1 as { field_6956: unknown }).field_6956 = arg1;
        (var1 as { field_6958: unknown }).field_6958 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_7280: unknown }).field_7280 = var4;
        (var1 as { field_6982: unknown }).field_6982 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_7120: {
                    // 858 obf: g.id
                    id: number;
                };
            }
        ).field_7120 = arg5;
        (var1 as { field_6955: unknown }).field_6955 = arg6;
        (var1 as { field_7075: unknown }).field_7075 = arg7;
        (var1 as { field_7283: unknown }).field_7283 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_7285: unknown }).field_7285 = arg10;
        (var1 as { field_7287: unknown }).field_7287 = arg11;
        (var1 as { field_7288: unknown }).field_7288 = arg12;
        return var1;
    }

    // 858 obf: g.ewi._cdt
    method_5646(
        arg0: {
            // 858 obf: g.gl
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

            // 858 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 858 obf: g._szw
            polygonMode: unknown;

            // 858 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 858 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 858 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 858 obf: g._pes
            method_5625: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 858 obf: g._rh
            method_5626: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 858 obf: g._ri
            method_5627: (arg0: number[], arg1: Float32Array) => unknown;

            // 858 obf: g._kva
            method_5668: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 858 obf: g.ewi._cdt
    method_5646(
        arg0: {
            // 858 obf: g.gl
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

            // 858 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 858 obf: g._szw
            polygonMode: unknown;

            // 858 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 858 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 858 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 858 obf: g._pes
            method_5625: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 858 obf: g._rh
            method_5626: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 858 obf: g._ri
            method_5627: (arg0: number[], arg1: Float32Array) => unknown;

            // 858 obf: g._kva
            method_5668: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_5277(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_7293[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_7293[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6928.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6912.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6926.id));
                if (var3.isEnabled(EffectType.field_6936) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_6914.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_7907, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_7907, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_6912.id), 4, var1.UNSIGNED_BYTE, true, field_7907, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_6926.id), 1, var1.UNSIGNED_BYTE, false, field_7907, 36);
            if (var3.isEnabled(EffectType.field_6936) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_6914.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_7907,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_6928.id), 4, var1.UNSIGNED_BYTE, false, field_7907, 44);
        }
        (arg4.method_5625 as ((arg0: typeof var2) => void) & typeof arg4.method_5625)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_6936)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_5626(this.field_7252, -1, field_7904));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_5627(this.field_7308, field_7905));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_5668(this.field_7310, field_7906));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_6881, arg7);
        } else {
            var2.setUniform(ShaderElement.field_6881, field_7903);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_5485(EffectId.field_6999, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_6812 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.field_7258 !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.field_7258.length; var9++) {
                const var10 = this.field_7258[var9];
                const var11 = arg9[var10.field_7164] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.field_7259 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_7259 - var7) / 3);
                    }
                    var7 = var10.field_7260;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.field_7258.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.field_7260 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_7260 - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_7239 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_7239 * 2);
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

// 858 obf: g.ewi.m
method_6005 = (arg0, arg1): number => {
    if (arg0.field_7164 === undefined) {
        return -1;
    }
    if (arg1.field_7164 === undefined) {
        return 1;
    }
    return arg0.field_7164 - arg1.field_7164;
};
// 858 obf: g.ewi.b
class BillboardBatchBInstanceImpl {
    // 858 obf: g.ewi.b._hwc
    field_7311:
        | {
              method_5646: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_5376: () => void;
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
    // 858 obf: g.ewi.b._cco
    pointLightEffect: { method_5454: (arg0: undefined) => void } | undefined;
    // 858 obf: g.ewi.b._hws
    field_7280: undefined;
    // 858 obf: g.ewi.b._bi
    field_6982:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_5376: () => void;
          }
        | undefined;
    // 858 obf: g.ewi.b._hwu
    viewTransforms: undefined;
    // 858 obf: g.ewi.b._ewv
    field_7120: undefined;
    // 858 obf: g.ewi.b._ccr
    field_7075: undefined;
    // 858 obf: g.ewi.b._cct
    field_7283: undefined;
    // 858 obf: g.ewi.b._cac
    textureAtlasesInfo: undefined;
    // 858 obf: g.ewi.b._ccw
    field_7285: undefined;
    // 858 obf: g.ewi.b._hoh
    field_7287: undefined;
    // 858 obf: g.ewi.b._hwv
    field_7288: undefined;
    // 858 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 858 obf: g.enc._cdr
    drawEyeDepth!: number;
    // 858 obf: g.enc._ewx
    field_6955: unknown;
    // 858 obf: g.enc._fem
    field_6956!: boolean;
    // 858 obf: g.enc._fen
    field_6957!: number;
    // 858 obf: g.enc._fep
    field_6958!: boolean;

    // 858 obf: g.ewi.b.<init>
    constructor() {
        (BrowserRuntime.method_5218 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_7311 = undefined;
        this.pointLightEffect = undefined;
        this.field_7280 = undefined;
        this.field_6982 = undefined;
        this.viewTransforms = undefined;
        this.field_7120 = undefined;
        this.field_7075 = undefined;
        this.field_7283 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_7285 = undefined;
        this.field_7287 = undefined;
        this.field_7288 = undefined;
    }

    // 858 obf: g.ewi.b._cdf
    execute(): void {
        this.pointLightEffect!.method_5454(this.field_7280);
        const var1 = this.field_6982!.getBlendState();
        const var2 = this.field_6982!.getDepthMask();
        this.field_6982!.setBlendState(this.field_6956);
        this.field_6982!.setDepthMask(this.field_6958);
        this.field_7311!.method_5646(
            this.field_6982,
            this.viewTransforms,
            this.field_7120,
            this.field_6955,
            this.field_7075,
            this.field_7283,
            this.textureAtlasesInfo,
            this.field_7285,
            this.field_7287,
            this.field_7288
        );
        this.field_6982!.setDepthMask(var2 as boolean);
        this.field_6982!.setBlendState(var1 as boolean);
        this.field_6982!.method_5376();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_6761', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: g.ewi.h
const method_6006 = () => {
    return new BillboardBatchBInstanceImpl();
};
