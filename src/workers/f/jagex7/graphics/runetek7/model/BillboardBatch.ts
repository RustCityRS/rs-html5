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

// 789 obf: f.ewi.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 789 obf: f.ewi.m
let method_7049: (
    arg0: {
        // 789 obf: f._dsb
        field_8678: number | undefined;
    },
    arg1: {
        // 789 obf: f._dsb
        field_8678: number | undefined;
    }
) => number;

// 789 obf: f.ewi.g
let field_9415: number;

// 789 obf: f.ewi.i
const field_9416 = new Float32Array(3);
// 789 obf: f.ewi.l
const field_9417 = new Float32Array(4);
// 789 obf: f.ewi.e
const field_9418 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9415 = 0; field_9415 < 16; field_9415++) {
    field_9418[field_9415] = AnimationConstants.boneMatrixBuffer[field_9415];
}
// 789 obf: f.ewi.c
const field_9419 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9415 = 0; field_9415 < 4; field_9415++) {
    field_9419[field_9415] = AnimationConstants.field_8596[field_9415];
}
// 789 obf: f.ewi.k
const field_9420 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_8597);
for (field_9415 = 0; field_9415 < AnimationConstants.field_8597; field_9415++) {
    field_9420[field_9415] = AnimationConstants.field_8598[field_9415];
}
// 789 obf: f.ewi.a
let field_9421 = 0;
field_9421 += 16;
field_9421 += 4;
field_9421 += 16;
field_9421 += 4;
field_9421 += 1;
field_9421 += 3;
field_9421 += 4;
// 789 obf: f.ewi
export class BillboardBatch {
    // 789 obf: f.ewi._baf
    readonly field_8826: boolean;
    // 789 obf: f.ewi._fwz
    field_8753!: number;
    // 789 obf: f.ewi._hve
    field_8827!:
        | {
              method_6646: () => { getMaterialID: () => number; method_6637: () => number; method_6638: () => number };
              getRGBA: () => number;
              method_6647: () => number[];
              method_6651: () => number;
              method_6648: () => number | undefined;
              method_6649: () => unknown;
              method_6650: () => unknown;
          }[]
        | null;
    // 789 obf: f.ewi._hvf
    field_8765!: number;
    // 789 obf: f.ewi._hvh
    field_8766!: number[];
    // 789 obf: f.ewi._hvi
    field_8821!: number;
    // 789 obf: f.ewi._hvj
    field_8822!: number[];
    // 789 obf: f.ewi._hvk
    field_8823!: number;
    // 789 obf: f.ewi._hvm
    field_8824!: number[];
    // 789 obf: f.ewi._dcd
    alphaMode!: number;
    // 789 obf: f.ewi._dtm
    field_8329!: number;
    // 789 obf: f.ewi._dbf
    blendMode!: number;
    // 789 obf: f.ewi._hvn
    field_8809!: number;
    // 789 obf: f.ewi._hvo
    field_8810!: number;
    // 789 obf: f.ewi._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 789 obf: f.ewi._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 789 obf: f.ewi._caf
    field_8770!: number;
    // 789 obf: f.ewi._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 789 obf: f.ewi._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 789 obf: f.ewi._hvr
    field_8771!: number;
    // 789 obf: f.ewi._hva
    field_8808: { field_8825: BillboardBatch; field_8678: number | undefined }[] | undefined;
    // 789 obf: f.ewi._hvb
    field_8772: { field_8678: number; field_8773: number; field_8774: number }[] | undefined;
    // 789 obf: f.ewi._cai
    field_8807!: Record<string, unknown>;

