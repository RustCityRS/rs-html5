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

// 855 obf: h.ewi.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 855 obf: h.ewi.m
let method_7191: (
    arg0: {
        // 855 obf: h._dsb
        field_8880: number | undefined;
    },
    arg1: {
        // 855 obf: h._dsb
        field_8880: number | undefined;
    }
) => number;

// 855 obf: h.ewi.g
let field_9617: number;

// 855 obf: h.ewi.i
const field_9618 = new Float32Array(3);
// 855 obf: h.ewi.l
const field_9619 = new Float32Array(4);
// 855 obf: h.ewi.e
const field_9620 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9617 = 0; field_9617 < 16; field_9617++) {
    field_9620[field_9617] = AnimationConstants.boneMatrixBuffer[field_9617];
}
// 855 obf: h.ewi.c
const field_9621 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9617 = 0; field_9617 < 4; field_9617++) {
    field_9621[field_9617] = AnimationConstants.field_8796[field_9617];
}
// 855 obf: h.ewi.k
const field_9622 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_8797);
for (field_9617 = 0; field_9617 < AnimationConstants.field_8797; field_9617++) {
    field_9622[field_9617] = AnimationConstants.field_8798[field_9617];
}
// 855 obf: h.ewi.a
let field_9623 = 0;
field_9623 += 16;
field_9623 += 4;
field_9623 += 16;
field_9623 += 4;
field_9623 += 1;
field_9623 += 3;
field_9623 += 4;
// 855 obf: h.ewi
export class BillboardBatch {
    // 855 obf: h.ewi._baf
    readonly field_9028: boolean;
    // 855 obf: h.ewi._fyk
    field_8955!: number;
    // 855 obf: h.ewi._hve
    field_9029!:
        | {
              method_6790: () => { getMaterialID: () => number; method_6781: () => number; method_6782: () => number };
              getRGBA: () => number;
              method_6791: () => number[];
              method_6795: () => number;
              method_6792: () => number | undefined;
              method_6793: () => unknown;
              method_6794: () => unknown;
          }[]
        | null;
    // 855 obf: h.ewi._hvf
    field_8967!: number;
    // 855 obf: h.ewi._hvh
    field_8968!: number[];
    // 855 obf: h.ewi._hvi
    field_9023!: number;
    // 855 obf: h.ewi._hvj
    field_9024!: number[];
    // 855 obf: h.ewi._hvk
    field_9025!: number;
    // 855 obf: h.ewi._hvm
    field_9026!: number[];
    // 855 obf: h.ewi._dcd
    alphaMode!: number;
    // 855 obf: h.ewi._dtm
    field_8528!: number;
    // 855 obf: h.ewi._dbc
    blendMode!: number;
    // 855 obf: h.ewi._hvn
    field_9011!: number;
    // 855 obf: h.ewi._hvo
    field_9012!: number;
    // 855 obf: h.ewi._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 855 obf: h.ewi._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 855 obf: h.ewi._caf
    field_8972!: number;
    // 855 obf: h.ewi._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 855 obf: h.ewi._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 855 obf: h.ewi._hvr
    field_8973!: number;
    // 855 obf: h.ewi._hva
    field_9010: { field_9027: BillboardBatch; field_8880: number | undefined }[] | undefined;
    // 855 obf: h.ewi._hvb
    field_8974: { field_8880: number; field_8975: number; field_8976: number }[] | undefined;
    // 855 obf: h.ewi._cai
    field_9009!: Record<string, unknown>;

