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

// 854 obf: g.ewi.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 854 obf: g.ewi.m
let method_7188: (
    arg0: {
        // 854 obf: g._dsb
        field_8886: number | undefined;
    },
    arg1: {
        // 854 obf: g._dsb
        field_8886: number | undefined;
    }
) => number;

// 854 obf: g.ewi.g
let field_9623: number;

// 854 obf: g.ewi.i
const field_9624 = new Float32Array(3);
// 854 obf: g.ewi.l
const field_9625 = new Float32Array(4);
// 854 obf: g.ewi.e
const field_9626 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9623 = 0; field_9623 < 16; field_9623++) {
    field_9626[field_9623] = AnimationConstants.boneMatrixBuffer[field_9623];
}
// 854 obf: g.ewi.c
const field_9627 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9623 = 0; field_9623 < 4; field_9623++) {
    field_9627[field_9623] = AnimationConstants.field_8802[field_9623];
}
// 854 obf: g.ewi.k
const field_9628 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_8803);
for (field_9623 = 0; field_9623 < AnimationConstants.field_8803; field_9623++) {
    field_9628[field_9623] = AnimationConstants.field_8804[field_9623];
}
// 854 obf: g.ewi.a
let field_9629 = 0;
field_9629 += 16;
field_9629 += 4;
field_9629 += 16;
field_9629 += 4;
field_9629 += 1;
field_9629 += 3;
field_9629 += 4;
// 854 obf: g.ewi
export class BillboardBatch {
    // 854 obf: g.ewi._baf
    readonly field_9034: boolean;
    // 854 obf: g.ewi._fyf
    field_8961!: number;
    // 854 obf: g.ewi._hve
    field_9035!:
        | {
              method_6785: () => { getMaterialID: () => number; method_6776: () => number; method_6777: () => number };
              getRGBA: () => number;
              method_6786: () => number[];
              method_6790: () => number;
              method_6787: () => number | undefined;
              method_6788: () => unknown;
              method_6789: () => unknown;
          }[]
        | null;
    // 854 obf: g.ewi._hvf
    field_8973!: number;
    // 854 obf: g.ewi._hvh
    field_8974!: number[];
    // 854 obf: g.ewi._hvi
    field_9029!: number;
    // 854 obf: g.ewi._hvj
    field_9030!: number[];
    // 854 obf: g.ewi._hvk
    field_9031!: number;
    // 854 obf: g.ewi._hvm
    field_9032!: number[];
    // 854 obf: g.ewi._dcd
    alphaMode!: number;
    // 854 obf: g.ewi._dtm
    field_8536!: number;
    // 854 obf: g.ewi._dbe
    blendMode!: number;
    // 854 obf: g.ewi._hvn
    field_9017!: number;
    // 854 obf: g.ewi._hvo
    field_9018!: number;
    // 854 obf: g.ewi._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 854 obf: g.ewi._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 854 obf: g.ewi._caf
    field_8978!: number;
    // 854 obf: g.ewi._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 854 obf: g.ewi._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 854 obf: g.ewi._hvr
    field_8979!: number;
    // 854 obf: g.ewi._hva
    field_9016: { field_9033: BillboardBatch; field_8886: number | undefined }[] | undefined;
    // 854 obf: g.ewi._hvb
    field_8980: { field_8886: number; field_8981: number; field_8982: number }[] | undefined;
    // 854 obf: g.ewi._cai
    field_9015!: Record<string, unknown>;

