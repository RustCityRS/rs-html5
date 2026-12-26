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

// 822 obf: g.ewi.b
type BillboardBatchBInstance = BillboardBatchBInstanceImpl;

// 822 obf: g.ewi.m
let method_7204: (
    arg0: {
        // 822 obf: g._dsb
        field_8907: number | undefined;
    },
    arg1: {
        // 822 obf: g._dsb
        field_8907: number | undefined;
    }
) => number;

// 822 obf: g.ewi.g
let field_9644: number;

// 822 obf: g.ewi.i
const field_9645 = new Float32Array(3);
// 822 obf: g.ewi.l
const field_9646 = new Float32Array(4);
// 822 obf: g.ewi.e
const field_9647 = new Float32Array(AnimationConstants.MAX_BONECOUNT * 12);
for (field_9644 = 0; field_9644 < 16; field_9644++) {
    field_9647[field_9644] = AnimationConstants.boneMatrixBuffer[field_9644];
}
// 822 obf: g.ewi.c
const field_9648 = new Float32Array(AnimationConstants.MAX_LABELCOUNT * 4);
for (field_9644 = 0; field_9644 < 4; field_9644++) {
    field_9648[field_9644] = AnimationConstants.field_8823[field_9644];
}
// 822 obf: g.ewi.k
const field_9649 = new Float32Array(AnimationConstants.MAX_BILLBOARDLABELCOUNT * AnimationConstants.field_8824);
for (field_9644 = 0; field_9644 < AnimationConstants.field_8824; field_9644++) {
    field_9649[field_9644] = AnimationConstants.field_8825[field_9644];
}
// 822 obf: g.ewi.a
let field_9650 = 0;
field_9650 += 16;
field_9650 += 4;
field_9650 += 16;
field_9650 += 4;
field_9650 += 1;
field_9650 += 3;
field_9650 += 4;
// 822 obf: g.ewi
export class BillboardBatch {
    // 822 obf: g.ewi._baf
    readonly field_9055: boolean;
    // 822 obf: g.ewi._fzu
    field_8982!: number;
    // 822 obf: g.ewi._hve
    field_9056!:
        | {
              method_6801: () => { getMaterialID: () => number; method_6792: () => number; method_6793: () => number };
              getRGBA: () => number;
              method_6802: () => number[];
              method_6806: () => number;
              method_6803: () => number | undefined;
              method_6804: () => unknown;
              method_6805: () => unknown;
          }[]
        | null;
    // 822 obf: g.ewi._hvf
    field_8994!: number;
    // 822 obf: g.ewi._hvh
    field_8995!: number[];
    // 822 obf: g.ewi._hvi
    field_9050!: number;
    // 822 obf: g.ewi._hvj
    field_9051!: number[];
    // 822 obf: g.ewi._hvk
    field_9052!: number;
    // 822 obf: g.ewi._hvm
    field_9053!: number[];
    // 822 obf: g.ewi._dcd
    alphaMode!: number;
    // 822 obf: g.ewi._dtm
    field_8556!: number;
    // 822 obf: g.ewi._dbx
    blendMode!: number;
    // 822 obf: g.ewi._hvn
    field_9038!: number;
    // 822 obf: g.ewi._hvo
    field_9039!: number;
    // 822 obf: g.ewi._cad
    arrayBufferData: ArrayBuffer | undefined;
    // 822 obf: g.ewi._cah
    arrayBufferId: WebGLBuffer | null | undefined;
    // 822 obf: g.ewi._caf
    field_8999!: number;
    // 822 obf: g.ewi._hvq
    indexBufferData: ArrayBuffer | undefined;
    // 822 obf: g.ewi._hwn
    indexBufferId: WebGLBuffer | null | undefined;
    // 822 obf: g.ewi._hvr
    field_9000!: number;
    // 822 obf: g.ewi._hva
    field_9037: { field_9054: BillboardBatch; field_8907: number | undefined }[] | undefined;
    // 822 obf: g.ewi._hvb
    field_9001: { field_8907: number; field_9002: number; field_9003: number }[] | undefined;
    // 822 obf: g.ewi._cai
    field_9036!: Record<string, unknown>;

