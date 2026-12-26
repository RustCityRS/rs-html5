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

// 831 obf: f.ewi.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 831 obf: f.ewi.m
let method_7180: (
    arg0: {
        // 831 obf: f._dsb
        field_8950: number | undefined;
    },
    arg1: {
        // 831 obf: f._dsb
        field_8950: number | undefined;
    }
) => number;

// 831 obf: f.ewi.g
let field_9687: number;

// 831 obf: f.ewi.i
const field_9688 = new Float32Array(3);
// 831 obf: f.ewi.l
const field_9689 = new Float32Array(4);
// 831 obf: f.ewi.e
const field_9690 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9687 = 0; field_9687 < 16; field_9687++) {
    field_9690[field_9687] = AnimationConstants.boneMatrixBuffer[field_9687];
}
// 831 obf: f.ewi.c
const field_9691 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9687 = 0; field_9687 < 4; field_9687++) {
    field_9691[field_9687] = AnimationConstants.field_8866[field_9687];
}
// 831 obf: f.ewi.k
const field_9692 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_8867);
for (field_9687 = 0; field_9687 < AnimationConstants.field_8867; field_9687++) {
    field_9692[field_9687] = AnimationConstants.field_8868[field_9687];
}
// 831 obf: f.ewi.a
let field_9693 = 0;
field_9693 += 16;
field_9693 += 4;
field_9693 += 16;
field_9693 += 4;
field_9693 += 1;
field_9693 += 3;
field_9693 += 4;
// 831 obf: f.ewi
export class BillboardBatch {
    // 831 obf: f.ewi._baf
    readonly field_9098: boolean;
    // 831 obf: f.ewi._gax
    field_9025!: number;
    // 831 obf: f.ewi._hve
    field_9099!:
        | {
              method_6777: () => { getMaterialID: () => number; method_6768: () => number; method_6769: () => number };
              getRGBA: () => number;
              method_6778: () => number[];
              method_6782: () => number;
              method_6779: () => number | undefined;
              method_6780: () => unknown;
              method_6781: () => unknown;
          }[]
        | null;
    // 831 obf: f.ewi._hvf
    field_9037!: number;
    // 831 obf: f.ewi._hvh
    field_9038!: number[];
    // 831 obf: f.ewi._hvi
    field_9093!: number;
    // 831 obf: f.ewi._hvj
    field_9094!: number[];
    // 831 obf: f.ewi._hvk
    field_9095!: number;
    // 831 obf: f.ewi._hvm
    field_9096!: number[];
    // 831 obf: f.ewi._dcd
    alphaMode!: number;
    // 831 obf: f.ewi._dtm
    field_8600!: number;
    // 831 obf: f.ewi._dbz
    blendMode!: number;
    // 831 obf: f.ewi._hvn
    field_9081!: number;
    // 831 obf: f.ewi._hvo
    field_9082!: number;
    // 831 obf: f.ewi._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 831 obf: f.ewi._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 831 obf: f.ewi._caf
    field_9042!: number;
    // 831 obf: f.ewi._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 831 obf: f.ewi._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 831 obf: f.ewi._hvr
    field_9043!: number;
    // 831 obf: f.ewi._hva
    field_9080: { field_9097: BillboardBatch; field_8950: number | undefined }[] | undefined;
    // 831 obf: f.ewi._hvb
    field_9044: { field_8950: number; field_9045: number; field_9046: number }[] | undefined;
    // 831 obf: f.ewi._cai
    field_9079!: Record<string, unknown>;