    // 854 obf: g.ewi.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 854 obf: g._fyf
            field_8961: number;
            // 854 obf: g._hvf
            field_8973: number;
            // 854 obf: g._hvh
            field_8974: number[];
            // 854 obf: g._hvi
            field_9029: number;
            // 854 obf: g._hvj
            field_9030: number[];
            // 854 obf: g._hvk
            field_9031: number;
            // 854 obf: g._hvm
            field_9032: number[];
            // 854 obf: g._dcd
            alphaMode: number;
            // 854 obf: g._dtm
            field_8536: number;
            // 854 obf: g._dbe
            blendMode: number;
            // 854 obf: g._hvn
            field_9017: number;
            // 854 obf: g._hvo
            field_9018: number;
            // 854 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 854 obf: g._caf
            field_8978: number;
            // 854 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 854 obf: g._hvr
            field_8979: number;
            // 854 obf: g._hvb
            field_8980: { field_8886: number; field_8981: number; field_8982: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ) {
        this.field_9034 = false;

        this.field_9016 = undefined;
        this.field_8980 = undefined;
        this.field_9015 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 854 obf: g.ewi._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 854 obf: g._fyf
            field_8961: number;
            // 854 obf: g._hvf
            field_8973: number;
            // 854 obf: g._hvh
            field_8974: number[];
            // 854 obf: g._hvi
            field_9029: number;
            // 854 obf: g._hvj
            field_9030: number[];
            // 854 obf: g._hvk
            field_9031: number;
            // 854 obf: g._hvm
            field_9032: number[];
            // 854 obf: g._dcd
            alphaMode: number;
            // 854 obf: g._dtm
            field_8536: number;
            // 854 obf: g._dbe
            blendMode: number;
            // 854 obf: g._hvn
            field_9017: number;
            // 854 obf: g._hvo
            field_9018: number;
            // 854 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 854 obf: g._caf
            field_8978: number;
            // 854 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 854 obf: g._hvr
            field_8979: number;
            // 854 obf: g._hvb
            field_8980: { field_8886: number; field_8981: number; field_8982: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            this.field_8961 = 0;
            this.field_9035 = new Array<{
                method_6785: () => { getMaterialID: () => number; method_6776: () => number; method_6777: () => number };
                getRGBA: () => number;
                method_6786: () => number[];
                method_6790: () => number;
                method_6787: () => number | undefined;
                method_6788: () => unknown;
                method_6789: () => unknown;
            }>(0);
            this.field_8973 = 1;
            this.field_8974 = [];
            this.field_9029 = 1;
            this.field_9030 = [];
            this.field_9031 = 1;
            this.field_9032 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_8536 = arg0.method_6434();
            this.blendMode = arg0.getBlendMode();
            this.field_9017 = arg0.getRepeatS();
            this.field_9018 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_8961 = arg2.field_8961;
            this.field_8973 = arg2.field_8973;
            this.field_8974 = arg2.field_8974;
            this.field_9029 = arg2.field_9029;
            this.field_9030 = arg2.field_9030;
            this.field_9031 = arg2.field_9031;
            this.field_9032 = arg2.field_9032;
            this.alphaMode = arg2.alphaMode;
            this.field_8536 = arg2.field_8536;
            this.blendMode = arg2.blendMode;
            this.field_9017 = arg2.field_9017;
            this.field_9018 = arg2.field_9018;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_8978 = arg2.field_8978;
            this.indexBufferData = arg2.indexBufferData;
            this.field_8979 = arg2.field_8979;
            this.field_8980 = arg2.field_8980;
        } else if (arg4 !== undefined) {
            this.field_8961 = arg4.g2();
            this.field_8973 = arg4.g2();
            this.field_8974 = [];
            for (let var1 = 0; var1 < this.field_8973 - 1; var1++) {
                this.field_8974[arg4.g2()] = arg4.g2();
            }
            this.field_9029 = arg4.g2();
            this.field_9030 = [];
            for (let var2 = 0; var2 < this.field_9029 - 1; var2++) {
                this.field_9030[arg4.g2()] = arg4.g2();
            }
            this.field_9031 = arg4.g2();
            this.field_9032 = [];
            for (let var3 = 0; var3 < this.field_9031 - 1; var3++) {
                this.field_9032[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_8536 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_9017 = arg4.g1();
            this.field_9018 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.field_8980 = new Array<{ field_8886: number; field_8981: number; field_8982: number }>(var4);
                for (let var5 = 0; var5 < this.field_8980.length; var5++) {
                    this.field_8980[var5] = {
                        field_8886: arg4.g4(),
                        field_8981: arg4.g4(),
                        field_8982: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_8961 = 0;
            this.field_9035 = new Array<{
                method_6785: () => { getMaterialID: () => number; method_6776: () => number; method_6777: () => number };
                getRGBA: () => number;
                method_6786: () => number[];
                method_6790: () => number;
                method_6787: () => number | undefined;
                method_6788: () => unknown;
                method_6789: () => unknown;
            }>(0);
            this.field_8973 = 1;
            this.field_8974 = [];
            this.field_9029 = 1;
            this.field_9030 = [];
            this.field_9031 = 1;
            this.field_9032 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_8536 = arg1.method_6434();
            this.blendMode = arg1.getBlendMode();
            this.field_9017 = arg1.method_6852();
            this.field_9018 = arg1.method_6853();
            this.field_9016 = new Array(0);
            this.method_6817(arg1, arg3);
        } else {
            throw new Error('2570 ');
        }
    }

    // 854 obf: g.ewi._gmv
    method_6780(): number {
        return this.field_8961;
    }

    // 854 obf: g.ewi._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 854 obf: g.ewi._dvu
    method_6434(): number {
        return this.field_8536;
    }

    // 854 obf: g.ewi._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: g.ewi._hvu
    method_6852(): number {
        return this.field_9017;
    }

    // 854 obf: g.ewi._hvw
    method_6853(): number {
        return this.field_9018;
    }

    // 854 obf: g.ewi._hvy
    method_6815(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 854 obf: g.ewi._hwa
    method_6816(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 854 obf: g.ewi._hwb
    method_6817(arg0: BillboardBatch, arg1?: number): void {
        this.field_8961 += arg0.method_6780();
        if (this.field_9016 === undefined) {
            this.field_9016 = new Array(0);
        }
        this.field_9016.push({
            field_9033: arg0,
            field_8886: arg1
        });
    }

    // 854 obf: g.ewi._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_8961: number;
        field_8973: number;
        field_8974: number[];
        field_9029: number;
        field_9030: number[];
        field_9031: number;
        field_9032: number[];
        alphaMode: number;
        field_8536: number;
        blendMode: number;
        field_9017: number;
        field_9018: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_8978: number;
        indexBufferData: ArrayBuffer | undefined;
        field_8979: number;
        field_8980: { field_8886: number; field_8981: number; field_8982: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_8961: this.field_8961,
            field_8973: this.field_8973,
            field_8974: this.field_8974,
            field_9029: this.field_9029,
            field_9030: this.field_9030,
            field_9031: this.field_9031,
            field_9032: this.field_9032,
            alphaMode: this.alphaMode,
            field_8536: this.field_8536,
            blendMode: this.blendMode,
            field_9017: this.field_9017,
            field_9018: this.field_9018,
            arrayBufferData: var1,
            field_8978: this.field_8978,
            indexBufferData: var2,
            field_8979: this.field_8979,
            field_8980: this.field_8980
        };
    }

    // 854 obf: g.ewi._dsf
    serializeToPacket(arg0: {
        // 854 obf: g._lhi
        p2: (arg0: number) => void;

        // 854 obf: g._lhh
        p1: (arg0: number) => void;

        // 854 obf: g._loz
        p4: (arg0: number) => void;

        // 854 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_8961);
        arg0.p2(this.field_8973);
        for (let var1 = 0; var1 < this.field_8974.length; var1++) {
            if (this.field_8974[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8974[var1]);
            }
        }
        arg0.p2(this.field_9029);
        for (let var2 = 0; var2 < this.field_9030.length; var2++) {
            if (this.field_9030[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_9030[var2]);
            }
        }
        arg0.p2(this.field_9031);
        for (let var3 = 0; var3 < this.field_9032.length; var3++) {
            if (this.field_9032[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_9032[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8536);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_9017);
        arg0.p1(this.field_9018);
        if (this.field_8980 !== undefined) {
            arg0.p2(this.field_8980.length);
            for (let var4 = 0; var4 < this.field_8980.length; var4++) {
                arg0.p4(this.field_8980[var4].field_8886);
                arg0.p4(this.field_8980[var4].field_8981);
                arg0.p4(this.field_8980[var4].field_8982);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 854 obf: g.ewi._hwe
    method_6818(): boolean {
        if (this.field_8973 > 1 || this.field_9029 > 1 || this.field_9031 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: g.ewi._hwg
    method_6819(): number {
        return this.field_8978 + this.field_8979;
    }

    // 854 obf: g.ewi._hwi
    method_6820(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_9017 !== arg0.method_6852()) {
            return false;
        }
        if (this.field_9018 !== arg0.method_6853()) {
            return false;
        }
        if ((this.field_8961 + arg0.method_6780()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8536 !== arg0.method_6434()) {
            return false;
        }
        return true;
    }

    // 854 obf: g.ewi._hwj
    method_6821(): void {
        this.field_9016!.sort(method_7188);
        this.field_9035 = new Array<{
            method_6785: () => { getMaterialID: () => number; method_6776: () => number; method_6777: () => number };
            getRGBA: () => number;
            method_6786: () => number[];
            method_6790: () => number;
            method_6787: () => number | undefined;
            method_6788: () => unknown;
            method_6789: () => unknown;
        }>(this.field_8961);
        this.arrayBufferData = new ArrayBuffer(this.field_8961 * 4 * field_9629);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_8961 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_9016!.length; var7++) {
            const var8 = this.field_9016![var7].field_9033;
            const var9 = this.field_9016![var7].field_8886;
            const buffer = var8.method_6816();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9629;
            if (var9 !== undefined && (var7 === 0 || this.field_9016![var7 - 1].field_8886 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_9016!.length - 1 || this.field_9016![var7 + 1].field_8886 !== var9)) {
                if (this.field_8980 === undefined) {
                    this.field_8980 = new Array<{ field_8886: number; field_8981: number; field_8982: number }>(0);
                }
                this.field_8980.push({
                    field_8886: var9,
                    field_8981: var5,
                    field_8982: var4
                });
            }
            const buffer2 = var8.method_6815();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_8973 = 1;
        this.field_8974 = [];
        this.field_9029 = 1;
        this.field_9030 = [];
        this.field_9031 = 1;
        this.field_9032 = [];
        this.field_9016 = undefined;
    }

    // 854 obf: g.ewi._hwl
    method_6854(
        arg0: {
            // 854 obf: g._bhw
            method_6785: () => { getMaterialID: () => number; method_6776: () => number; method_6777: () => number };

            // 854 obf: g._wq
            getRGBA: () => number;

            // 854 obf: g._bhy
            method_6786: () => number[];

            // 854 obf: g._bid
            method_6790: () => number;

            // 854 obf: g._bhz
            method_6787: () => number | undefined;

            // 854 obf: g._bib
            method_6788: () => unknown;

            // 854 obf: g._bic
            method_6789: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_8536 !== arg1.method_6434()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_8974[arg2] === undefined && this.field_8973 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9030[arg3] === undefined && this.field_9029 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_9032[arg4] === undefined && this.field_9031 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_9035!.push(arg0);
        this.field_8961++;
        if (arg2 !== undefined) {
            if (this.field_8974[arg2] === undefined) {
                this.field_8974[arg2] = this.field_8973++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9030[arg3] === undefined) {
                this.field_9030[arg3] = this.field_9029++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_9032[arg4] === undefined) {
                this.field_9032[arg4] = this.field_9031++;
            }
        }
        return true;
    }

    // 854 obf: g.ewi._hwm
    method_6825(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_9035!.length * 4 * field_9629);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_9035!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_9017 === TextureWrapMode.CLAMP || this.field_9017 === TextureWrapMode.field_8715 ? 1 : 0;
        const var7 = this.field_9017 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_9018 === TextureWrapMode.CLAMP || this.field_9018 === TextureWrapMode.field_8715 ? 1 : 0;
        const var9 = this.field_9018 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_9035!.length; var10++) {
            const var11 = this.field_9035![var10];
            const var12 = var11.method_6785();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_6441()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_6776();
            const var20 = var12.method_6777();
            const var21 = var11.method_6786();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_9629;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_6790();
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
                if (var11.method_6787() !== undefined) {
                    var3[var23++] = this.field_8974[var11.method_6787() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6788() !== undefined) {
                    var3[var23++] = this.field_9030[var11.method_6788() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6789() !== undefined) {
                    var3[var23++] = this.field_9032[var11.method_6789() as number] * 2;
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
            vec3.set(var21, field_9624);
            field_9624[0] -= var25;
            field_9624[1] -= var25;
            field_9624[2] -= var25;
            if (field_9624[0] < arg1[0]) {
                arg1[0] = field_9624[0];
            }
            if (field_9624[1] < arg1[1]) {
                arg1[1] = field_9624[1];
            }
            if (field_9624[2] < arg1[2]) {
                arg1[2] = field_9624[2];
            }
            var25 *= 2;
            field_9624[0] += var25;
            field_9624[1] += var25;
            field_9624[2] += var25;
            if (field_9624[0] > arg2[0]) {
                arg2[0] = field_9624[0];
            }
            if (field_9624[1] > arg2[1]) {
                arg2[1] = field_9624[1];
            }
            if (field_9624[2] > arg2[2]) {
                arg2[2] = field_9624[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_9035 = null;
    }

    // 854 obf: g.ewi._ccj
    uploadState(arg0: {
        // 854 obf: g.gl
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
        this.field_8978 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_8979 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 854 obf: g.ewi._kb
    destroy(arg0?: {
        // 854 obf: g._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 854 obf: g.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_9015) {
                    var1.deleteVertexArrayOES(this.field_9015[var2]);
                }
                this.field_9015 = {};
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

    // 854 obf: g.ewi.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_8961 * 4;
        const var2 = field_9629 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9624[0] = var3[var4 * var2 + 0];
            field_9624[1] = var3[var4 * var2 + 1];
            field_9624[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_9624);
            var3[var4 * var2 + 0] = field_9624[0];
            var3[var4 * var2 + 1] = field_9624[1];
            var3[var4 * var2 + 2] = field_9624[2];
        }
    }

    // 854 obf: g.ewi.translate
    translate(arg0: number[]): void {
        const var1 = this.field_8961 * 4;
        const var2 = field_9629 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 854 obf: g.ewi.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_8961 * 4;
        const var2 = field_9629 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9624[0] = var3[var4 * var2 + 0];
            field_9624[1] = var3[var4 * var2 + 1];
            field_9624[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_9624);
            var3[var4 * var2 + 0] = field_9624[0];
            var3[var4 * var2 + 1] = field_9624[1];
            var3[var4 * var2 + 2] = field_9624[2];
        }
    }

    // 854 obf: g.ewi._dsg
    zoneAngle(arg0: number): void {
        const var1 = this.field_8961 * 4;
        const var2 = field_9629 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9624[0] = var3[var4 * var2 + 0];
            field_9624[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_9624[2];
                var3[var4 * var2 + 2] = -field_9624[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_9624[0];
                var3[var4 * var2 + 2] = -field_9624[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_9624[2];
                var3[var4 * var2 + 2] = field_9624[0];
            }
        }
    }

    // 854 obf: g.ewi._hwp
    method_6827(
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
        const var1 = this.field_8961 * 4;
        const var2 = field_9629 / 4;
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

    // 854 obf: g.ewi._hwr
    method_6828(arg0: {
        // 854 obf: g._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 854 obf: g._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_8961 * 4;
        const var3 = field_9629 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_9629 + 40] === 1;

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

    // 854 obf: g.ewi._cdp
    gatherDrawCommands(
        arg0: {
            // 854 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 854 obf: g.id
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
            // 854 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 854 obf: g.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_8717, method_7189);
        (var1 as { field_9033: BillboardBatch }).field_9033 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_6635();
        (var1 as { field_8679: unknown }).field_8679 = arg1;
        (var1 as { field_8681: unknown }).field_8681 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_9002: unknown }).field_9002 = var4;
        (var1 as { field_8704: unknown }).field_8704 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_8842: {
                    // 854 obf: g.id
                    id: number;
                };
            }
        ).field_8842 = arg5;
        (var1 as { field_8678: unknown }).field_8678 = arg6;
        (var1 as { field_8797: unknown }).field_8797 = arg7;
        (var1 as { field_9005: unknown }).field_9005 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_9007: unknown }).field_9007 = arg10;
        (var1 as { field_9009: unknown }).field_9009 = arg11;
        (var1 as { field_9010: unknown }).field_9010 = arg12;
        return var1;
    }

    // 854 obf: g.ewi._cdt
    method_6829(
        arg0: {
            // 854 obf: g.gl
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

            // 854 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 854 obf: g._szw
            polygonMode: unknown;

            // 854 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 854 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 854 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 854 obf: g._pes
            method_6808: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 854 obf: g._rh
            method_6809: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 854 obf: g._ri
            method_6810: (arg0: number[], arg1: Float32Array) => unknown;

            // 854 obf: g._kva
            method_6851: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 854 obf: g.ewi._cdt
    method_6829(
        arg0: {
            // 854 obf: g.gl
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

            // 854 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 854 obf: g._szw
            polygonMode: unknown;

            // 854 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 854 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 854 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 854 obf: g._pes
            method_6808: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 854 obf: g._rh
            method_6809: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 854 obf: g._ri
            method_6810: (arg0: number[], arg1: Float32Array) => unknown;

            // 854 obf: g._kva
            method_6851: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_6460(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_9015[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_9015[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8651.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8635.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8649.id));
                if (var3.isEnabled(EffectType.field_8659) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8637.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_9629, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_9629, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8635.id), 4, var1.UNSIGNED_BYTE, true, field_9629, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8649.id), 1, var1.UNSIGNED_BYTE, false, field_9629, 36);
            if (var3.isEnabled(EffectType.field_8659) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_8637.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9629,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8651.id), 4, var1.UNSIGNED_BYTE, false, field_9629, 44);
        }
        (arg4.method_6808 as ((arg0: typeof var2) => void) & typeof arg4.method_6808)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_8659)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_6809(this.field_8974, -1, field_9626));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_6810(this.field_9030, field_9627));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_6851(this.field_9032, field_9628));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_8604, arg7);
        } else {
            var2.setUniform(ShaderElement.field_8604, field_9625);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_6668(EffectId.field_8721, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_8536 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.field_8980 !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.field_8980.length; var9++) {
                const var10 = this.field_8980[var9];
                const var11 = arg9[var10.field_8886] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.field_8981 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_8981 - var7) / 3);
                    }
                    var7 = var10.field_8982;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.field_8980.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.field_8982 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_8982 - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_8961 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_8961 * 2);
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

// 854 obf: g.ewi.m
method_7188 = (arg0, arg1): number => {
    if (arg0.field_8886 === undefined) {
        return -1;
    }
    if (arg1.field_8886 === undefined) {
        return 1;
    }
    return arg0.field_8886 - arg1.field_8886;
};
// 854 obf: g.ewi.b
class BillboardBatchBInstanceImpl {
    // 854 obf: g.ewi.b._hwc
    field_9033:
        | {
              method_6829: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_6559: () => void;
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
    // 854 obf: g.ewi.b._cco
    pointLightEffect: { method_6637: (arg0: undefined) => void } | undefined;
    // 854 obf: g.ewi.b._hws
    field_9002: undefined;
    // 854 obf: g.ewi.b._bi
    field_8704:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_6559: () => void;
          }
        | undefined;
    // 854 obf: g.ewi.b._hwu
    viewTransforms: undefined;
    // 854 obf: g.ewi.b._ewv
    field_8842: undefined;
    // 854 obf: g.ewi.b._ccr
    field_8797: undefined;
    // 854 obf: g.ewi.b._cct
    field_9005: undefined;
    // 854 obf: g.ewi.b._cac
    textureAtlasesInfo: undefined;
    // 854 obf: g.ewi.b._ccw
    field_9007: undefined;
    // 854 obf: g.ewi.b._hoh
    field_9009: undefined;
    // 854 obf: g.ewi.b._hwv
    field_9010: undefined;
    // 854 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 854 obf: g.enc._cdr
    drawEyeDepth!: number;
    // 854 obf: g.enc._ewx
    field_8678: unknown;
    // 854 obf: g.enc._fem
    field_8679!: boolean;
    // 854 obf: g.enc._fen
    field_8680!: number;
    // 854 obf: g.enc._fep
    field_8681!: boolean;

    // 854 obf: g.ewi.b.<init>
    constructor() {
        (BrowserRuntime.method_6401 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_9033 = undefined;
        this.pointLightEffect = undefined;
        this.field_9002 = undefined;
        this.field_8704 = undefined;
        this.viewTransforms = undefined;
        this.field_8842 = undefined;
        this.field_8797 = undefined;
        this.field_9005 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_9007 = undefined;
        this.field_9009 = undefined;
        this.field_9010 = undefined;
    }

    // 854 obf: g.ewi.b._cdf
    execute(): void {
        this.pointLightEffect!.method_6637(this.field_9002);
        const var1 = this.field_8704!.getBlendState();
        const var2 = this.field_8704!.getDepthMask();
        this.field_8704!.setBlendState(this.field_8679);
        this.field_8704!.setDepthMask(this.field_8681);
        this.field_9033!.method_6829(
            this.field_8704,
            this.viewTransforms,
            this.field_8842,
            this.field_8678,
            this.field_8797,
            this.field_9005,
            this.textureAtlasesInfo,
            this.field_9007,
            this.field_9009,
            this.field_9010
        );
        this.field_8704!.setDepthMask(var2 as boolean);
        this.field_8704!.setBlendState(var1 as boolean);
        this.field_8704!.method_6559();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8485', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 854 obf: g.ewi.h
const method_7189 = () => {
    return new BillboardBatchBInstanceImpl();
};