    // 822 obf: g.ewi.<init>
    constructor(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 822 obf: g._fzu
            field_8982: number;
            // 822 obf: g._hvf
            field_8994: number;
            // 822 obf: g._hvh
            field_8995: number[];
            // 822 obf: g._hvi
            field_9050: number;
            // 822 obf: g._hvj
            field_9051: number[];
            // 822 obf: g._hvk
            field_9052: number;
            // 822 obf: g._hvm
            field_9053: number[];
            // 822 obf: g._dcd
            alphaMode: number;
            // 822 obf: g._dtm
            field_8556: number;
            // 822 obf: g._dbx
            blendMode: number;
            // 822 obf: g._hvn
            field_9038: number;
            // 822 obf: g._hvo
            field_9039: number;
            // 822 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 822 obf: g._caf
            field_8999: number;
            // 822 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 822 obf: g._hvr
            field_9000: number;
            // 822 obf: g._hvb
            field_9001: { field_8907: number; field_9002: number; field_9003: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ) {
        this.field_9055 = false;

        this.field_9037 = undefined;
        this.field_9001 = undefined;
        this.field_9036 = {};
        this.init(arg0, arg1, arg2, arg3, arg4);
    }

    // 822 obf: g.ewi._bg
    init(
        arg0?: Material,
        arg1?: BillboardBatch,
        arg2?: {
            // 822 obf: g._fzu
            field_8982: number;
            // 822 obf: g._hvf
            field_8994: number;
            // 822 obf: g._hvh
            field_8995: number[];
            // 822 obf: g._hvi
            field_9050: number;
            // 822 obf: g._hvj
            field_9051: number[];
            // 822 obf: g._hvk
            field_9052: number;
            // 822 obf: g._hvm
            field_9053: number[];
            // 822 obf: g._dcd
            alphaMode: number;
            // 822 obf: g._dtm
            field_8556: number;
            // 822 obf: g._dbx
            blendMode: number;
            // 822 obf: g._hvn
            field_9038: number;
            // 822 obf: g._hvo
            field_9039: number;
            // 822 obf: g._cad
            arrayBufferData: ArrayBuffer;
            // 822 obf: g._caf
            field_8999: number;
            // 822 obf: g._hvq
            indexBufferData: ArrayBuffer;
            // 822 obf: g._hvr
            field_9000: number;
            // 822 obf: g._hvb
            field_9001: { field_8907: number; field_9002: number; field_9003: number }[];
        },
        arg3?: number,
        arg4?: AssetTransferBuffer
    ): void {
        if (arg0 !== undefined) {
            this.field_8982 = 0;
            this.field_9056 = new Array<{
                method_6801: () => { getMaterialID: () => number; method_6792: () => number; method_6793: () => number };
                getRGBA: () => number;
                method_6802: () => number[];
                method_6806: () => number;
                method_6803: () => number | undefined;
                method_6804: () => unknown;
                method_6805: () => unknown;
            }>(0);
            this.field_8994 = 1;
            this.field_8995 = [];
            this.field_9050 = 1;
            this.field_9051 = [];
            this.field_9052 = 1;
            this.field_9053 = [];
            this.alphaMode = arg0.getAlphaMode();
            this.field_8556 = arg0.method_6450();
            this.blendMode = arg0.getBlendMode();
            this.field_9038 = arg0.getRepeatS();
            this.field_9039 = arg0.getRepeatT();
        } else if (arg2 !== undefined) {
            this.field_8982 = arg2.field_8982;
            this.field_8994 = arg2.field_8994;
            this.field_8995 = arg2.field_8995;
            this.field_9050 = arg2.field_9050;
            this.field_9051 = arg2.field_9051;
            this.field_9052 = arg2.field_9052;
            this.field_9053 = arg2.field_9053;
            this.alphaMode = arg2.alphaMode;
            this.field_8556 = arg2.field_8556;
            this.blendMode = arg2.blendMode;
            this.field_9038 = arg2.field_9038;
            this.field_9039 = arg2.field_9039;
            this.arrayBufferData = arg2.arrayBufferData;
            this.field_8999 = arg2.field_8999;
            this.indexBufferData = arg2.indexBufferData;
            this.field_9000 = arg2.field_9000;
            this.field_9001 = arg2.field_9001;
        } else if (arg4 !== undefined) {
            this.field_8982 = arg4.g2();
            this.field_8994 = arg4.g2();
            this.field_8995 = [];
            for (let var1 = 0; var1 < this.field_8994 - 1; var1++) {
                this.field_8995[arg4.g2()] = arg4.g2();
            }
            this.field_9050 = arg4.g2();
            this.field_9051 = [];
            for (let var2 = 0; var2 < this.field_9050 - 1; var2++) {
                this.field_9051[arg4.g2()] = arg4.g2();
            }
            this.field_9052 = arg4.g2();
            this.field_9053 = [];
            for (let var3 = 0; var3 < this.field_9052 - 1; var3++) {
                this.field_9053[arg4.g2()] = arg4.g2();
            }
            this.alphaMode = arg4.g1();
            this.field_8556 = arg4.g1();
            this.blendMode = arg4.g1();
            this.field_9038 = arg4.g1();
            this.field_9039 = arg4.g1();
            const var4 = arg4.g2();
            if (var4 > 0) {
                this.field_9001 = new Array<{ field_8907: number; field_9002: number; field_9003: number }>(var4);
                for (let var5 = 0; var5 < this.field_9001.length; var5++) {
                    this.field_9001[var5] = {
                        field_8907: arg4.g4(),
                        field_9002: arg4.g4(),
                        field_9003: arg4.g4()
                    };
                }
            }
            this.arrayBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData.byteLength);
            this.indexBufferData = new ArrayBuffer(arg4.g4());
            arg4.gArrayBuffer(this.indexBufferData, 0, this.indexBufferData.byteLength);
        } else if (arg1 !== undefined) {
            this.field_8982 = 0;
            this.field_9056 = new Array<{
                method_6801: () => { getMaterialID: () => number; method_6792: () => number; method_6793: () => number };
                getRGBA: () => number;
                method_6802: () => number[];
                method_6806: () => number;
                method_6803: () => number | undefined;
                method_6804: () => unknown;
                method_6805: () => unknown;
            }>(0);
            this.field_8994 = 1;
            this.field_8995 = [];
            this.field_9050 = 1;
            this.field_9051 = [];
            this.field_9052 = 1;
            this.field_9053 = [];
            this.alphaMode = arg1.getAlphaMode();
            this.field_8556 = arg1.method_6450();
            this.blendMode = arg1.getBlendMode();
            this.field_9038 = arg1.method_6868();
            this.field_9039 = arg1.method_6869();
            this.field_9037 = new Array(0);
            this.method_6833(arg1, arg3);
        } else {
            throw new Error('2570 ');
        }
    }