    // 855 obf: h.ewi.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 855 obf: h._fyk
            field_8955: number;
            // 855 obf: h._hvf
            field_8967: number;
            // 855 obf: h._hvh
            field_8968: number[];
            // 855 obf: h._hvi
            field_9023: number;
            // 855 obf: h._hvj
            field_9024: number[];
            // 855 obf: h._hvk
            field_9025: number;
            // 855 obf: h._hvm
            field_9026: number[];
            // 855 obf: h._dcd
            alphaMode: number;
            // 855 obf: h._dtm
            field_8528: number;
            // 855 obf: h._dbc
            blendMode: number;
            // 855 obf: h._hvn
            field_9011: number;
            // 855 obf: h._hvo
            field_9012: number;
            // 855 obf: h._cad
            arrayBufferData: ArrayBuffer;
            // 855 obf: h._caf
            field_8972: number;
            // 855 obf: h._hvq
            indexBufferData: ArrayBuffer;
            // 855 obf: h._hvr
            field_8973: number;
            // 855 obf: h._hvb
            field_8974: { field_8880: number; field_8975: number; field_8976: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ) {
        this.field_9028 = false;

        this.field_9010 = undefined;
        this.field_8974 = undefined;
        this.field_9009 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 855 obf: h.ewi._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 855 obf: h._fyk
            field_8955: number;
            // 855 obf: h._hvf
            field_8967: number;
            // 855 obf: h._hvh
            field_8968: number[];
            // 855 obf: h._hvi
            field_9023: number;
            // 855 obf: h._hvj
            field_9024: number[];
            // 855 obf: h._hvk
            field_9025: number;
            // 855 obf: h._hvm
            field_9026: number[];
            // 855 obf: h._dcd
            alphaMode: number;
            // 855 obf: h._dtm
            field_8528: number;
            // 855 obf: h._dbc
            blendMode: number;
            // 855 obf: h._hvn
            field_9011: number;
            // 855 obf: h._hvo
            field_9012: number;
            // 855 obf: h._cad
            arrayBufferData: ArrayBuffer;
            // 855 obf: h._caf
            field_8972: number;
            // 855 obf: h._hvq
            indexBufferData: ArrayBuffer;
            // 855 obf: h._hvr
            field_8973: number;
            // 855 obf: h._hvb
            field_8974: { field_8880: number; field_8975: number; field_8976: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            this.field_8955 = 0;
            this.field_9029 = new Array<{
                method_6790: () => { getMaterialID: () => number; method_6781: () => number; method_6782: () => number };
                getRGBA: () => number;
                method_6791: () => number[];
                method_6795: () => number;
                method_6792: () => number | undefined;
                method_6793: () => unknown;
                method_6794: () => unknown;
            }>(0);
            this.field_8967 = 1;
            this.field_8968 = [];
            this.field_9023 = 1;
            this.field_9024 = [];
            this.field_9025 = 1;
            this.field_9026 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_8528 = arg0.method_6439();
            this.blendMode = arg0.getBlendMode();
            this.field_9011 = arg0.getRepeatS();
            this.field_9012 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_8955 = arg2.field_8955;
            this.field_8967 = arg2.field_8967;
            this.field_8968 = arg2.field_8968;
            this.field_9023 = arg2.field_9023;
            this.field_9024 = arg2.field_9024;
            this.field_9025 = arg2.field_9025;
            this.field_9026 = arg2.field_9026;
            this.alphaMode = arg2.alphaMode;
            this.field_8528 = arg2.field_8528;
            this.blendMode = arg2.blendMode;
            this.field_9011 = arg2.field_9011;
            this.field_9012 = arg2.field_9012;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_8972 = arg2.field_8972;
            this.indexBufferData = arg2.indexBufferData;
            this.field_8973 = arg2.field_8973;
            this.field_8974 = arg2.field_8974;
        } else if (arg4 !== undefined) {
            this.field_8955 = arg4.g2();
            this.field_8967 = arg4.g2();
            this.field_8968 = [];
            for (let var1 = 0; var1 < this.field_8967 - 1; var1++) {
                this.field_8968[arg4.g2()] = arg4.g2();
            }
            this.field_9023 = arg4.g2();
            this.field_9024 = [];
            for (let var2 = 0; var2 < this.field_9023 - 1; var2++) {
                this.field_9024[arg4.g2()] = arg4.g2();
            }
            this.field_9025 = arg4.g2();
            this.field_9026 = [];
            for (let var3 = 0; var3 < this.field_9025 - 1; var3++) {
                this.field_9026[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_8528 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_9011 = arg4.g1();
            this.field_9012 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.field_8974 = new Array<{ field_8880: number; field_8975: number; field_8976: number }>(var4);
                for (let var5 = 0; var5 < this.field_8974.length; var5++) {
                    this.field_8974[var5] = {
                        field_8880: arg4.g4(),
                        field_8975: arg4.g4(),
                        field_8976: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_8955 = 0;
            this.field_9029 = new Array<{
                method_6790: () => { getMaterialID: () => number; method_6781: () => number; method_6782: () => number };
                getRGBA: () => number;
                method_6791: () => number[];
                method_6795: () => number;
                method_6792: () => number | undefined;
                method_6793: () => unknown;
                method_6794: () => unknown;
            }>(0);
            this.field_8967 = 1;
            this.field_8968 = [];
            this.field_9023 = 1;
            this.field_9024 = [];
            this.field_9025 = 1;
            this.field_9026 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_8528 = arg1.method_6439();
            this.blendMode = arg1.getBlendMode();
            this.field_9011 = arg1.method_6857();
            this.field_9012 = arg1.method_6858();
            this.field_9010 = new Array(0);
            this.method_6822(arg1, arg3);
        } else {
            throw new Error('2570 ');
        }
    }

    // 855 obf: h.ewi._gmv
    method_6785(): number {
        return this.field_8955;
    }

    // 855 obf: h.ewi._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 855 obf: h.ewi._dvu
    method_6439(): number {
        return this.field_8528;
    }

    // 855 obf: h.ewi._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: h.ewi._hvu
    method_6857(): number {
        return this.field_9011;
    }

    // 855 obf: h.ewi._hvw
    method_6858(): number {
        return this.field_9012;
    }

    // 855 obf: h.ewi._hvy
    method_6820(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 855 obf: h.ewi._hwa
    method_6821(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 855 obf: h.ewi._hwb
    method_6822(arg0: BillboardBatch, arg1?: number): void {
        this.field_8955 += arg0.method_6785();
        if (this.field_9010 === undefined) {
            this.field_9010 = new Array(0);
        }
        this.field_9010.push({
            field_9027: arg0,
            field_8880: arg1
        });
    }

    // 855 obf: h.ewi._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_8955: number;
        field_8967: number;
        field_8968: number[];
        field_9023: number;
        field_9024: number[];
        field_9025: number;
        field_9026: number[];
        alphaMode: number;
        field_8528: number;
        blendMode: number;
        field_9011: number;
        field_9012: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_8972: number;
        indexBufferData: ArrayBuffer | undefined;
        field_8973: number;
        field_8974: { field_8880: number; field_8975: number; field_8976: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_8955: this.field_8955,
            field_8967: this.field_8967,
            field_8968: this.field_8968,
            field_9023: this.field_9023,
            field_9024: this.field_9024,
            field_9025: this.field_9025,
            field_9026: this.field_9026,
            alphaMode: this.alphaMode,
            field_8528: this.field_8528,
            blendMode: this.blendMode,
            field_9011: this.field_9011,
            field_9012: this.field_9012,
            arrayBufferData: var1,
            field_8972: this.field_8972,
            indexBufferData: var2,
            field_8973: this.field_8973,
            field_8974: this.field_8974
        };
    }

    // 855 obf: h.ewi._dsf
    serializeToPacket(arg0: {
        // 855 obf: h._lhi
        p2: (arg0: number) => void;

        // 855 obf: h._lhh
        p1: (arg0: number) => void;

        // 855 obf: h._loz
        p4: (arg0: number) => void;

        // 855 obf: h._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_8955);
        arg0.p2(this.field_8967);
        for (let var1 = 0; var1 < this.field_8968.length; var1++) {
            if (this.field_8968[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8968[var1]);
            }
        }
        arg0.p2(this.field_9023);
        for (let var2 = 0; var2 < this.field_9024.length; var2++) {
            if (this.field_9024[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_9024[var2]);
            }
        }
        arg0.p2(this.field_9025);
        for (let var3 = 0; var3 < this.field_9026.length; var3++) {
            if (this.field_9026[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_9026[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8528);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_9011);
        arg0.p1(this.field_9012);
        if (this.field_8974 !== undefined) {
            arg0.p2(this.field_8974.length);
            for (let var4 = 0; var4 < this.field_8974.length; var4++) {
                arg0.p4(this.field_8974[var4].field_8880);
                arg0.p4(this.field_8974[var4].field_8975);
                arg0.p4(this.field_8974[var4].field_8976);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 855 obf: h.ewi._hwe
    method_6823(): boolean {
        if (this.field_8967 > 1 || this.field_9023 > 1 || this.field_9025 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: h.ewi._hwg
    method_6824(): number {
        return this.field_8972 + this.field_8973;
    }

    // 855 obf: h.ewi._hwi
    method_6825(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_9011 !== arg0.method_6857()) {
            return false;
        }
        if (this.field_9012 !== arg0.method_6858()) {
            return false;
        }
        if ((this.field_8955 + arg0.method_6785()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8528 !== arg0.method_6439()) {
            return false;
        }
        return true;
    }

    // 855 obf: h.ewi._hwj
    method_6826(): void {
        this.field_9010!.sort(method_7191);
        this.field_9029 = new Array<{
            method_6790: () => { getMaterialID: () => number; method_6781: () => number; method_6782: () => number };
            getRGBA: () => number;
            method_6791: () => number[];
            method_6795: () => number;
            method_6792: () => number | undefined;
            method_6793: () => unknown;
            method_6794: () => unknown;
        }>(this.field_8955);
        this.arrayBufferData = new ArrayBuffer(this.field_8955 * 4 * field_9623);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_8955 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_9010!.length; var7++) {
            const var8 = this.field_9010![var7].field_9027;
            const var9 = this.field_9010![var7].field_8880;
            const buffer = var8.method_6821();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9623;
            if (var9 !== undefined && (var7 === 0 || this.field_9010![var7 - 1].field_8880 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_9010!.length - 1 || this.field_9010![var7 + 1].field_8880 !== var9)) {
                if (this.field_8974 === undefined) {
                    this.field_8974 = new Array<{ field_8880: number; field_8975: number; field_8976: number }>(0);
                }
                this.field_8974.push({
                    field_8880: var9,
                    field_8975: var5,
                    field_8976: var4
                });
            }
            const buffer2 = var8.method_6820();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_8967 = 1;
        this.field_8968 = [];
        this.field_9023 = 1;
        this.field_9024 = [];
        this.field_9025 = 1;
        this.field_9026 = [];
        this.field_9010 = undefined;
    }

    // 855 obf: h.ewi._hwl
    method_6859(
        arg0: {
            // 855 obf: h._bhw
            method_6790: () => { getMaterialID: () => number; method_6781: () => number; method_6782: () => number };

            // 855 obf: h._wq
            getRGBA: () => number;

            // 855 obf: h._bhy
            method_6791: () => number[];

            // 855 obf: h._bid
            method_6795: () => number;

            // 855 obf: h._bhz
            method_6792: () => number | undefined;

            // 855 obf: h._bib
            method_6793: () => unknown;

            // 855 obf: h._bic
            method_6794: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_8528 !== arg1.method_6439()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_8968[arg2] === undefined && this.field_8967 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9024[arg3] === undefined && this.field_9023 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_9026[arg4] === undefined && this.field_9025 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_9029!.push(arg0);
        this.field_8955++;
        if (arg2 !== undefined) {
            if (this.field_8968[arg2] === undefined) {
                this.field_8968[arg2] = this.field_8967++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9024[arg3] === undefined) {
                this.field_9024[arg3] = this.field_9023++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_9026[arg4] === undefined) {
                this.field_9026[arg4] = this.field_9025++;
            }
        }
        return true;
    }

    // 855 obf: h.ewi._hwm
    method_6830(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_9029!.length * 4 * field_9623);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_9029!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_9011 === TextureWrapMode.CLAMP || this.field_9011 === TextureWrapMode.field_8709 ? 1 : 0;
        const var7 = this.field_9011 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_9012 === TextureWrapMode.CLAMP || this.field_9012 === TextureWrapMode.field_8709 ? 1 : 0;
        const var9 = this.field_9012 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_9029!.length; var10++) {
            const var11 = this.field_9029![var10];
            const var12 = var11.method_6790();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_6446()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_6781();
            const var20 = var12.method_6782();
            const var21 = var11.method_6791();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_9623;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_6795();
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
                if (var11.method_6792() !== undefined) {
                    var3[var23++] = this.field_8968[var11.method_6792() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6793() !== undefined) {
                    var3[var23++] = this.field_9024[var11.method_6793() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6794() !== undefined) {
                    var3[var23++] = this.field_9026[var11.method_6794() as number] * 2;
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
            vec3.set(var21, field_9618);
            field_9618[0] -= var25;
            field_9618[1] -= var25;
            field_9618[2] -= var25;
            if (field_9618[0] < arg1[0]) {
                arg1[0] = field_9618[0];
            }
            if (field_9618[1] < arg1[1]) {
                arg1[1] = field_9618[1];
            }
            if (field_9618[2] < arg1[2]) {
                arg1[2] = field_9618[2];
            }
            var25 *= 2;
            field_9618[0] += var25;
            field_9618[1] += var25;
            field_9618[2] += var25;
            if (field_9618[0] > arg2[0]) {
                arg2[0] = field_9618[0];
            }
            if (field_9618[1] > arg2[1]) {
                arg2[1] = field_9618[1];
            }
            if (field_9618[2] > arg2[2]) {
                arg2[2] = field_9618[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_9029 = null;
    }

    // 855 obf: h.ewi._ccj
    uploadState(arg0: {
        // 855 obf: h.gl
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
        this.field_8972 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_8973 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 855 obf: h.ewi._kb
    destroy(arg0?: {
        // 855 obf: h._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 855 obf: h.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_9009) {
                    var1.deleteVertexArrayOES(this.field_9009[var2]);
                }
                this.field_9009 = {};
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

    // 855 obf: h.ewi.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_8955 * 4;
        const var2 = field_9623 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9618[0] = var3[var4 * var2 + 0];
            field_9618[1] = var3[var4 * var2 + 1];
            field_9618[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_9618);
            var3[var4 * var2 + 0] = field_9618[0];
            var3[var4 * var2 + 1] = field_9618[1];
            var3[var4 * var2 + 2] = field_9618[2];
        }
    }

    // 855 obf: h.ewi.translate
    translate(arg0: number[]): void {
        const var1 = this.field_8955 * 4;
        const var2 = field_9623 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 855 obf: h.ewi.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_8955 * 4;
        const var2 = field_9623 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9618[0] = var3[var4 * var2 + 0];
            field_9618[1] = var3[var4 * var2 + 1];
            field_9618[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_9618);
            var3[var4 * var2 + 0] = field_9618[0];
            var3[var4 * var2 + 1] = field_9618[1];
            var3[var4 * var2 + 2] = field_9618[2];
        }
    }

    // 855 obf: h.ewi._dsg
    zoneAngle(arg0: number): void {
        const var1 = this.field_8955 * 4;
        const var2 = field_9623 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9618[0] = var3[var4 * var2 + 0];
            field_9618[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_9618[2];
                var3[var4 * var2 + 2] = -field_9618[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_9618[0];
                var3[var4 * var2 + 2] = -field_9618[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_9618[2];
                var3[var4 * var2 + 2] = field_9618[0];
            }
        }
    }

    // 855 obf: h.ewi._hwp
    method_6832(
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
        const var1 = this.field_8955 * 4;
        const var2 = field_9623 / 4;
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

    // 855 obf: h.ewi._hwr
    method_6833(arg0: {
        // 855 obf: h._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 855 obf: h._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_8955 * 4;
        const var3 = field_9623 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_9623 + 40] === 1;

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

    // 855 obf: h.ewi._cdp
    gatherDrawCommands(
        arg0: {
            // 855 obf: h._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: h.id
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
            // 855 obf: h._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 855 obf: h.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_8711, method_7192);
        (var1 as { field_9027: BillboardBatch }).field_9027 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_6640();
        (var1 as { field_8672: unknown }).field_8672 = arg1;
        (var1 as { field_8674: unknown }).field_8674 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_8996: unknown }).field_8996 = var4;
        (var1 as { field_8698: unknown }).field_8698 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_8836: {
                    // 855 obf: h.id
                    id: number;
                };
            }
        ).field_8836 = arg5;
        (var1 as { field_8671: unknown }).field_8671 = arg6;
        (var1 as { field_8791: unknown }).field_8791 = arg7;
        (var1 as { field_8999: unknown }).field_8999 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_9001: unknown }).field_9001 = arg10;
        (var1 as { field_9003: unknown }).field_9003 = arg11;
        (var1 as { field_9004: unknown }).field_9004 = arg12;
        return var1;
    }

    // 855 obf: h.ewi._cdt
    method_6834(
        arg0: {
            // 855 obf: h.gl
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

            // 855 obf: h._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 855 obf: h._szw
            polygonMode: unknown;

            // 855 obf: h._dln
            incrementActiveBatchesCount: () => void;

            // 855 obf: h._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 855 obf: h.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 855 obf: h._pes
            method_6813: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 855 obf: h._rh
            method_6814: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 855 obf: h._ri
            method_6815: (arg0: number[], arg1: Float32Array) => unknown;

            // 855 obf: h._kva
            method_6856: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 855 obf: h.ewi._cdt
    method_6834(
        arg0: {
            // 855 obf: h.gl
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

            // 855 obf: h._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 855 obf: h._szw
            polygonMode: unknown;

            // 855 obf: h._dln
            incrementActiveBatchesCount: () => void;

            // 855 obf: h._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 855 obf: h.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 855 obf: h._pes
            method_6813: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 855 obf: h._rh
            method_6814: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 855 obf: h._ri
            method_6815: (arg0: number[], arg1: Float32Array) => unknown;

            // 855 obf: h._kva
            method_6856: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_6465(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_9009[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_9009[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8644.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8628.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8642.id));
                if (var3.isEnabled(EffectType.field_8652) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8630.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_9623, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_9623, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8628.id), 4, var1.UNSIGNED_BYTE, true, field_9623, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8642.id), 1, var1.UNSIGNED_BYTE, false, field_9623, 36);
            if (var3.isEnabled(EffectType.field_8652) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_8630.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9623,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8644.id), 4, var1.UNSIGNED_BYTE, false, field_9623, 44);
        }
        (arg4.method_6813 as ((arg0: typeof var2) => void) & typeof arg4.method_6813)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_8652)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_6814(this.field_8968, -1, field_9620));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_6815(this.field_9024, field_9621));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_6856(this.field_9026, field_9622));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_8597, arg7);
        } else {
            var2.setUniform(ShaderElement.field_8597, field_9619);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_6673(EffectId.field_8715, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_8528 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.field_8974 !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.field_8974.length; var9++) {
                const var10 = this.field_8974[var9];
                const var11 = arg9[var10.field_8880] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.field_8975 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_8975 - var7) / 3);
                    }
                    var7 = var10.field_8976;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.field_8974.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.field_8976 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_8976 - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_8955 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_8955 * 2);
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

// 855 obf: h.ewi.m
method_7191 = (arg0, arg1): number => {
    if (arg0.field_8880 === undefined) {
        return -1;
    }
    if (arg1.field_8880 === undefined) {
        return 1;
    }
    return arg0.field_8880 - arg1.field_8880;
};
// 855 obf: h.ewi.b
class BillboardBatchBInstanceImpl {
    // 855 obf: h.ewi.b._hwc
    field_9027:
        | {
              method_6834: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_6564: () => void;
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
    // 855 obf: h.ewi.b._cco
    pointLightEffect: { method_6642: (arg0: undefined) => void } | undefined;
    // 855 obf: h.ewi.b._hws
    field_8996: undefined;
    // 855 obf: h.ewi.b._bi
    field_8698:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_6564: () => void;
          }
        | undefined;
    // 855 obf: h.ewi.b._hwu
    viewTransforms: undefined;
    // 855 obf: h.ewi.b._ewv
    field_8836: undefined;
    // 855 obf: h.ewi.b._ccr
    field_8791: undefined;
    // 855 obf: h.ewi.b._cct
    field_8999: undefined;
    // 855 obf: h.ewi.b._cac
    textureAtlasesInfo: undefined;
    // 855 obf: h.ewi.b._ccw
    field_9001: undefined;
    // 855 obf: h.ewi.b._hoh
    field_9003: undefined;
    // 855 obf: h.ewi.b._hwv
    field_9004: undefined;
    // 855 obf: h.enc._ccl
    shaderTypeID: unknown;
    // 855 obf: h.enc._cdr
    drawEyeDepth!: number;
    // 855 obf: h.enc._ewx
    field_8671: unknown;
    // 855 obf: h.enc._fem
    field_8672!: boolean;
    // 855 obf: h.enc._fen
    field_8673!: number;
    // 855 obf: h.enc._fep
    field_8674!: boolean;

    // 855 obf: h.ewi.b.<init>
    constructor() {
        (BrowserRuntime.method_6406 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_9027 = undefined;
        this.pointLightEffect = undefined;
        this.field_8996 = undefined;
        this.field_8698 = undefined;
        this.viewTransforms = undefined;
        this.field_8836 = undefined;
        this.field_8791 = undefined;
        this.field_8999 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_9001 = undefined;
        this.field_9003 = undefined;
        this.field_9004 = undefined;
    }

    // 855 obf: h.ewi.b._cdf
    execute(): void {
        this.pointLightEffect!.method_6642(this.field_8996);
        const var1 = this.field_8698!.getBlendState();
        const var2 = this.field_8698!.getDepthMask();
        this.field_8698!.setBlendState(this.field_8672);
        this.field_8698!.setDepthMask(this.field_8674);
        this.field_9027!.method_6834(
            this.field_8698,
            this.viewTransforms,
            this.field_8836,
            this.field_8671,
            this.field_8791,
            this.field_8999,
            this.textureAtlasesInfo,
            this.field_9001,
            this.field_9003,
            this.field_9004
        );
        this.field_8698!.setDepthMask(var2 as boolean);
        this.field_8698!.setBlendState(var1 as boolean);
        this.field_8698!.method_6564();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8477', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 855 obf: h.ewi.h
const method_7192 = () => {
    return new BillboardBatchBInstanceImpl();
};