    // 831 obf: f.ewi.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 831 obf: f._gax
            field_9025: number;
            // 831 obf: f._hvf
            field_9037: number;
            // 831 obf: f._hvh
            field_9038: number[];
            // 831 obf: f._hvi
            field_9093: number;
            // 831 obf: f._hvj
            field_9094: number[];
            // 831 obf: f._hvk
            field_9095: number;
            // 831 obf: f._hvm
            field_9096: number[];
            // 831 obf: f._dcd
            alphaMode: number;
            // 831 obf: f._dtm
            field_8600: number;
            // 831 obf: f._dbz
            blendMode: number;
            // 831 obf: f._hvn
            field_9081: number;
            // 831 obf: f._hvo
            field_9082: number;
            // 831 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 831 obf: f._caf
            field_9042: number;
            // 831 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 831 obf: f._hvr
            field_9043: number;
            // 831 obf: f._hvb
            field_9044: { field_8950: number; field_9045: number; field_9046: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ) {
        this.field_9098 = false;

        this.field_9080 = undefined;
        this.field_9044 = undefined;
        this.field_9079 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 831 obf: f.ewi._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 831 obf: f._gax
            field_9025: number;
            // 831 obf: f._hvf
            field_9037: number;
            // 831 obf: f._hvh
            field_9038: number[];
            // 831 obf: f._hvi
            field_9093: number;
            // 831 obf: f._hvj
            field_9094: number[];
            // 831 obf: f._hvk
            field_9095: number;
            // 831 obf: f._hvm
            field_9096: number[];
            // 831 obf: f._dcd
            alphaMode: number;
            // 831 obf: f._dtm
            field_8600: number;
            // 831 obf: f._dbz
            blendMode: number;
            // 831 obf: f._hvn
            field_9081: number;
            // 831 obf: f._hvo
            field_9082: number;
            // 831 obf: f._cad
            arrayBufferData: ArrayBuffer;
            // 831 obf: f._caf
            field_9042: number;
            // 831 obf: f._hvq
            indexBufferData: ArrayBuffer;
            // 831 obf: f._hvr
            field_9043: number;
            // 831 obf: f._hvb
            field_9044: { field_8950: number; field_9045: number; field_9046: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            this.field_9025 = 0;
            this.field_9099 = new Array<{
                method_6777: () => { getMaterialID: () => number; method_6768: () => number; method_6769: () => number };
                getRGBA: () => number;
                method_6778: () => number[];
                method_6782: () => number;
                method_6779: () => number | undefined;
                method_6780: () => unknown;
                method_6781: () => unknown;
            }>(0);
            this.field_9037 = 1;
            this.field_9038 = [];
            this.field_9093 = 1;
            this.field_9094 = [];
            this.field_9095 = 1;
            this.field_9096 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_8600 = arg0.method_6427();
            this.blendMode = arg0.getBlendMode();
            this.field_9081 = arg0.getRepeatS();
            this.field_9082 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_9025 = arg2.field_9025;
            this.field_9037 = arg2.field_9037;
            this.field_9038 = arg2.field_9038;
            this.field_9093 = arg2.field_9093;
            this.field_9094 = arg2.field_9094;
            this.field_9095 = arg2.field_9095;
            this.field_9096 = arg2.field_9096;
            this.alphaMode = arg2.alphaMode;
            this.field_8600 = arg2.field_8600;
            this.blendMode = arg2.blendMode;
            this.field_9081 = arg2.field_9081;
            this.field_9082 = arg2.field_9082;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_9042 = arg2.field_9042;
            this.indexBufferData = arg2.indexBufferData;
            this.field_9043 = arg2.field_9043;
            this.field_9044 = arg2.field_9044;
        } else if (arg4 !== undefined) {
            this.field_9025 = arg4.g2();
            this.field_9037 = arg4.g2();
            this.field_9038 = [];
            for (let var1 = 0; var1 < this.field_9037 - 1; var1++) {
                this.field_9038[arg4.g2()] = arg4.g2();
            }
            this.field_9093 = arg4.g2();
            this.field_9094 = [];
            for (let var2 = 0; var2 < this.field_9093 - 1; var2++) {
                this.field_9094[arg4.g2()] = arg4.g2();
            }
            this.field_9095 = arg4.g2();
            this.field_9096 = [];
            for (let var3 = 0; var3 < this.field_9095 - 1; var3++) {
                this.field_9096[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_8600 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_9081 = arg4.g1();
            this.field_9082 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.field_9044 = new Array<{ field_8950: number; field_9045: number; field_9046: number }>(var4);
                for (let var5 = 0; var5 < this.field_9044.length; var5++) {
                    this.field_9044[var5] = {
                        field_8950: arg4.g4(),
                        field_9045: arg4.g4(),
                        field_9046: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_9025 = 0;
            this.field_9099 = new Array<{
                method_6777: () => { getMaterialID: () => number; method_6768: () => number; method_6769: () => number };
                getRGBA: () => number;
                method_6778: () => number[];
                method_6782: () => number;
                method_6779: () => number | undefined;
                method_6780: () => unknown;
                method_6781: () => unknown;
            }>(0);
            this.field_9037 = 1;
            this.field_9038 = [];
            this.field_9093 = 1;
            this.field_9094 = [];
            this.field_9095 = 1;
            this.field_9096 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_8600 = arg1.method_6427();
            this.blendMode = arg1.getBlendMode();
            this.field_9081 = arg1.method_6844();
            this.field_9082 = arg1.method_6845();
            this.field_9080 = new Array(0);
            this.method_6809(arg1, arg3);
        } else {
            throw new Error('2570 ');
        }
    }

    // 831 obf: f.ewi._gmv
    method_6772(): number {
        return this.field_9025;
    }

    // 831 obf: f.ewi._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 831 obf: f.ewi._dvu
    method_6427(): number {
        return this.field_8600;
    }

    // 831 obf: f.ewi._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: f.ewi._hvu
    method_6844(): number {
        return this.field_9081;
    }

    // 831 obf: f.ewi._hvw
    method_6845(): number {
        return this.field_9082;
    }

    // 831 obf: f.ewi._hvy
    method_6807(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 831 obf: f.ewi._hwa
    method_6808(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 831 obf: f.ewi._hwb
    method_6809(arg0: BillboardBatch, arg1?: number): void {
        this.field_9025 += arg0.method_6772();
        if (this.field_9080 === undefined) {
            this.field_9080 = new Array(0);
        }
        this.field_9080.push({
            field_9097: arg0,
            field_8950: arg1
        });
    }

    // 831 obf: f.ewi._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_9025: number;
        field_9037: number;
        field_9038: number[];
        field_9093: number;
        field_9094: number[];
        field_9095: number;
        field_9096: number[];
        alphaMode: number;
        field_8600: number;
        blendMode: number;
        field_9081: number;
        field_9082: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_9042: number;
        indexBufferData: ArrayBuffer | undefined;
        field_9043: number;
        field_9044: { field_8950: number; field_9045: number; field_9046: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_9025: this.field_9025,
            field_9037: this.field_9037,
            field_9038: this.field_9038,
            field_9093: this.field_9093,
            field_9094: this.field_9094,
            field_9095: this.field_9095,
            field_9096: this.field_9096,
            alphaMode: this.alphaMode,
            field_8600: this.field_8600,
            blendMode: this.blendMode,
            field_9081: this.field_9081,
            field_9082: this.field_9082,
            arrayBufferData: var1,
            field_9042: this.field_9042,
            indexBufferData: var2,
            field_9043: this.field_9043,
            field_9044: this.field_9044
        };
    }

    // 831 obf: f.ewi._dsf
    serializeToPacket(arg0: {
        // 831 obf: f._lhi
        p2: (arg0: number) => void;

        // 831 obf: f._lhh
        p1: (arg0: number) => void;

        // 831 obf: f._loz
        p4: (arg0: number) => void;

        // 831 obf: f._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_9025);
        arg0.p2(this.field_9037);
        for (let var1 = 0; var1 < this.field_9038.length; var1++) {
            if (this.field_9038[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_9038[var1]);
            }
        }
        arg0.p2(this.field_9093);
        for (let var2 = 0; var2 < this.field_9094.length; var2++) {
            if (this.field_9094[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_9094[var2]);
            }
        }
        arg0.p2(this.field_9095);
        for (let var3 = 0; var3 < this.field_9096.length; var3++) {
            if (this.field_9096[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_9096[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8600);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_9081);
        arg0.p1(this.field_9082);
        if (this.field_9044 !== undefined) {
            arg0.p2(this.field_9044.length);
            for (let var4 = 0; var4 < this.field_9044.length; var4++) {
                arg0.p4(this.field_9044[var4].field_8950);
                arg0.p4(this.field_9044[var4].field_9045);
                arg0.p4(this.field_9044[var4].field_9046);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 831 obf: f.ewi._hwe
    method_6810(): boolean {
        if (this.field_9037 > 1 || this.field_9093 > 1 || this.field_9095 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: f.ewi._hwg
    method_6811(): number {
        return this.field_9042 + this.field_9043;
    }

    // 831 obf: f.ewi._hwi
    method_6812(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_9081 !== arg0.method_6844()) {
            return false;
        }
        if (this.field_9082 !== arg0.method_6845()) {
            return false;
        }
        if ((this.field_9025 + arg0.method_6772()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8600 !== arg0.method_6427()) {
            return false;
        }
        return true;
    }

    // 831 obf: f.ewi._hwj
    method_6813(): void {
        this.field_9080!.sort(method_7180);
        this.field_9099 = new Array<{
            method_6777: () => { getMaterialID: () => number; method_6768: () => number; method_6769: () => number };
            getRGBA: () => number;
            method_6778: () => number[];
            method_6782: () => number;
            method_6779: () => number | undefined;
            method_6780: () => unknown;
            method_6781: () => unknown;
        }>(this.field_9025);
        this.arrayBufferData = new ArrayBuffer(this.field_9025 * 4 * field_9693);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_9025 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_9080!.length; var7++) {
            const var8 = this.field_9080![var7].field_9097;
            const var9 = this.field_9080![var7].field_8950;
            const buffer = var8.method_6808();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9693;
            if (var9 !== undefined && (var7 === 0 || this.field_9080![var7 - 1].field_8950 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_9080!.length - 1 || this.field_9080![var7 + 1].field_8950 !== var9)) {
                if (this.field_9044 === undefined) {
                    this.field_9044 = new Array<{ field_8950: number; field_9045: number; field_9046: number }>(0);
                }
                this.field_9044.push({
                    field_8950: var9,
                    field_9045: var5,
                    field_9046: var4
                });
            }
            const buffer2 = var8.method_6807();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_9037 = 1;
        this.field_9038 = [];
        this.field_9093 = 1;
        this.field_9094 = [];
        this.field_9095 = 1;
        this.field_9096 = [];
        this.field_9080 = undefined;
    }

    // 831 obf: f.ewi._hwl
    method_6846(
        arg0: {
            // 831 obf: f._bhw
            method_6777: () => { getMaterialID: () => number; method_6768: () => number; method_6769: () => number };

            // 831 obf: f._wq
            getRGBA: () => number;

            // 831 obf: f._bhy
            method_6778: () => number[];

            // 831 obf: f._bid
            method_6782: () => number;

            // 831 obf: f._bhz
            method_6779: () => number | undefined;

            // 831 obf: f._bib
            method_6780: () => unknown;

            // 831 obf: f._bic
            method_6781: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_8600 !== arg1.method_6427()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_9038[arg2] === undefined && this.field_9037 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9094[arg3] === undefined && this.field_9093 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_9096[arg4] === undefined && this.field_9095 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_9099!.push(arg0);
        this.field_9025++;
        if (arg2 !== undefined) {
            if (this.field_9038[arg2] === undefined) {
                this.field_9038[arg2] = this.field_9037++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9094[arg3] === undefined) {
                this.field_9094[arg3] = this.field_9093++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_9096[arg4] === undefined) {
                this.field_9096[arg4] = this.field_9095++;
            }
        }
        return true;
    }

    // 831 obf: f.ewi._hwm
    method_6817(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_9099!.length * 4 * field_9693);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_9099!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_9081 === TextureWrapMode.CLAMP || this.field_9081 === TextureWrapMode.field_8779 ? 1 : 0;
        const var7 = this.field_9081 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_9082 === TextureWrapMode.CLAMP || this.field_9082 === TextureWrapMode.field_8779 ? 1 : 0;
        const var9 = this.field_9082 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_9099!.length; var10++) {
            const var11 = this.field_9099![var10];
            const var12 = var11.method_6777();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_6434()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_6768();
            const var20 = var12.method_6769();
            const var21 = var11.method_6778();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_9693;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_6782();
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
                if (var11.method_6779() !== undefined) {
                    var3[var23++] = this.field_9038[var11.method_6779() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6780() !== undefined) {
                    var3[var23++] = this.field_9094[var11.method_6780() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6781() !== undefined) {
                    var3[var23++] = this.field_9096[var11.method_6781() as number] * 2;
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
            vec3.set(var21, field_9688);
            field_9688[0] -= var25;
            field_9688[1] -= var25;
            field_9688[2] -= var25;
            if (field_9688[0] < arg1[0]) {
                arg1[0] = field_9688[0];
            }
            if (field_9688[1] < arg1[1]) {
                arg1[1] = field_9688[1];
            }
            if (field_9688[2] < arg1[2]) {
                arg1[2] = field_9688[2];
            }
            var25 *= 2;
            field_9688[0] += var25;
            field_9688[1] += var25;
            field_9688[2] += var25;
            if (field_9688[0] > arg2[0]) {
                arg2[0] = field_9688[0];
            }
            if (field_9688[1] > arg2[1]) {
                arg2[1] = field_9688[1];
            }
            if (field_9688[2] > arg2[2]) {
                arg2[2] = field_9688[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_9099 = null;
    }

    // 831 obf: f.ewi._ccj
    uploadState(arg0: {
        // 831 obf: f.gl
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
        this.field_9042 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_9043 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 831 obf: f.ewi._kb
    destroy(arg0?: {
        // 831 obf: f._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 831 obf: f.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_9079) {
                    var1.deleteVertexArrayOES(this.field_9079[var2]);
                }
                this.field_9079 = {};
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

    // 831 obf: f.ewi.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_9025 * 4;
        const var2 = field_9693 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9688[0] = var3[var4 * var2 + 0];
            field_9688[1] = var3[var4 * var2 + 1];
            field_9688[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_9688);
            var3[var4 * var2 + 0] = field_9688[0];
            var3[var4 * var2 + 1] = field_9688[1];
            var3[var4 * var2 + 2] = field_9688[2];
        }
    }

    // 831 obf: f.ewi.translate
    translate(arg0: number[]): void {
        const var1 = this.field_9025 * 4;
        const var2 = field_9693 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 831 obf: f.ewi.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_9025 * 4;
        const var2 = field_9693 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9688[0] = var3[var4 * var2 + 0];
            field_9688[1] = var3[var4 * var2 + 1];
            field_9688[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_9688);
            var3[var4 * var2 + 0] = field_9688[0];
            var3[var4 * var2 + 1] = field_9688[1];
            var3[var4 * var2 + 2] = field_9688[2];
        }
    }

    // 831 obf: f.ewi._dsg
    zoneAngle(arg0: number): void {
        const var1 = this.field_9025 * 4;
        const var2 = field_9693 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9688[0] = var3[var4 * var2 + 0];
            field_9688[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_9688[2];
                var3[var4 * var2 + 2] = -field_9688[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_9688[0];
                var3[var4 * var2 + 2] = -field_9688[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_9688[2];
                var3[var4 * var2 + 2] = field_9688[0];
            }
        }
    }

    // 831 obf: f.ewi._hwp
    method_6819(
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
        const var1 = this.field_9025 * 4;
        const var2 = field_9693 / 4;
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

    // 831 obf: f.ewi._hwr
    method_6820(arg0: {
        // 831 obf: f._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 831 obf: f._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_9025 * 4;
        const var3 = field_9693 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_9693 + 40] === 1;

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

    // 831 obf: f.ewi._cdp
    gatherDrawCommands(
        arg0: {
            // 831 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: f.id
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
            // 831 obf: f._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 831 obf: f.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_8781, method_7181);
        (var1 as { field_9097: BillboardBatch }).field_9097 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_6628();
        (var1 as { field_8744: unknown }).field_8744 = arg1;
        (var1 as { field_8746: unknown }).field_8746 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_9066: unknown }).field_9066 = var4;
        (var1 as { field_8768: unknown }).field_8768 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_8906: {
                    // 831 obf: f.id
                    id: number;
                };
            }
        ).field_8906 = arg5;
        (var1 as { field_8743: unknown }).field_8743 = arg6;
        (var1 as { field_8861: unknown }).field_8861 = arg7;
        (var1 as { field_9069: unknown }).field_9069 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_9071: unknown }).field_9071 = arg10;
        (var1 as { field_9073: unknown }).field_9073 = arg11;
        (var1 as { field_9074: unknown }).field_9074 = arg12;
        return var1;
    }

    // 831 obf: f.ewi._cdt
    method_6821(
        arg0: {
            // 831 obf: f.gl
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

            // 831 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 831 obf: f._szw
            polygonMode: unknown;

            // 831 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 831 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 831 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 831 obf: f._pes
            method_6800: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 831 obf: f._rh
            method_6801: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 831 obf: f._ri
            method_6802: (arg0: number[], arg1: Float32Array) => unknown;

            // 831 obf: f._kva
            method_6843: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 831 obf: f.ewi._cdt
    method_6821(
        arg0: {
            // 831 obf: f.gl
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

            // 831 obf: f._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 831 obf: f._szw
            polygonMode: unknown;

            // 831 obf: f._dln
            incrementActiveBatchesCount: () => void;

            // 831 obf: f._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 831 obf: f.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 831 obf: f._pes
            method_6800: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 831 obf: f._rh
            method_6801: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 831 obf: f._ri
            method_6802: (arg0: number[], arg1: Float32Array) => unknown;

            // 831 obf: f._kva
            method_6843: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_6453(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_9079[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_9079[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8716.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8700.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8714.id));
                if (var3.isEnabled(EffectType.field_8724) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8702.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_9693, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_9693, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8700.id), 4, var1.UNSIGNED_BYTE, true, field_9693, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8714.id), 1, var1.UNSIGNED_BYTE, false, field_9693, 36);
            if (var3.isEnabled(EffectType.field_8724) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_8702.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9693,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8716.id), 4, var1.UNSIGNED_BYTE, false, field_9693, 44);
        }
        (arg4.method_6800 as ((arg0: typeof var2) => void) & typeof arg4.method_6800)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_8724)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_6801(this.field_9038, -1, field_9690));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_6802(this.field_9094, field_9691));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_6843(this.field_9096, field_9692));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_8669, arg7);
        } else {
            var2.setUniform(ShaderElement.field_8669, field_9689);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_6661(EffectId.field_8785, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_8600 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.field_9044 !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.field_9044.length; var9++) {
                const var10 = this.field_9044[var9];
                const var11 = arg9[var10.field_8950] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.field_9045 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_9045 - var7) / 3);
                    }
                    var7 = var10.field_9046;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.field_9044.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.field_9046 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_9046 - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_9025 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_9025 * 2);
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

// 831 obf: f.ewi.m
method_7180 = (arg0, arg1): number => {
    if (arg0.field_8950 === undefined) {
        return -1;
    }
    if (arg1.field_8950 === undefined) {
        return 1;
    }
    return arg0.field_8950 - arg1.field_8950;
};
// 831 obf: f.ewi.b
class BillboardBatchBInstanceImpl {
    // 831 obf: f.ewi.b._hwc
    field_9097:
        | {
              method_6821: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_6552: () => void;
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
    // 831 obf: f.ewi.b._cco
    pointLightEffect: { method_6630: (arg0: undefined) => void } | undefined;
    // 831 obf: f.ewi.b._hws
    field_9066: undefined;
    // 831 obf: f.ewi.b._bi
    field_8768:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_6552: () => void;
          }
        | undefined;
    // 831 obf: f.ewi.b._hwu
    viewTransforms: undefined;
    // 831 obf: f.ewi.b._ewv
    field_8906: undefined;
    // 831 obf: f.ewi.b._ccr
    field_8861: undefined;
    // 831 obf: f.ewi.b._cct
    field_9069: undefined;
    // 831 obf: f.ewi.b._cac
    textureAtlasesInfo: undefined;
    // 831 obf: f.ewi.b._ccw
    field_9071: undefined;
    // 831 obf: f.ewi.b._hoh
    field_9073: undefined;
    // 831 obf: f.ewi.b._hwv
    field_9074: undefined;
    // 831 obf: f.enc._ccl
    shaderTypeID: unknown;
    // 831 obf: f.enc._cdr
    drawEyeDepth!: number;
    // 831 obf: f.enc._ewx
    field_8743: unknown;
    // 831 obf: f.enc._fem
    field_8744!: boolean;
    // 831 obf: f.enc._fen
    field_8745!: number;
    // 831 obf: f.enc._fep
    field_8746!: boolean;

    // 831 obf: f.ewi.b.<init>
    constructor() {
        (BrowserRuntime.method_6394 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_9097 = undefined;
        this.pointLightEffect = undefined;
        this.field_9066 = undefined;
        this.field_8768 = undefined;
        this.viewTransforms = undefined;
        this.field_8906 = undefined;
        this.field_8861 = undefined;
        this.field_9069 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_9071 = undefined;
        this.field_9073 = undefined;
        this.field_9074 = undefined;
    }

    // 831 obf: f.ewi.b._cdf
    execute(): void {
        this.pointLightEffect!.method_6630(this.field_9066);
        const var1 = this.field_8768!.getBlendState();
        const var2 = this.field_8768!.getDepthMask();
        this.field_8768!.setBlendState(this.field_8744);
        this.field_8768!.setDepthMask(this.field_8746);
        this.field_9097!.method_6821(
            this.field_8768,
            this.viewTransforms,
            this.field_8906,
            this.field_8743,
            this.field_8861,
            this.field_9069,
            this.textureAtlasesInfo,
            this.field_9071,
            this.field_9073,
            this.field_9074
        );
        this.field_8768!.setDepthMask(var2 as boolean);
        this.field_8768!.setBlendState(var1 as boolean);
        this.field_8768!.method_6552();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8549', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: f.ewi.h
const method_7181 = () => {
    return new BillboardBatchBInstanceImpl();
};