    // 822 obf: g.ewi._gmv
    method_6796(): number {
        return this.field_8982;
    }

    // 822 obf: g.ewi._dvt
    getAlphaMode(): number {
        return this.alphaMode;
    }

    // 822 obf: g.ewi._dvu
    method_6450(): number {
        return this.field_8556;
    }

    // 822 obf: g.ewi._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: g.ewi._hvu
    method_6868(): number {
        return this.field_9038;
    }

    // 822 obf: g.ewi._hvw
    method_6869(): number {
        return this.field_9039;
    }

    // 822 obf: g.ewi._hvy
    method_6831(): ArrayBuffer | undefined {
        return this.arrayBufferData;
    }

    // 822 obf: g.ewi._hwa
    method_6832(): ArrayBuffer | undefined {
        return this.indexBufferData;
    }

    // 822 obf: g.ewi._hwb
    method_6833(arg0: BillboardBatch, arg1?: number): void {
        this.field_8982 += arg0.method_6796();
        if (this.field_9037 === undefined) {
            this.field_9037 = new Array(0);
        }
        this.field_9037.push({
            field_9054: arg0,
            field_8907: arg1
        });
    }

    // 822 obf: g.ewi._rv
    serialize(
        arg0: unknown,
        arg1?: (ArrayBuffer | undefined)[]
    ): {
        field_8982: number;
        field_8994: number;
        field_8995: number[];
        field_9050: number;
        field_9051: number[];
        field_9052: number;
        field_9053: number[];
        alphaMode: number;
        field_8556: number;
        blendMode: number;
        field_9038: number;
        field_9039: number;
        arrayBufferData: ArrayBuffer | undefined;
        field_8999: number;
        indexBufferData: ArrayBuffer | undefined;
        field_9000: number;
        field_9001: { field_8907: number; field_9002: number; field_9003: number }[] | undefined;
    } {
        const var1 = arg0 ? this.arrayBufferData!.slice(0) : this.arrayBufferData;
        const var2 = arg0 ? this.indexBufferData!.slice(0) : this.indexBufferData;
        if (arg1 !== undefined) {
            arg1.push(var1);
            arg1.push(var2);
        }
        return {
            field_8982: this.field_8982,
            field_8994: this.field_8994,
            field_8995: this.field_8995,
            field_9050: this.field_9050,
            field_9051: this.field_9051,
            field_9052: this.field_9052,
            field_9053: this.field_9053,
            alphaMode: this.alphaMode,
            field_8556: this.field_8556,
            blendMode: this.blendMode,
            field_9038: this.field_9038,
            field_9039: this.field_9039,
            arrayBufferData: var1,
            field_8999: this.field_8999,
            indexBufferData: var2,
            field_9000: this.field_9000,
            field_9001: this.field_9001
        };
    }

    // 822 obf: g.ewi._dsf
    serializeToPacket(arg0: {
        // 822 obf: g._lhi
        p2: (arg0: number) => void;

        // 822 obf: g._lhh
        p1: (arg0: number) => void;

        // 822 obf: g._loz
        p4: (arg0: number) => void;

        // 822 obf: g._lpe
        pArrayBuffer: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;
    }): void {
        arg0.p2(this.field_8982);
        arg0.p2(this.field_8994);
        for (let var1 = 0; var1 < this.field_8995.length; var1++) {
            if (this.field_8995[var1] !== undefined) {
                arg0.p2(var1);
                arg0.p2(this.field_8995[var1]);
            }
        }
        arg0.p2(this.field_9050);
        for (let var2 = 0; var2 < this.field_9051.length; var2++) {
            if (this.field_9051[var2] !== undefined) {
                arg0.p2(var2);
                arg0.p2(this.field_9051[var2]);
            }
        }
        arg0.p2(this.field_9052);
        for (let var3 = 0; var3 < this.field_9053.length; var3++) {
            if (this.field_9053[var3] !== undefined) {
                arg0.p2(var3);
                arg0.p2(this.field_9053[var3]);
            }
        }
        arg0.p1(this.alphaMode);
        arg0.p1(this.field_8556);
        arg0.p1(this.blendMode);
        arg0.p1(this.field_9038);
        arg0.p1(this.field_9039);
        if (this.field_9001 !== undefined) {
            arg0.p2(this.field_9001.length);
            for (let var4 = 0; var4 < this.field_9001.length; var4++) {
                arg0.p4(this.field_9001[var4].field_8907);
                arg0.p4(this.field_9001[var4].field_9002);
                arg0.p4(this.field_9001[var4].field_9003);
            }
        } else {
            arg0.p2(0);
        }
        arg0.p4(this.arrayBufferData!.byteLength);
        arg0.pArrayBuffer(this.arrayBufferData, 0, this.arrayBufferData!.byteLength);
        arg0.p4(this.indexBufferData!.byteLength);
        arg0.pArrayBuffer(this.indexBufferData, 0, this.indexBufferData!.byteLength);
    }