    // 789 obf: f.ewi.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 789 obf: f._fwz
            field_8753: number;
            // 789 obf: f._hvf
            field_8765: number;
            // 789 obf: f._hvh
            field_8766: number[];
            // 789 obf: f._hvi
            field_8821: number;
            // 789 obf: f._hvj
            field_8822: number[];
            // 789 obf: f._hvk
            field_8823: number;
            // 789 obf: f._hvm
            field_8824: number[];
            // 789 obf: f._dcd
            alphaMode: number;
            // 789 obf: f._dtm
            field_8329: number;
            // 789 obf: f._dbf
            blendMode: number;
            // 789 obf: f._hvn
            field_8809: number;
            // 789 obf: f._hvo
            field_8810: number;
            // 789 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 789 obf: f._caf
            field_8770: number;
            // 789 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 789 obf: f._hvr
            field_8771: number;
            // 789 obf: f._hvb
            field_8772: { field_8678: number; field_8773: number; field_8774: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ) {
        this.field_8826 = false;

        this.field_8808 = undefined;
        this.field_8772 = undefined;
        this.field_8807 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 789 obf: f.ewi._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 789 obf: f._fwz
            field_8753: number;
            // 789 obf: f._hvf
            field_8765: number;
            // 789 obf: f._hvh
            field_8766: number[];
            // 789 obf: f._hvi
            field_8821: number;
            // 789 obf: f._hvj
            field_8822: number[];
            // 789 obf: f._hvk
            field_8823: number;
            // 789 obf: f._hvm
            field_8824: number[];
            // 789 obf: f._dcd
            alphaMode: number;
            // 789 obf: f._dtm
            field_8329: number;
            // 789 obf: f._dbf
            blendMode: number;
            // 789 obf: f._hvn
            field_8809: number;
            // 789 obf: f._hvo
            field_8810: number;
            // 789 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 789 obf: f._caf
            field_8770: number;
            // 789 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 789 obf: f._hvr
            field_8771: number;
            // 789 obf: f._hvb
            field_8772: { field_8678: number; field_8773: number; field_8774: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            this.field_8753 = 0;
            this.field_8827 = new Array<{
                method_6646: () => { getMaterialID: () => number; method_6637: () => number; method_6638: () => number };
                getRGBA: () => number;
                method_6647: () => number[];
                method_6651: () => number;
                method_6648: () => number | undefined;
                method_6649: () => unknown;
                method_6650: () => unknown;
            }>(0);
            this.field_8765 = 1;
            this.field_8766 = [];
            this.field_8821 = 1;
            this.field_8822 = [];
            this.field_8823 = 1;
            this.field_8824 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_8329 = arg0.method_6295();
            this.blendMode = arg0.getBlendMode();
            this.field_8809 = arg0.getRepeatS();
            this.field_8810 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_8753 = arg2.field_8753;
            this.field_8765 = arg2.field_8765;
            this.field_8766 = arg2.field_8766;
            this.field_8821 = arg2.field_8821;
            this.field_8822 = arg2.field_8822;
            this.field_8823 = arg2.field_8823;
            this.field_8824 = arg2.field_8824;
            this.alphaMode = arg2.alphaMode;
            this.field_8329 = arg2.field_8329;
            this.blendMode = arg2.blendMode;
            this.field_8809 = arg2.field_8809;
            this.field_8810 = arg2.field_8810;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_8770 = arg2.field_8770;
            this.indexBufferData = arg2.indexBufferData;
            this.field_8771 = arg2.field_8771;
            this.field_8772 = arg2.field_8772;
        } else if (arg4 !== undefined) {
            this.field_8753 = arg4.g2();
            this.field_8765 = arg4.g2();
            this.field_8766 = [];
            for (let var1 = 0; var1 < this.field_8765 - 1; var1++) {
                this.field_8766[arg4.g2()] = arg4.g2();
            }
            this.field_8821 = arg4.g2();
            this.field_8822 = [];
            for (let var2 = 0; var2 < this.field_8821 - 1; var2++) {
                this.field_8822[arg4.g2()] = arg4.g2();
            }
            this.field_8823 = arg4.g2();
            this.field_8824 = [];
            for (let var3 = 0; var3 < this.field_8823 - 1; var3++) {
                this.field_8824[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_8329 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_8809 = arg4.g1();
            this.field_8810 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.field_8772 = new Array<{ field_8678: number; field_8773: number; field_8774: number }>(var4);
                for (let var5 = 0; var5 < this.field_8772.length; var5++) {
                    this.field_8772[var5] = {
                        field_8678: arg4.g4(),
                        field_8773: arg4.g4(),
                        field_8774: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_8753 = 0;
            this.field_8827 = new Array<{
                method_6646: () => { getMaterialID: () => number; method_6637: () => number; method_6638: () => number };
                getRGBA: () => number;
                method_6647: () => number[];
                method_6651: () => number;
                method_6648: () => number | undefined;
                method_6649: () => unknown;
                method_6650: () => unknown;
            }>(0);
            this.field_8765 = 1;
            this.field_8766 = [];
            this.field_8821 = 1;
            this.field_8822 = [];
            this.field_8823 = 1;
            this.field_8824 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_8329 = arg1.method_6295();
            this.blendMode = arg1.getBlendMode();
            this.field_8809 = arg1.method_6713();
            this.field_8810 = arg1.method_6714();
            this.field_8808 = new Array(0);
            this.method_6678(arg1, arg3);
        } else {
            throw new Error('2570 ');
        }
    }

    // 789 obf: f.ewi._gmv
    method_6641(): number {
        return this.field_8753;
    }

    // 789 obf: f.ewi._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 789 obf: f.ewi._dvu
    method_6295(): number {
        return this.field_8329;
    }

    // 789 obf: f.ewi._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 789 obf: f.ewi._hvu
    method_6713(): number {
        return this.field_8809;
    }

    // 789 obf: f.ewi._hvw
    method_6714(): number {
        return this.field_8810;
    }

    // 789 obf: f.ewi._hvy
    method_6676(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 789 obf: f.ewi._hwa
    method_6677(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 789 obf: f.ewi._hwb
    method_6678(arg0: BillboardBatch, arg1?: number): void {
        this.field_8753 += arg0.method_6641();
        if (this.field_8808 === undefined) {
            this.field_8808 = new Array(0);
        }
        this.field_8808.push({
            field_8825: arg0,
            field_8678: arg1
        });
    }

    // 789 obf: f.ewi._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_8753: number;
        field_8765: number;
        field_8766: number[];
        field_8821: number;
        field_8822: number[];
        field_8823: number;
        field_8824: number[];
        alphaMode: number;
        field_8329: number;
        blendMode: number;
        field_8809: number;
        field_8810: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_8770: number;
        indexBufferData: ArrayBuffer | undefined;
        field_8771: number;
        field_8772: { field_8678: number; field_8773: number; field_8774: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_8753: this.field_8753,
            field_8765: this.field_8765,
            field_8766: this.field_8766,
            field_8821: this.field_8821,
            field_8822: this.field_8822,
            field_8823: this.field_8823,
            field_8824: this.field_8824,
            alphaMode: this.alphaMode,
            field_8329: this.field_8329,
            blendMode: this.blendMode,
            field_8809: this.field_8809,
            field_8810: this.field_8810,
            arrayBufferData: var1,
            field_8770: this.field_8770,
            indexBufferData: var2,
            field_8771: this.field_8771,
            field_8772: this.field_8772
        };
    }

    // 789 obf: f.ewi._dsf
    serializeToPacket(arg0: {
        // 789 obf: f._lhi
        p2: (arg0: number) => void;

        // 789 obf: f._lhh
        p1: (arg0: number) => void;

        // 789 obf: f._loz
        p4: (arg0: number) => void;

        // 789 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_8753);
        arg0.p2(this.field_8765);
        for (let var1 = 0; var1 < this.field_8766.length; var1++) {
            if (this.field_8766[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8766[var1]);
            }
        }
        arg0.p2(this.field_8821);
        for (let var2 = 0; var2 < this.field_8822.length; var2++) {
            if (this.field_8822[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_8822[var2]);
            }
        }
        arg0.p2(this.field_8823);
        for (let var3 = 0; var3 < this.field_8824.length; var3++) {
            if (this.field_8824[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_8824[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8329);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_8809);
        arg0.p1(this.field_8810);
        if (this.field_8772 !== undefined) {
            arg0.p2(this.field_8772.length);
            for (let var4 = 0; var4 < this.field_8772.length; var4++) {
                arg0.p4(this.field_8772[var4].field_8678);
                arg0.p4(this.field_8772[var4].field_8773);
                arg0.p4(this.field_8772[var4].field_8774);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 789 obf: f.ewi._hwe
    method_6679(): boolean {
        if (this.field_8765 > 1 || this.field_8821 > 1 || this.field_8823 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: f.ewi._hwg
    method_6680(): number {
        return this.field_8770 + this.field_8771;
    }

    // 789 obf: f.ewi._hwi
    method_6681(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_8809 !== arg0.method_6713()) {
            return false;
        }
        if (this.field_8810 !== arg0.method_6714()) {
            return false;
        }
        if ((this.field_8753 + arg0.method_6641()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8329 !== arg0.method_6295()) {
            return false;
        }
        return true;
    }

    // 789 obf: f.ewi._hwj
    method_6682(): void {
        this.field_8808!.sort(method_7049);
        this.field_8827 = new Array<{
            method_6646: () => { getMaterialID: () => number; method_6637: () => number; method_6638: () => number };
            getRGBA: () => number;
            method_6647: () => number[];
            method_6651: () => number;
            method_6648: () => number | undefined;
            method_6649: () => unknown;
            method_6650: () => unknown;
        }>(this.field_8753);
        this.arrayBufferData = new ArrayBuffer(this.field_8753 * 4 * field_9421);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_8753 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_8808!.length; var7++) {
            const var8 = this.field_8808![var7].field_8825;
            const var9 = this.field_8808![var7].field_8678;
            const buffer = var8.method_6677();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9421;
            if (var9 !== undefined && (var7 === 0 || this.field_8808![var7 - 1].field_8678 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_8808!.length - 1 || this.field_8808![var7 + 1].field_8678 !== var9)) {
                if (this.field_8772 === undefined) {
                    this.field_8772 = new Array<{ field_8678: number; field_8773: number; field_8774: number }>(0);
                }
                this.field_8772.push({
                    field_8678: var9,
                    field_8773: var5,
                    field_8774: var4
                });
            }
            const buffer2 = var8.method_6676();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_8765 = 1;
        this.field_8766 = [];
        this.field_8821 = 1;
        this.field_8822 = [];
        this.field_8823 = 1;
        this.field_8824 = [];
        this.field_8808 = undefined;
    }

    // 789 obf: f.ewi._hwl
    method_6715(
        arg0: {
            // 789 obf: f._bhw
            method_6646: () => { getMaterialID: () => number; method_6637: () => number; method_6638: () => number };

            // 789 obf: f._wq
            getRGBA: () => number;

            // 789 obf: f._bhy
            method_6647: () => number[];

            // 789 obf: f._bid
            method_6651: () => number;

            // 789 obf: f._bhz
            method_6648: () => number | undefined;

            // 789 obf: f._bib
            method_6649: () => unknown;

            // 789 obf: f._bic
            method_6650: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_8329 !== arg1.method_6295()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_8766[arg2] === undefined && this.field_8765 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8822[arg3] === undefined && this.field_8821 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_8824[arg4] === undefined && this.field_8823 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_8827!.push(arg0);
        this.field_8753++;
        if (arg2 !== undefined) {
            if (this.field_8766[arg2] === undefined) {
                this.field_8766[arg2] = this.field_8765++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_8822[arg3] === undefined) {
                this.field_8822[arg3] = this.field_8821++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_8824[arg4] === undefined) {
                this.field_8824[arg4] = this.field_8823++;
            }
        }
        return true;
    }

    // 789 obf: f.ewi._hwm
    method_6686(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_8827!.length * 4 * field_9421);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_8827!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_8809 === TextureWrapMode.CLAMP || this.field_8809 === TextureWrapMode.field_8509 ? 1 : 0;
        const var7 = this.field_8809 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_8810 === TextureWrapMode.CLAMP || this.field_8810 === TextureWrapMode.field_8509 ? 1 : 0;
        const var9 = this.field_8810 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_8827!.length; var10++) {
            const var11 = this.field_8827![var10];
            const var12 = var11.method_6646();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_6302()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_6637();
            const var20 = var12.method_6638();
            const var21 = var11.method_6647();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_9421;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_6651();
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
                if (var11.method_6648() !== undefined) {
                    var3[var23++] = this.field_8766[var11.method_6648() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6649() !== undefined) {
                    var3[var23++] = this.field_8822[var11.method_6649() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6650() !== undefined) {
                    var3[var23++] = this.field_8824[var11.method_6650() as number] * 2;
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
            vec3.set(var21, field_9416);
            field_9416[0] -= var25;
            field_9416[1] -= var25;
            field_9416[2] -= var25;
            if (field_9416[0] < arg1[0]) {
                arg1[0] = field_9416[0];
            }
            if (field_9416[1] < arg1[1]) {
                arg1[1] = field_9416[1];
            }
            if (field_9416[2] < arg1[2]) {
                arg1[2] = field_9416[2];
            }
            var25 *= 2;
            field_9416[0] += var25;
            field_9416[1] += var25;
            field_9416[2] += var25;
            if (field_9416[0] > arg2[0]) {
                arg2[0] = field_9416[0];
            }
            if (field_9416[1] > arg2[1]) {
                arg2[1] = field_9416[1];
            }
            if (field_9416[2] > arg2[2]) {
                arg2[2] = field_9416[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_8827 = null;
    }

    // 789 obf: f.ewi._ccj
    uploadState(arg0: {
        // 789 obf: f.gl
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
        this.field_8770 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_8771 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 789 obf: f.ewi._kb
    destroy(arg0?: {
        // 789 obf: f._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 789 obf: f.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_8807) {
                    var1.deleteVertexArrayOES(this.field_8807[var2]);
                }
                this.field_8807 = {};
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

    // 789 obf: f.ewi.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_8753 * 4;
        const var2 = field_9421 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9416[0] = var3[var4 * var2 + 0];
            field_9416[1] = var3[var4 * var2 + 1];
            field_9416[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_9416);
            var3[var4 * var2 + 0] = field_9416[0];
            var3[var4 * var2 + 1] = field_9416[1];
            var3[var4 * var2 + 2] = field_9416[2];
        }
    }

    // 789 obf: f.ewi.translate
    translate(arg0: number[]): void {
        const var1 = this.field_8753 * 4;
        const var2 = field_9421 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 789 obf: f.ewi.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_8753 * 4;
        const var2 = field_9421 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9416[0] = var3[var4 * var2 + 0];
            field_9416[1] = var3[var4 * var2 + 1];
            field_9416[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_9416);
            var3[var4 * var2 + 0] = field_9416[0];
            var3[var4 * var2 + 1] = field_9416[1];
            var3[var4 * var2 + 2] = field_9416[2];
        }
    }

    // 789 obf: f.ewi._dsg
    zoneAngle(arg0: number): void {
        const var1 = this.field_8753 * 4;
        const var2 = field_9421 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9416[0] = var3[var4 * var2 + 0];
            field_9416[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_9416[2];
                var3[var4 * var2 + 2] = -field_9416[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_9416[0];
                var3[var4 * var2 + 2] = -field_9416[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_9416[2];
                var3[var4 * var2 + 2] = field_9416[0];
            }
        }
    }

    // 789 obf: f.ewi._hwp
    method_6688(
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
        const var1 = this.field_8753 * 4;
        const var2 = field_9421 / 4;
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

    // 789 obf: f.ewi._hwr
    method_6689(arg0: {
        // 789 obf: f._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 789 obf: f._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_8753 * 4;
        const var3 = field_9421 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_9421 + 40] === 1;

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

    // 789 obf: f.ewi._cdp
    gatherDrawCommands(
        arg0: {
            // 789 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: f.id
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
            // 789 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 789 obf: f.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_8511, method_7050);
        (var1 as { field_8825: BillboardBatch }).field_8825 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_6496();
        (var1 as { field_8472: unknown }).field_8472 = arg1;
        (var1 as { field_8474: unknown }).field_8474 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_8794: unknown }).field_8794 = var4;
        (var1 as { field_8498: unknown }).field_8498 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_8636: {
                    // 789 obf: f.id
                    id: number;
                };
            }
        ).field_8636 = arg5;
        (var1 as { field_8471: unknown }).field_8471 = arg6;
        (var1 as { field_8591: unknown }).field_8591 = arg7;
        (var1 as { field_8797: unknown }).field_8797 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_8799: unknown }).field_8799 = arg10;
        (var1 as { field_8801: unknown }).field_8801 = arg11;
        (var1 as { field_8802: unknown }).field_8802 = arg12;
        return var1;
    }

    // 789 obf: f.ewi._cdt
    method_6690(
        arg0: {
            // 789 obf: f.gl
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

            // 789 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 789 obf: f._szw
            polygonMode: unknown;

            // 789 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 789 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 789 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 789 obf: f._pes
            method_6669: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 789 obf: f._rh
            method_6670: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 789 obf: f._ri
            method_6671: (arg0: number[], arg1: Float32Array) => unknown;

            // 789 obf: f._kva
            method_6712: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 789 obf: f.ewi._cdt
    method_6690(
        arg0: {
            // 789 obf: f.gl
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

            // 789 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 789 obf: f._szw
            polygonMode: unknown;

            // 789 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 789 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 789 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 789 obf: f._pes
            method_6669: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 789 obf: f._rh
            method_6670: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 789 obf: f._ri
            method_6671: (arg0: number[], arg1: Float32Array) => unknown;

            // 789 obf: f._kva
            method_6712: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_6321(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_8807[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_8807[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8444.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8428.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8442.id));
                if (var3.isEnabled(EffectType.field_8452) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8430.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_9421, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_9421, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8428.id), 4, var1.UNSIGNED_BYTE, true, field_9421, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8442.id), 1, var1.UNSIGNED_BYTE, false, field_9421, 36);
            if (var3.isEnabled(EffectType.field_8452) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_8430.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9421,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8444.id), 4, var1.UNSIGNED_BYTE, false, field_9421, 44);
        }
        (arg4.method_6669 as ((arg0: typeof var2) => void) & typeof arg4.method_6669)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_8452)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_6670(this.field_8766, -1, field_9418));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_6671(this.field_8822, field_9419));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_6712(this.field_8824, field_9420));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_8397, arg7);
        } else {
            var2.setUniform(ShaderElement.field_8397, field_9417);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_6529(EffectId.field_8515, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_8329 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.field_8772 !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.field_8772.length; var9++) {
                const var10 = this.field_8772[var9];
                const var11 = arg9[var10.field_8678] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.field_8773 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_8773 - var7) / 3);
                    }
                    var7 = var10.field_8774;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.field_8772.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.field_8774 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_8774 - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_8753 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_8753 * 2);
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

// 789 obf: f.ewi.m
method_7049 = (arg0, arg1): number => {
    if (arg0.field_8678 === undefined) {
        return -1;
    }
    if (arg1.field_8678 === undefined) {
        return 1;
    }
    return arg0.field_8678 - arg1.field_8678;
};
// 789 obf: f.ewi.b
class BillboardBatchBInstanceImpl {
    // 789 obf: f.ewi.b._hwc
    field_8825:
        | {
              method_6690: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_6420: () => void;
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
    // 789 obf: f.ewi.b._cco
    pointLightEffect: { method_6498: (arg0: undefined) => void } | undefined;
    // 789 obf: f.ewi.b._hws
    field_8794: undefined;
    // 789 obf: f.ewi.b._bi
    field_8498:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_6420: () => void;
          }
        | undefined;
    // 789 obf: f.ewi.b._hwu
    viewTransforms: undefined;
    // 789 obf: f.ewi.b._ewv
    field_8636: undefined;
    // 789 obf: f.ewi.b._ccr
    field_8591: undefined;
    // 789 obf: f.ewi.b._cct
    field_8797: undefined;
    // 789 obf: f.ewi.b._cac
    textureAtlasesInfo: undefined;
    // 789 obf: f.ewi.b._ccw
    field_8799: undefined;
    // 789 obf: f.ewi.b._hoh
    field_8801: undefined;
    // 789 obf: f.ewi.b._hwv
    field_8802: undefined;
    // 789 obf: f.enc._ccl
    shaderTypeID: unknown;
    // 789 obf: f.enc._cdr
    drawEyeDepth!: number;
    // 789 obf: f.enc._ewx
    field_8471: unknown;
    // 789 obf: f.enc._fem
    field_8472!: boolean;
    // 789 obf: f.enc._fen
    field_8473!: number;
    // 789 obf: f.enc._fep
    field_8474!: boolean;

    // 789 obf: f.ewi.b.<init>
    constructor() {
        (BrowserRuntime.method_6262 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_8825 = undefined;
        this.pointLightEffect = undefined;
        this.field_8794 = undefined;
        this.field_8498 = undefined;
        this.viewTransforms = undefined;
        this.field_8636 = undefined;
        this.field_8591 = undefined;
        this.field_8797 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_8799 = undefined;
        this.field_8801 = undefined;
        this.field_8802 = undefined;
    }

    // 789 obf: f.ewi.b._cdf
    execute(): void {
        this.pointLightEffect!.method_6498(this.field_8794);
        const var1 = this.field_8498!.getBlendState();
        const var2 = this.field_8498!.getDepthMask();
        this.field_8498!.setBlendState(this.field_8472);
        this.field_8498!.setDepthMask(this.field_8474);
        this.field_8825!.method_6690(
            this.field_8498,
            this.viewTransforms,
            this.field_8636,
            this.field_8471,
            this.field_8591,
            this.field_8797,
            this.textureAtlasesInfo,
            this.field_8799,
            this.field_8801,
            this.field_8802
        );
        this.field_8498!.setDepthMask(var2 as boolean);
        this.field_8498!.setBlendState(var1 as boolean);
        this.field_8498!.method_6420();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8278', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: f.ewi.h
const method_7050 = () => {
    return new BillboardBatchBInstanceImpl();
};