    // 822 obf: g.ewi._hwe
    method_6834(): boolean {
        if (this.field_8994 > 1 || this.field_9050 > 1 || this.field_9052 > 1) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: g.ewi._hwg
    method_6835(): number {
        return this.field_8999 + this.field_9000;
    }

    // 822 obf: g.ewi._hwi
    method_6836(arg0: BillboardBatch): boolean {
        if (this.alphaMode !== arg0.getAlphaMode()) {
            return false;
        }
        if (this.blendMode !== arg0.getBlendMode()) {
            return false;
        }
        if (this.field_9038 !== arg0.method_6868()) {
            return false;
        }
        if (this.field_9039 !== arg0.method_6869()) {
            return false;
        }
        if ((this.field_8982 + arg0.method_6796()) * 6 > 65535) {
            return false;
        }
        if (this.alphaMode === AlphaMode.TESTED && this.field_8556 !== arg0.method_6450()) {
            return false;
        }
        return true;
    }

    // 822 obf: g.ewi._hwj
    method_6837(): void {
        this.field_9037!.sort(method_7204);
        this.field_9056 = new Array<{
            method_6801: () => { getMaterialID: () => number; method_6792: () => number; method_6793: () => number };
            getRGBA: () => number;
            method_6802: () => number[];
            method_6806: () => number;
            method_6803: () => number | undefined;
            method_6804: () => unknown;
            method_6805: () => unknown;
        }>(this.field_8982);
        this.arrayBufferData = new ArrayBuffer(this.field_8982 * 4 * field_9650);
        const var1 = new Uint8Array(this.arrayBufferData);
        let var2 = 0;
        this.indexBufferData = new ArrayBuffer(this.field_8982 * 6 * 2);
        const var3 = new Uint16Array(this.indexBufferData);
        let var4 = 0;
        let var5 = var4;
        let var6 = 0;
        for (let var7 = 0; var7 < this.field_9037!.length; var7++) {
            const var8 = this.field_9037![var7].field_9054;
            const var9 = this.field_9037![var7].field_8907;
            const buffer = var8.method_6832();
            const var10 = buffer ? new Uint16Array(buffer) : new Uint16Array();
            const var11 = var2 / field_9650;
            if (var9 !== undefined && (var7 === 0 || this.field_9037![var7 - 1].field_8907 !== var9)) {
                var5 = var4;
                var6 = var7;
            }
            for (let var12 = 0; var12 < var10.length; var12++) {
                var3[var4++] = var10[var12] + var11;
            }
            if (var9 !== undefined && (var7 === this.field_9037!.length - 1 || this.field_9037![var7 + 1].field_8907 !== var9)) {
                if (this.field_9001 === undefined) {
                    this.field_9001 = new Array<{ field_8907: number; field_9002: number; field_9003: number }>(0);
                }
                this.field_9001.push({
                    field_8907: var9,
                    field_9002: var5,
                    field_9003: var4
                });
            }
            const buffer2 = var8.method_6831();
            const var13 = buffer2 ? new Uint8Array(buffer2) : new Uint8Array();
            for (let var14 = 0; var14 < var13.length; var14++) {
                var1[var2++] = var13[var14];
            }
        }
        this.field_8994 = 1;
        this.field_8995 = [];
        this.field_9050 = 1;
        this.field_9051 = [];
        this.field_9052 = 1;
        this.field_9053 = [];
        this.field_9037 = undefined;
    }

    // 822 obf: g.ewi._hwl
    method_6870(
        arg0: {
            // 822 obf: g._bhw
            method_6801: () => { getMaterialID: () => number; method_6792: () => number; method_6793: () => number };

            // 822 obf: g._wq
            getRGBA: () => number;

            // 822 obf: g._bhy
            method_6802: () => number[];

            // 822 obf: g._bid
            method_6806: () => number;

            // 822 obf: g._bhz
            method_6803: () => number | undefined;

            // 822 obf: g._bib
            method_6804: () => unknown;

            // 822 obf: g._bic
            method_6805: () => unknown;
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
            if (this.alphaMode === AlphaMode.TESTED && this.field_8556 !== arg1.method_6450()) {
                return false;
            }
        }
        if (arg2 !== undefined) {
            if (this.field_8995[arg2] === undefined && this.field_8994 + 1 > AnimationConstants.MAX_BONECOUNT) {
                return false;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9051[arg3] === undefined && this.field_9050 + 1 > AnimationConstants.MAX_LABELCOUNT) {
                return false;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_9053[arg4] === undefined && this.field_9052 + 1 > AnimationConstants.MAX_BILLBOARDLABELCOUNT) {
                return false;
            }
        }
        this.field_9056!.push(arg0);
        this.field_8982++;
        if (arg2 !== undefined) {
            if (this.field_8995[arg2] === undefined) {
                this.field_8995[arg2] = this.field_8994++;
            }
        }
        if (arg3 !== undefined) {
            if (this.field_9051[arg3] === undefined) {
                this.field_9051[arg3] = this.field_9050++;
            }
        }
        if (arg4 !== undefined) {
            if (this.field_9053[arg4] === undefined) {
                this.field_9053[arg4] = this.field_9052++;
            }
        }
        return true;
    }

    // 822 obf: g.ewi._hwm
    method_6841(arg0: TextureAtlasesInfo, arg1: number[], arg2: number[]): void {
        let var1: TextureAtlas;

        this.arrayBufferData = new ArrayBuffer(this.field_9056!.length * 4 * field_9650);
        let var2: Float32Array<ArrayBuffer> | null = new Float32Array(this.arrayBufferData);
        let var3: Uint8Array<ArrayBuffer> | null = new Uint8Array(this.arrayBufferData);
        const var4 = this.field_9056!.length * 6;
        this.indexBufferData = new ArrayBuffer(var4 * 2);
        let var5: Uint16Array<ArrayBuffer> | null = new Uint16Array(this.indexBufferData);
        const var6 = this.field_9038 === TextureWrapMode.CLAMP || this.field_9038 === TextureWrapMode.field_8736 ? 1 : 0;
        const var7 = this.field_9038 === TextureWrapMode.REPEAT ? 1 : 0;
        const var8 = this.field_9039 === TextureWrapMode.CLAMP || this.field_9039 === TextureWrapMode.field_8736 ? 1 : 0;
        const var9 = this.field_9039 === TextureWrapMode.REPEAT ? 1 : 0;
        for (let var10 = 0; var10 < this.field_9056!.length; var10++) {
            const var11 = this.field_9056![var10];
            const var12 = var11.method_6801();
            const var13 = var11.getRGBA();
            const var14 = var12.getMaterialID();
            const var15 = MaterialManager.getMaterial(var14);
            let var16 = 0;
            let var17 = -1;
            let var18 = -1;
            if (arg0 !== undefined && var15.method_6457()) {
                if (var15.isHdr() && TextureManager.isTextureFloatSupported()) {
                    var1 = arg0.getSecondaryTextureAtlas() as TextureAtlas;
                    var16 = 1;
                } else {
                    var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas;
                }
                var17 = var1.getTextureSlotID(var14);
                var18 = var1.getTextureSize(var14);
            }
            const var19 = var12.method_6792();
            const var20 = var12.method_6793();
            const var21 = var11.method_6802();
            for (let var22 = 0; var22 < 4; var22++) {
                let var23 = (var10 * 4 + var22) * field_9650;
                let var24 = var23 / 4;
                var2[var24++] = var21[0];
                var2[var24++] = var21[1];
                var2[var24++] = var21[2];
                var2[var24++] = var11.method_6806();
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
                if (var11.method_6803() !== undefined) {
                    var3[var23++] = this.field_8995[var11.method_6803() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6804() !== undefined) {
                    var3[var23++] = this.field_9051[var11.method_6804() as number];
                } else {
                    var3[var23++] = 0;
                }
                if (var11.method_6805() !== undefined) {
                    var3[var23++] = this.field_9053[var11.method_6805() as number] * 2;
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
            vec3.set(var21, field_9645);
            field_9645[0] -= var25;
            field_9645[1] -= var25;
            field_9645[2] -= var25;
            if (field_9645[0] < arg1[0]) {
                arg1[0] = field_9645[0];
            }
            if (field_9645[1] < arg1[1]) {
                arg1[1] = field_9645[1];
            }
            if (field_9645[2] < arg1[2]) {
                arg1[2] = field_9645[2];
            }
            var25 *= 2;
            field_9645[0] += var25;
            field_9645[1] += var25;
            field_9645[2] += var25;
            if (field_9645[0] > arg2[0]) {
                arg2[0] = field_9645[0];
            }
            if (field_9645[1] > arg2[1]) {
                arg2[1] = field_9645[1];
            }
            if (field_9645[2] > arg2[2]) {
                arg2[2] = field_9645[2];
            }
        }
        var2 = null;
        var3 = null;
        var5 = null;
        this.field_9056 = null;
    }

    // 822 obf: g.ewi._ccj
    uploadState(arg0: {
        // 822 obf: g.gl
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
        this.field_8999 = this.arrayBufferData!.byteLength;
        this.arrayBufferData = undefined;
        this.field_9000 = this.indexBufferData!.byteLength;
        this.indexBufferData = undefined;
    }

    // 822 obf: g.ewi._kb
    destroy(arg0?: {
        // 822 obf: g._diz
        getOESVaoExt: () => { deleteVertexArrayOES: (arg0: unknown) => void };
        // 822 obf: g.gl
        gl: WebGLRenderingContext;
    }): void {
        if (arg0 !== undefined) {
            const var1 = arg0.getOESVaoExt();
            if (var1 !== undefined) {
                for (const var2 in this.field_9036) {
                    var1.deleteVertexArrayOES(this.field_9036[var2]);
                }
                this.field_9036 = {};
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

    // 822 obf: g.ewi.transform
    transform(arg0: Float32Array | number[]): void {
        const var1 = this.field_8982 * 4;
        const var2 = field_9650 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9645[0] = var3[var4 * var2 + 0];
            field_9645[1] = var3[var4 * var2 + 1];
            field_9645[2] = var3[var4 * var2 + 2];
            mat4_.multiplyVec3(arg0, field_9645);
            var3[var4 * var2 + 0] = field_9645[0];
            var3[var4 * var2 + 1] = field_9645[1];
            var3[var4 * var2 + 2] = field_9645[2];
        }
    }

    // 822 obf: g.ewi.translate
    translate(arg0: number[]): void {
        const var1 = this.field_8982 * 4;
        const var2 = field_9650 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            var3[var4 * var2 + 0] += arg0[0];
            var3[var4 * var2 + 1] += arg0[1];
            var3[var4 * var2 + 2] += arg0[2];
        }
    }

    // 822 obf: g.ewi.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        const var1 = this.field_8982 * 4;
        const var2 = field_9650 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9645[0] = var3[var4 * var2 + 0];
            field_9645[1] = var3[var4 * var2 + 1];
            field_9645[2] = var3[var4 * var2 + 2];
            quat4.multiplyVec3(arg0, field_9645);
            var3[var4 * var2 + 0] = field_9645[0];
            var3[var4 * var2 + 1] = field_9645[1];
            var3[var4 * var2 + 2] = field_9645[2];
        }
    }

    // 822 obf: g.ewi._dsg
    zoneAngle(arg0: number): void {
        const var1 = this.field_8982 * 4;
        const var2 = field_9650 / 4;
        const buffer = this.arrayBufferData;
        const var3 = buffer ? new Float32Array(buffer) : new Float32Array();
        for (let var4 = 0; var4 < var1; var4++) {
            field_9645[0] = var3[var4 * var2 + 0];
            field_9645[2] = var3[var4 * var2 + 2];
            if (arg0 == 1) {
                var3[var4 * var2 + 0] = field_9645[2];
                var3[var4 * var2 + 2] = -field_9645[0];
            } else if (arg0 == 2) {
                var3[var4 * var2 + 0] = -field_9645[0];
                var3[var4 * var2 + 2] = -field_9645[2];
            } else if (arg0 == 3) {
                var3[var4 * var2 + 0] = -field_9645[2];
                var3[var4 * var2 + 2] = field_9645[0];
            }
        }
    }

    // 822 obf: g.ewi._hwp
    method_6843(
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
        const var1 = this.field_8982 * 4;
        const var2 = field_9650 / 4;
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

    // 822 obf: g.ewi._hwr
    method_6844(arg0: {
        // 822 obf: g._hcs
        primaryTextureInfoSlotIDs: ArrayLike<number>;
        // 822 obf: g._hcu
        secondaryTextureInfoSlotIDs: ArrayLike<number>;
    }): void {
        let var1: number;

        const var2 = this.field_8982 * 4;
        const var3 = field_9650 / 4;
        const buffer = this.arrayBufferData;
        const var4 = buffer ? new Uint8Array(buffer) : new Uint8Array();
        const buffer2 = this.arrayBufferData;
        const var5 = buffer2 ? new Float32Array(buffer2) : new Float32Array();
        for (let var6 = 0; var6 < var2; var6++) {
            const var7 = var5[var6 * var3 + 6];
            const var8 = var4[var6 * field_9650 + 40] === 1;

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

    // 822 obf: g.ewi._cdp
    gatherDrawCommands(
        arg0: {
            // 822 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 822 obf: g.id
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
            // 822 obf: g._cdr
            drawEyeDepth: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: {
            // 822 obf: g.id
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
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_8738, method_7205);
        (var1 as { field_9054: BillboardBatch }).field_9054 = this;
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.getEffect(EffectId.POINTLIGHT);
        const var4 = var3.method_6651();
        (var1 as { field_8699: unknown }).field_8699 = arg1;
        (var1 as { field_8701: unknown }).field_8701 = arg2;
        (var1 as { shaderTypeID: number }).shaderTypeID = arg5.id;
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { pointLightEffect: unknown }).pointLightEffect = var3;
        (var1 as { field_9023: unknown }).field_9023 = var4;
        (var1 as { field_8725: unknown }).field_8725 = arg3;
        (var1 as { viewTransforms: unknown }).viewTransforms = arg4;
        (
            var1 as {
                field_8863: {
                    // 822 obf: g.id
                    id: number;
                };
            }
        ).field_8863 = arg5;
        (var1 as { field_8698: unknown }).field_8698 = arg6;
        (var1 as { field_8818: unknown }).field_8818 = arg7;
        (var1 as { field_9026: unknown }).field_9026 = arg8;
        (var1 as { textureAtlasesInfo: unknown }).textureAtlasesInfo = arg9;
        (var1 as { field_9028: unknown }).field_9028 = arg10;
        (var1 as { field_9030: unknown }).field_9030 = arg11;
        (var1 as { field_9031: unknown }).field_9031 = arg12;
        return var1;
    }

    // 822 obf: g.ewi._cdt
    method_6845(
        arg0: {
            // 822 obf: g.gl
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

            // 822 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 822 obf: g._szw
            polygonMode: unknown;

            // 822 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 822 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 822 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 822 obf: g._pes
            method_6824: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 822 obf: g._rh
            method_6825: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 822 obf: g._ri
            method_6826: (arg0: number[], arg1: Float32Array) => unknown;

            // 822 obf: g._kva
            method_6867: (arg0: number[], arg1: Float32Array) => unknown;
        },
        arg9?: number[]
    ): boolean;

    // 822 obf: g.ewi._cdt
    method_6845(
        arg0: {
            // 822 obf: g.gl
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

            // 822 obf: g._diz
            getOESVaoExt: () => { bindVertexArrayOES: (arg0: unknown) => void; createVertexArrayOES: () => unknown };
            // 822 obf: g._szw
            polygonMode: unknown;

            // 822 obf: g._dln
            incrementActiveBatchesCount: () => void;

            // 822 obf: g._dlr
            incrementTrianglesCount: (arg0: number) => void;
        },
        arg1: EffectState,
        arg2: {
            // 822 obf: g.id
            id: number;
        },
        arg3: EffectList,
        arg4: {
            // 822 obf: g._pes
            method_6824: (arg0: {
                getEffectList: () => EffectList;
                getAttributeLocation: (arg0: number) => number;
                setUniform: (arg0: unknown, arg1: unknown) => void;
            }) => void;
        },
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 822 obf: g._rh
            method_6825: (arg0: number[], arg1: number, arg2: Float32Array) => unknown;

            // 822 obf: g._ri
            method_6826: (arg0: number[], arg1: Float32Array) => unknown;

            // 822 obf: g._kva
            method_6867: (arg0: number[], arg1: Float32Array) => unknown;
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
        const var4 = var3.method_6476(arg3);
        arg3 = var3;
        const var5 = arg0.getOESVaoExt();
        let var6 = this.field_9036[String(var3)];
        ShaderManager.bindShader(var2, var5 === undefined || var6 === undefined);
        if (var6 !== undefined) {
            var5.bindVertexArrayOES(var6);
        } else {
            if (var5 !== undefined) {
                var6 = this.field_9036[String(var3)] = var5.createVertexArrayOES();
                var5.bindVertexArrayOES(var6);
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.aVertexPosition.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8671.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8655.id));
                var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8669.id));
                if (var3.isEnabled(EffectType.field_8679) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.enableVertexAttribArray(var2.getAttributeLocation(ShaderElement.field_8657.id));
                }
            }
            var1.bindBuffer(var1.ARRAY_BUFFER, this.arrayBufferId);
            var1.bindBuffer(var1.ELEMENT_ARRAY_BUFFER, this.indexBufferId);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.aVertexPosition.id), 4, var1.FLOAT, false, field_9650, 0);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 4, var1.FLOAT, false, field_9650, 16);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8655.id), 4, var1.UNSIGNED_BYTE, true, field_9650, 32);
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8669.id), 1, var1.UNSIGNED_BYTE, false, field_9650, 36);
            if (var3.isEnabled(EffectType.field_8679) || var3.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.vertexAttribPointer(
                    var2.getAttributeLocation(ShaderElement.field_8657.id),
                    4,
                    var1.UNSIGNED_BYTE,
                    false,
                    field_9650,
                    40
                );
            }
            var1.vertexAttribPointer(var2.getAttributeLocation(ShaderElement.field_8671.id), 4, var1.UNSIGNED_BYTE, false, field_9650, 44);
        }
        (arg4.method_6824 as ((arg0: typeof var2) => void) & typeof arg4.method_6824)(var2);
        var2.setUniform(ShaderElement.uModelMatrix, arg5);
        (
            TextureAtlasManager.bindTextureAtlases as ((
                arg0: { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown },
                arg1: typeof var2
            ) => void) &
                typeof TextureAtlasManager.bindTextureAtlases
        )(arg6 as { getPrimaryTextureAtlas: () => unknown; getSecondaryTextureAtlas: () => unknown }, var2);
        if (var3.isEnabled(EffectType.field_8679)) {
            var2.setUniform(ShaderElement.uBoneTransforms, arg8.method_6825(this.field_8995, -1, field_9647));
            var2.setUniform(ShaderElement.uLabelDeltas, arg8.method_6826(this.field_9051, field_9648));
            var2.setUniform(ShaderElement.uBillboardLabelTransforms, arg8.method_6867(this.field_9053, field_9649));
        }
        if (arg7 !== undefined) {
            var2.setUniform(ShaderElement.field_8624, arg7);
        } else {
            var2.setUniform(ShaderElement.field_8624, field_9646);
        }
        if (var3.isEnabled(EffectType.DISTANCE_FOG)) {
            arg1.method_6684(EffectId.field_8742, var2);
        }
        if (var3.isEnabled(EffectType.ALPHA_ENABLED)) {
            var2.setUniform(ShaderElement.uAlphaTestThreshold, Math.max(0, this.field_8556 - 0.5) / 255);
        }
        if (arg9 !== undefined && this.field_9001 !== undefined) {
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < this.field_9001.length; var9++) {
                const var10 = this.field_9001[var9];
                const var11 = arg9[var10.field_8907] === 0;
                if (!var11) {
                    if (var8 > 0) {
                        var1.drawElements(arg0.polygonMode, var10.field_9002 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_9002 - var7) / 3);
                    }
                    var7 = var10.field_9003;
                    var8 = 0;
                } else if (var11) {
                    if (var9 === this.field_9001.length - 1) {
                        var1.drawElements(arg0.polygonMode, var10.field_9003 - var7, var1.UNSIGNED_SHORT, var7 * 2);
                        arg0.incrementActiveBatchesCount();
                        arg0.incrementTrianglesCount((var10.field_9003 - var7) / 3);
                    } else {
                        var8++;
                    }
                }
            }
        } else {
            var1.drawElements(arg0.polygonMode, this.field_8982 * 6, var1.UNSIGNED_SHORT, 0);
            arg0.incrementActiveBatchesCount();
            arg0.incrementTrianglesCount(this.field_8982 * 2);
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

// 822 obf: g.ewi.m
method_7204 = (arg0, arg1): number => {
    if (arg0.field_8907 === undefined) {
        return -1;
    }
    if (arg1.field_8907 === undefined) {
        return 1;
    }
    return arg0.field_8907 - arg1.field_8907;
};
// 822 obf: g.ewi.b
class BillboardBatchBInstanceImpl {
    // 822 obf: g.ewi.b._hwc
    field_9054:
        | {
              method_6845: (
                  arg0:
                      | {
                            getBlendState: () => unknown;
                            getDepthMask: () => unknown;
                            setBlendState: (arg0: boolean) => void;
                            setDepthMask: (arg0: boolean) => void;
                            method_6575: () => void;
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
    // 822 obf: g.ewi.b._cco
    pointLightEffect: { method_6653: (arg0: undefined) => void } | undefined;
    // 822 obf: g.ewi.b._hws
    field_9023: undefined;
    // 822 obf: g.ewi.b._bi
    field_8725:
        | {
              getBlendState: () => unknown;
              getDepthMask: () => unknown;
              setBlendState: (arg0: boolean) => void;
              setDepthMask: (arg0: boolean) => void;
              method_6575: () => void;
          }
        | undefined;
    // 822 obf: g.ewi.b._hwu
    viewTransforms: undefined;
    // 822 obf: g.ewi.b._ewv
    field_8863: undefined;
    // 822 obf: g.ewi.b._ccr
    field_8818: undefined;
    // 822 obf: g.ewi.b._cct
    field_9026: undefined;
    // 822 obf: g.ewi.b._cac
    textureAtlasesInfo: undefined;
    // 822 obf: g.ewi.b._ccw
    field_9028: undefined;
    // 822 obf: g.ewi.b._hoh
    field_9030: undefined;
    // 822 obf: g.ewi.b._hwv
    field_9031: undefined;
    // 822 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 822 obf: g.enc._cdr
    drawEyeDepth!: number;
    // 822 obf: g.enc._ewx
    field_8698: unknown;
    // 822 obf: g.enc._fem
    field_8699!: boolean;
    // 822 obf: g.enc._fen
    field_8700!: number;
    // 822 obf: g.enc._fep
    field_8701!: boolean;

    // 822 obf: g.ewi.b.<init>
    constructor() {
        (BrowserRuntime.method_6417 as (arg0: BillboardBatchBInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.field_9054 = undefined;
        this.pointLightEffect = undefined;
        this.field_9023 = undefined;
        this.field_8725 = undefined;
        this.viewTransforms = undefined;
        this.field_8863 = undefined;
        this.field_8818 = undefined;
        this.field_9026 = undefined;
        this.textureAtlasesInfo = undefined;
        this.field_9028 = undefined;
        this.field_9030 = undefined;
        this.field_9031 = undefined;
    }

    // 822 obf: g.ewi.b._cdf
    execute(): void {
        this.pointLightEffect!.method_6653(this.field_9023);
        const var1 = this.field_8725!.getBlendState();
        const var2 = this.field_8725!.getDepthMask();
        this.field_8725!.setBlendState(this.field_8699);
        this.field_8725!.setDepthMask(this.field_8701);
        this.field_9054!.method_6845(
            this.field_8725,
            this.viewTransforms,
            this.field_8863,
            this.field_8698,
            this.field_8818,
            this.field_9026,
            this.textureAtlasesInfo,
            this.field_9028,
            this.field_9030,
            this.field_9031
        );
        this.field_8725!.setDepthMask(var2 as boolean);
        this.field_8725!.setBlendState(var1 as boolean);
        this.field_8725!.method_6575();
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_8505', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 822 obf: g.ewi.h
const method_7205 = () => {
    return new BillboardBatchBInstanceImpl();
};
